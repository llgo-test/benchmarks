"""Small Pages fixtures for the public Linux datasets."""
import json
from pathlib import Path
import tempfile
import unittest

from board_data import datasets


class BoardDataTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.data = self.root / "data"
        self.key = "a" * 40
        self.entry = {"key": self.key, "llgoCommit": self.key, "llgoMainIndex": 31,
                      "path": f"runs/{self.key}/results.json", "llgoTrack": "legacy",
                      "llgoRepository": "xgo-dev/llgo", "pullRequestTitle": "Fix build",
                      "pullRequestUrl": "https://github.com/xgo-dev/llgo/pull/42"}
        self.index = {"schemaVersion": 1, "runs": [self.entry], "benchmarkNames": ["Toml", "XGo"]}
        self.row = {"name": "XGo", "values": {"Go": 123}}
        self.report = {"schemaVersion": 1, "format": "bent-benchsize", "configs": ["Go"],
                       "run": {"llgoCommit": self.key, "llgoMainIndex": 999},
                       "benchmarks": [self.row]}

    def write(self):
        path = self.data / f"runs/{self.key}/results.json"
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(self.report))
        (self.data / "index.json").write_text(json.dumps(self.index))
        return path

    def test_main_sparse_history_and_tsv_fallback(self):
        self.report["native"] = {"buildTimes": "build-times.tsv"}
        path = self.write()
        path.with_name("build-times.tsv").write_text(
            "benchmark\tconfiguration\treal-ns\tuser-ns\tsys-ns\nXGo\tGo\t55\t85\t7\n")
        result = list(datasets(self.root, "main"))
        self.assertEqual([d["id"] for d in result], [
            "llgo.main.linux." + m for m in ("withdwarf", "withoutdwarf", "wall", "cpu", "runs")])
        self.assertEqual([d["unit"] for d in result], ["B", "B", "ns", "ns", "rows"])
        revision = result[-1]["points"][0]["meta"]["revision"]
        self.assertRegex(revision, r"^[0-9a-f]{64}$")
        for d, value in zip(result, [123, None, 55, 92]):
            self.assertEqual(d["series"][6], "XGo.Go")
            point, = d["points"]
            self.assertEqual(point["x"], self.key)
            self.assertEqual(point["order"], 31)
            self.assertEqual(point["y"], [None] * 6 + [value] + [None] * 5)
            self.assertEqual(point["meta"], {"Commit": "https://github.com/xgo-dev/llgo/commit/" + self.key,
                                             "PR": self.entry["pullRequestUrl"], "Title": "Fix build",
                                             "revision": revision})
        catalog, = result[-1]["points"]
        self.assertEqual(catalog["y"], [1])
        self.assertNotIn("llgoTrack", catalog["meta"]["run"])
        self.assertEqual(catalog["meta"]["names"], ["XGo"])
        del self.entry["llgoTrack"]
        self.write()
        self.assertEqual(result, list(datasets(self.root, "main")))

    def test_revision_covers_the_entire_public_run(self):
        def revision():
            self.write()
            revisions = {d["points"][0]["meta"]["revision"] for d in datasets(self.root, "main")}
            self.assertEqual(len(revisions), 1)
            return revisions.pop()

        original = revision()
        self.row["values"]["Go"] += 1
        size = revision()
        self.row["buildTimes"] = {"Go": {"wallNs": 41, "cpuNs": 60}}
        timing = revision()
        self.entry["attempt"] = 2
        rerun = revision()
        self.assertEqual(len({original, size, timing, rerun}), 4)
        self.index["runs"] = [dict(reversed(self.entry.items()))]
        self.report["run"]["internal"] = "private"
        self.assertEqual(revision(), rerun)

    def test_dev_paired_reports_and_public_fields(self):
        self.data = self.root / "newgen/data"
        self.entry.update(llgoTrack="newgen", internal="private-index")
        self.report["run"].update(llgoTrack="newgen", secret="private-report")
        self.report.update(schemaVersion=2, configs=["Go", "LLGoFullLTO"], sizeProtocol={"paired": True})
        self.row.update(values={"Go": 123, "LLGoFullLTO": None},
                        sizes={"withDwarf": {"Go": None}, "withoutDwarf": {"Go": 90}},
                        builds={"LLGoFullLTO": {"status": "missing", "log": "private-log"}},
                        buildTimes={"Go": {"wallNs": 30, "cpuNs": 50}})
        self.write()
        result = list(datasets(self.root, "dev"))
        for d, value in zip(result, [None, 90, 30, 50]):
            self.assertEqual(d["series"][3:], ["XGo.Go", "XGo.LLGoNoLTO", "XGo.LLGoFullLTO"])
            self.assertEqual(d["points"][0]["y"], [None] * 3 + [value, None, None])
        self.assertEqual(result[-1]["id"], "llgo.dev.linux.runs")
        meta = result[-1]["points"][0]["meta"]
        self.assertEqual(meta["run"]["llgoTrack"], "dev")
        self.assertTrue(meta["paired"])
        self.assertEqual(meta["missing"], ["XGo.LLGoFullLTO"])
        self.assertNotRegex(json.dumps(result), "newgen|private-")

    def test_index_preserves_gaps_and_json_timings_win(self):
        self.row["buildTimes"] = {"Go": {"wallNs": 41, "cpuNs": 60}}
        self.report["native"] = {"buildTimes": "build-times.tsv"}
        path = self.write()
        path.with_name("build-times.tsv").write_text(
            "benchmark\tconfiguration\treal-ns\tuser-ns\tsys-ns\nXGo\tGo\t55\t85\t7\n")
        older = "b" * 40
        self.index["runs"].append({"key": older, "llgoCommit": older, "llgoMainIndex": 24,
                                  "path": f"runs/{older}/results.json"})
        self.write()
        second = self.data / self.index["runs"][1]["path"]
        second.parent.mkdir(parents=True)
        self.report.update(run={"llgoCommit": older}, native={})
        second.write_text(json.dumps(self.report))
        result = list(datasets(self.root, "main"))
        for d in result:
            self.assertEqual([(p["x"], p["order"]) for p in d["points"]], [(older, 24), (self.key, 31)])
        self.assertEqual(result[2]["points"][1]["y"][6], 41)
        self.assertEqual(result[3]["points"][1]["y"][6], 60)

    def test_off_branch_main_build_has_no_board_position(self):
        other = "e" * 40
        self.index["runs"].append({"key": other, "llgoCommit": other, "llgoMainIndex": None,
                                   "path": f"runs/{other}/results.json"})
        self.write()
        for d in datasets(self.root, "main"):
            self.assertEqual([p["x"] for p in d["points"]], [self.key])
        self.data = self.root / "newgen/data"
        self.write()
        with self.assertRaisesRegex(ValueError, "run order"):
            next(datasets(self.root, "dev"))

    def test_duplicate_run_is_rejected_before_yielding_any_dataset(self):
        self.index["runs"].append(dict(self.entry, llgoMainIndex=30))
        self.write()
        with self.assertRaises(ValueError):
            next(datasets(self.root, "main"))

    def test_invalid_archive(self):
        for obj, change in [(self.entry, {"path": "../results.json"}),
                            (self.entry, {"llgoTrack": "newgen"}),
                            (self.entry, {"pullRequestTitle": "Bearer example"}),
                            (self.entry, {"llgoMainIndex": True}),
                            (self.index, {"benchmarkNames": ["XGo", "XGo"]}),
                            (self.report, {"run": {"llgoCommit": "b" * 40}}),
                            (self.report, {"configs": ["unknown"]}),
                            (self.report, {"native": {"buildTimes": "../escape.tsv"}}),
                            (self.report, {"benchmarks": [self.row, self.row]}),
                            (self.row, {"values": {"Go": 2**53}})]:
            with self.subTest(change=change):
                saved = obj.copy()
                obj.update(change)
                self.write()
                with self.assertRaises(ValueError):
                    next(datasets(self.root, "main"))
                obj.clear()
                obj.update(saved)

    def test_symlink_outside_checkout_is_rejected(self):
        path = self.write()
        other = self.root.parent / "outside.json"
        path.unlink()
        path.symlink_to(other)
        with self.assertRaises(ValueError):
            next(datasets(self.root, "main"))
