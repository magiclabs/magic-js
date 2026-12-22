### 📦 Pull Request

[Provide a general summary of the pull request here.]

### ✅ Fixed Issues

- [List any fixed issues here like: Fixes #XXXX]

### 🚨 Test instructions

[Describe any additional context required to test the PR/feature/bug fix.]

### ⚠️ Release preparation

For package changes that should publish, run `yarn release:prepare patch|minor|major` and include the resulting versions, dependency ranges, `yarn.lock`, and root `CHANGELOG.md` notes in this PR. Stable releases publish those committed versions. See [CONTRIBUTING.md](../CONTRIBUTING.md#cutting-a-release).

To merge without publishing, apply `skip-release` and leave public package versions unchanged. No release preparation command or changelog entry is required. Tests still run; canary and stable publishing are skipped.

Add exactly one [semver](https://semver.org/) label to describe the intended release type. Both stable and canary versions come from the committed manifests:

- `patch`: Bug Fix?
- `minor`: New Feature?
- `major`: Breaking Change?
- `skip-release`: It's unnecessary to publish this change.
