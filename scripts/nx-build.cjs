const { posix: path } = require('node:path');

// Give each SDK workspace the same target without changing publishable manifests.
exports.createNodes = [
  'packages/**/package.json',
  files =>
    files.map(file => {
      const root = path.dirname(file);
      const script = path.relative(root, 'scripts/bin/wsrun/build-package.ts');
      const target = { executor: 'nx:run-commands', options: { cwd: root, command: `node --import tsx "${script}"` } };
      return [file, { projects: { [root]: { targets: { 'sdk-build': target } } } }];
    }),
];
