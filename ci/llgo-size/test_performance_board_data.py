"""Small release and manual performance archives for the Board sync."""
import copy
import json
from pathlib import Path
import tempfile
import unittest

from performance_board_data import datasets


def case(name, median, llgo, full):
    def result(value):
        return {"value": value, "ci": "3%", "delta": "~", "deltaPercent": None, "p": "p=0.5 n=5"}
    return {"shortname": "suite-" + name, "suite": "suite", "case": name, "benchmark": "Same",
            "values": {"Go": {"value": median, "ci": "1%"}, "LLGo": result(llgo),
                       "LLGoFullLTO": result(full)}}


class PerformanceTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.run = {"id": "25", "attempt": 2, "createdAt": "2026-04-04T00:00:00.123456Z",
                    "sourceCommit": "a" * 40, "llgoRepository": "xgo-dev/llgo", "llgoCommit": "b" * 40,
                    "llgoTag": "v1.0.0-pre.3", "goVersion": "1.26.2", "llvmVersion": "23",
                    "workflowUrl": "https://github.com/llgo-test/benchmarks/actions/runs/25"}
        self.rows = [case("Same%2Fsmall", 1e-6, 2e-6, 1e-6), case("Same%2Fbig", 1, 0.5, 2)]
        self.report = {"schemaVersion": 1, "format": "benchstat", "metric": "sec/op",
                       "configs": ["Go", "LLGo", "LLGoFullLTO"], "benchmarks": self.rows,
                       "run": dict(self.run, repetitions=5, private="private-data",
                                   benchmarkEnvironment={"cpu": "host", "log": "private-data"})}

    def write(self, track="main"):
        base = self.root / ("newgen/data" if track == "dev" else "data")
        key = self.run["llgoTag"] or self.run["llgoCommit"]
        path = f"performance/runs/{key}/results.json"
        report = base / path
        report.parent.mkdir(parents=True, exist_ok=True)
        report.write_text(json.dumps(self.report))
        index = base / "performance/index.json"
        entries = json.loads(index.read_text())["runs"] if index.exists() else []
        entries.insert(0, dict(self.run, key=key, path=path))
        index.write_text(json.dumps({"schemaVersion": 1, "runs": entries}))
        return report

    def test_equal_weight_subcases_and_native_benchstat_metadata(self):
        self.rows[0]["values"]["Go"]["log"] = "private-data"
        self.write()
        first, = datasets(self.root, "main")
        self.assertEqual(first["series"], ["Go", "LLGo", "LLGo full LTO"])
        self.assertEqual(first["unit"], "%")
        point, = first["points"]
        self.assertEqual(point["x"], self.run["llgoTag"])
        self.assertEqual(point["order"] % 1000000, 123456)
        self.assertEqual(point["y"], [100, 125, 150])
        self.assertNotIn("private-data", json.dumps(point))
        self.assertEqual(point["meta"]["benchmarks"][1], self.rows[1])
        self.assertEqual(point["meta"]["run"]["benchmarkEnvironment"], {"cpu": "host"})
        for obj in (self.run, self.report["run"]):
            obj.update(llgoTag="v1.0.0", createdAt="2026-04-04T00:00:00.123457Z")
        self.rows.pop()
        self.write()
        second, = datasets(self.root, "main")
        self.assertEqual(second["points"][0], point)
        self.assertEqual(second["points"][1]["y"], [100, 200, 100])
        self.assertEqual(len(second["points"][1]["meta"]["benchmarks"]), 1)

    def test_untagged_dev(self):
        for obj in (self.run, self.report["run"]):
            obj.update(llgoTag="", llgoTrack="newgen")
        self.write("dev")
        data, = datasets(self.root, "dev")
        self.assertEqual(data["id"], "llgo.dev.performance.runtime")
        self.assertEqual(data["points"][0]["x"], self.run["llgoCommit"])
        self.assertNotIn("newgen", json.dumps(data))

    def test_bad_reports_rejected_before_publication(self):
        for mutate in (lambda r: r.update(metric="ns/op"), lambda r: r["run"].update(llgoTrack="newgen"),
                       lambda r: r["run"].update(llgoCommit="0" * 40),
                       lambda r: r["benchmarks"].append(self.rows[0]),
                       lambda r: r["benchmarks"][0].update(case="a" * 65536),
                       lambda r: r["benchmarks"][0].update(case="github_pat_example"),
                       lambda r: r["benchmarks"][0]["values"].pop("Go"),
                       lambda r: r["benchmarks"][0]["values"]["LLGo"].update(value=0),
                       lambda r: r["benchmarks"][0]["values"]["Go"].update(value=float("nan"))):
            with self.subTest(mutate=mutate):
                report = copy.deepcopy(self.report)
                mutate(report)
                path = self.write()
                path.write_text(json.dumps(report))
                with self.assertRaises(ValueError):
                    list(datasets(self.root, "main"))
                (self.root / "data/performance/index.json").unlink()

    def test_archive_path_and_duplicate_revision(self):
        self.write()
        self.write()
        with self.assertRaises(ValueError):
            list(datasets(self.root, "main"))
        index = self.root / "data/performance/index.json"
        item = json.loads(index.read_text())["runs"][0]
        item["path"] = "../outside.json"
        index.write_text(json.dumps({"schemaVersion": 1, "runs": [item]}))
        with self.assertRaises(ValueError):
            list(datasets(self.root, "main"))
