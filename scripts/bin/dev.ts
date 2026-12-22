import execa from 'execa';
import { resolve } from 'node:path';
import { buildWorkspaces } from '../utils/build-workspaces';
import { printEnvironment } from '../utils/environment';
import { handleError } from '../utils/handle-script-error';
import { runAsyncProcess } from '../utils/run-async-process';
import { getAllWorkspaces, promptForPackage } from '../utils/workspace-helpers';

async function main() {
  const selection = await promptForPackage({ allowAll: false });
  const names = selection.split(',');
  const all = await getAllWorkspaces();
  const selected = all.filter(ws => names.includes('*') || names.includes(ws.name));
  if (!selected.length) throw new Error(`No workspace matching ${selection}`);

  // Nx builds prerequisites transitively so declarations exist before watch starts.
  printEnvironment();
  const required = new Set(selected.flatMap(ws => ws.workspaceDependencies));
  const dependencies = all.filter(ws => required.has(ws.location)).map(ws => ws.name);
  if (dependencies.length) await buildWorkspaces(dependencies);

  // Yarn follows dependencies once per workspace. Long-lived watchers need one slot each.
  const from = selected.flatMap(ws => ['--from', ws.name]);
  const script = resolve('scripts/bin/wsrun/build-package.ts');
  // Signal the entire Yarn process group, including the custom wallet build.
  const detached = process.platform !== 'win32';
  const watch = execa(
    'yarn',
    ['workspaces', 'foreach', '-Rpiv', '-j', String(all.length), ...from, 'exec', 'node', '--import', 'tsx', script],
    { detached, stdio: 'inherit', env: { DEV_SERVER: 'true' } },
  );
  let stopping = false;
  const stop = () => {
    stopping = true;
    if (detached && watch.pid) process.kill(-watch.pid, 'SIGTERM');
    else watch.kill();
  };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  await watch.catch(error => {
    if (!stopping) throw error;
  });
}

runAsyncProcess(() => main().catch(handleError('Failed to watch SDK workspaces.')));
