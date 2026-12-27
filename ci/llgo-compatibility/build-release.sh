#!/usr/bin/env bash
# Build the checked-out release with the toolchain selected by checkout-release.sh.
set -euo pipefail

export GOWORK=off
GOROOT="$(go env GOROOT)"
export GOROOT
export PATH="$GOROOT/bin:/usr/lib/llvm-${LLVM_VERSION}/bin:$PATH"
export LLGO_ROOT="$GITHUB_WORKSPACE/.ci/llgo"
cd "$LLGO_ROOT"
if [[ "$LLGO_TRACK" == newgen ]]; then
  go build -trimpath -buildvcs=false -o "$LLGO_ROOT/llgo" ./cmd/llgo
else
  go build -tags=dev -o "$LLGO_ROOT/llgo" ./cmd/llgo
fi
