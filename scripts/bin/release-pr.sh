#!/usr/bin/env bash
# Split Auto's shipit into explicit steps so it never pushes the base branch.
set -euo pipefail

branch="release/sdk-${GITHUB_RUN_ID}"
title="chore: sync SDK versions and changelogs [skip-release]"

# Production approvals can arrive out of order. Never publish from a stale
# checkout or calculate versions on top of a still-unmerged release.
remote=$(git ls-remote --exit-code origin refs/heads/master)
if [[ ${remote%%[[:space:]]*} != "$GITHUB_SHA" ]]; then
  echo "master has advanced. Use the latest Publish run." >&2
  exit 1
fi
pending=$(gh pr list --base master --state open --limit 100 --json headRefName,url \
  --jq '.[] | select(.headRefName | startswith("release/sdk-")) | .url')
if [[ -n "$pending" ]]; then
  echo "Resolve the pending release before publishing: $pending" >&2
  exit 1
fi

# Use skip-release on both commits and the PR title for rebase and squash
# merges. Auto's default [skip ci] would leave required checks pending.
git config user.name 'Magic Labs'
git config user.email 'team@magic.link'
GH_TOKEN="$GITHUB_TOKEN" yarn auto changelog --message 'Update changelogs [skip-release]'
yarn lerna version "$BUMP" --no-push --no-commit-hooks --yes --message "$title"
if [[ -z $(git tag --points-at HEAD) ]]; then
  echo "No package versions were tagged. Refusing to publish." >&2
  exit 1
fi

git push origin "HEAD:refs/heads/$branch"
url=$(gh pr create --draft --base master --head "$branch" --title "$title" \
  --body "Sync SDK versions and changelogs for $GITHUB_SHA. Keep [skip-release] in the merge commit. Merge only after publishing succeeds.")
echo "url=$url" >> "$GITHUB_OUTPUT"
