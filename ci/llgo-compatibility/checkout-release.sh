#!/usr/bin/env bash
# Shared by the release compatibility and runtime-performance jobs.
set -euo pipefail

# shellcheck disable=SC1091
source "$(dirname "$0")/../llgo-size/llgo-version.env"
LLGO_TRACK=legacy
LLGO_TAG=""

case "$GITHUB_EVENT_NAME" in
  pull_request)
    # The compatibility PR job uses the checked-in legacy pin and never publishes.
    ;;
  repository_dispatch)
    if [[ "$DISPATCH_SOURCE_REPOSITORY" != xgo-dev/llgo || "$DISPATCH_LLGO_REPOSITORY" != xgo-dev/llgo ]]; then
      echo "invalid LLGo release repository" >&2
      exit 1
    fi
    LLGO_COMMIT="$DISPATCH_LLGO_COMMIT"
    LLGO_TAG="$DISPATCH_LLGO_TAG"
    case "$DISPATCH_EVENT" in
      llgo-newgen-released)
        LLGO_TRACK=newgen
        GO_VERSION=1.27.0
        LLVM_VERSION=23
        ;;
      llgo-tag-released|llgo-compatibility-rerun) ;;
      *) echo "unexpected LLGo release event" >&2; exit 1 ;;
    esac
    # Tags are also individual directory names and lines in GITHUB_ENV.
    # Only the legacy compatibility retry accepts a commit without a tag.
    if [[ "$DISPATCH_EVENT" != llgo-compatibility-rerun || -n "$LLGO_TAG" ]]; then
      if [[ ! "$LLGO_TAG" =~ ^[A-Za-z0-9][A-Za-z0-9._+-]*$ ]] || ! git check-ref-format "refs/tags/$LLGO_TAG"; then
        echo "invalid LLGo release tag" >&2
        exit 1
      fi
    fi
    ;;
  *) echo "unexpected GitHub event" >&2; exit 1 ;;
esac
if [[ "$LLGO_REPOSITORY" != xgo-dev/llgo || ! "$LLGO_COMMIT" =~ ^[0-9a-f]{40}$ ]]; then
  echo "invalid LLGo repository or commit" >&2
  exit 1
fi

git init -q .ci/llgo
git -C .ci/llgo remote add origin "https://github.com/${LLGO_REPOSITORY}.git"
if [[ -n "$LLGO_TAG" ]]; then
  tag_ref="refs/tags/$LLGO_TAG"
  if [[ "$LLGO_TRACK" == newgen ]]; then
    # Preserve commit ancestry, including merges, without downloading historical blobs.
    GIT_NO_LAZY_FETCH=1 git -C .ci/llgo fetch --no-tags --filter=blob:none origin \
      refs/heads/dev:refs/remotes/origin/dev "$tag_ref:$tag_ref"
  else
    git -C .ci/llgo fetch --no-tags --depth=1 origin "$tag_ref:$tag_ref"
  fi
  tag_commit=$(git -C .ci/llgo rev-parse --verify "$tag_ref^{commit}")
  if [[ "$tag_commit" != "$LLGO_COMMIT" ]]; then
    echo "LLGo tag $LLGO_TAG points to $tag_commit, expected $LLGO_COMMIT" >&2
    exit 1
  fi
  if [[ "$LLGO_TRACK" == newgen ]] && ! git -C .ci/llgo merge-base --is-ancestor "$tag_commit" refs/remotes/origin/dev; then
    echo "LLGo tag $LLGO_TAG is outside dev history" >&2
    exit 1
  fi
else
  git -C .ci/llgo fetch --no-tags --depth=1 origin "$LLGO_COMMIT"
fi
git -C .ci/llgo checkout --detach "$LLGO_COMMIT"
# dev inherited legacy history. An old release tag also passes the ancestry test.
if [[ "$LLGO_TRACK" == newgen && ( ! -f .ci/llgo/cmd/llgo/flags.go || -d .ci/llgo/ltoplugin ) ]]; then
  echo "LLGo tag $LLGO_TAG does not have the NewGen compiler layout" >&2
  exit 1
fi

{
  printf 'LLGO_REPOSITORY=%s\n' "$LLGO_REPOSITORY"
  printf 'LLGO_COMMIT=%s\n' "$LLGO_COMMIT"
  printf 'LLGO_TAG=%s\n' "$LLGO_TAG"
  printf 'LLGO_TRACK=%s\n' "$LLGO_TRACK"
  printf 'GO_VERSION=%s\n' "$GO_VERSION"
  printf 'LLVM_VERSION=%s\n' "$LLVM_VERSION"
} >> "$GITHUB_ENV"
printf '%s\n' "$GO_VERSION" > .ci/go-version
