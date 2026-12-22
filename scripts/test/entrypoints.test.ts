import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { SourceMap } from 'node:module';
import { basename, dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { buildSync } from 'esbuild';
import ts from 'typescript';

const read = (file: string) => readFileSync(file, 'utf8');
const readJSON = (file: string) => JSON.parse(read(file));
const patterns = readJSON('package.json').workspaces.packages.map((dir: string) => dir + '/package.json');
const packages = ts.sys.readDirectory('.', ['.json'], undefined, patterns);
assert(packages.length, 'No workspace manifests found');

function checkSourceMap(file: string) {
  const code = read(file);
  const link = code.match(/\/\/# sourceMappingURL=(\S+)\s*$/);
  assert.equal(link?.[1], basename(file) + '.map', file);
  const map = readJSON(file + '.map');
  assert.equal(map.version, 3, file);
  assert.equal(map.sourcesContent.length, map.sources.length, file);
  map.sources.forEach((source: string, i: number) => {
    if (source.startsWith('../../src/')) {
      assert(map.sourcesContent[i] === read(join(dirname(file), source)), `Stale source in ${file}: ${source}`);
    }
  });
  assert.match(map.mappings, /^[a-zA-Z0-9+/;,]+$/, file);
  const last = new SourceMap(map).findEntry(code.split('\n').length, 0);
  assert(map.sources.includes(last.originalSource), `No usable mappings for ${file}`);
  return code.slice(0, link.index);
}

function checkDeclarations(dir: string) {
  for (const dts of ts.sys.readDirectory(join(dir, 'dist'), ['.d.ts'])) {
    for (const { fileName } of ts.preProcessFile(read(dts)).importedFiles) {
      if (!fileName.startsWith('.')) continue;
      const options = { moduleResolution: ts.ModuleResolutionKind.Node10 };
      assert(ts.resolveModuleName(fileName, dts, options, ts.sys).resolvedModule, `${dts}: missing ${fileName}`);
    }
  }
}

// Load the actual SDK global before any CDN extension. Peer packages are host-provided.
function loadCDN(dir: string, Magic?: unknown) {
  const pkg = readJSON(join(dir, 'package.json'));
  const context = {
    Magic,
    require(name: string) {
      assert(
        Object.prototype.hasOwnProperty.call(pkg.peerDependencies ?? {}, name),
        `Unexpected CDN dependency: ${name}`,
      );
      return {};
    },
  };
  assert.match(pkg.jsdelivr, /^\.\/dist\//);
  const filename = join(dir, pkg.jsdelivr);
  runInNewContext(read(filename), context, { filename, timeout: 1000 });
  const value = Reflect.get(context, pkg.cdnGlobalName);
  assert(value, `Missing ${pkg.cdnGlobalName} in ${filename}`);
  return value;
}

test('Node loads the magic-sdk constructor via require and import', () => {
  for (const [mode, source] of [
    ['commonjs', "const { Magic } = require('magic-sdk')"],
    ['module', "import { Magic } from 'magic-sdk'"],
  ]) {
    const args = [`--input-type=${mode}`, '--eval', `${source}; console.log(typeof Magic)`];
    const output = execFileSync(process.execPath, args, { cwd: 'packages/magic-sdk', encoding: 'utf8', timeout: 5000 });
    assert.equal(output.trim(), 'function', mode);
  }
});

const Magic = loadCDN('packages/magic-sdk');
for (const file of packages) {
  const pkg = readJSON(file);
  const dir = dirname(file);
  test(`${pkg.name} published entrypoints`, () => {
    const entry = pkg.exports?.['.'] ?? pkg.exports;
    assert(pkg.files.includes('dist'));
    if (pkg.files.includes('*.podspec')) {
      assert(ts.sys.readDirectory(dir, ['.podspec'], undefined, ['*.podspec']).length, 'Missing native podspec');
    }
    assert.match(pkg.types, /^\.\/dist\//);
    assert(read(join(dir, pkg.types)).trim(), pkg.types);
    if (entry) {
      assert.equal(entry.types, pkg.types);
      assert.equal(entry.require, pkg.main);
      assert(entry.import);
    }

    // Check the shipped JS in isolation from source aliases and native peer dependencies.
    if (!pkg.useCustomBuild) assert(pkg.main);
    const outputs = new Map<string, string>([[pkg.module, 'esm']]);
    if (entry) outputs.set(entry.import, 'esm');
    for (const path of [pkg.main, pkg['react-native'], pkg['react-native-bare'], pkg['react-native-expo']]) {
      if (path) outputs.set(path, 'cjs');
    }
    const { metafile } = buildSync({
      absWorkingDir: resolve(dir),
      entryPoints: Array.from(outputs.keys(), (path, i) => ({ in: path, out: String(i) })),
      bundle: true,
      packages: 'external',
      tsconfigRaw: {},
      outdir: 'out',
      write: false,
      metafile: true,
    });
    let esm: string | undefined;
    for (const [path, format] of outputs) {
      assert.match(path, /^\.\/dist\//);
      assert.equal(metafile.inputs[path.slice(2)]?.format, format, path);
      if (pkg.useCustomBuild) continue; // Wallet Kit's Rollup config doesn't emit maps.
      const code = checkSourceMap(join(dir, path));
      if (format === 'esm') {
        esm ??= code;
        assert(code === esm, `Mismatched ESM siblings in ${dir}`);
      }
    }
    if (pkg.cdnGlobalName && pkg.name !== 'magic-sdk') loadCDN(dir, Magic);

    checkDeclarations(dir);
  });
}
