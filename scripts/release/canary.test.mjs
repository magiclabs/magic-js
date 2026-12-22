import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolve } from 'node:path';
import { canaryNotes, prepareCanary, publishCanary, reportCanary } from './canary.mjs';

const sha = 'a'.repeat(40);
const identifier = 'canary.1145.100.1';
const packages = [
  {
    name: 'magic-sdk',
    path: 'packages/magic-sdk/package.json',
    version: '33.15.0',
    dependencies: { '@magic-sdk/provider': '^33.15.0', external: '^1.0.0' },
  },
  { name: '@magic-sdk/provider', path: 'packages/@magic-sdk/provider/package.json', version: '33.15.0' },
  { name: 'unrelated', path: 'packages/unrelated/package.json', version: '1.0.0' },
];
const plan = { sha, packages: packages.slice(0, 2).map(({ name, path, version }) => ({ name, path, version })) };
const prepared = prepareCanary(plan, packages, identifier);

function registryFetch(entries = {}) {
  return async url => {
    const key = decodeURIComponent(url.replace('https://registry.npmjs.org/', ''));
    assert(!key.endsWith('/latest'), 'Canary publication must not use the stable latest tag.');
    const value = { 'unrelated/1.0.0': {}, ...entries }[key];
    return { status: value ? 200 : 404, ok: Boolean(value), json: async () => value };
  };
}

test('canary versions append a suffix without bumping committed patch, minor, or major releases', () => {
  for (const version of ['33.14.1', '33.15.0', '34.0.0']) {
    const pkg = { ...packages[1], version };
    const result = prepareCanary({ sha, packages: [pkg] }, [pkg], identifier);
    assert.equal(result.packages[0].version, `${version}-${identifier}`);
    assert.equal(result.plan.packages[0].version, `${version}-${identifier}`);
    assert.equal(result.packages[0].gitHead, sha);
    assert.equal(pkg.version, version);
  }
});

test('canary dependencies match the prepared package versions and unrelated packages stay stable', () => {
  const source = structuredClone(packages);
  for (const field of ['devDependencies', 'peerDependencies', 'optionalDependencies']) {
    source[0][field] = { '@magic-sdk/provider': '^33.15.0', external: '^1.0.0' };
  }
  const result = prepareCanary(plan, source, identifier);
  for (const field of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
    assert.equal(result.packages[0][field]['@magic-sdk/provider'], `33.15.0-${identifier}`);
    assert.equal(result.packages[0][field].external, '^1.0.0');
    assert.equal(source[0][field]['@magic-sdk/provider'], '^33.15.0');
  }
  assert.deepEqual(result.packages[2], packages[2]);
});

test('PRs, merge groups, and reruns receive distinct canary versions', () => {
  const versions = ['canary.1145.100.1', 'canary.1145.100.2', 'canary.merge.101.1'].map(
    id => prepareCanary(plan, packages, id).packages[0].version,
  );
  assert.equal(new Set(versions).size, 3);
  for (const invalid of [undefined, 'minor', 'canary.1145.100', 'canary.1145.100.01']) {
    assert.throws(() => prepareCanary(plan, packages, invalid), /identifier/);
  }
});

test('preparation rejects mismatched manifests and already-prereleased versions', () => {
  assert.throws(
    () => prepareCanary(plan, [{ ...packages[0], version: '33.16.0' }, ...packages.slice(1)], identifier),
    /does not match/,
  );
  assert.throws(() => prepareCanary(prepared.plan, prepared.packages, identifier), /committed stable/);
});

test('publishes prepared packages in dependency order, explicitly using the canary tag', async () => {
  const commands = [];
  await publishCanary(prepared.plan, prepared.packages, {
    fetchImpl: registryFetch(),
    execImpl: (...args) => commands.push(args.slice(0, 2)),
  });
  assert.deepEqual(commands, [
    ['npm', ['publish', resolve('packages/@magic-sdk/provider'), '--tag', 'canary', '--ignore-scripts']],
    ['npm', ['publish', resolve('packages/magic-sdk'), '--tag', 'canary', '--ignore-scripts']],
  ]);
});

test('partial and complete retries skip versions already published from the same commit', async () => {
  const commands = [];
  const entries = { [`@magic-sdk/provider/33.15.0-${identifier}`]: { gitHead: sha } };
  await publishCanary(prepared.plan, prepared.packages, {
    fetchImpl: registryFetch(entries),
    execImpl: (...args) => commands.push(args),
  });
  assert.equal(commands.length, 1);
  assert.equal(commands[0][1][1], resolve('packages/magic-sdk'));
  entries[`magic-sdk/33.15.0-${identifier}`] = { gitHead: sha };
  await publishCanary(prepared.plan, prepared.packages, {
    fetchImpl: registryFetch(entries),
    execImpl: () => assert.fail('Must not republish an existing version'),
  });
});

test('all version conflicts are checked before any package is published', async () => {
  await assert.rejects(
    publishCanary(prepared.plan, prepared.packages, {
      fetchImpl: registryFetch({ [`@magic-sdk/provider/33.15.0-${identifier}`]: { gitHead: 'other' } }),
      execImpl: () => assert.fail('Must not publish before checking every version'),
    }),
    /already published/,
  );
});

test('canary publishing refuses stable targets and wrong source metadata', async () => {
  await assert.rejects(publishCanary(plan, packages), /refuses stable/);
  const wrongSource = prepared.packages.map(pkg => ({ ...pkg, gitHead: 'other' }));
  await assert.rejects(publishCanary(prepared.plan, wrongSource), /source commit/);
});

test('PR reporting replaces the old canary block while preserving the PR description', async () => {
  const oldPlan = { ...plan, packages: plan.packages.map(pkg => ({ ...pkg, version: '33.16.0-canary.1145.99.1' })) };
  const body = `User description\n\n${canaryNotes(oldPlan)}\nMore user notes`;
  let updated;
  await reportCanary(prepared.plan, '1145', sha, async (path, options) => {
    assert.equal(path, 'pulls/1145');
    if (!options) return { head: { sha }, body };
    assert.equal(options.method, 'PATCH');
    updated = JSON.parse(options.body).body;
  });
  assert.equal(updated, `User description\n\n${canaryNotes(prepared.plan)}\nMore user notes`);
  assert(!updated.includes('33.16.0'));
});

test('PR reporting appends its first block and refuses to overwrite a newer commit', async () => {
  let writes = 0;
  await reportCanary(prepared.plan, '1145', sha, async (path, options) => {
    if (!options) return { head: { sha }, body: 'User description' };
    writes++;
    assert.equal(JSON.parse(options.body).body, `User description\n\n${canaryNotes(prepared.plan)}\n`);
  });
  await reportCanary(prepared.plan, '1145', sha, async (path, options) => {
    assert(!options);
    return { head: { sha: 'newer' }, body: 'User description' };
  });
  assert.equal(writes, 1);
});
