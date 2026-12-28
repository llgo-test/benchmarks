#!/usr/bin/env bash
# Shared by the release compatibility and runtime-performance jobs.
set -euo pipefail

# shellcheck disable=SC1091
source "$(dirname "$0")/../llgo-size/llgo-version.env"
branch=main
LLGO_TAG=""

case "$GITHUB_EVENT_NAME" in
  pull_request)
    # The compatibility PR job uses the checked-in legacy pin and never publishes.
    ;;
  workflow_dispatch)
    if [[ "$GITHUB_REF" != refs/heads/main ]]; then
      echo "manual benchmarks must run from benchmarks main" >&2
      exit 1
    fi
    case "$MANUAL_BRANCH" in
      main|dev) branch=$MANUAL_BRANCH ;;
      *) echo "invalid LLGo branch" >&2; exit 1 ;;
    esac
    LLGO_COMMIT="$DISPATCH_LLGO_COMMIT"
    LLGO_TAG="$DISPATCH_LLGO_TAG"
    ;;
  repository_dispatch)
    if [[ "$DISPATCH_SOURCE_REPOSITORY" != xgo-dev/llgo || "$DISPATCH_LLGO_REPOSITORY" != xgo-dev/llgo ]]; then
      echo "invalid LLGo release repository" >&2
      exit 1
    fi
    LLGO_COMMIT="$DISPATCH_LLGO_COMMIT"
    LLGO_TAG="$DISPATCH_LLGO_TAG"
    case "$DISPATCH_EVENT" in
      llgo-newgen-released) branch=dev ;;
      llgo-tag-released|llgo-compatibility-rerun) ;;
      *) echo "unexpected LLGo release event" >&2; exit 1 ;;
    esac
    if [[ "$DISPATCH_EVENT" != llgo-compatibility-rerun && -z "$LLGO_TAG" ]]; then
      echo "invalid LLGo release tag" >&2
      exit 1
    fi
    ;;
  *) echo "unexpected GitHub event" >&2; exit 1 ;;
esac
if [[ "$LLGO_REPOSITORY" != xgo-dev/llgo || ! "$LLGO_COMMIT" =~ ^[0-9a-f]{40}$ ]]; then
  echo "invalid LLGo repository or commit" >&2
  exit 1
fi

if [[ -n "$LLGO_TAG" ]]; then
  # Tags also become directory names and lines in GITHUB_ENV.
  if [[ ! "$LLGO_TAG" =~ ^[A-Za-z0-9][A-Za-z0-9._+-]*$ ]] || ! git check-ref-format "refs/tags/$LLGO_TAG"; then
    echo "invalid LLGo release tag" >&2
    exit 1
  fi
fi

LLGO_TRACK=legacy
if [[ "$branch" == dev ]]; then
  LLGO_TRACK=newgen
  GO_VERSION=1.27.0
  LLVM_VERSION=23
fi

git init -q .ci/llgo
git -C .ci/llgo remote add origin "https://github.com/${LLGO_REPOSITORY}.git"
tag_ref="refs/tags/$LLGO_TAG"
if [[ "$branch" == dev || "$GITHUB_EVENT_NAME" == workflow_dispatch ]]; then
  # Manual revisions must belong to the selected branch, even for an exact SHA.
  refs=("refs/heads/$branch:refs/remotes/origin/$branch")
  if [[ -n "$LLGO_TAG" ]]; then
    refs+=("$tag_ref:$tag_ref")
  fi
  GIT_NO_LAZY_FETCH=1 git -C .ci/llgo fetch --no-tags --filter=blob:none origin "${refs[@]}"
  if ! GIT_NO_LAZY_FETCH=1 git -C .ci/llgo merge-base --is-ancestor "$LLGO_COMMIT" "refs/remotes/origin/$branch"; then
    echo "LLGo commit $LLGO_COMMIT is outside $branch history" >&2
    exit 1
  fi
elif [[ -n "$LLGO_TAG" ]]; then
  git -C .ci/llgo fetch --no-tags --depth=1 origin "$tag_ref:$tag_ref"
else
  git -C .ci/llgo fetch --no-tags --depth=1 origin "$LLGO_COMMIT"
fi
if [[ -n "$LLGO_TAG" ]]; then
  tag_commit=$(git -C .ci/llgo rev-parse --verify "$tag_ref^{commit}")
  if [[ "$tag_commit" != "$LLGO_COMMIT" ]]; then
    echo "LLGo tag $LLGO_TAG points to $tag_commit, expected $LLGO_COMMIT" >&2
    exit 1
  fi
fi
git -C .ci/llgo checkout --detach "$LLGO_COMMIT"
# dev inherited legacy history. An old release tag also passes the ancestry test.
if [[ "$LLGO_TRACK" == newgen && ( ! -f .ci/llgo/cmd/llgo/flags.go || -d .ci/llgo/ltoplugin ) ]]; then
  echo "LLGo commit $LLGO_COMMIT does not have the NewGen compiler layout" >&2
  exit 1
fi

# Older main releases link to a different LLVM major. Read only the numeric
# llvm-version default from that revision, without executing its setup action.
setup=.ci/llgo/.github/actions/setup-deps/action.yml
if [[ "$GITHUB_EVENT_NAME" == workflow_dispatch && "$branch" == main && -f "$setup" ]]; then
  major=$(awk '
    /^  llvm-version:$/ { version = 1; next }
    /^  [^ ]/ { version = 0 }
    version && /^    default: "[0-9]+"$/ { gsub(/"/, "", $2); print $2; exit }
  ' "$setup")
  if [[ -n "$major" ]]; then
    LLVM_VERSION=$major
  fi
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
