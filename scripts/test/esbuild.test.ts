import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const root = path.resolve(__dirname, '../..');
const script = path.join(root, 'scripts/bin/wsrun/build-package.ts');

async function fixture({ watch = false, typeOnly = false } = {}) {
  const cwd = await mkdtemp(path.join(tmpdir(), 'sdk-build-'));
  const file = (name: string) => path.join(cwd, name);
  const read = (name: string) => readFile(file(name), 'utf8');
  const edit = (value: string) => writeFile(file('src/index.ts'), `export const value = '${value}';\n`);
  const manifest = {
    name: 'build-fixture',
    main: './dist/cjs/index.js',
    module: './dist/es/index.js',
    exports: { '.': { import: './dist/es/index.mjs' } },
    'react-native-bare': './dist/bare.js',
    'react-native-expo': './dist/expo.js',
    jsdelivr: './dist/cdn.js',
    cdnGlobalName: 'Fixture',
  };
  await mkdir(file('src'));
  await writeFile(file('package.json'), JSON.stringify(manifest));
  if (typeOnly) await writeFile(file('src/index.ts'), 'export type Example = string;');
  else await edit('initial');
  const child = spawn(process.execPath, ['--import', pathToFileURL(require.resolve('tsx')).href, script], {
    cwd,
    env: {
      ...process.env,
      PATH: path.join(root, 'node_modules/.bin') + path.delimiter + process.env.PATH,
      DEV_SERVER: watch ? 'true' : '',
      FORCE_COLOR: '0',
    },
  });
  let log = '';
  child.stdout.on('data', chunk => (log += chunk));
  child.stderr.on('data', chunk => (log += chunk));
  const closed = once(child, 'close');
  after(async () => {
    if (child.exitCode === null && !child.killed) child.kill('SIGTERM');
    await closed;
    await rm(cwd, { force: true, recursive: true });
  });

  async function check(value: string) {
    for (const name of ['cjs/index.js', 'bare.js', 'expo.js', 'cdn.js', 'types/index.d.ts']) {
      assert.ok((await read('dist/' + name)).includes(value), name);
    }
    for (const name of ['index.js', 'index.mjs']) {
      const js = await read('dist/es/' + name);
      assert.ok(js.includes(value));
      assert.ok(js.trimEnd().endsWith('//# sourceMappingURL=' + name + '.map'));
      const map = JSON.parse(await read('dist/es/' + name + '.map'));
      assert.deepEqual(map.sources, ['../../src/index.ts']);
      assert.ok(map.sourcesContent[0].includes(value));
    }
  }

  async function waitForBuild(value: string) {
    const deadline = Date.now() + 15_000;
    while (true) {
      try {
        return await check(value);
      } catch (err) {
        if (child.exitCode !== null || Date.now() > deadline) {
          throw new Error(log || 'Timed out waiting for build', { cause: err });
        }
        await delay(100);
      }
    }
  }
  return { child, closed, edit, read, check, waitForBuild, log: () => log };
}

test('one ESM build writes both entry points with their own source map URLs', async () => {
  const build = await fixture();
  assert.deepEqual(await build.closed, [0, null], build.log());
  assert.equal(build.log().match(/Built esm/g)?.length, 1);
  await build.check('initial');
});

test('type-only ESM output still links the sibling map', async () => {
  const build = await fixture({ typeOnly: true });
  assert.deepEqual(await build.closed, [0, null], build.log());
  assert.equal((await build.read('dist/es/index.mjs')).trim(), '//# sourceMappingURL=index.mjs.map');
});

test('dev updates all bundles and declarations on edit, then shuts down', { timeout: 35000 }, async () => {
  const build = await fixture({ watch: true });
  await build.waitForBuild('initial');
  await build.edit('changed');
  await build.waitForBuild('changed');
  build.child.kill('SIGTERM');
  assert.deepEqual(await build.closed, [0, null], build.log());
});
