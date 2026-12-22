import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkRegistry, checkTags, createPlan, createTags, requestJson } from './release.mjs';

const sha = 'a'.repeat(40);
const packages = [
  { name: '@magic-sdk/provider', path: 'packages/@magic-sdk/provider/package.json', version: '2.0.0' },
  {
    name: 'magic-sdk',
    path: 'packages/magic-sdk/package.json',
    version: '3.0.0',
    dependencies: { '@magic-sdk/provider': '^2.0.0' },
  },
];
const previous = Object.fromEntries(packages.map(pkg => [pkg.path, { ...pkg, version: '1.0.0' }]));
const notes = packages.map(pkg => `${pkg.name}@${pkg.version}`).join('\n');
const files = [...packages.map(pkg => pkg.path), 'CHANGELOG.md'];
const plan = { sha, packages: packages.map(({ name, path, version }) => ({ name, path, version })) };

test('plans all committed versions and skips documentation-only changes', () => {
  assert.deepEqual(createPlan(packages, previous, files, notes, sha), plan);
  const unchanged = Object.fromEntries(packages.map(pkg => [pkg.path, pkg]));
  assert.deepEqual(createPlan(packages, unchanged, ['README.md'], notes, sha), { sha, packages: [] });
});

test('requires a version bump for source or manifest changes', () => {
  const unchanged = Object.fromEntries(packages.map(pkg => [pkg.path, pkg]));
  for (const path of ['packages/magic-sdk/src/index.ts', packages[0].path]) {
    assert.throws(() => createPlan(packages, unchanged, [path], notes, sha), /committed release versions/);
  }
});

test('skip-release permits package code and dependency changes without versions or release notes', () => {
  const unchanged = Object.fromEntries(packages.map(pkg => [pkg.path, pkg]));
  for (const path of ['packages/magic-sdk/src/index.ts', packages[0].path]) {
    assert.deepEqual(createPlan(packages, unchanged, [path], '', sha, { skipRelease: true }), { sha, packages: [] });
  }
});

test('skip-release rejects version changes that could trigger publication after merging', () => {
  assert.throws(
    () => createPlan(packages, previous, files, notes, sha, { skipRelease: true }),
    /leave public package versions unchanged/,
  );
  const addedPackage = { ...previous };
  delete addedPackage[packages[0].path];
  assert.throws(
    () => createPlan(packages, addedPackage, files, notes, sha, { skipRelease: true }),
    /leave public package versions unchanged/,
  );
});

test('removing skip-release restores the version requirement for the same source changes', () => {
  const unchanged = Object.fromEntries(packages.map(pkg => [pkg.path, pkg]));
  const sourceFiles = ['packages/magic-sdk/src/index.ts'];
  assert.deepEqual(createPlan(packages, unchanged, sourceFiles, '', sha, { skipRelease: true }), { sha, packages: [] });
  assert.throws(
    () => createPlan(packages, unchanged, sourceFiles, '', sha, { skipRelease: false }),
    /apply skip-release/,
  );
});

test('merge queues and master pushes skip unversioned changes without needing PR labels', () => {
  const unchanged = Object.fromEntries(packages.map(pkg => [pkg.path, pkg]));
  assert.deepEqual(
    createPlan(packages, unchanged, ['packages/magic-sdk/src/index.ts'], '', sha, { allowNoRelease: true }),
    { sha, packages: [] },
  );
  assert.deepEqual(createPlan(packages, previous, files, notes, sha, { allowNoRelease: true }), plan);
});

test('a combined release still requires versions for every changed package', () => {
  const partial = { ...previous, [packages[0].path]: packages[0] };
  assert.throws(
    () =>
      createPlan(packages, partial, ['packages/@magic-sdk/provider/src/index.ts', 'CHANGELOG.md'], notes, sha, {
        allowNoRelease: true,
      }),
    /committed release versions/,
  );
});

test('a later versioned release can publish changes previously deferred with skip-release', () => {
  const deferred = Object.values(previous);
  assert.deepEqual(
    createPlan(deferred, previous, ['packages/magic-sdk/src/index.ts'], '', sha, { skipRelease: true }),
    { sha, packages: [] },
  );
  assert.deepEqual(createPlan(packages, previous, files, notes, sha), plan);
});

test('preserves independent versioning while requiring changelog entries', () => {
  const partial = { ...previous, [packages[0].path]: packages[0] };
  assert.deepEqual(createPlan(packages, partial, [packages[1].path, 'CHANGELOG.md'], notes, sha), {
    sha,
    packages: [plan.packages[1]],
  });
  assert.throws(() => createPlan(packages, previous, [], notes, sha), /release notes/);
  assert.throws(() => createPlan(packages, previous, files, '', sha), /CHANGELOG.md must include/);
});

test('rejects prereleases, malformed versions, and version regressions', () => {
  for (const version of ['2.0.0-canary.1', 'latest', '0.9.0']) {
    const changed = [packages[0], { ...packages[1], version }];
    assert.throws(() => createPlan(changed, previous, files, notes, sha), /stable semver|must increase/);
  }
});

test('bundled dependents must require the new dependency version', () => {
  const changed = [packages[0], { ...packages[1], dependencies: { '@magic-sdk/provider': '^1.0.0' } }];
  assert.throws(() => createPlan(changed, previous, files, notes, sha), /must start at its new version/);
  const missingDependent = { ...previous, [packages[1].path]: packages[1] };
  assert.throws(() => createPlan(packages, missingDependent, [packages[0].path], notes, sha), /bump the dependent/);
});

test('bumping one package does not hide unversioned source changes in another', () => {
  const partial = { ...previous, [packages[0].path]: packages[0] };
  assert.throws(
    () => createPlan(packages, partial, ['packages/@magic-sdk/provider/src/index.ts', 'CHANGELOG.md'], notes, sha),
    /committed release versions/,
  );
});

function registryFetch(entries = {}) {
  return async url => {
    const key = decodeURIComponent(url.replace('https://registry.npmjs.org/', ''));
    const value = entries[key];
    return { status: value ? 200 : 404, ok: Boolean(value), json: async () => value };
  };
}

test('accepts unpublished versions and rejects existing versions in PR validation', async () => {
  await checkRegistry(plan, packages, { fetchImpl: registryFetch() });
  const fetchImpl = registryFetch({ '@magic-sdk/provider/2.0.0': { gitHead: sha } });
  await assert.rejects(checkRegistry(plan, packages, { fetchImpl }), /already published/);
});

test('allows partial publish retries only for the exact same commit', async () => {
  const fetchImpl = registryFetch({ '@magic-sdk/provider/2.0.0': { gitHead: sha } });
  await checkRegistry(plan, packages, { retry: true, fetchImpl });
  for (const published of [{ gitHead: 'b'.repeat(40) }, {}]) {
    await assert.rejects(
      checkRegistry(plan, packages, {
        retry: true,
        fetchImpl: registryFetch({ '@magic-sdk/provider/2.0.0': published }),
      }),
      /already published/,
    );
  }
});

test('refuses to move latest backwards on an old workflow retry', async () => {
  await assert.rejects(
    checkRegistry(plan, packages, {
      retry: true,
      fetchImpl: registryFetch({ 'magic-sdk/latest': { version: '4.0.0' } }),
    }),
    /refusing to replace newer latest/,
  );
});

test('from-package cannot publish an unplanned package', async () => {
  await assert.rejects(
    checkRegistry({ sha, packages: [] }, packages, { fetchImpl: registryFetch() }),
    /Unplanned unpublished/,
  );
  const mismatched = [{ ...packages[0], version: '9.0.0' }, packages[1]];
  await assert.rejects(checkRegistry(plan, mismatched, { fetchImpl: registryFetch() }), /does not match/);
  await assert.rejects(checkRegistry({ sha, packages: [plan.packages[0], plan.packages[0]] }, packages), /Duplicate/);
  const published = registryFetch({ '@magic-sdk/provider/2.0.0': {}, 'magic-sdk/3.0.0': {} });
  await assert.rejects(
    checkRegistry({ sha, packages: [{ name: 'unknown' }] }, packages, { fetchImpl: published }),
    /Unknown/,
  );
});

test('only a GET 404 means missing; permission and write failures remain errors', async () => {
  assert.equal(await requestJson('url', {}, async () => ({ status: 404 })), null);
  for (const status of [403, 429, 500]) {
    await assert.rejects(
      requestJson('url', {}, async () => ({ status })),
      new RegExp(String(status)),
    );
  }
  await assert.rejects(
    requestJson('url', { method: 'POST' }, async () => ({ status: 404 })),
    /404/,
  );
});

test('tag creation targets only package tags at the released source commit', async () => {
  const writes = [];
  await createTags(plan, async (path, options) => {
    if (!options) return null;
    writes.push({ path, ...JSON.parse(options.body) });
    return {};
  });
  assert.deepEqual(
    writes,
    packages.map(pkg => ({ path: 'git/refs', ref: `refs/tags/${pkg.name}@${pkg.version}`, sha })),
  );
});

test('tag retries skip matching lightweight and annotated tags', async () => {
  assert.deepEqual(await checkTags(plan, async () => ({ object: { type: 'commit', sha } })), []);
  assert.deepEqual(
    await checkTags(plan, async path => ({
      object: path.startsWith('git/tags/') ? { type: 'commit', sha } : { type: 'tag', sha: 'annotated' },
    })),
    [],
  );
});

test('conflicting tags fail before any tags are created', async () => {
  let writes = 0;
  await assert.rejects(
    createTags(plan, async (path, options) => {
      if (options) writes++;
      if (path.includes('magic-sdk%403')) return { object: { type: 'commit', sha: 'other' } };
      return null;
    }),
    /different commit/,
  );
  assert.equal(writes, 0);
});
