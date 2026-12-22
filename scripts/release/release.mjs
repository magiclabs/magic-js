import { execFileSync } from 'node:child_process';
import { appendFileSync, globSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import semver from 'semver';

const registry = 'https://registry.npmjs.org';
const repository = 'magiclabs/magic-js';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

export function resolveBaseRef(base, gitImpl = git) {
  // PR checkouts are synthetic merges. Their first parent is the base actually
  // tested, even when the pull_request event contains an older base SHA.
  if (base !== 'HEAD^1' && !/^[a-f0-9]{40}$/.test(base || '')) {
    throw new Error('BASE_REF must be HEAD^1 for PR merges or a full base commit SHA.');
  }
  return gitImpl('rev-parse', '--verify', `${base}^{commit}`);
}

export function readPackages() {
  const root = JSON.parse(readFileSync('package.json', 'utf8'));
  return root.workspaces.packages
    .flatMap(pattern => [...globSync(`${pattern}/package.json`)])
    .map(path => ({ path, ...JSON.parse(readFileSync(path, 'utf8')) }))
    .filter(pkg => !pkg.private)
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function createPlan(
  packages,
  previous,
  changedFiles,
  changelog,
  sha,
  { skipRelease = false, allowNoRelease = false } = {},
) {
  const changed = packages.filter(pkg => previous[pkg.path]?.version !== pkg.version);
  if (skipRelease) {
    if (changed.length) {
      throw new Error(
        'skip-release PRs must leave public package versions unchanged. Remove the version bumps or the skip-release label.',
      );
    }
    return { sha, packages: [] };
  }
  // PRs validate the skip-release label. After merging (including merge queues),
  // unchanged versions are the durable signal that nothing should be published.
  if (allowNoRelease && !changed.length) return { sha, packages: [] };
  const versions = new Map(changed.map(pkg => [pkg.name, pkg.version]));
  for (const pkg of packages) {
    const directory = pkg.path.slice(0, -'package.json'.length);
    const sourceChanged = changedFiles.some(path => path.startsWith(`${directory}src/`) || path === pkg.path);
    if (sourceChanged && !versions.has(pkg.name)) {
      throw new Error(
        `${pkg.name}: package changes need committed release versions. Run yarn release:prepare patch|minor|major, or apply skip-release to defer publication.`,
      );
    }
    // A dependent's bundle and manifest must both use the newly released dependency.
    for (const [name, range] of Object.entries(pkg.dependencies || {})) {
      if (!versions.has(name)) continue;
      if (!versions.has(pkg.name)) throw new Error(`${pkg.name}: bump the dependent of ${name} in this PR too.`);
      if (semver.minVersion(range)?.version !== versions.get(name)) {
        throw new Error(`${pkg.name}: dependency ${name} must start at its new version ${versions.get(name)}.`);
      }
    }
  }
  if (!changed.length) return { sha, packages: [] };
  if (!changedFiles.includes('CHANGELOG.md')) throw new Error('Add the release notes to CHANGELOG.md in this PR.');
  for (const pkg of changed) {
    if (!semver.valid(pkg.version) || semver.prerelease(pkg.version)) {
      throw new Error(`${pkg.name}: stable releases require a stable semver version.`);
    }
    const old = previous[pkg.path];
    if (old && (old.name !== pkg.name || !semver.gt(pkg.version, old.version))) {
      throw new Error(`${pkg.name}: release version must increase from ${old.version}.`);
    }
    if (!changelog.includes(`${pkg.name}@${pkg.version}`)) {
      throw new Error(`CHANGELOG.md must include ${pkg.name}@${pkg.version}.`);
    }
  }
  return { sha, packages: changed.map(({ name, path, version }) => ({ name, path, version })) };
}

export async function requestJson(url, options = {}, fetchImpl = fetch) {
  const response = await fetchImpl(url, { ...options, signal: AbortSignal.timeout(30000) });
  if (response.status === 404 && (!options.method || options.method === 'GET')) return null;
  if (!response.ok) throw new Error(`Request failed (${response.status}): ${url}`);
  return response.json();
}

export async function checkRegistry(plan, packages, { retry = false, checkLatest = true, fetchImpl = fetch } = {}) {
  const planned = new Map(plan.packages.map(pkg => [pkg.name, pkg]));
  const unpublished = [];
  if (planned.size !== plan.packages.length) throw new Error('Duplicate packages in release plan.');
  for (const pkg of packages) {
    const target = planned.get(pkg.name);
    if (target && (target.version !== pkg.version || target.path !== pkg.path)) {
      throw new Error(`Release plan does not match the checked-out ${pkg.name} manifest.`);
    }
    const url = `${registry}/${encodeURIComponent(pkg.name)}`;
    const published = await requestJson(`${url}/${pkg.version}`, {}, fetchImpl);
    if (!target) {
      if (!published) throw new Error(`Unplanned unpublished package: ${pkg.name}@${pkg.version}.`);
      continue;
    }
    if (published && (!retry || published.gitHead !== plan.sha)) {
      throw new Error(`${pkg.name}@${pkg.version} is already published from another release. Prepare a new version.`);
    }
    if (!published) unpublished.push(pkg);
    if (checkLatest) {
      const latest = await requestJson(`${url}/latest`, {}, fetchImpl);
      if (latest && semver.gt(latest.version, pkg.version)) {
        throw new Error(`${pkg.name}: refusing to replace newer latest ${latest.version} with ${pkg.version}.`);
      }
    }
  }
  for (const name of planned.keys()) {
    if (!packages.some(pkg => pkg.name === name)) throw new Error(`Unknown release package: ${name}`);
  }
  return unpublished;
}

export async function github(path, options = {}, fetchImpl = fetch) {
  if (!process.env.GH_TOKEN) throw new Error('GH_TOKEN is required for the GitHub API.');
  return requestJson(
    `https://api.github.com/repos/${repository}/${path}`,
    {
      ...options,
      headers: {
        Authorization: `Bearer ${process.env.GH_TOKEN}`,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
    },
    fetchImpl,
  );
}

export async function checkTags(plan, api = github) {
  const missing = [];
  for (const pkg of plan.packages) {
    const tag = `${pkg.name}@${pkg.version}`;
    const ref = await api(`git/ref/tags/${encodeURIComponent(tag)}`);
    if (!ref) {
      missing.push(tag);
      continue;
    }
    let object = ref.object;
    for (let depth = 0; object.type === 'tag' && depth < 5; depth++) {
      const annotated = await api(`git/tags/${object.sha}`);
      if (!annotated) throw new Error(`Cannot resolve tag ${tag}.`);
      object = annotated.object;
    }
    if (object.type !== 'commit' || object.sha !== plan.sha) {
      throw new Error(`Tag ${tag} already points to a different commit. It will not be overwritten.`);
    }
  }
  return missing;
}

export async function createTags(plan, api = github) {
  // Preflight every tag before writing any, and never touch a branch ref.
  for (const tag of await checkTags(plan, api)) {
    // Lerna's change detection uses git describe without --tags, so releases
    // need annotated tag objects rather than refs directly to commits.
    const object = await api('git/tags', {
      method: 'POST',
      body: JSON.stringify({ tag, message: tag, object: plan.sha, type: 'commit' }),
    });
    await api('git/refs', { method: 'POST', body: JSON.stringify({ ref: `refs/tags/${tag}`, sha: object.sha }) });
    console.log(`Created ${tag}`);
  }
}

export async function createReleases(plan, api = github) {
  // Require verified tags so GitHub cannot implicitly create lightweight tags.
  const missing = await checkTags(plan, api);
  if (missing.length) throw new Error(`Create the package tags before GitHub Releases: ${missing.join(', ')}.`);
  for (const pkg of plan.packages) {
    const tag = `${pkg.name}@${pkg.version}`;
    const existing = await api(`releases/tags/${encodeURIComponent(tag)}`);
    if (existing) {
      if (existing.draft || existing.prerelease) throw new Error(`Existing GitHub Release for ${tag} is not stable.`);
      continue;
    }
    await api('releases', {
      method: 'POST',
      body: JSON.stringify({
        tag_name: tag,
        target_commitish: plan.sha,
        name: tag,
        body: `Release notes: [CHANGELOG.md](https://github.com/${repository}/blob/${plan.sha}/CHANGELOG.md).`,
        draft: false,
        prerelease: false,
      }),
    });
    console.log(`Created GitHub Release ${tag}`);
  }
}

export function loadPlan() {
  const plan = JSON.parse(process.env.RELEASE_PLAN || 'null');
  if (!plan || !Array.isArray(plan.packages) || plan.sha !== git('rev-parse', 'HEAD')) {
    throw new Error('Release plan must belong to the checked-out commit.');
  }
  return plan;
}

async function main() {
  const [command, argument] = process.argv.slice(2);
  if (command === 'prepare') {
    if (!['patch', 'minor', 'major'].includes(argument))
      throw new Error('Usage: yarn release:prepare patch|minor|major');
    const previous = new Map(readPackages().map(pkg => [pkg.name, pkg.version]));
    execFileSync('yarn', ['lerna', 'version', argument, '--no-git-tag-version', '--no-push', '--yes'], {
      stdio: 'inherit',
    });
    execFileSync('yarn', ['install'], { stdio: 'inherit' });
    console.log(
      'Add CHANGELOG.md notes for these versions, then commit the versions, dependency ranges, lockfile, and notes in your feature PR:',
    );
    for (const pkg of readPackages().filter(pkg => previous.get(pkg.name) !== pkg.version)) {
      console.log(`- \`${pkg.name}@${pkg.version}\``);
    }
    return;
  }
  if (command === 'plan') {
    const base = resolveBaseRef(process.env.BASE_REF);
    const packages = readPackages();
    const previous = {};
    for (const pkg of packages) {
      const exists = git('ls-tree', '--name-only', base, '--', pkg.path);
      if (exists) previous[pkg.path] = JSON.parse(git('show', `${base}:${pkg.path}`));
    }
    const files = git('diff', '--name-only', base, 'HEAD').split('\n');
    const plan = createPlan(packages, previous, files, readFileSync('CHANGELOG.md', 'utf8'), git('rev-parse', 'HEAD'), {
      skipRelease: process.env.SKIP_RELEASE === 'true',
      allowNoRelease: process.env.ALLOW_NO_RELEASE === 'true',
    });
    if (plan.packages.length)
      await checkRegistry(plan, packages, { retry: process.env.ALLOW_PUBLISHED_RETRY === 'true' });
    if (process.env.GITHUB_OUTPUT) {
      appendFileSync(
        process.env.GITHUB_OUTPUT,
        `has_release=${plan.packages.length > 0}\nrelease_plan=${JSON.stringify(plan)}\n`,
      );
    }
    console.log(JSON.stringify(plan, null, 2));
    return;
  }
  const plan = loadPlan();
  if (command === 'verify') {
    await checkRegistry(plan, readPackages(), { retry: true });
    await checkTags(plan);
  } else if (command === 'tag') {
    await createTags(plan);
  } else if (command === 'releases') {
    await createReleases(plan);
  } else {
    throw new Error('Usage: release.mjs prepare|plan|verify|tag|releases');
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
