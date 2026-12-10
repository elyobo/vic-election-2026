#!/usr/bin/env bash
# Crawl, build and publish the site from this machine: snapshots to the data branch, the site to gh-pages.
set -euo pipefail
cd "$(dirname "$0")"
remote=${PUBLISH_REMOTE:-origin}
step() { echo "== $1 (${SECONDS}s)"; }

step "Checking out"
git fetch -q "$remote"
git diff --quiet HEAD || { echo "Uncommitted changes to tracked files; commit or stash them." >&2; exit 1; }
[ "$(git rev-parse HEAD)" = "$(git rev-parse "$remote/main")" ] || { echo "HEAD isn't $remote/main." >&2; exit 1; }
if [ "$(git -C data rev-parse --show-toplevel 2>/dev/null)" != "$(pwd -P)/data" ] ||
  [ "$(git -C data branch --show-current)" != data ]; then
  echo "data/ must be a worktree of the data branch. Once: mv data data.old (if it exists); git worktree add data data" >&2
  exit 1
fi
[ -z "$(git -C data status --porcelain)" ] || { echo "data/ has uncommitted changes; commit or discard them." >&2; exit 1; }
git -C data reset -q --hard "$remote/data"

step "Testing"
bun test

[ evidence/node_modules/.package-lock.json -nt evidence/package-lock.json ] || { step "Installing Evidence"; (cd evidence && npm ci); }

step "Crawling"
crawl=0
bun extract.ts --all || crawl=$?

# Every CSV written passed its checks, so keep them whatever the exit code. The CSVs are the full state, so the
# commit goes on top of whatever CI last pushed.
step "Committing snapshots"
git fetch -q "$remote" data
git -C data add -A
tree=$(git -C data write-tree)
if [ "$tree" != "$(git rev-parse "$remote/data^{tree}")" ]; then
  # A declared district's snapshot has no time, so with every district declared there's none.
  at=$(cd data && awk -F, 'FNR == 2 { print $2 }' *.csv | sort | tail -1)
  message="Results as at $at"
  [ -n "$at" ] || message="All districts declared"
  commit=$(git -C data commit-tree "$tree" -p "$remote/data" -m "$message")
  git push -q "$remote" "$commit:refs/heads/data"
  git -C data reset -q --soft "$commit"
fi

# 3: some pages failed and kept any snapshot, so publish and exit 3 afterwards. Anything else leaves the site as is.
[ "$crawl" = 0 ] || [ "$crawl" = 3 ] || { echo "Crawl exited $crawl; not publishing." >&2; exit "$crawl"; }

step "Building"
# evidence build adds to build/ without clearing it, so old builds' files would pile up in the site.
rm -rf evidence/build
(cd evidence && npm run sources && npm run build)

step "Publishing"
touch evidence/build/.nojekyll
d=$(mktemp -d) || exit 1
trap 'rm -rf "$d"' EXIT
GIT_INDEX_FILE="$d/index" git -C evidence/build --work-tree=. add -Af .
tree=$(GIT_INDEX_FILE="$d/index" git write-tree)
commit=$(git commit-tree "$tree" -m "Site as at $(git rev-parse --short HEAD), $(date -u +%FT%TZ)")
# Alone, the orphan shares no history with the remote, so git would send every file. The same tree on top of the last
# site, pushed with it, makes git send only what changed; that branch is then deleted so the old site can be collected.
if base=$(git rev-parse -q --verify "$remote/gh-pages"); then
  git push -qf --atomic "$remote" "$(git commit-tree "$tree" -p "$base" -m "Delta for $commit"):refs/heads/gh-pages-delta" \
    "$commit:refs/heads/gh-pages"
  git push -q "$remote" :refs/heads/gh-pages-delta
else
  git push -qf "$remote" "$commit:refs/heads/gh-pages"
fi

step "Done"
if [ "$crawl" = 3 ]; then
  echo "Some pages failed and kept any snapshot; see the crawl log and failed/." >&2
fi
exit "$crawl"
