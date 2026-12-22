import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, readFileSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const run = (cmd, ...args) => execFileSync(cmd, args, { encoding: 'utf8' }).trim();
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');

const workspaces = run('yarn', 'workspaces', 'list', '--verbose', '--json')
  .split('\n')
  .map(JSON.parse)
  .filter(ws => ws.location !== '.');

// The checkout can be shallow. No base commit or diff is needed.
const shared = run(
  'git',
  'ls-tree',
  'HEAD',
  '--',
  'scripts',
  '.github/actions/build',
  '.yarn',
  '.yarnrc.yml',
  'package.json',
  'yarn.lock',
  'tsconfig.settings.json',
  'lerna.json',
  'nx.json',
);
const versions = ['magic-sdk', '@magic-sdk/react-native-bare', '@magic-sdk/react-native-expo'].map(
  name => JSON.parse(readFileSync(`packages/${name}/package.json`, 'utf8')).version,
);
const common = hash([process.version, process.platform, process.arch, shared, versions]);

const keys = new Map();
function key(location) {
  if (!keys.has(location)) {
    const { workspaceDependencies } = workspaces.find(ws => ws.location === location);
    const tree = run('git', 'rev-parse', `HEAD:${location}`);
    keys.set(location, hash([common, location, tree, workspaceDependencies.map(key)]));
  }
  return keys.get(location);
}

function checksum(dir) {
  const files = readdirSync(dir, { recursive: true, withFileTypes: true }).filter(file => file.isFile());
  if (!files.length) throw new Error(`No build outputs in ${dir}`);
  const digest = createHash('sha256');
  for (const file of files.map(f => relative(dir, join(f.parentPath, f.name))).sort()) {
    digest
      .update(file)
      .update('\0')
      .update(
        createHash('sha256')
          .update(readFileSync(join(dir, file)))
          .digest(),
      );
  }
  return digest.digest('hex');
}

const cache = join(process.env.RUNNER_TEMP, 'sdk-dist');
const previous = cache + '-previous';
if (existsSync(cache)) renameSync(cache, previous);
const missing = [];
for (const ws of workspaces) {
  const source = join(previous, key(ws.location));
  let valid = false;
  try {
    valid = checksum(source) === readFileSync(source + '.sha256', 'utf8');
  } catch {
    // Missing or incomplete cache entries should trigger a rebuild.
  }
  if (valid) cpSync(source, join(ws.location, 'dist'), { recursive: true });
  else missing.push(ws.name);
}

console.log(`Building ${missing.length} of ${workspaces.length} packages`, missing);
if (missing.length) {
  // Restored dependencies are already available. Nx orders only the missing tasks.
  execFileSync(
    'yarn',
    ['nx', 'run-many', '-t', 'sdk-build', `--projects=${missing.join(',')}`, '--excludeTaskDependencies'],
    {
      stdio: 'inherit',
    },
  );
}

if (process.env.GITHUB_EVENT_NAME === 'push' && process.env.GITHUB_REF === 'refs/heads/master') {
  for (const ws of workspaces) {
    const dest = join(cache, key(ws.location));
    cpSync(join(ws.location, 'dist'), dest, { recursive: true });
    writeFileSync(dest + '.sha256', checksum(dest));
  }
}
