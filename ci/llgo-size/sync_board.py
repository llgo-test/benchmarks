#!/usr/bin/env python3
"""Reconcile published benchmark measurements with Board. Default to a dry run."""
import argparse
import http.client
import json
import os
from pathlib import Path
import sys
import time

from board_data import METRICS as LINUX_METRICS, datasets as linux_datasets
from performance_board_data import datasets as performance_datasets
from wasm_board_data import datasets as wasm_datasets


class SyncError(RuntimeError):
    pass


def request(dataset, points=None, token=None):
    # Never follow redirects or use an origin supplied by the archive.
    url = "/v1/datasets/" + dataset
    headers = {"Accept": "application/json", "Cache-Control": "no-cache"}
    method, body = "GET", None
    if points is None:
        url += "?limit=0"
    else:
        url += "/points"
        method = "POST"
        headers.update({"Content-Type": "application/json", "Authorization": "Bearer " + token})
        body = json.dumps({"points": points}, allow_nan=False, ensure_ascii=False).encode()
    for attempt in range(3):
        conn = http.client.HTTPSConnection("board.xgo.dev", timeout=45)
        try:
            conn.request(method, url, body=body, headers=headers)
            response = conn.getresponse()
            data = response.read()
            if response.status == (200 if method == "GET" else 204):
                return json.loads(data) if method == "GET" else None
            if response.status == 403 and points:
                # A denied batch is atomic. Report the offending commit, never
                # credentials or arbitrary response text from the server.
                i = json.loads(data).get("index")
                if type(i) is int and 0 <= i < len(points):
                    raise Denied(i)
            if response.status not in (429, 500, 502, 503, 504) or attempt == 2:
                raise SyncError(f"{dataset}: {method} HTTP {response.status}")
        except (http.client.HTTPException, OSError) as exc:
            if attempt == 2:
                raise SyncError(f"{dataset}: {method} failed ({type(exc).__name__})") from exc
        finally:
            conn.close()
        # Board accepts an identical POST after a lost response.
        time.sleep(2 ** attempt)


class Denied(Exception):
    """Board refused a specific point in a batch without writing any points."""


def secret_name(dataset):
    _, track, suite, metric = dataset.split(".")
    return f"BOARD_{suite.upper()}_{track.upper()}_{metric.upper()}"


def difference(expected, actual):
    key = expected["id"]
    if any(actual.get(k) != expected[k] for k in ("id", "title", "unit", "series")):
        raise SyncError(f"{key}: unexpected Board schema, check series order and units")
    current = {p["x"]: p for p in actual["points"]}
    source = {p["x"]: p for p in expected["points"]}
    if len(current) != len(actual["points"]) or current.keys() - source.keys():
        raise SyncError(f"{key}: inconsistent history, refresh the pages checkout")
    insert = [p for x, p in source.items() if x not in current]
    rewrite = [p for x, p in source.items() if x in current and p != current[x]]
    return insert, rewrite


def preserve_legacy_linux(wanted, current):
    # Existing points may be outside the seven-day rewrite window. Keep
    # their original representation only when the entire run still matches.
    matches = {}
    for data in wanted:
        prefix, metric = data["id"].rsplit(".", 1)
        if not prefix.endswith(".linux"):
            continue
        stored = {p["x"]: p for p in current[data["id"]]["points"]}
        for point in data["points"]:
            old = stored.get(point["x"])
            if old is None or "revision" not in point["meta"]:
                continue
            meta = point["meta"].copy()
            del meta["revision"]
            if old == dict(point, meta=meta):
                matches.setdefault((prefix, point["x"]), {})[metric] = old
    required = {name for name, _, _ in LINUX_METRICS} | {"runs"}
    legacy = {k: row for k, row in matches.items() if row.keys() == required}
    for data in wanted:
        prefix, metric = data["id"].rsplit(".", 1)
        if prefix.endswith(".linux"):
            points = [legacy.get((prefix, p["x"]), {}).get(metric, p) for p in data["points"]]
            data = dict(data, points=points)
        yield data


def sync(wanted, apply):
    # Validate the full snapshot before writing. An absent archive entry must
    # never cause deletion. A changed point replaces its whole tuple and meta.
    plan = {}
    current = {data["id"]: request(data["id"]) for data in wanted}
    wanted = list(preserve_legacy_linux(wanted, current))
    for data in wanted:
        key = data["id"]
        new, changed = difference(data, current[key])
        print(f"{key}: {len(new)} new, {len(changed)} changed, {len(data['points'])} total")
        if new or changed:
            plan[key] = new + changed
    if not apply or not plan:
        return

    missing = [secret_name(k) for k in plan if not os.environ.get(secret_name(k))]
    if missing:
        raise SyncError("missing credentials: " + ", ".join(missing))

    # Process each track in metric order with its catalog last. If an old
    # correction needs wider permissions, still publish independent commits.
    denied = set()
    for data in wanted:
        key = data["id"]
        if key not in plan:
            continue
        track = key.split(".")[1]
        pending = [p for p in plan[key] if (track, p["x"]) not in denied]
        for start in range(0, len(pending), 100):
            batch = pending[start:start + 100]
            while batch:
                try:
                    request(key, batch, os.environ[secret_name(key)])
                    break
                except Denied as error:
                    point = batch.pop(error.args[0])
                    denied.add((track, point["x"]))
                    print(f"{key}: permission denied for {point['x']}", file=sys.stderr)
        # Verify every value, including nulls, ordering and metadata, before
        # making a new commit visible in the catalog.
        actual = request(key)
        if denied:
            def visible(row):
                return (track, row["x"]) not in denied
            actual = dict(actual, points=list(filter(visible, actual["points"])))
            data = dict(data, points=list(filter(visible, data["points"])))
        if actual != data:
            raise SyncError(f"{key}: Board readback mismatch")
        print(f"{key}: verified {len(data['points'])} points")
    if denied:
        raise SyncError(f"{len(denied)} commits need review. Check token scope and the 7-day rewrite window.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pages", type=Path, help="root of a current pages checkout")
    parser.add_argument("--suite", choices=["linux", "wasm", "performance"], default="linux", help="default: linux")
    parser.add_argument("--track", choices=["main", "dev"], help="only sync one track")
    parser.add_argument("--apply", action="store_true", help="write differences to board.xgo.dev")
    args = parser.parse_args()
    datasets = {"linux": linux_datasets, "wasm": wasm_datasets, "performance": performance_datasets}[args.suite]
    tracks = [args.track] if args.track else ["main", "dev"]
    try:
        sync([d for track in tracks for d in datasets(args.pages, track)], args.apply)
    except (OSError, ValueError, SyncError) as error:
        sys.exit(f"Board sync failed: {error}")


if __name__ == "__main__":
    main()
