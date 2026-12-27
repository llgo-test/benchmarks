#!/usr/bin/env python3
"""Turn one Go/TinyGo/LLGo WASM build round into publishable results."""

from __future__ import annotations

import csv
import json
import math
import os
import re
import shlex
import sys
from datetime import datetime, timezone
from pathlib import Path


# Shared with run.sh via --configs; flags are passed as separate TSV fields.
PROTOCOL = {
    "Go": ["build", "-trimpath", "-ldflags=-s -w"],
    "TinyGo": ["build", "-opt=z", "-no-debug"],
    "LLGoNoLTO": ["build", "-a", "-Oz"],
    "LLGoDeadcodeDrop": ["build", "-a", "-Oz", "-deadcodedrop"],
    "LLGoFullLTONoGlobalDCE": ["build", "-a", "-Oz", "-lto=full", "-globaldce=false"],
    "LLGoFullLTOGlobalDCE": ["build", "-a", "-Oz", "-lto=full", "-globaldce=true"],
}
NEWGEN_PROTOCOL = {
    "Go": PROTOCOL["Go"],
    "TinyGo": PROTOCOL["TinyGo"],
    "LLGoNoLTO": ["build", "-Oz", "-lto=off"],
    "LLGoFullLTO": ["build", "-Oz", "-lto=full"],
}
# LLGo main's WASI external-clang path needs explicit LTO flags. Keep them
# visible in the published protocol. -a prevents reuse of archives created
# with different ambient CCFLAGS (not yet part of LLGo's cache fingerprint).
ENVIRONMENT = {
    "LLGoFullLTONoGlobalDCE": {"CCFLAGS": "-flto=full", "LDFLAGS": "-Wl,--lto-O2"},
    "LLGoFullLTOGlobalDCE": {
        "CCFLAGS": "-flto=full -fvirtual-function-elimination -fwhole-program-vtables",
        "LDFLAGS": "-Wl,--lto-O2",
    },
}
CONFIGS = list(PROTOCOL)
LLGO_CONFIGS = CONFIGS[2:]
LABELS = {
    "Go": "Go", "TinyGo": "TinyGo", "LLGoNoLTO": "LLGo · no LTO",
    "LLGoDeadcodeDrop": "LLGo · deadcode drop",
    "LLGoFullLTONoGlobalDCE": "LLGo · full LTO (GlobalDCE off)",
    "LLGoFullLTOGlobalDCE": "LLGo · full LTO + GlobalDCE",
    "LLGoFullLTO": "LLGo · full LTO",
}

# The freestanding NewGen runtime currently lacks runtime.Caller. Keep the
# exception narrow. New applications and unexpected errors are always required.
CALLER_BLOCKED_APPS = {
    "base64", "checksum", "convolution", "fibonacci", "grep", "glob",
    "json-roundtrip", "llimport", "path-report", "sha256", "word-count", "tsgo",
}
CALLER_DIAGNOSTIC = re.compile(
    r"llgo build: dag: typecheck internal/reflectlite: .*/src/internal/reflectlite/value\.go:\d+:\d+: "
    r"error\[LLGO0200\]: undefined: runtime\.Caller\nCompiler exit status: 1\n",
)

APP_ID = re.compile(r"[a-z0-9][a-z0-9-]*")


def read_manifest(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8") as source:
        rows = list(csv.DictReader(source, delimiter="\t"))
    expected = {"id", "command", "source", "provenance", "kind", "description", "tinygo", "repository", "revision", "go_version"}
    if not rows or set(rows[0]) not in (expected, expected | {"goos"}):
        raise ValueError(f"{path}: expected columns {sorted(expected)}")
    seen: set[str] = set()
    for row in rows:
        row.setdefault("goos", "wasip1")
        if row["goos"] not in {"wasip1", "js"}:
            raise ValueError(f"{path}: unsupported WASM host")
        app_id = row["id"]
        if not APP_ID.fullmatch(app_id) or app_id in seen:
            raise ValueError(f"{path}: invalid or duplicate app id {app_id!r}")
        if not all(row[field] for field in expected):
            raise ValueError(f"{path}: empty field in app {app_id!r}")
        if row["tinygo"] not in {"required", "optional"}:
            raise ValueError(f"{path}: invalid TinyGo policy for {app_id!r}")
        if row["repository"] == "-":
            if row["revision"] != "-":
                raise ValueError(f"{path}: local app cannot have an external revision")
        elif not re.fullmatch(r"https://github\.com/[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+\.git", row["repository"]) or not re.fullmatch(r"[0-9a-f]{40}", row["revision"]):
            raise ValueError(f"{path}: external app requires a repository URL and full commit SHA")
        if row["go_version"] != "default" and not re.fullmatch(r"1\.\d+\.\d+", row["go_version"]):
            raise ValueError(f"{path}: invalid Go version")
        if Path(row["source"]).is_absolute() or ".." in Path(row["source"]).parts or "\\" in row["source"]:
            raise ValueError(f"{path}: entry must stay inside its source root")
        seen.add(app_id)
    return rows


def read_sizes(path: Path, protocol: dict = PROTOCOL) -> dict[str, dict]:
    with path.open(newline="", encoding="utf-8") as source:
        rows = list(csv.DictReader(source, delimiter="\t"))
    expected = {"app", "config", "bytes", "status"}
    if not rows or set(rows[0]) != expected:
        raise ValueError(f"{path}: expected columns {sorted(expected)}")
    sizes: dict[str, dict] = {}
    for row in rows:
        app_id, config, status = row["app"], row["config"], row["status"]
        results = sizes.setdefault(app_id, {})
        if config not in protocol or config in results:
            raise ValueError(f"{path}: unknown or duplicate config {config!r} for {app_id!r}")
        value = None if row["bytes"] == "null" else int(row["bytes"])
        if status not in {"success", "failed", "timeout"} or (status == "success") != (value is not None):
            raise ValueError(f"{path}: inconsistent status/size for {app_id!r}/{config}")
        if value is not None and value <= 0:
            raise ValueError(f"{path}: non-positive size for {app_id!r}/{config}")
        results[config] = {"bytes": value, "status": status}
    return sizes


def comparisons(benchmarks: list[dict], configs: list[str]) -> dict:
    result = {}
    for baseline in ("Go", "TinyGo"):
        result[baseline] = {}
        for config in configs[2:]:
            ratios = [row["values"][config] / row["values"][baseline] for row in benchmarks
                      if row["values"][config] and row["values"][baseline]]
            result[baseline][config] = {
                "ratio": math.exp(sum(map(math.log, ratios)) / len(ratios)) if ratios else None,
                "samples": len(ratios),
            }
    return result


def env_number(name: str) -> int | None:
    try:
        return int(os.environ.get(name, ""))
    except ValueError:
        return None


def workflow_url(repository: str, run_id: str) -> str:
    explicit = os.environ.get("LLGO_WASM_WORKFLOW_URL", "")
    if explicit:
        return explicit
    if repository and run_id:
        return f"https://github.com/{repository}/actions/runs/{run_id}"
    return ""


def protocol_for(track: str) -> dict:
    if track == "newgen":
        return NEWGEN_PROTOCOL
    if track == "legacy":
        return PROTOCOL
    raise ValueError(f"unknown LLGo track: {track!r}")


def build_document(manifest: list[dict[str, str]], sizes: dict[str, dict], track: str = "legacy") -> dict:
    protocol = protocol_for(track)
    configs = list(protocol)
    manifest_ids = {row["id"] for row in manifest}
    if set(sizes) != manifest_ids:
        missing = sorted(manifest_ids - set(sizes))
        extra = sorted(set(sizes) - manifest_ids)
        raise ValueError(f"size rows do not match app manifest; missing={missing}, extra={extra}")

    benchmarks = []
    for app in manifest:
        results = sizes[app["id"]]
        if set(results) != set(configs):
            raise ValueError(f"incomplete configuration set for {app['id']!r}")
        for config, result in results.items():
            value, status = result["bytes"], result["status"]
            if status == "success" and type(value) is int and value > 0:
                continue
            if status in {"failed", "timeout"} and value is None:
                continue
            raise ValueError(f"invalid build result: {app['id']}/{config}")
        benchmarks.append({
            "id": app["id"],
            "command": app["command"],
            "source": app["source"],
            "provenance": app["provenance"],
            "kind": app["kind"],
            "description": app["description"],
            "tinygo": app["tinygo"],
            "target": {"goos": app.get("goos", "wasip1"), "goarch": "wasm"},
            "repository": app.get("repository", "-"),
            "revision": app.get("revision", "-"),
            "goVersion": os.environ.get("GO_VERSION", "") if app.get("go_version", "default") == "default" else app["go_version"],
            "values": {config: results[config]["bytes"] for config in configs},
            "builds": {config: {"status": results[config]["status"],
                                "log": f"logs/{app['id']}.{config}.log"} for config in configs},
        })

    repository = os.environ.get("GITHUB_REPOSITORY", "")
    run_id = os.environ.get("GITHUB_RUN_ID", "")
    run = {
        "id": run_id or "manual",
        "attempt": env_number("GITHUB_RUN_ATTEMPT"),
        "number": env_number("GITHUB_RUN_NUMBER"),
        "createdAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        "repository": repository,
        "sourceCommit": os.environ.get("GITHUB_SHA", ""),
        "ref": os.environ.get("GITHUB_REF_NAME", ""),
        "llgoTrack": track,
        "llgoRepository": os.environ.get("LLGO_REPOSITORY", ""),
        "llgoCommit": os.environ.get("LLGO_COMMIT", ""),
        "llgoMainIndex": env_number("LLGO_MAIN_INDEX"),
        "llgoCommittedAt": os.environ.get("LLGO_COMMITTED_AT", ""),
        "llgoBuildGoVersion": os.environ.get("LLGO_BUILD_GO_VERSION", ""),
        "goVersion": os.environ.get("GO_VERSION", ""),
        "llvmVersion": os.environ.get("LLVM_VERSION", ""),
        "tinygoVersion": os.environ.get("TINYGO_VERSION", ""),
        "binaryenVersion": os.environ.get("BINARYEN_VERSION", ""),
        "event": os.environ.get("GITHUB_EVENT_NAME", ""),
        "workflowUrl": workflow_url(repository, run_id),
        "runnerOS": os.environ.get("RUNNER_OS", ""),
        "runnerArch": os.environ.get("RUNNER_ARCH", ""),
        "runnerImage": os.environ.get("ImageOS", ""),
    }
    return {
        "suite": os.environ.get("WASM_SUITE", "all"),
        "schemaVersion": 2,
        "format": "wasm-file-size",
        "run": run,
        "target": {"goos": "wasip1" if all(app.get("goos", "wasip1") == "wasip1" for app in manifest) else "per-application", "goarch": "wasm"},
        "configs": configs,
        "configLabels": {config: LABELS[config] for config in configs},
        "comparisons": comparisons(benchmarks, configs),
        "comparisonsByTarget": {target: comparisons([row for row in benchmarks if row["target"]["goos"] == target], configs)
                                for target in sorted({row["target"]["goos"] for row in benchmarks})},
        "metric": "total-bytes",
        "protocol": {
            **protocol,
            "LLGoPostLink": ["LLGo NewGen and wasm-ld"] if track == "newgen" else
                            ["LLGo-pinned Binaryen", "Upstream target-specific post-link processing"],
            "LLGoPostLinkByTarget": {
                "wasip1": "WASI Preview 1 direct .wasm output",
                "js": "GoJS direct .wasm output",
            } if track == "newgen" else {
                "wasip1": "LLGo pre-Asyncify optimization, Asyncify and standardized exception translation",
                "js": "Upstream Emscripten driver; its Binaryen optimization level is not overridden by this benchmark",
            },
            "sameGoToolchain": len({app["goVersion"] for app in benchmarks}) == 1,
            "sameGoToolchainPerApplication": True,
            "modulePolicy": "GOFLAGS=-mod=readonly -p=1, GO111MODULE=on, GOWORK=off; no module rewrites",
            "sourcePolicy": "Download pinned upstream commits and build original entries with unchanged modules",
            "environment": {config: {"CCFLAGS": "", "LDFLAGS": "", "CFLAGS": "", **ENVIRONMENT.get(config, {})}
                            for config in configs},
            "resources": {"parallelBuilds": 1, "GOMAXPROCS": os.environ.get("GOMAXPROCS", "2"),
                          "BINARYEN_CORES": os.environ.get("BINARYEN_CORES", "2"),
                          "GOFLAGS": "-mod=readonly -p=1",
                          "buildTimeoutSeconds": float(os.environ.get("LLGO_BUILD_TIMEOUT_SECONDS", "1200"))},
            "sizeScope": "Final .wasm only; any JS host glue is excluded from size",
            "cachePolicy": "LLGo NewGen package cache with explicit LTO mode" if track == "newgen" else
                           "LLGo -a rebuilds all packages so ambient flag changes cannot reuse stale archives",
        },
        "toolHashes": {} if track == "newgen" else {"LLGo wasm-opt": os.environ.get("LLGO_WASM_OPT_SHA256", "")},
        "toolVersions": {
            "Go": os.environ.get("GO_ACTUAL_VERSION", ""),
            "TinyGo": os.environ.get("TINYGO_ACTUAL_VERSION", ""),
            "LLGo": os.environ.get("LLGO_ACTUAL_VERSION", ""),
            "Clang": os.environ.get("CLANG_ACTUAL_VERSION", ""),
            "Wasm linker": os.environ.get("WASM_LD_ACTUAL_VERSION", ""),
            "TinyGo wasm-opt": os.environ.get("TINYGO_WASM_OPT_ACTUAL_VERSION", ""),
            **({} if track == "newgen" else {"LLGo wasm-opt": os.environ.get("LLGO_WASM_OPT_ACTUAL_VERSION", "")}),
        },
        "benchmarks": benchmarks,
        "native": {
            "summary": "summary.md",
            "tsv": "sizes.tsv",
            "binaryDir": "raw",
        },
    }


def check_failures(document: dict, output_dir: Path) -> int:
    required = 0
    for app in document["benchmarks"]:
        for config, build in app["builds"].items():
            if build["status"] == "success":
                continue
            cell = f"{app['id']}/{config}"
            if config == "TinyGo" and app["tinygo"] == "optional":
                print(f"[wasm-size] optional build failed: {cell}", file=sys.stderr)
                continue
            if (document["run"]["llgoTrack"] == "newgen" and config.startswith("LLGo")
                    and build["status"] == "failed" and app["id"].removesuffix("-js") in CALLER_BLOCKED_APPS):
                log = output_dir / build["log"]
                if log.is_file() and CALLER_DIAGNOSTIC.fullmatch(log.read_text(errors="replace")):
                    build["knownIssue"] = "NewGen runtime.Caller unavailable"
                    print(f"::warning::{cell} failed: {build['knownIssue']} (see {build['log']})", file=sys.stderr)
                    continue
            required += 1
            print(f"[wasm-size] required build failed: {cell} (see {build['log']})", file=sys.stderr)
    return required


def write_summary(document: dict, path: Path) -> None:
    lines = ["# WASM binary size", "", "Per-application WASM host (wasip1 or js); smaller is better. JS glue is excluded.",
             "Each application uses the same pinned Go toolchain across compilers; per-application versions are recorded below.", ""]
    configs = document["configs"]
    for config in configs:
        environment = " ".join(f"{key}={value!r}" for key, value in document["protocol"]["environment"][config].items() if value)
        lines.append(f"- {LABELS[config]}: `{environment + ' ' if environment else ''}{shlex.join(document['protocol'][config])}`")
    lines += ["", "LLGo NewGen emits .wasm directly via wasm-ld." if document["run"].get("llgoTrack") == "newgen"
              else "LLGo uses target-specific upstream Emscripten/Binaryen processing; see the recorded protocol.",
              "TinyGo uses its separately pinned Binaryen release.",
              "Failed builds are shown as — and excluded from comparisons; logs are included in the CI artifact.", ""]
    failures = [(app, config) for app in document["benchmarks"] for config in configs
                if app["builds"][config]["status"] != "success"]
    if failures:
        lines += ["## Failed builds", "", "| Application | Configuration | Policy | Status | Log |",
                  "| --- | --- | --- | --- | --- |"]
        for app, config in failures:
            policy = "optional" if config == "TinyGo" and app["tinygo"] == "optional" else "required"
            policy = app["builds"][config].get("knownIssue", policy)
            log = app["builds"][config]["log"]
            lines.append(f"| {app['id']} | {config} | {policy} | {app['builds'][config]['status']} | [{log}]({log}) |")
        lines.append("")
    lines += ["| Application | Target | Go toolchain | Source repository | Commit | Entry |",
              "| --- | --- | --- | --- | --- | --- |"]
    for app in document["benchmarks"]:
        lines.append(f"| {app['id']} | {app['target']['goos']}/wasm | {app['goVersion']} | {app['repository']} | {app['revision']} | {app['source']} |")
    lines.append("")
    for target, target_comparisons in document["comparisonsByTarget"].items():
        for baseline in ("Go", "TinyGo"):
            lines += [f"## {target}/wasm binary size (vs. {baseline})", "",
                      "| LLGo mode | Geometric mean / baseline | Valid samples |",
                      "| --- | ---: | ---: |"]
            for config, result in target_comparisons[baseline].items():
                value = result["ratio"]
                ratio = "—"
                if value is not None:
                    ratio = f"{value:.3g}x" if value < 0.001 else f"{value:.3f}x"
                lines.append(f"| {LABELS[config]} | {ratio} | {result['samples']} |")
            lines += ["", f"| Application | {baseline} bytes | LLGo mode | LLGo bytes | vs. {baseline} |",
                      "| --- | ---: | --- | ---: | ---: |"]
            for row in document["benchmarks"]:
                if row["target"]["goos"] != target:
                    continue
                reference = row["values"][baseline]
                for config in configs[2:]:
                    value = row["values"][config]
                    delta = "—"
                    if value and reference:
                        precision = 3 if value / reference < 0.001 else 1
                        delta = f"{(value / reference - 1) * 100:+.{precision}f}%"
                    lines.append(f"| `{row['command']}` | {reference or '—'} | {LABELS[config]} | {value or '—'} | {delta} |")
            lines.append("")
    path.write_text("\n".join(lines), encoding="utf-8")


def main(argv: list[str]) -> int:
    track = os.environ.get("LLGO_TRACK", "legacy")
    protocol = protocol_for(track)
    if len(argv) == 3 and argv[1] == "--configs":
        # Validate policy and identifiers before run.sh starts any compiler.
        read_manifest(Path(argv[2]))
        for config, flags in protocol.items():
            environment = ENVIRONMENT.get(config, {})
            print("\t".join([config, "CCFLAGS=" + environment.get("CCFLAGS", ""),
                             "LDFLAGS=" + environment.get("LDFLAGS", ""), *flags]))
        return 0
    if len(argv) != 4:
        print("usage: report.py MANIFEST_TSV SIZES_TSV OUTPUT_DIR", file=sys.stderr)
        return 2
    manifest_path, sizes_path, output_dir = map(Path, argv[1:])
    output_dir.mkdir(parents=True, exist_ok=True)
    try:
        document = build_document(read_manifest(manifest_path), read_sizes(sizes_path, protocol), track)
    except (OSError, ValueError) as error:
        print(error, file=sys.stderr)
        return 1
    failures = check_failures(document, output_dir)
    with (output_dir / "results.json").open("w", encoding="utf-8") as destination:
        json.dump(document, destination, indent=2)
        destination.write("\n")
    write_summary(document, output_dir / "summary.md")
    if failures:
        print(f"[wasm-size] {failures} required builds failed; all results and logs were retained", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
