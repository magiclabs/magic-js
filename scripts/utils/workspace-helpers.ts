import execa from 'execa';
import { prompt } from 'enquirer';
import isCI from 'is-ci';

export interface YarnWorkspace {
  location: string;
  name: string;
  workspaceDependencies: string[];
}

/**
 * Returns metadata for the workspaces in this repository.
 */
export async function getAllWorkspaces(): Promise<YarnWorkspace[]> {
  const subprocess = await execa('yarn', ['workspaces', 'list', '--json', '--verbose']);
  const workspaces = subprocess.stdout
    .split('\n')
    .map(json => JSON.parse(json))
    .filter(i => i.name !== 'magic-sdk-monorepo');

  return workspaces;
}

/**
 * Prompts for a package query and returns the result. If the user has already
 * been prompted for a package query, the saved query is returned (attached also
 * to `process.env.PKG`).
 */
export async function promptForPackage(options: { allowAll?: boolean } = {}) {
  if (process.env.PKG) return process.env.PKG;
  if (isCI) return '*';
  const { allowAll = true } = options;

  const packages = (await getAllWorkspaces()).map(i => i.name);

  const extPkgs = packages.filter(i => i.includes('@magic-ext'));
  const sdkPkgs = packages
    .filter(i => i.includes('@magic-sdk') || i === 'magic-sdk')
    // sort `magic-sdk` first
    .sort(i => (i.startsWith('@') ? 0 : -1));

  const sep = { role: 'separator' };

  const { pkg } = await prompt<any>({
    type: 'autocomplete',
    name: 'pkg',
    message: 'Select a workspace:',
    choices: [allowAll && { name: 'all', value: '*' }, allowAll && sep, ...sdkPkgs, sep, ...extPkgs, sep].filter(
      Boolean,
    ),
    initial: allowAll ? '*' : 'magic-sdk',
  } as any);

  process.env.PKG = pkg;

  return pkg;
}

// Watch the selected workspaces and their transitive dependencies once each.
export async function getWatchWorkspaces(selection: string) {
  const all = await getAllWorkspaces();
  const names = selection.split(',');
  const selected = all.filter(ws => names.includes('*') || names.includes(ws.name));
  if (!selected.length) throw new Error(`No workspace matching ${selection}`);

  const byLocation = new Map(all.map(ws => [ws.location, ws]));
  const watched = new Set(selected);
  const dependencies = new Set<string>();
  // Set iteration includes workspaces added while visiting their dependents.
  for (const ws of watched) {
    for (const location of ws.workspaceDependencies) {
      const dependency = byLocation.get(location);
      if (!dependency) throw new Error(`Unknown workspace dependency: ${location}`);
      dependencies.add(dependency.name);
      watched.add(dependency);
    }
  }
  return { dependencies: [...dependencies], workspaces: [...watched] };
}
