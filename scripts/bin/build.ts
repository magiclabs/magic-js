import { buildWorkspaces } from '../utils/build-workspaces';
import { printEnvironment } from '../utils/environment';
import { runAsyncProcess } from '../utils/run-async-process';
import { promptForPackage } from '../utils/workspace-helpers';

async function main() {
  const selection = await promptForPackage();
  printEnvironment();
  await buildWorkspaces(selection.split(','));
}

runAsyncProcess(main);
