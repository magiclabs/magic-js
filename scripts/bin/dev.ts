import execa from 'execa';
import { resolve } from 'node:path';
import { buildWorkspaces } from '../utils/build-workspaces';
import { printEnvironment } from '../utils/environment';
import { handleError } from '../utils/handle-script-error';
import { runAsyncProcess } from '../utils/run-async-process';
import { getWatchWorkspaces, promptForPackage } from '../utils/workspace-helpers';

async function main() {
  const selection = await promptForPackage({ allowAll: false });
  const { dependencies, workspaces } = await getWatchWorkspaces(selection);
  printEnvironment();
  if (dependencies.length) await buildWorkspaces(dependencies);

  const script = resolve('scripts/bin/wsrun/build-package.ts');
  const watchers = workspaces.map(({ name, location }) => {
    console.log(`Watching ${name}`);
    return execa(process.execPath, ['--import', 'tsx', script], {
      cwd: location,
      stdio: 'inherit',
      env: { DEV_SERVER: 'true' },
    });
  });
  let stopping = false;
  const stop = () => {
    stopping = true;
    watchers.forEach(child => child.kill());
  };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
  try {
    await Promise.all(watchers);
  } catch (error) {
    if (!stopping) throw error;
  } finally {
    stop();
  }
}

runAsyncProcess(() => main().catch(handleError('Failed to watch SDK workspaces.')));
