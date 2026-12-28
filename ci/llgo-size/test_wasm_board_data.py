"""Small Pages fixtures for the WASM Board publisher."""
import json
from pathlib import Path
import tempfile
import unittest

from wasm_board_data import datasets


class WasmBoardDataTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.key = "a" * 40
        self.entry = {"key": self.key, "llgoCommit": self.key, "llgoMainIndex": 31,
                      "path": f"wasm/runs/{self.key}/results.json", "llgoTrack": "newgen",
                      "llgoRepository": "xgo-dev/llgo", "tinygoVersion": "0.41.1",
                      "schemaVersion": 2, "configs": ["Go", "TinyGo", "LLGoNoLTO", "LLGoFullLTO"]}
        self.index = {"schemaVersion": 1, "runs": [self.entry]}
        self.row = {"id": "tsgo", "command": "tsgo", "provenance": "microsoft/TypeScript",
                    "target": {"goos": "js"}, "kind": "compiler", "goVersion": "1.27.0",
                    "values": {"Go": 123, "TinyGo": None, "LLGoNoLTO": None, "LLGoFullLTO": None},
                    "builds": {"Go": {"status": "success", "log": "private-log"},
                               "TinyGo": {"status": "timeout", "log": "private-log"},
                               "LLGoNoLTO": {"status": "failed", "knownIssue": "NewGen runtime.Caller unavailable"}}}
        self.report = {"schemaVersion": 2, "format": "wasm-file-size", "configs": self.entry["configs"],
                       "run": {"llgoTrack": "newgen", "llgoCommit": self.key, "llgoMainIndex": 31,
                               "runnerArch": "X64", "internal": "private-detail"},
                       "benchmarks": [self.row]}

    def write(self, track="dev"):
        directory = self.root / ("data" if track == "main" else "newgen/data") / "wasm"
        path = directory / "runs" / self.key / "results.json"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(self.report))
        (directory / "index.json").write_text(json.dumps(self.index))
        return path

    def test_partial_run_and_late_results(self):
        self.write()
        first = list(datasets(self.root, "dev"))
        self.assertEqual([d["id"] for d in first], [
            "llgo.dev.wasm." + metric for metric in ("baseline", "wasi", "js", "runs")])
        self.assertEqual([d["unit"] for d in first], ["B", "B", "B", "rows"])
        self.assertEqual([len(d["series"]) for d in first], [54, 26, 28, 1])
        baseline, wasi, js, catalog = first
        self.assertEqual(baseline["points"][0]["y"][baseline["series"].index("tsgo.Go")], 123)
        for data in (wasi, js):
            self.assertEqual(data["points"][0]["y"], [None] * len(data["series"]))
        self.assertNotRegex(json.dumps(first), "newgen|NewGen|private-")
        meta = catalog["points"][0]["meta"]
        self.assertEqual(meta["run"]["llgoTrack"], "dev")
        self.assertEqual(meta["run"]["tinygoVersion"], "0.41.1")
        self.assertEqual(meta["run"]["runnerArch"], "X64")
        self.assertEqual(meta["rows"][0]["builds"], {
            "TinyGo": {"status": "timeout"},
            "LLGoNoLTO": {"status": "failed", "knownIssue": "runtime.Caller unavailable"}})
        self.report["benchmarks"].append({
            "id": "println", "command": "println", "kind": "printing", "provenance": "local",
            "values": {"Go": 100, "TinyGo": 98, "LLGoNoLTO": 23, "LLGoFullLTO": 21}})
        self.write()
        merged = list(datasets(self.root, "dev"))
        self.assertEqual(merged, list(datasets(self.root, "dev")))
        revision = merged[3]["points"][0]["meta"]["revision"]
        self.assertRegex(revision, r"^[0-9a-f]{64}$")
        self.assertNotEqual(revision, meta["revision"])
        for old, new in zip(first, merged):
            self.assertEqual(old["series"], new["series"])
            point, = new["points"]
            self.assertEqual((point["x"], point["order"]), (self.key, 31))
            self.assertEqual(point["meta"]["revision"], revision)
        self.assertEqual(merged[1]["points"][0]["y"][-4:-2], [23, 21])
        self.assertEqual(merged[3]["points"][0]["y"], [2])
        self.assertEqual([r["id"] for r in merged[3]["points"][0]["meta"]["rows"]], ["tsgo", "println"])

    def test_main_v1_no_invented_lto_sizes(self):
        self.entry.update(schemaVersion=1, configs=["Go", "TinyGo", "LLGo"], llgoTrack="legacy")
        del self.report["run"]["llgoTrack"]
        self.report.update(schemaVersion=1, configs=self.entry["configs"], benchmarks=[{
            "id": "base64", "command": "base64", "kind": "codec", "provenance": "local",
            "values": {"Go": 1024, "TinyGo": 512, "LLGo": 256}}])
        self.write("main")
        baseline, wasi, js, catalog = datasets(self.root, "main")
        self.assertEqual([len(d["series"]) for d in (baseline, wasi, js)], [46, 44, 48])
        self.assertEqual(baseline["points"][0]["y"][:2], [1024, 512])
        self.assertEqual(wasi["series"][0], "base64.LLGoNoLTO")
        self.assertEqual(wasi["points"][0]["y"], [256] + [None] * 43)
        self.assertEqual(catalog["points"][0]["meta"]["rows"][0]["target"], {"goos": "wasip1"})
        self.assertEqual(catalog["points"][0]["meta"]["run"]["llgoTrack"], "main")

    def test_malformed_snapshot_fails_before_first_dataset(self):
        for obj, change in [(self.entry, {"path": "../results.json"}),
                            (self.entry, {"llgoMainIndex": 99}),
                            (self.entry, {"llgoTrack": "legacy"}),
                            (self.index, {"runs": [self.entry, self.entry]}),
                            (self.report, {"benchmarks": [self.row, self.row]}),
                            (self.report["run"], {"llgoCommit": "b" * 40}),
                            (self.row, {"target": {"goos": "wasip1"}}),
                            (self.row, {"id": "not-in-manifest"}),
                            (self.row, {"command": "Bearer example"}),
                            (self.row["values"], {"LLGo": 12}),
                            (self.row["values"], {"Go": 2**53}),
                            (self.row["values"], {"Go": True}),
                            (self.row["values"], {"TinyGo": 100})]:
            with self.subTest(change=change):
                saved = obj.copy()
                obj.update(change)
                self.write()
                with self.assertRaises(ValueError):
                    next(datasets(self.root, "dev"))
                obj.clear()
                obj.update(saved)

    def test_symlink_rejected(self):
        path = self.write()
        path.unlink()
        path.symlink_to(self.root / "other.json")
        with self.assertRaisesRegex(ValueError, "symlink"):
            next(datasets(self.root, "dev"))
