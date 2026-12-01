#!/usr/bin/env bash
# District pages are built only if the prerender crawl finds a link to each, and a missed one doesn't fail the build.
set -euo pipefail
export LC_ALL=C
diff <(cd build/districts && ls -d */ | tr -d / | sort) <(jq -r 'keys[] | ascii_downcase | gsub(" "; "-")' ../seeds/candidates.json | sort)
