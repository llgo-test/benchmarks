"""Convert published WASM reports into aligned Board points, oldest first."""
import csv
import hashlib
import json
from pathlib import Path
import re

from board_data import read_json, run_metadata


BASELINES = ("Go", "TinyGo")
MODES = {
    "main": ("LLGoNoLTO", "LLGoDeadcodeDrop", "LLGoFullLTONoGlobalDCE", "LLGoFullLTOGlobalDCE"),
    "dev": ("LLGoNoLTO", "LLGoFullLTO"),
}
LABELS = {"baseline": "Go and TinyGo size", "wasi": "LLGo WASI size", "js": "LLGo JS size"}


def _applications(track):
    # Reports can contain just tsgo, or just the other applications. Neither
    # their contents nor their row order can determine the fixed Board schema.
    directory = Path(__file__).resolve().parents[1] / "llgo-wasm-size"
    files = ["apps.tsv"]
    if track == "dev":
        files.append("apps-newgen.tsv")
    apps = {}
    for filename in files:
        with (directory / filename).open(newline="", encoding="utf-8") as source:
            for row in csv.DictReader(source, delimiter="\t"):
                name, host = row["id"], row["goos"]
                if (not re.fullmatch(r"[a-z0-9][a-z0-9-]*", name) or name in apps
                        or host not in ("wasip1", "js")):
                    raise ValueError(f"invalid WASM application in {filename}")
                apps[name] = host
    return apps


def _text(value):
    if (not isinstance(value, str) or not value.strip() or "\0" in value or re.search(
            r"bd_[a-f0-9]{24}\.|gh[porus]_|github_pat_|-----BEGIN |[Bb]earer ", value)):
        raise ValueError("unsafe public WASM metadata")
    return value


def _rows(report, apps, modes, track):
    legacy = report["schemaVersion"] == 1
    configs = BASELINES + (("LLGo",) if legacy else modes)
    if (report["format"] != "wasm-file-size" or report["schemaVersion"] not in (1, 2)
            or (legacy and track != "main") or tuple(report["configs"]) != configs
            or not report["benchmarks"]):
        raise ValueError("invalid WASM report or configurations")

    rows, values = [], {}
    for row in report["benchmarks"]:
        name = row["id"]
        host = row.get("target", {}).get("goos", "wasip1")
        sizes, builds = row["values"], row.get("builds", {})
        if (name not in apps or host != apps[name] or name in values
                or sizes.keys() != set(configs) or not builds.keys() <= set(configs)):
            raise ValueError("invalid WASM application, target or configurations")
        public = {k: _text(row[k]) for k in ("id", "command", "kind", "provenance")}
        public["target"] = {"goos": host}
        if "goVersion" in row:
            public["goVersion"] = _text(row["goVersion"])
        public["builds"] = {}
        values[name] = {}
        for config, size in sizes.items():
            if size is not None and (type(size) is not int or not 0 < size < 2**53):
                raise ValueError("expected positive safe integers or null")
            # Schema v1 predates the LTO variants. Only NoLTO has a value.
            column = "LLGoNoLTO" if config == "LLGo" else config
            values[name][column] = size
            if config in builds:
                build = builds[config]
                status = build["status"]
                if status not in ("success", "failed", "timeout") or (status == "success") != (size is not None):
                    raise ValueError("inconsistent WASM status and size")
                if status != "success":
                    item = {"status": status}
                    if build.get("knownIssue"):
                        item["knownIssue"] = _text(build["knownIssue"]).removeprefix("NewGen ")
                    public["builds"][column] = item
        rows.append(public)
    return rows, values


def _convert(data, track):
    apps, modes = _applications(track), MODES[track]
    columns = {
        "baseline": [(name, c) for name in apps for c in BASELINES],
        "wasi": [(name, c) for name in apps if apps[name] == "wasip1" for c in modes],
        "js": [(name, c) for name in apps if apps[name] == "js" for c in modes],
    }
    index = read_json(data / "wasm/index.json")
    if (index["schemaVersion"] != 1 or not isinstance(index["runs"], list) or not index["runs"]
            or any(not 1 <= len(cols) <= 64 for cols in columns.values())):
        raise ValueError("invalid WASM index or series")

    metrics = {k: [] for k in columns}
    catalog, seen = [], set()
    for entry in reversed(index["runs"]):
        key, order = entry["key"], entry["llgoMainIndex"]
        if (not re.fullmatch(r"[a-f0-9]{40}", key) or entry["path"] != f"wasm/runs/{key}/results.json"
                or key in seen):
            raise ValueError("invalid WASM run key or path")
        seen.add(key)
        if track == "main" and order is None:
            print(f"main: skipping {key} without a first-parent position")
            continue
        if (type(order) is not int or not 0 < order < 2**53
                or (catalog and order <= catalog[-1]["order"])):
            raise ValueError("invalid WASM run order")
        report = read_json(data / entry["path"])
        run, labels = run_metadata(entry, report, track)
        if (entry["schemaVersion"] != report["schemaVersion"] or entry["configs"] != report["configs"]
                or order != report["run"]["llgoMainIndex"]):
            raise ValueError("WASM index and report disagree")
        run["llgoTrack"] = track
        if entry.get("tinygoVersion"):
            run["tinygoVersion"] = _text(entry["tinygoVersion"])
        rows, values = _rows(report, apps, modes, track)
        meta = {"run": run, "rows": rows}
        # A late tsgo result can replace an existing SHA. Readers must not
        # combine a new metric with the previous catalog during that update.
        snapshot = json.dumps([meta, values], sort_keys=True, separators=(",", ":"))
        labels["revision"] = meta["revision"] = hashlib.sha256(snapshot.encode()).hexdigest()
        if len(json.dumps(meta, ensure_ascii=False).encode()) > 64 * 1024:
            raise ValueError("WASM catalog metadata exceeds Board limit")
        catalog.append({"x": key, "order": order, "y": [len(rows)], "meta": meta})
        for metric, cols in columns.items():
            y = [values.get(name, {}).get(c) for name, c in cols]
            metrics[metric].append({"x": key, "order": order, "y": y, "meta": labels})

    prefix, title = f"llgo.{track}.wasm.", f"LLGo {track} · WASM · "
    for metric, cols in columns.items():
        yield {"id": prefix + metric, "title": title + LABELS[metric], "unit": "B",
               "series": [f"{name}.{c}" for name, c in cols], "points": metrics[metric]}
    yield {"id": prefix + "runs", "title": title + "Benchmarks per run", "unit": "rows",
           "series": ["Benchmarks"], "points": catalog}


def datasets(pages_root: Path, track: str):
    """Emit the three size datasets, then the catalog, from one Pages snapshot."""
    if track not in MODES:
        raise ValueError("expected main or dev")
    data = pages_root.resolve() / ("data" if track == "main" else "newgen/data")
    try:
        yield from _convert(data, track)
    except (AttributeError, KeyError, TypeError, csv.Error) as error:
        raise ValueError(f"malformed WASM {track} archive") from error
