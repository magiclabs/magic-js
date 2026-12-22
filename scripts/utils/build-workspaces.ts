import execa from 'execa';
import { handleError } from './handle-script-error';

// Nx expands the dependency graph and orders producers before their consumers.
// Keep this bounded since each package also runs esbuild and tsc concurrently.
export async function buildWorkspaces(projects: string[]) {
  await execa('nx', ['run-many', '-t', 'sdk-build', `--projects=${projects.join(',')}`], {
    stdio: 'inherit',
  }).catch(handleError('Failed to build SDK workspaces.'));
}
