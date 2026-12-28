#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
results_dir="$1"
pages_dir="$2"
site_dir="$3"
main_history="${4:-}"
wasm_results_dir="${5:-}"
if [[ -z "$pages_dir" || -z "$site_dir" || ( -z "$results_dir" && -z "$wasm_results_dir" ) ]]; then
  echo "usage: publish.sh RESULTS_DIR PAGES_DIR SITE_DIR [LLGO_MAIN_HISTORY] [WASM_RESULTS_DIR]" >&2
  exit 2
fi

# Validate both reports before touching either history. Old documents
# predate llgoTrack and belong to the legacy generation.
python3 - "${LLGO_TRACK:-legacy}" "$results_dir" "$wasm_results_dir" <<'PYTRACK'
import json
from pathlib import Path
import sys

track, *sources = sys.argv[1:]
if track not in {"legacy", "newgen"}:
    raise SystemExit("unknown LLGo track")
for source in filter(None, sources):
    report = json.loads((Path(source) / "results.json").read_text())
    if report["run"].get("llgoTrack", "legacy") != track:
        raise SystemExit("LLGo report belongs to a different track")
PYTRACK

mkdir -p "$pages_dir"
# Result jobs can finish after a newer site revision has been published. Seed
# new Pages branches without rolling existing static assets back.
for file in index.html wasm-tinygo.html js-wasm.html js-wasm-tinygo.html linux.html linux-dwarf.html track.js board.js linux-board.js app.js wasm-board.js wasm.js performance.html performance.js compatibility.html compatibility.js style.css _config.yml; do
  if [[ ! -e "$pages_dir/$file" ]]; then
    cp "$site_dir/$file" "$pages_dir/$file"
  fi
done
rm -f "$pages_dir/.nojekyll"

# Keep the site at the Pages root. Each compiler generation owns an
# independent data tree, including indexes, compact trends and reruns.
data_root="$pages_dir"
if [[ "${LLGO_TRACK:-legacy}" == newgen ]]; then
  data_root="$pages_dir/newgen"
fi

publish_native() {
  result_json="$results_dir/results.json"
  if [[ ! -s "$result_json" ]]; then
    echo "missing structured result: $result_json" >&2
    exit 1
  fi

  mkdir -p "$data_root/data/runs"
  for legacy in "$data_root"/data/runs/*.json; do
    [[ -f "$legacy" ]] || continue
    legacy_key="$(basename "$legacy" .json)"
    legacy_dir="$data_root/data/runs/$legacy_key"
    mkdir -p "$legacy_dir"
    mv "$legacy" "$legacy_dir/results.json"
  done

  # Consolidate historical runs under the LLGo commit that produced them. This
  # keeps reruns of the same commit as one comparable history entry instead of
  # creating a new entry for every Actions run number.
  python3 - "$data_root/data/runs" <<'PY'
import json
import os
import re
import shutil
import sys

runs_dir = sys.argv[1]
for source in sorted(os.listdir(runs_dir)):
    source_dir = os.path.join(runs_dir, source)
    result_path = os.path.join(source_dir, "results.json")
    if not os.path.isdir(source_dir) or not os.path.isfile(result_path):
        continue
    try:
        with open(result_path, encoding="utf-8") as f:
            run = json.load(f).get("run", {})
    except (OSError, ValueError):
        continue
    key = run.get("llgoCommit") or run.get("sourceCommit") or source
    if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]*", str(key)) or str(key) == source:
        continue
    target_dir = os.path.join(runs_dir, str(key))
    if os.path.exists(target_dir):
        existing_path = os.path.join(target_dir, "results.json")
        try:
            with open(existing_path, encoding="utf-8") as f:
                existing = json.load(f).get("run", {})
        except (OSError, ValueError):
            existing = {}
        if str(run.get("createdAt", "")) >= str(existing.get("createdAt", "")):
            shutil.rmtree(target_dir)
        else:
            shutil.rmtree(source_dir)
            continue
    os.rename(source_dir, target_dir)
PY
  run_key=$(python3 - "$result_json" <<'PY'
import json
import re
import sys

with open(sys.argv[1], encoding="utf-8") as f:
    run = json.load(f)["run"]
key = str(run.get("llgoCommit") or run.get("sourceCommit") or run.get("id") or "manual")
if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]*", key):
    raise SystemExit("invalid run key: " + repr(key))
print(key)
PY
  )

  run_dir="$data_root/data/runs/$run_key"
  rm -rf "$run_dir/raw"
  mkdir -p "$run_dir/raw"
  cp "$result_json" "$run_dir/results.json"
  cp "$results_dir/summary.md" "$run_dir/summary.md"
  cp "$results_dir/total-bytes.tsv" "$run_dir/total-bytes.tsv"
  for variant in with-dwarf without-dwarf; do
    rm -f "$run_dir/$variant-bytes.tsv"
    if [[ -f "$results_dir/$variant-bytes.tsv" ]]; then
      cp "$results_dir/$variant-bytes.tsv" "$run_dir/"
    fi
  done
  cp "$results_dir/timing-summary.md" "$run_dir/timing-summary.md"
  cp "$results_dir/build-times.tsv" "$run_dir/build-times.tsv"
  cp "$results_dir/download-timings.log" "$run_dir/download-timings.log"
  rm -f "$run_dir/build.log"
  if [[ -f "$results_dir/build.log" ]]; then
    cp "$results_dir/build.log" "$run_dir/build.log"
  fi
  if compgen -G "$results_dir/raw/*.benchsize" > /dev/null; then
    cp "$results_dir/raw/"*.benchsize "$run_dir/raw/"
  fi
  if compgen -G "$results_dir/raw/*.build" > /dev/null; then
    cp "$results_dir/raw/"*.build "$run_dir/raw/"
  fi

  python3 - "$data_root/data" <<'PY'
import glob
import json
import os
import sys
from datetime import datetime, timezone

data_dir = sys.argv[1]
runs_index_path = os.path.join(data_dir, "index.json")
existing_runs = {}
try:
    with open(runs_index_path, encoding="utf-8") as f:
        existing_runs = {
            item.get("key"): item
            for item in json.load(f).get("runs", [])
            if item.get("key")
        }
except (OSError, ValueError):
    pass
runs = []
for path in glob.glob(os.path.join(data_dir, "runs", "*", "results.json")):
    with open(path, encoding="utf-8") as f:
        document = json.load(f)
    run = document.get("run", {})
    key = os.path.basename(os.path.dirname(path))
    item = {
        "key": key,
        "id": run.get("id", ""),
        "attempt": run.get("attempt"),
        "number": run.get("number"),
        "createdAt": run.get("createdAt", ""),
        "sourceCommit": run.get("sourceCommit", ""),
        "ref": run.get("ref", ""),
        "llgoRepository": run.get("llgoRepository", ""),
        "llgoCommit": run.get("llgoCommit", ""),
        "llgoTrack": run.get("llgoTrack", "legacy"),
        "llgoMainIndex": run.get("llgoMainIndex"),
        "llgoCommittedAt": run.get("llgoCommittedAt", ""),
        "goVersion": run.get("goVersion", ""),
        "llvmVersion": run.get("llvmVersion", ""),
        "workflowUrl": run.get("workflowUrl", ""),
        "path": "runs/" + key + "/results.json",
    }
    previous = existing_runs.get(key, {})
    for field in (
        "commitUrl",
        "pullRequestResolved",
        "pullRequestNumber",
        "pullRequestUrl",
        "pullRequestTitle",
    ):
        if field in previous:
            item[field] = previous[field]
    runs.append(item)

index = {
    "schemaVersion": 1,
    "generatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
    "runs": runs,
}
with open(runs_index_path, "w", encoding="utf-8") as f:
    json.dump(index, f, indent=2)
    f.write("\n")
PY
  enrich_args=("$data_root/data/index.json")
  if [[ -n "$main_history" && -s "$main_history" ]]; then
    enrich_args+=(--main-history "$main_history")
  fi
  python3 "$script_dir/enrich_pull_requests.py" "${enrich_args[@]}"
}

run_key=""
if [[ -n "$results_dir" ]]; then
  publish_native
fi

wasm_run_key=""
if [[ -n "$wasm_results_dir" ]]; then
  wasm_run_key="$(python3 "$script_dir/../llgo-wasm-size/archive.py" "$wasm_results_dir" "$data_root")"
fi

git -C "$pages_dir" config user.name "github-actions[bot]"
git -C "$pages_dir" config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git -C "$pages_dir" add .
if git -C "$pages_dir" diff --cached --quiet; then
  echo "Pages history is already up to date"
else
  if [[ -n "$wasm_run_key" && -n "$run_key" ]]; then
    git -C "$pages_dir" commit -m "ci: publish LLGo Linux and WASM size run $run_key"
  elif [[ -n "$wasm_run_key" ]]; then
    git -C "$pages_dir" commit -m "ci: publish LLGo WASM size run $wasm_run_key"
  else
    git -C "$pages_dir" commit -m "ci: publish LLGo binary-size run $run_key"
  fi
  git -C "$pages_dir" push origin HEAD:pages
fi
