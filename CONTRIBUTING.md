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

4. Use Node.js 22.22.2 or later in the 22.x line, 24.15.0 or later in 24.x, or 26.x. Run `yarn install --immutable` at the repository root.
5. Run `yarn build` to select a workspace, or `PKG='*' yarn build` to build every package.
6. Run `PKG=magic-sdk yarn dev` to rebuild JavaScript bundles and declarations when sources change. Your application is responsible for reloading the generated files.

See [the build guide](BUILD_SYSTEM.md) for caching, generated files and package-specific behavior.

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
| `dev` | `PKG=$PACKAGE_TARGET yarn dev` | Watch the selected SDK package and its workspace dependencies. Wallet Kit uses a separate Rollup build. |
| `build` | `PKG=$PACKAGE_TARGET yarn build` | Build the specified package for production, or interactively select a package if `$PKG` is omitted. |
| `test:build` | `yarn test:build` | After a full build, verify the package entrypoints and esbuild watch behavior. |
| `clean` | `PKG=$PACKAGE_TARGET yarn clean` | Run cleaning scripts for the specified package, or interactively select a package if `$PKG` is omitted. Available flags: (`--cache`, `--test-artifacts`, `--deps`) |
| `lint` | `PKG=$PACKAGE_TARGET yarn lint` | Run the linter for the specified package, or interactively select a package if `$PKG` is omitted. |
| `test` | `PKG=$PACKAGE_TARGET yarn test` | Run tests for the specified package, or interactively select a package if `$PKG` is omitted. |

## Opening a Pull Request

1. Open a pull request from your fork/branch to the upstream `master` branch of _this_ repository.
2. Add a label for the [semver](https://semver.org/) update corresponding to your changes: `patch`, `minor`, or `major`.
3. A maintainer will review your code changes and offer feedback or suggestions if necessary. Once your changes are approved, a maintainer will merge the pull request for you and publish a release.

## Cutting a release

Every release-eligible merge to `master` starts a Publish run. Runs wait in the production queue for approval. Each run combines the triggering commit with the latest published versions, builds the packages and publishes to npm. The workflow updates one bookkeeping PR from `release/sdk-versions`. You can leave it open across multiple releases.

Review the bookkeeping PR when it is ready and keep `Sync SDK versions [skip-release]` as its merge title. Merging it updates the versions and changelogs on `master` without publishing again. If a release fails, compare the draft PR, npm and GitHub releases before retrying.

The bookkeeping PR uses a GitHub App installed on this repository with Contents and Pull requests write access. Configure `RELEASE_APP_CLIENT_ID` as a variable and `RELEASE_APP_PRIVATE_KEY` as a secret in the production environment.

### npm trusted publishing

Lerna 10 requests a short-lived npm credential for each package using the GitHub Actions OIDC identity. The canary and production jobs use different [npm trusted publishers](https://docs.npmjs.com/trusted-publishers/). Configure each environment separately.

| Workflow filename | GitHub environment | Trigger |
| --- | --- | --- |
| `publish.yml` | `production` | Release-eligible merge to master |
| `canary.yml` | `canary` | Trusted pull request |

1. Protect both environments with required reviewers. Restrict production to `master`. Review the exact PR revision before approving canary publication, since its code can publish packages.
2. For every public workspace listed by `yarn lerna list`, register the GitHub Actions publisher for `magiclabs/magic-js` in npm using the filename and environment above. Allow direct publishing (`npm publish`) for each. Stage-only access would require manual npm approval for every publish.
3. Set the environment variable `NPM_TRUSTED_PUBLISHING` to `true` in GitHub Actions after all packages are registered for that environment. This removes the long-lived token from that job. Verify a successful publish without it, starting with canary.
4. After verifying both environments, retire the repository's access to the legacy `NPM_TOKEN` secret. For new packages, establish the initial npm release and configure both publishers before relying on CI.

Until an environment switches over, its publish step still receives `NPM_TOKEN` as a fallback. npm [targets February 28, 2027](https://github.blog/changelog/2026-12-14-npm-ending-bypass-2fa-direct-publishing-feb-28-2027-whats-next-ga/) to end direct publishing with bypass-2FA tokens.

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

