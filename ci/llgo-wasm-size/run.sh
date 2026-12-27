#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
output_dir="${1:-}"
if [[ -z "$output_dir" ]]; then
  echo "usage: run.sh OUTPUT_DIR" >&2
  exit 2
fi
mkdir -p "$output_dir"
output_dir="$(cd -- "$output_dir" && pwd)"
: "${LLGO_BIN:?LLGO_BIN must name the LLGo executable}"
: "${GO_VERSION:?GO_VERSION must select the shared Go toolchain}"
: "${TINYGO_VERSION:?TINYGO_VERSION must identify the TinyGo release}"
: "${BINARYEN_VERSION:?BINARYEN_VERSION must identify the TinyGo wasm-opt release}"
# The benchmark applications are self-contained modules. Do not let a caller's
# ambient workspace change their dependency graph or LLGo runtime resolution.
export GOWORK=off
# Builds are serial; these bound package/optimizer concurrency, not peak RAM.
export GOMAXPROCS="${GOMAXPROCS:-2}" BINARYEN_CORES="${BINARYEN_CORES:-2}"
export LLGO_BUILD_TIMEOUT_SECONDS="${LLGO_BUILD_TIMEOUT_SECONDS:-1200}"

tinygo_bin="$(command -v tinygo)"
go_bin="$(command -v go)"
clang_bin="$(command -v clang++)"
wasm_ld_bin="$(command -v wasm-ld)"
wasm_opt_bin="$(command -v wasm-opt)"
track="${LLGO_TRACK:-legacy}"
llgo_wasm_opt_bin=""
if [[ "$track" == legacy ]]; then
  llgo_wasm_opt_bin="${LLGO_WASMOPT:-$wasm_opt_bin}"
  if [[ ! -x "$llgo_wasm_opt_bin" ]]; then
    echo "LLGO_WASMOPT is not executable: $llgo_wasm_opt_bin" >&2
    exit 1
  fi
fi
go_toolchain="go${GO_VERSION#go}"
apps_dir="$script_dir/apps"
manifest="$script_dir/apps.tsv"
# Keep the original application set unchanged on the legacy track.
if [[ "$track" == newgen || -n "${WASM_SUITE:-}" ]]; then
  python3 - "$manifest" "$output_dir/apps.tsv" "${WASM_SUITE:-all}" "$track" <<'PYFILTER'
import csv
from pathlib import Path
import sys
source, destination, suite, track = sys.argv[1:]
if suite not in {"all", "standard", "tsgo"}:
    raise SystemExit(f"unknown WASM suite: {suite}")
sources = [Path(source)]
if track == "newgen":
    sources.append(Path(source).with_name("apps-newgen.tsv"))
with open(destination, "w") as stream:
    writer = csv.writer(stream, delimiter="\t", lineterminator="\n")
    header = None
    for path in sources:
        with path.open() as manifest:
            rows = csv.reader(manifest, delimiter="\t")
            fields = next(rows)
            if header is None:
                header = fields
                writer.writerow(header)
            elif fields != header:
                raise SystemExit(f"inconsistent WASM manifest columns: {path}")
            writer.writerows(row for row in rows if suite == "all" or (row[0] == "tsgo") == (suite == "tsgo"))
PYFILTER
  manifest="$output_dir/apps.tsv"
fi
raw_dir="$output_dir/raw"
mkdir -p "$raw_dir" "$output_dir/logs"
rm -f "$output_dir/results.json" "$output_dir/summary.md"
# Keep compiler flags identical to the protocol recorded by report.py.
python3 "$script_dir/report.py" --configs "$manifest" > "$output_dir/configs.tsv"
sizes="$output_dir/sizes.tsv"
printf 'app\tconfig\tbytes\tstatus\n' > "$sizes"

GO_ACTUAL_VERSION="$(GOTOOLCHAIN="$go_toolchain" "$go_bin" version)"
TINYGO_ACTUAL_VERSION="$(GOTOOLCHAIN="$go_toolchain" "$tinygo_bin" version)"
LLGO_ACTUAL_VERSION="$($LLGO_BIN version)"
CLANG_ACTUAL_VERSION="$($clang_bin --version | head -n 1)"
WASM_LD_ACTUAL_VERSION="$($wasm_ld_bin --version | head -n 1)"
TINYGO_WASM_OPT_ACTUAL_VERSION="$($wasm_opt_bin --version | head -n 1)"
LLGO_WASM_OPT_ACTUAL_VERSION=""
if [[ "$track" == legacy ]]; then
  LLGO_WASM_OPT_ACTUAL_VERSION="$("$llgo_wasm_opt_bin" --version | head -n 1)"
fi
export GO_ACTUAL_VERSION TINYGO_ACTUAL_VERSION LLGO_ACTUAL_VERSION CLANG_ACTUAL_VERSION
export TINYGO_WASM_OPT_ACTUAL_VERSION LLGO_WASM_OPT_ACTUAL_VERSION
export WASM_LD_ACTUAL_VERSION
# Bitcode requires a matching compiler/linker pair; a native-only build can
# accidentally hide an older wasm-ld elsewhere on PATH.
python3 - "$CLANG_ACTUAL_VERSION" "$WASM_LD_ACTUAL_VERSION" \
  "${LLVM_VERSION:?LLVM_VERSION must identify the LLVM release}" \
  "$TINYGO_WASM_OPT_ACTUAL_VERSION" "$BINARYEN_VERSION" "$wasm_opt_bin" \
  "$LLGO_WASM_OPT_ACTUAL_VERSION" "$llgo_wasm_opt_bin" <<'PY'
import re
import sys

for version in sys.argv[1:3]:
    match = re.search(r"\b(\d+)\.\d+", version)
    if not match or match[1] != sys.argv[3]:
        raise SystemExit(f"expected LLVM {sys.argv[3]} compiler and wasm-ld, got: {version}")
# Release archives may append a git tag, e.g. "132 (version_132)".
match = re.match(r"^wasm-opt version (\d+)(?:\s|$)", sys.argv[4])
if not match or match[1] != sys.argv[5]:
    raise SystemExit(f"expected TinyGo Binaryen {sys.argv[5]}, got: {sys.argv[4]} ({sys.argv[6]})")
# LLGo's patched release has the exact upstream version string. CI verifies
# its archive checksum using the pinned compiler's setup-binaryen action.
if sys.argv[8] and sys.argv[7] != "wasm-opt version 132":
    raise SystemExit(f"expected LLGo Binaryen 132 from LLGo's pinned release, got: {sys.argv[7]} ({sys.argv[8]})")
PY
if [[ "$track" == legacy ]]; then
  LLGO_WASM_OPT_SHA256="$(python3 - "$llgo_wasm_opt_bin" <<'PY'
import hashlib
import sys
with open(sys.argv[1], "rb") as stream:
    print(hashlib.file_digest(stream, "sha256").hexdigest())
PY
)"
  export LLGO_WASM_OPT_SHA256
fi

verify_wasm() {
  python3 - "$1" <<'PY'
from pathlib import Path
import sys

path = Path(sys.argv[1])
if path.read_bytes()[:4] != b"\0asm":
    raise SystemExit(f"{path}: output does not have the WebAssembly magic header")
PY
}

python3 "$script_dir/prepare_sources.py" "$manifest" "$apps_dir" \
  "$output_dir/../wasm-sources" "$output_dir/sources.tsv"

while IFS=$'\t' read -r app_id command source_dir target _tinygo_policy app_toolchain source_revision app_goos; do
  # NewGen reads GOROOT directly. Match it to the manifest even for apps
  # whose go.mod requires a newer release than the default toolchain.
  if [[ "$track" == newgen ]]; then
    app_goroot="$(env -u GOROOT GOTOOLCHAIN="$app_toolchain" "$go_bin" env GOROOT)"
    export GOROOT="$app_goroot"
  fi
  while IFS=$'\t' read -r -a config_fields; do
    config="${config_fields[0]}"
    config_env=("${config_fields[@]:1:2}")
    flags=("${config_fields[@]:3}")
    compiler="$LLGO_BIN"
    postlink="$llgo_wasm_opt_bin"
    case "$config" in
      Go) compiler="$go_bin" ;;
      TinyGo) compiler="$tinygo_bin"; postlink="$wasm_opt_bin" ;;
    esac
    mkdir -p "$raw_dir/$config"
    binary="$raw_dir/$config/$app_id.wasm"
    log="$output_dir/logs/$app_id.$config.log"
    build_output="$binary"
    if [[ "$track" == legacy && "$app_goos" == js && "$config" == LLGo* ]]; then
      build_output="${binary%.wasm}.mjs"
    fi
    # A retry must never measure an artifact left by an earlier successful run.
    rm -f "$binary" "$build_output"
    echo "[wasm-size] building $app_id ($command) with $config"
    build_status=success
    status=0
    (
      cd "$source_dir" &&
      env "${config_env[@]}" CFLAGS= WASMOPT="$postlink" GOTOOLCHAIN="$app_toolchain" GOFLAGS='-mod=readonly -p=1' GO111MODULE=on GOOS="$app_goos" GOARCH=wasm \
        LLGO_REAL_BIN="$compiler" BENT_BENCH="$app_id" BENT_CONFIG="$config" \
        python3 "$script_dir/../llgo-size/bin/llgo-build-timeout" "${flags[@]}" -o "$build_output" "$target"
    ) >"$log" 2>&1 || status=$?
    printf 'Compiler exit status: %s\n' "$status" >>"$log"
    if ((status == 0)) && verify_wasm "$binary" >>"$log" 2>&1; then
      bytes="$(wc -c < "$binary" | tr -d ' ')"
    else
      build_status=failed
      if ((status == 124)); then build_status=timeout; fi
      bytes=null
      rm -f "$binary" "$build_output"
      tail -n 80 "$log" >&2
    fi
    if [[ "$source_revision" != - ]]; then
      if [[ "$(git -C "$source_dir" rev-parse HEAD)" != "$source_revision" || -n "$(git -C "$source_dir" status --porcelain --untracked-files=all)" ]]; then
        echo "upstream source changed during build: $app_id/$config" >&2
        exit 1
      fi
    fi
    printf '%s\t%s\t%s\t%s\n' "$app_id" "$config" "$bytes" "$build_status" >> "$sizes"
  done < "$output_dir/configs.tsv"
done < "$output_dir/sources.tsv"

# The report classifies failures after every cell has run and writes the
# partial result before returning nonzero for unexpected failures.
result=0
python3 "$script_dir/report.py" "$manifest" "$sizes" "$output_dir" || result=$?
if [[ -f "$output_dir/summary.md" ]]; then
  cat "$output_dir/summary.md"
fi
exit "$result"
