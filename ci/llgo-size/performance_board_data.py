"""Publish each benchstat report as one atomic Board point."""
from datetime import datetime, timezone
import json
import math
from pathlib import Path
import re

from board_data import read_json


CONFIGS = ("Go", "LLGo", "LLGoFullLTO")
RUN_FIELDS = ("id", "attempt", "createdAt", "sourceCommit", "llgoRepository", "llgoCommit",
              "llgoTag", "goVersion", "llvmVersion", "workflowUrl")
EPOCH = datetime(1970, 1, 1, tzinfo=timezone.utc)


def _run(entry, run, track):
    archive_track = "legacy" if track == "main" else "newgen"
    if (any(item.get("llgoTrack", "legacy") != archive_track for item in (entry, run))
            or any(entry[k] != run[k] for k in RUN_FIELDS)
            or not re.fullmatch(r"[a-f0-9]{40}", run["llgoCommit"])
            or entry["key"] != (run["llgoTag"] or run["llgoCommit"])):
        raise ValueError("inconsistent performance revision or track")
    if (not all(isinstance(run[k], str) for k in RUN_FIELDS if k != "attempt")
            or type(run["attempt"]) is not int or run["attempt"] <= 0
            or type(run["repetitions"]) is not int or run["repetitions"] <= 0):
        raise ValueError("invalid performance run metadata")
    public = {k: entry[k] for k in (*RUN_FIELDS, "key", "path")}
    public.update(llgoTrack=track, repetitions=run["repetitions"])
    env = run["benchmarkEnvironment"]
    public["benchmarkEnvironment"] = {k: env[k] for k in ("goos", "goarch", "cpu") if k in env}
    if not all(isinstance(v, str) for v in public["benchmarkEnvironment"].values()):
        raise ValueError("invalid performance environment")
    return public


def _measurements(report):
    if (report["schemaVersion"] != 1 or report["format"] != "benchstat"
            or report["metric"] != "sec/op" or tuple(report["configs"]) != CONFIGS
            or not report["benchmarks"]):
        raise ValueError("expected a nonempty benchstat sec/op report")
    seen, rows = set(), []
    ratios = [[], []]
    for row in report["benchmarks"]:
        # Different subcases can have the same benchmark name. Only shortname
        # includes both the suite and all the encoded subcase parameters.
        public = {k: row[k] for k in ("shortname", "suite", "case", "benchmark")}
        if (not all(isinstance(v, str) and v for v in public.values())
                or row["shortname"] in seen or set(row["values"]) != set(CONFIGS)):
            raise ValueError("invalid or duplicate performance case")
        seen.add(row["shortname"])
        values = public["values"] = {}
        for config in CONFIGS:
            result = row["values"][config]
            value = result["value"]
            if type(value) not in (int, float) or not math.isfinite(value) or value <= 0:
                raise ValueError("expected a positive median")
            fields = ("ci",) if config == "Go" else ("ci", "delta", "p")
            if not all(isinstance(result[k], str) for k in fields):
                raise ValueError("invalid benchstat statistics")
            values[config] = {k: result[k] for k in ("value", *fields)}
            if config != "Go":
                delta = result["deltaPercent"]
                if delta is not None and (type(delta) not in (int, float) or not math.isfinite(delta)):
                    raise ValueError("invalid percentage")
                values[config]["deltaPercent"] = delta
        rows.append(public)
        for column, config in zip(ratios, CONFIGS[1:]):
            column.append(values[config]["value"] / values["Go"]["value"])
    # Like the size charts, give each measured case the same weight. Use the
    # actual medians, including when benchstat reports an insignificant delta.
    return rows, [100] + [math.fsum(column) / len(rows) * 100 for column in ratios]


def _points(data, track):
    index = read_json(data / "performance/index.json")
    if index["schemaVersion"] != 1 or not isinstance(index["runs"], list) or not index["runs"]:
        raise ValueError("invalid performance index")
    seen, points = set(), []
    for entry in reversed(index["runs"]):
        key = entry["key"]
        if (not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._+-]{0,511}", key) or ".." in key
                or key in seen or entry["path"] != f"performance/runs/{key}/results.json"):
            raise ValueError("invalid performance key or path")
        seen.add(key)
        report = read_json(data / entry["path"])
        run = _run(entry, report["run"], track)
        # Pages orders both releases and untagged manual runs by publication.
        # An absolute timestamp keeps existing orders stable on late imports.
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?Z", run["createdAt"]):
            raise ValueError("invalid performance publication timestamp")
        stamp = datetime.fromisoformat(run["createdAt"][:-1] + "+00:00")
        order = (stamp - EPOCH) // datetime.resolution
        if not 0 < order < 2**53 or (points and order <= points[-1]["order"]):
            raise ValueError("invalid performance run order")
        rows, y = _measurements(report)
        meta = {"run": run, "benchmarks": rows}
        encoded = json.dumps(meta, ensure_ascii=False, allow_nan=False)
        if (len(encoded.encode()) > 64 * 1024 or not all(math.isfinite(v) and v > 0 for v in y)
                or re.search(r"\\u0000|bd_[a-f0-9]{24}\.|gh[porus]_|github_pat_|-----BEGIN |[Bb]earer ", encoded)):
            raise ValueError("invalid or unsafe public performance point")
        points.append({"x": key, "order": order, "y": y, "meta": meta})
    return points


def datasets(pages_root: Path, track: str):
    if track not in ("main", "dev"):
        raise ValueError("expected main or dev")
    data = pages_root.resolve() / ("data" if track == "main" else "newgen/data")
    try:
        yield {"id": f"llgo.{track}.performance.runtime",
               "title": f"LLGo {track} · Runtime relative to Go", "unit": "%",
               "series": ["Go", "LLGo", "LLGo full LTO"], "points": _points(data, track)}
    except (AttributeError, KeyError, TypeError, OverflowError) as error:
        raise ValueError(f"malformed performance {track} archive") from error
