#!/usr/bin/env bash
# Resolve a moving branch or tag once for all requested suites.
set -euo pipefail

case "$LLGO_BRANCH" in
  main|dev) ;;
  *) echo "invalid LLGo branch" >&2; exit 1 ;;
esac

repository=https://github.com/xgo-dev/llgo.git
tag=""
if [[ -z "$LLGO_REVISION" ]]; then
  commit=$(git ls-remote --exit-code "$repository" "refs/heads/$LLGO_BRANCH" | cut -f1)
elif [[ "$LLGO_REVISION" =~ ^[0-9a-f]{40}$ ]]; then
  commit=$LLGO_REVISION
else
  tag=$LLGO_REVISION
  if [[ ! "$tag" =~ ^[A-Za-z0-9][A-Za-z0-9._+-]*$ ]] || ! git check-ref-format "refs/tags/$tag"; then
    echo "expected an LLGo tag or a full commit SHA" >&2
    exit 1
  fi
  # Prefer the peeled commit of an annotated tag over the tag object itself.
  commit=$(git ls-remote --exit-code "$repository" "refs/tags/$tag" "refs/tags/$tag^{}" |
    awk '$2 ~ /\^\{\}$/ { peeled=$1; next } { direct=$1 } END { print peeled ? peeled : direct }')
fi
[[ "$commit" =~ ^[0-9a-f]{40}$ ]]
printf 'LLGo %s at %s\n' "$LLGO_BRANCH" "$commit"
printf 'commit=%s\ntag=%s\n' "$commit" "$tag" >> "$GITHUB_OUTPUT"
