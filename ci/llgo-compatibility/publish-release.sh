#!/usr/bin/env bash
# Release jobs can race each other and binary-size publishers on the same ref.
# Rebuild the index from the latest Pages snapshot after a rejected push.
set -euo pipefail

suite=$1
case "$suite" in
  compatibility|performance) ;;
  *) echo "unknown release suite" >&2; exit 2 ;;
esac
for attempt in 1 2 3 4; do
  pages_dir="$GITHUB_WORKSPACE/.ci/pages-$attempt"
  bash ci/llgo-size/prepare-pages-branch.sh \
    "$pages_dir" \
    "https://x-access-token:${PAGES_TOKEN}@github.com/${GITHUB_REPOSITORY}.git"
  if "ci/llgo-$suite/publish.sh" ".ci/bent-$suite" "$pages_dir" ci/llgo-size/site; then
    exit 0
  fi
  if [[ "$attempt" != 4 ]]; then
    echo "Retrying release publication from the latest Pages tip"
    sleep $((attempt * 2))
  fi
done
exit 1
