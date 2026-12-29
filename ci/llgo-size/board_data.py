"""Convert one Linux Pages archive into the public Board datasets."""
import csv
import hashlib
import json
from pathlib import Path
import re


CONFIGS = {
    "main": ("Go", "LLGoNoLTO", "LLGoDeadcodeDrop", "LLGoFullLTONoGlobalDCE",
             "LLGoFullLTOGlobalDCE", "LLGoFullLTOGlobalDCEPlugin"),
    "dev": ("Go", "LLGoNoLTO", "LLGoFullLTO"),
}
METRICS = (
    ("withdwarf", "Size with DWARF", "B"),
    ("withoutdwarf", "Size without DWARF", "B"),
    ("wall", "Build wall time", "ns"),
    ("cpu", "Build CPU time", "ns"),
)
# Never forward arbitrary workflow, machine or build diagnostics to public metadata.
RUN_FIELDS = frozenset("""
    key path id attempt number createdAt repository sourceCommit ref event workflowUrl
    llgoRepository llgoCommit llgoMainIndex llgoCommittedAt goVersion llvmVersion
    runnerOS runnerArch runnerImage buildWorkers commitUrl pullRequestResolved
    pullRequestNumber pullRequestUrl pullRequestTitle
""".split())


def _asset(path):
    # All callers construct canonical paths under the resolved Pages checkout.
    if path.resolve() != path:
        raise ValueError("unexpected symlink in Pages archive")
    return path


def read_json(path):
    return json.loads(_asset(path).read_text(encoding="utf-8"))


def _legacy_times(directory, report, rows):
    """Backfill historical timings without changing values recorded in JSON."""
    name = report.get("native", {}).get("buildTimes")
    if not name:
        return
    if name != "build-times.tsv":
        raise ValueError("unexpected build timing path")
    path = _asset(directory / name)
    with path.open(newline="", encoding="utf-8") as source:
        for record in csv.DictReader(source, delimiter="\t"):
            row = rows.get(record["benchmark"])
            if row:
                row.setdefault("buildTimes", {}).setdefault(record["configuration"], {
                    "wallNs": int(record["real-ns"]),
                    "cpuNs": int(record["user-ns"]) + int(record["sys-ns"]),
                })


def run_metadata(entry, report, track):
    archive = "legacy" if track == "main" else "newgen"
    for source in (entry, report["run"]):
        if source["llgoCommit"] != entry["key"] or source.get("llgoTrack", "legacy") != archive:
            raise ValueError("report commit or track mismatch")
    run = {k: v for k, v in {**report["run"], **entry}.items() if k in RUN_FIELDS}
    for value in run.values():
        if isinstance(value, (dict, list, float)) or (isinstance(value, str) and re.search(
                r"bd_[a-f0-9]{24}\.|gh[porus]_|github_pat_|-----BEGIN |[Bb]earer ", value)):
            raise ValueError("unsafe public run metadata")
    # Keep the original main catalog stable when Pages adds internal track labels.
    if track == "dev":
        run["llgoTrack"] = track
    url = run.get("commitUrl")
    if not url and run.get("llgoRepository"):
        url = f'https://github.com/{run["llgoRepository"]}/commit/{run["llgoCommit"]}'
    labels = {"Date": run.get("llgoCommittedAt") or run.get("createdAt"), "Commit": url,
              "PR": run.get("pullRequestUrl"), "Title": run.get("pullRequestTitle")}
    return run, {k: v for k, v in labels.items() if v}


def _rows(path, report, names, configs):
    # Old runs may contain fewer configurations and benchmarks. Only the
    # index and the public track determine the positions in the output.
    key = path.parent.name
    modes = set(report["configs"])
    rows = {row["name"]: row for row in report["benchmarks"]}
    if (report["format"] != "bent-benchsize" or report["schemaVersion"] not in (1, 2)
            or not modes or len(modes) != len(report["configs"]) or not modes.issubset(configs)
            or not rows or len(rows) != len(report["benchmarks"]) or not rows.keys() <= set(names)):
        raise ValueError(f"invalid Linux report for {key}")
    _legacy_times(path.parent, report, rows)
    missing = []
    paired = report["schemaVersion"] == 2
    for name, row in rows.items():
        if (("sizes" in row) != paired or row["values"].keys() != modes
                or not row.get("buildTimes", {}).keys() <= modes):
            raise ValueError(f"invalid measurements for {key}")
        if paired:
            for variant in ("withDwarf", "withoutDwarf"):
                if not row["sizes"][variant].keys() <= modes:
                    raise ValueError(f"unknown size configuration for {key}")
        for config, build in row.get("builds", {}).items():
            if config not in modes:
                raise ValueError(f"unknown build configuration for {key}")
            if build["status"] == "missing":
                missing.append(f"{name}.{config}")
    return rows, missing


def _measurements(row, config):
    # A legacy total represents only the with-DWARF measurement. Never use it to
    # fill a missing measurement in a paired report.
    sizes = row.get("sizes", {"withDwarf": row.get("values", {})})
    times = row.get("buildTimes", {}).get(config, {})
    values = (sizes.get("withDwarf", {}).get(config), sizes.get("withoutDwarf", {}).get(config),
              times.get("wallNs"), times.get("cpuNs"))
    if any(v is not None and (type(v) is not int or not 0 < v < 2**53) for v in values):
        raise ValueError("expected positive safe integers or null")
    return values


def _convert(data, track, index):
    names, configs = index["benchmarkNames"], CONFIGS[track]
    if (index["schemaVersion"] != 1 or not isinstance(names, list) or not names
            or len(set(names)) != len(names) or len(names) * len(configs) > 64
            or not all(re.fullmatch(r"[A-Za-z0-9_]+", name) for name in names)
            or not isinstance(index["runs"], list) or not index["runs"]):
        raise ValueError("invalid Linux index or series")
    columns = [(name, config) for name in names for config in configs]
    series = [f"{name}.{config}" for name, config in columns]
    metrics = [[] for _ in METRICS]
    catalog, seen = [], set()
    for entry in reversed(index["runs"]):
        key, order = entry["key"], entry["llgoMainIndex"]
        if (not re.fullmatch(r"[a-f0-9]{40}", key) or entry["path"] != f"runs/{key}/results.json"
                or key in seen):
            raise ValueError("invalid Linux run key or path")
        seen.add(key)
        # Manual main builds outside the first-parent chain are archived
        # without a position. Keep them on Pages until they have an index.
        if track == "main" and order is None:
            print(f"main: skipping {key} without a first-parent position")
            continue
        if (type(order) is not int or not 0 < order < 2**53
                or (catalog and order <= catalog[-1]["order"])):
            raise ValueError("invalid Linux run order")
        path = data / entry["path"]
        report = read_json(path)
        run, labels = run_metadata(entry, report, track)
        rows, missing = _rows(path, report, names, configs)
        meta = {"run": run, "paired": bool(report.get("sizeProtocol")), "names": list(rows)}
        if missing:
            meta["missing"] = missing
        values = [_measurements(rows.get(n, {}), c) for n, c in columns]
        # A rerun may change only one metric. Bind all four and the catalog
        # to one snapshot so readers can detect a partially published rerun.
        snapshot = json.dumps([meta, labels, values], sort_keys=True, separators=(",", ":"))
        labels["revision"] = meta["revision"] = hashlib.sha256(snapshot.encode()).hexdigest()
        catalog.append({"x": key, "order": order, "y": [len(rows)], "meta": meta})
        for points, y in zip(metrics, zip(*values)):
            points.append({"x": key, "order": order, "y": list(y), "meta": labels})

    prefix, title = f"llgo.{track}.linux.", f"LLGo {track} · Linux · "
    for (suffix, label, unit), points in zip(METRICS, metrics):
        yield {"id": prefix + suffix, "title": title + label, "unit": unit,
               "series": series, "points": points}
    yield {"id": prefix + "runs", "title": title + "Benchmarks per run", "unit": "rows",
           "series": ["Benchmarks"], "points": catalog}


def datasets(pages_root: Path, track: str):
    """Yield the four aligned metric datasets, then the run catalog, oldest first."""
    if track not in CONFIGS:
        raise ValueError("expected main or dev")
    data = pages_root.resolve() / ("data" if track == "main" else "newgen/data")
    try:
        yield from _convert(data, track, read_json(data / "index.json"))
    except (AttributeError, KeyError, TypeError, csv.Error) as error:
        raise ValueError(f"malformed Linux {track} archive") from error
