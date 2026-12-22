import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import {
  checkRegistry,
  checkTags,
  createPlan,
  createReleases,
  createTags,
  requestJson,
  resolveBaseRef,
} from './release.mjs';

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

function gitFixture(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'release-git-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const run = (args, input) => execFileSync('git', args, { cwd, input, encoding: 'utf8' }).trim();
  run(['init', '--quiet']);
  const tree = run(['mktree'], '');
  // Synthetic objects keep fixture history independent of developer identity,
  // signing keys, Git hooks, and remote repositories.
  const identity = 'Release fixture <fixture@example.invalid> 1700000000 +0000';
  const commit = (message, parents = []) =>
    run(
      ['hash-object', '-w', '-t', 'commit', '--stdin'],
      `tree ${tree}\n${parents.map(parent => `parent ${parent}\n`).join('')}author ${identity}\ncommitter ${identity}\n\n${message}\n`,
    );
  const head = commitSha => {
    run(['update-ref', 'refs/heads/fixture', commitSha]);
    run(['symbolic-ref', 'HEAD', 'refs/heads/fixture']);
  };
  return { run, commit, head, identity };
}

test('PR comparisons use the tested merge parent instead of stale event base metadata', t => {
  const fixture = gitFixture(t);
  const oldBase = fixture.commit('before release');
  const currentBase = fixture.commit('another PR released packages', [oldBase]);
  const prHead = fixture.commit('README-only PR', [oldBase]);
  const merge = fixture.commit('synthetic PR merge', [currentBase, prHead]);
  fixture.head(merge);
  const gitImpl = (...args) => fixture.run(args);
  assert.equal(resolveBaseRef('HEAD^1', gitImpl), currentBase);
  assert.equal(resolveBaseRef(oldBase, gitImpl), oldBase);
  assert.throws(() => createPlan(packages, previous, ['README.md'], '', merge, { skipRelease: true }), /unchanged/);
  const manifests = { [currentBase]: Object.fromEntries(packages.map(pkg => [pkg.path, pkg])) };
  assert.deepEqual(
    createPlan(packages, manifests[resolveBaseRef('HEAD^1', gitImpl)], ['README.md'], '', merge, { skipRelease: true }),
    { sha: merge, packages: [] },
  );
  for (const invalid of [undefined, '', 'master', '--help', 'HEAD~2']) {
    assert.throws(() => resolveBaseRef(invalid, gitImpl), /BASE_REF/);
  }
});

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

test('tag creation makes annotated objects and only points package refs to those objects', async () => {
  const writes = [];
  await createTags(plan, async (path, options) => {
    if (!options) return null;
    writes.push({ path, ...JSON.parse(options.body) });
    return { sha: `object-${writes.length}` };
  });
  assert.deepEqual(
    writes,
    packages.flatMap((pkg, index) => {
      const tag = `${pkg.name}@${pkg.version}`;
      return [
        { path: 'git/tags', tag, message: tag, object: sha, type: 'commit' },
        { path: 'git/refs', ref: `refs/tags/${tag}`, sha: `object-${index * 2 + 1}` },
      ];
    }),
  );
});

test('published tag objects are visible to the git describe mode used by Lerna', async t => {
  const fixture = gitFixture(t);
  const released = fixture.commit('released source');
  fixture.head(released);
  await createTags({ ...plan, sha: released }, async (path, options) => {
    if (!options) return null;
    const data = JSON.parse(options.body);
    if (path === 'git/tags') {
      return {
        sha: fixture.run(
          ['hash-object', '-w', '-t', 'tag', '--stdin'],
          `object ${data.object}\ntype ${data.type}\ntag ${data.tag}\ntagger ${fixture.identity}\n\n${data.message}\n`,
        ),
      };
    }
    fixture.run(['update-ref', data.ref, data.sha]);
    return {};
  });
  fixture.head(fixture.commit('next feature', [released]));
  const description = fixture.run([
    'describe',
    '--always',
    '--long',
    '--dirty',
    '--first-parent',
    '--match',
    'magic-sdk@*',
  ]);
  assert.match(description, /^magic-sdk@3\.0\.0-1-g[0-9a-f]+$/);
  assert.equal(fixture.run(['cat-file', '-t', 'refs/tags/magic-sdk@3.0.0']), 'tag');
});

test('tag retries recover when creating an annotated object succeeds but creating its ref fails', async () => {
  let failRef = true;
  const refs = new Map();
  const objects = new Map();
  const api = async (path, options) => {
    if (!options) return refs.get(path) || objects.get(path) || null;
    const data = JSON.parse(options.body);
    if (path === 'git/tags') {
      const objectSha = `object-${objects.size}`;
      objects.set(`git/tags/${objectSha}`, { object: { type: 'commit', sha: data.object } });
      return { sha: objectSha };
    }
    if (failRef) throw new Error('ref write interrupted');
    refs.set(`git/ref/tags/${encodeURIComponent(data.ref.slice('refs/tags/'.length))}`, {
      object: { type: 'tag', sha: data.sha },
    });
    return {};
  };
  await assert.rejects(createTags(plan, api), /ref write interrupted/);
  failRef = false;
  await createTags(plan, api);
  assert.equal(refs.size, packages.length);
  const objectCount = objects.size;
  await createTags(plan, api);
  assert.equal(objects.size, objectCount);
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

test('GitHub Releases use verified package tags and link to the committed release notes', async () => {
  const writes = [];
  await createReleases(plan, async (path, options) => {
    if (path.startsWith('git/ref/')) return { object: { type: 'commit', sha } };
    if (!options) return null;
    writes.push({ path, ...JSON.parse(options.body) });
    return {};
  });
  assert.deepEqual(
    writes,
    packages.map(pkg => ({
      path: 'releases',
      tag_name: `${pkg.name}@${pkg.version}`,
      target_commitish: sha,
      name: `${pkg.name}@${pkg.version}`,
      body: `Release notes: [CHANGELOG.md](https://github.com/magiclabs/magic-js/blob/${sha}/CHANGELOG.md).`,
      draft: false,
      prerelease: false,
    })),
  );
});

test('GitHub Release retries preserve existing entries and create only missing releases', async () => {
  const existing = new Map();
  let attempts = 0;
  let fail = true;
  const api = async (path, options) => {
    if (path.startsWith('git/ref/')) return { object: { type: 'commit', sha } };
    if (!options) return existing.get(path) || null;
    attempts++;
    if (fail && existing.size === 1) throw new Error('interrupted');
    const data = JSON.parse(options.body);
    existing.set(`releases/tags/${encodeURIComponent(data.tag_name)}`, data);
    return data;
  };
  await assert.rejects(createReleases(plan, api), /interrupted/);
  fail = false;
  await createReleases(plan, api);
  assert.equal(existing.size, 2);
  assert.equal(attempts, 3);
  await createReleases(plan, api);
  assert.equal(attempts, 3);
});

test('GitHub Releases cannot implicitly create missing tags or use conflicting tags', async () => {
  for (const ref of [null, { object: { type: 'commit', sha: 'other' } }]) {
    let writes = 0;
    await assert.rejects(
      createReleases(plan, async (path, options) => {
        if (options) writes++;
        return ref;
      }),
      /Create the package tags|different commit/,
    );
    assert.equal(writes, 0);
  }
});

test('existing draft or prerelease GitHub Releases are not silently treated as stable', async () => {
  for (const existing of [{ draft: true }, { prerelease: true }]) {
    await assert.rejects(
      createReleases(plan, async path =>
        path.startsWith('git/ref/') ? { object: { type: 'commit', sha } } : existing,
      ),
      /not stable/,
    );
  }
});
