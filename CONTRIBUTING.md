# Contributing

When contributing to this repository, please first discuss the change you wish to make via an **issue**. This can be a feature request or a bug report. After a maintainer has triaged your issue, you are welcome to collaborate on a pull request. If your change is small or uncomplicated, you are welcome to open an issue and pull request simultaneously.

Please note we have a **code of conduct**, please follow it in all your interactions with the project.

## Setting up for local development

1. Fork this repository.
2. Clone your fork.
3. Create a new branch in your local repository with the following pattern:

- For bug fixes: `bug/[package_name]/[issue_number]/[descriptive_bug_name]`
- For features: `feature/[package_name]/[issue_number]/[descriptive_feature_name]`
- For chores/the rest: `chore/[package_name]/[descriptive_chore_name]`

4. Install & hoist dependencies with Yarn + Lerna: `yarn install`
5. Add `./node_modules/.bin` to your system's [`PATH`](https://en.wikipedia.org/wiki/PATH_(variable)), if it's not already listed.
6. Start building for development: `yarn build`

> Note: There is no hot-reloading development script for now (which sucks, I know). Recently, the build system in Magic JS SDK changed to use a bundler as opposed to delivering TSC-transpiled files. This has complicated the matter of serving a development-specific flow. We will revisit this problem in the future.

### ESLint + VS Code (Optional)

To ensure ESLint is able to properly lint source files in your VS Code development environment, add the following configuration to your `.vscode/settings.json` file:

```json
{
  "eslint.workingDirectories": [
    { "directory" : "./packages/@magic-ext/oauth", "changeProcessCWD": true },
    { "directory" : "./packages/@magic-ext/...", "changeProcessCWD": true },
    { "directory" : "./packages/@magic-sdk/commons", "changeProcessCWD": true },
    { "directory" : "./packages/@magic-sdk/provider", "changeProcessCWD": true },
    { "directory" : "./packages/@magic-sdk/...", "changeProcessCWD": true },
    { "directory" : "./packages/magic-sdk", "changeProcessCWD": true },
  ],
}
```

### Development scripts

> Note: all development scripts are designed to be executed from the **repository root!**

| NPM Script | Usage | Description |
| ---------- | ----- | ----------- |
| `wsrun` | `PKG=$PACKAGE_TARGET yarn wsrun` | Execute arbitrary scripts via `wsrun` for the specified package, or interactively select a package if `$PKG` is omitted. |
| `wsrun:all` | `yarn wsrun` | Execute arbitrary scripts via `wsrun` for all packages in the monorepo (same as `PKG=* yarn wsrun ...`). |
| `dev` | `PKG=$PACKAGE_TARGET yarn dev` | Build the specified package with a hot-reloading dev server, or interactively select a package if `$PKG` is omitted. |
| `build` | `PKG=$PACKAGE_TARGET yarn build` | Build the specified package for production, or interactively select a package if `$PKG` is omitted. |
| `clean` | `PKG=$PACKAGE_TARGET yarn clean` | Run cleaning scripts for the specified package, or interactively select a package if `$PKG` is omitted. Available flags: (`--cache`, `--test-artifacts`, `--deps`) |
| `lint` | `PKG=$PACKAGE_TARGET yarn lint` | Run the linter for the specified package, or interactively select a package if `$PKG` is omitted. |
| `test` | `PKG=$PACKAGE_TARGET yarn test` | Run tests for the specified package, or interactively select a package if `$PKG` is omitted. |

## Opening a Pull Request

1. Open a pull request from your fork/branch to the upstream `master` branch of _this_ repository.
2. Add one [semver](https://semver.org/) label: `patch`, `minor`, or `major`. Use `skip-release` for changes that do not need a package release. Labels describe the intended release type; stable and canary releases both use the versions committed in the PR.
3. For a package release, include the version updates and changelog described below in the same PR as your code changes. To merge package changes without publishing, use `skip-release` and leave public package versions unchanged.
4. A maintainer reviews and merges the PR. The existing `production` environment approval gates npm publishing after merge.

## Cutting a release

To defer publishing, add the **`skip-release`** label and leave public package versions unchanged. You do not need to run `yarn release:prepare` or add release notes for that PR. Validation and tests still run, but no canary or stable packages are published. Applying or removing the label reruns release validation and the canary workflow. Other label changes do not restart or cancel canary publication. If you already prepared a release, revert its version bumps and associated dependency/lockfile changes before using `skip-release`.

Unchanged package versions also tell the merge queue and post-merge workflow to skip publication, without relying on a PR label being present in a push event. Skipped code remains on `master` and can ship in a later release. If a merge-queue batch includes a versioned release, its combined changes must satisfy the normal release checks; otherwise merge the skipped PR separately and update the release PR.

Stable releases use a single PR containing code, package versions, internal dependency ranges, `yarn.lock`, and release notes. Using Node 22 or later, run from the repository root:

```sh
yarn release:prepare minor # or patch / major
```

This uses Lerna's existing independent versioning to bump changed workspaces and their dependents, then updates internal dependencies and the lockfile. It does not commit, tag, push, or publish. Add a new section to the root `CHANGELOG.md` describing the changes and listing every `package-name@version` printed by the command. Commit those changes in your feature PR.

The release validation check requires increasing stable versions, matching dependency ranges, and changelog entries. It also checks that the versions are available on npm. If another release merges first, update your branch and resolve the versions, dependency ranges, lockfile, and changelog against the new base before merging. Documentation-only and workflow-only PRs can omit version changes and will not publish.

After merge, the publish workflow builds the committed versions, waits for the existing `production` environment approval, publishes unpublished versions with Lerna's `from-package` mode, and creates annotated package tags at the source commit through the GitHub API. Annotated tags are required for Lerna to detect the last release. It then creates a GitHub Release for each package, linking to the committed changelog. It never creates a release commit or pushes to `master`. The PR/merge-queue canary workflow appends a unique `-canary.<PR-or-merge>.<run>.<attempt>` suffix to the committed release versions before building. It publishes those builds and matching manifests under npm's `canary` tag, without another semver bump. Only packages in the release plan are published, with matching canary dependency versions. The workflow updates its canary installation instructions in the PR description after publishing. Finish or retry the pending release before merging another release PR; GitHub Actions retains only one pending publish job in the concurrency group.

If publishing, tagging, or GitHub Release creation fails partway through, rerun the failed workflow on the same commit. Already-published versions are accepted only when their npm `gitHead` matches that commit; existing tags must also resolve to it. Existing stable GitHub Release entries are kept, and retries create only missing entries. A retry refuses to replace a newer npm `latest` version. Tag conflicts and versions published from another commit require investigation rather than overwriting them.

---

## Contributor Covenant Code of Conduct

### Our Pledge

We as members, contributors, and leaders pledge to make participation in our
community a harassment-free experience for everyone, regardless of age, body
size, visible or invisible disability, ethnicity, sex characteristics, gender
identity and expression, level of experience, education, socio-economic status,
nationality, personal appearance, race, religion, or sexual identity
and orientation.

We pledge to act and interact in ways that contribute to an open, welcoming,
diverse, inclusive, and healthy community.

### Our Standards

Examples of behavior that contributes to a positive environment for our
community include:

- Demonstrating empathy and kindness toward other people
- Being respectful of differing opinions, viewpoints, and experiences
- Giving and gracefully accepting constructive feedback
- Accepting responsibility and apologizing to those affected by our mistakes, and learning from the experience
- Focusing on what is best not just for us as individuals, but for the overall community

Examples of unacceptable behavior include:

- The use of sexualized language or imagery, and sexual attention or advances of any kind
- Trolling, insulting or derogatory comments, and personal or political attacks
- Public or private harassment
- Publishing others' private information, such as a physical or email address, without their explicit permission
- Other conduct which could reasonably be considered inappropriate in a professional setting

### Enforcement Responsibilities

Community leaders are responsible for clarifying and enforcing our standards of
acceptable behavior and will take appropriate and fair corrective action in
response to any behavior that they deem inappropriate, threatening, offensive,
or harmful.

Community leaders have the right and responsibility to remove, edit, or reject
comments, commits, code, wiki edits, issues, and other contributions that are
not aligned to this Code of Conduct, and will communicate reasons for moderation
decisions when appropriate.

### Scope

This Code of Conduct applies within all community spaces, and also applies when
an individual is officially representing the community in public spaces.
Examples of representing our community include using an official e-mail address,
posting via an official social media account, or acting as an appointed
representative at an online or offline event.

### Enforcement

Instances of abusive, harassing, or otherwise unacceptable behavior may be
reported to the community leaders responsible for enforcement at [support@magic.link](mailto:support@magic.link).
All complaints will be reviewed and investigated promptly and fairly.

All community leaders are obligated to respect the privacy and security of the
reporter of any incident.

### Enforcement Guidelines

Community leaders will follow these Community Impact Guidelines in determining
the consequences for any action they deem in violation of this Code of Conduct:

#### 1. Correction

**Community Impact**: Use of inappropriate language or other behavior deemed
unprofessional or unwelcome in the community.

**Consequence**: A private, written warning from community leaders, providing
clarity around the nature of the violation and an explanation of why the
behavior was inappropriate. A public apology may be requested.

#### 2. Warning

**Community Impact**: A violation through a single incident or series
of actions.

**Consequence**: A warning with consequences for continued behavior. No
interaction with the people involved, including unsolicited interaction with
those enforcing the Code of Conduct, for a specified period of time. This
includes avoiding interactions in community spaces as well as external channels
like social media. Violating these terms may lead to a temporary or
permanent ban.

#### 3. Temporary Ban

**Community Impact**: A serious violation of community standards, including
sustained inappropriate behavior.

**Consequence**: A temporary ban from any sort of interaction or public
communication with the community for a specified period of time. No public or
private interaction with the people involved, including unsolicited interaction
with those enforcing the Code of Conduct, is allowed during this period.
Violating these terms may lead to a permanent ban.

#### 4. Permanent Ban

**Community Impact**: Demonstrating a pattern of violation of community
standards, including sustained inappropriate behavior,  harassment of an
individual, or aggression toward or disparagement of classes of individuals.

**Consequence**: A permanent ban from any sort of public interaction within
the community.

### Attribution

This Code of Conduct is adapted from the [Contributor Covenant](https://www.contributor-covenant.org),
version 2.0, available at
https://www.contributor-covenant.org/version/2/0/code_of_conduct.html.

Community Impact Guidelines were inspired by [Mozilla's code of conduct
enforcement ladder](https://github.com/mozilla/diversity).

For answers to common questions about this code of conduct, see the FAQ at
https://www.contributor-covenant.org/faq. Translations are available at
https://www.contributor-covenant.org/translations.

