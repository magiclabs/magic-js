import { execFileSync } from 'node:child_process';
import { appendFileSync, copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import semver from 'semver';
import { checkRegistry, github, loadPlan, readPackages } from './release.mjs';

const marker = '<!-- GITHUB_RELEASE PR BODY: canary-version -->';

export function prepareCanary(plan, packages, identifier) {
  if (!/^canary\.(?:[1-9]\d*|merge)\.[1-9]\d*\.[1-9]\d*$/.test(identifier)) {
    throw new Error('Canary identifier must include PR number (or merge), run ID, and attempt.');
  }
  const versions = new Map();
  for (const target of plan.packages) {
    const pkg = packages.find(pkg => pkg.name === target.name);
    if (!pkg || pkg.path !== target.path || pkg.version !== target.version || versions.has(pkg.name)) {
      throw new Error('Canary plan does not match the committed package manifests.');
    }
    if (!semver.valid(pkg.version) || semver.prerelease(pkg.version)) {
      throw new Error('Canaries require committed stable versions.');
    }
    // Append a prerelease identifier; never increment the committed release version.
    versions.set(pkg.name, `${pkg.version}-${identifier}`);
  }
  const updated = structuredClone(packages);
  for (const pkg of updated) {
    if (versions.has(pkg.name)) {
      pkg.version = versions.get(pkg.name);
      pkg.gitHead = plan.sha;
    }
    for (const field of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
      for (const name of Object.keys(pkg[field] || {})) {
        if (versions.has(name)) pkg[field][name] = versions.get(name);
      }
    }
  }
  return {
    packages: updated,
    plan: { ...plan, packages: plan.packages.map(pkg => ({ ...pkg, version: versions.get(pkg.name) })) },
  };
}

export async function publishCanary(plan, packages, { fetchImpl = fetch, execImpl = execFileSync } = {}) {
  for (const target of plan.packages) {
    if (!semver.valid(target.version) || semver.prerelease(target.version)?.[0] !== 'canary') {
      throw new Error('Canary publishing refuses stable versions.');
    }
    if (packages.find(pkg => pkg.name === target.name)?.gitHead !== plan.sha) {
      throw new Error('Canary manifests must record the source commit.');
    }
  }
  // Verify every version before publishing any package. Retries skip versions from this commit.
  const pending = await checkRegistry(plan, packages, { retry: true, checkLatest: false, fetchImpl });
  const byName = new Map(pending.map(pkg => [pkg.name, pkg]));
  const visited = new Set();
  const ordered = [];
  function visit(pkg) {
    if (visited.has(pkg.name)) return;
    visited.add(pkg.name);
    for (const name of Object.keys({ ...pkg.dependencies, ...pkg.optionalDependencies })) {
      if (byName.has(name)) visit(byName.get(name));
    }
    ordered.push(pkg);
  }
  pending.forEach(visit);
  for (const pkg of ordered) {
    // npm can publish the prepared build without committing temporary manifests or moving Git refs.
    await execImpl('npm', ['publish', resolve(dirname(pkg.path)), '--tag', 'canary', '--ignore-scripts'], {
      stdio: 'inherit',
    });
  }
}

export function canaryNotes(plan) {
  const commands = plan.packages.map(pkg => `npm install ${pkg.name}@${pkg.version}`).join('\n');
  return `${marker}\n<details>\n<summary>📦 Published PR as canary versions</summary>\n\n\`\`\`sh\n${commands}\n\`\`\`\n</details>\n${marker}`;
}

export async function reportCanary(plan, prNumber, headSha, api = github) {
  if (!/^[1-9]\d*$/.test(prNumber) || !/^[a-f0-9]{40}$/.test(headSha)) {
    throw new Error('A PR number and head commit are required to report canary versions.');
  }
  const pr = await api(`pulls/${prNumber}`);
  if (!pr) throw new Error('Cannot read the canary PR.');
  if (pr.head.sha !== headSha) {
    console.log('The PR has newer commits; leaving its canary versions unchanged.');
    return;
  }
  const body = pr.body || '';
  const block = canaryNotes(plan);
  const existing = new RegExp(`${marker}[\\s\\S]*?${marker}`);
  const updated = existing.test(body) ? body.replace(existing, () => block) : `${body.trimEnd()}\n\n${block}\n`;
  await api(`pulls/${prNumber}`, { method: 'PATCH', body: JSON.stringify({ body: updated }) });
}

async function main() {
  const plan = loadPlan();
  const command = process.argv[2];
  if (command === 'prepare') {
    const prepared = prepareCanary(plan, readPackages(), process.env.CANARY_ID);
    for (const { path, ...pkg } of prepared.packages) {
      writeFileSync(path, `${JSON.stringify(pkg, null, 2)}\n`);
    }
    if (process.env.GITHUB_OUTPUT) {
      appendFileSync(process.env.GITHUB_OUTPUT, `release_plan=${JSON.stringify(prepared.plan)}\n`);
    }
    console.log(JSON.stringify(prepared.plan, null, 2));
  } else if (command === 'publish') {
    // Preserve Lerna's root-license fallback when packing packages with npm.
    for (const pkg of plan.packages) {
      const license = resolve(dirname(pkg.path), 'LICENSE');
      if (!existsSync(license)) copyFileSync('LICENSE', license);
    }
    await publishCanary(plan, readPackages());
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, canaryNotes(plan));
  } else if (command === 'report') {
    await reportCanary(plan, process.env.PR_NUMBER, process.env.PR_HEAD_SHA);
  } else {
    throw new Error('Usage: canary.mjs prepare|publish|report');
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
