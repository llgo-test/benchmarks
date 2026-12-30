import copy
import io
import json
import os
import unittest
from contextlib import redirect_stderr, redirect_stdout
from unittest.mock import patch

import sync_board as board


def sample(metric, *points):
    return {"id": "llgo.dev.linux." + metric, "title": metric, "unit": "B",
            "series": ["XGo.Go"], "points": list(points)}


def point(x, y):
    return {"x": str(x), "order": x, "y": [y], "meta": {"Title": str(x)}}


class SyncTest(unittest.TestCase):
    def setUp(self):
        self.metrics = sample("withdwarf", point(1, 3), point(2, None))
        self.catalog = sample("runs", point(1, 1), point(2, 1))
        self.wanted = [self.metrics, self.catalog]
        self.store = {d["id"]: sample(d["title"]) for d in self.wanted}
        self.writes = []
        self.secrets = {board.secret_name(k): "test-" + k for k in self.store}
        for ctx in (patch.dict(os.environ, self.secrets), patch.object(board, "request", self.api),
                    redirect_stdout(io.StringIO()), redirect_stderr(io.StringIO())):
            ctx.__enter__()
            self.addCleanup(ctx.__exit__, None, None, None)

    def api(self, key, points=None, token=None):
        if points is None:
            return copy.deepcopy(self.store[key])
        self.assertEqual(token, "test-" + key)
        self.writes.append((key, [p["x"] for p in points]))
        current = {p["x"]: p for p in self.store[key]["points"]}
        current.update((p["x"], copy.deepcopy(p)) for p in points)
        self.store[key]["points"] = sorted(current.values(), key=lambda p: p["order"])

    def test_dry_run_publish_repeat_and_correct(self):
        board.sync(self.wanted, False)
        self.assertEqual(self.writes, [])
        board.sync(self.wanted, True)
        self.assertEqual(self.writes, [(d["id"], ["1", "2"]) for d in self.wanted])
        self.writes.clear()
        board.sync(self.wanted, True)
        self.assertEqual(self.writes, [])
        self.metrics["points"][0]["y"] = [9]
        self.catalog["points"][0]["meta"]["Title"] = "new"
        board.sync(self.wanted, True)
        self.assertEqual(self.writes, [(d["id"], ["1"]) for d in self.wanted])

    def test_preflight_never_writes_on_conflict(self):
        key = self.catalog["id"]
        for bad in ({"series": ["wrong"]}, {"unit": "ms"}, {"points": [point(7, 42)]}):
            with self.subTest(bad=bad), patch.dict(self.store[key], bad):
                with self.assertRaises(board.SyncError):
                    board.sync(self.wanted, True)
        del os.environ[board.secret_name(key)]
        with self.assertRaisesRegex(board.SyncError, "BOARD_LINUX_DEV_RUNS"):
            board.sync(self.wanted, True)
        self.assertEqual(self.writes, [])

    def legacy_linux(self):
        for metric in ("withoutdwarf", "wall", "cpu"):
            item = sample(metric, point(1, 3), point(2, 4))
            self.wanted.insert(-1, item)
            os.environ[board.secret_name(item["id"])] = "test-" + item["id"]
        self.store.update((d["id"], copy.deepcopy(d)) for d in self.wanted)
        for data in self.wanted:
            for p in data["points"]:
                p["meta"]["revision"] = p["x"] * 64

    def test_legacy_linux_preserves_only_whole_unchanged_runs(self):
        self.legacy_linux()
        original = copy.deepcopy(self.wanted)
        board.sync(self.wanted, True)
        self.assertEqual(self.writes, [])
        self.assertEqual(self.wanted, original)
        # A change in one metric must promote all five points, including
        # unchanged metrics. Do not touch the second, unchanged SHA.
        self.store[self.metrics["id"]]["points"][0]["y"] = [99]
        board.sync(self.wanted, True)
        self.assertEqual(self.writes, [(d["id"], ["1"]) for d in self.wanted])
        for data in self.wanted:
            changed, legacy = self.store[data["id"]]["points"]
            self.assertEqual(changed, data["points"][0])
            self.assertNotIn("revision", legacy["meta"])
        self.writes.clear()
        board.sync(self.wanted, True)
        self.assertEqual(self.writes, [])

    def test_interrupted_linux_upgrade_finishes_before_catalog(self):
        self.legacy_linux()
        # Even with identical data, a mixed set of revisions must converge.
        self.store[self.metrics["id"]]["points"][0] = copy.deepcopy(self.metrics["points"][0])
        board.sync(self.wanted, True)
        self.assertEqual(self.writes, [(d["id"], ["1"]) for d in self.wanted[1:]])

    def test_linux_revision_change_is_scoped_to_one_track(self):
        self.legacy_linux()
        main = copy.deepcopy(self.wanted)
        for data in main:
            key = data["id"]
            data["id"] = key.replace(".dev.", ".main.")
            self.store[data["id"]] = dict(copy.deepcopy(self.store[key]), id=data["id"])
        self.store[self.catalog["id"]]["points"][0]["meta"]["Title"] = "previous"
        board.sync(main + self.wanted, True)
        self.assertEqual(self.writes, [(d["id"], ["1"]) for d in self.wanted])

    def test_missing_legacy_linux_metric_is_not_preserved(self):
        self.legacy_linux()
        self.store[self.metrics["id"]]["points"].pop()
        board.sync(self.wanted, True)
        self.assertEqual(self.writes, [(d["id"], ["2"]) for d in self.wanted])

    def test_rejected_correction_does_not_block_new_commit(self):
        def limited(key, points=None, token=None):
            for i, p in enumerate(points or []):
                if p["x"] == "1":
                    raise board.Denied(i)
            return self.api(key, points, token)
        self.store[self.metrics["id"]]["points"] = [point(1, 99)]
        with patch.object(board, "request", limited), self.assertRaisesRegex(board.SyncError, "7-day"):
            board.sync(self.wanted, True)
        self.assertEqual(self.writes, [(d["id"], ["2"]) for d in self.wanted])
        board.sync(self.wanted, True)
        self.assertEqual(list(self.store.values()), self.wanted)

    def test_verify_before_publishing_catalog(self):
        def lost(key, points=None, token=None):
            if points is None:
                return self.api(key)
        with patch.object(board, "request", lost), self.assertRaisesRegex(board.SyncError, "readback"):
            board.sync(self.wanted, True)
        self.assertEqual(self.store[self.catalog["id"]]["points"], [])

    def test_suite_and_secret_isolation(self):
        for suite in ("linux", "wasm", "performance"):
            converter = suite + "_datasets"
            metric = "runtime" if suite == "performance" else "runs"
            key = f"llgo.dev.{suite}.{metric}"
            self.assertEqual(board.secret_name(key), f"BOARD_{suite.upper()}_DEV_{metric.upper()}")
            args = ["sync_board.py", "/pages", "--track", "dev"]
            if suite != "linux":
                args.extend(["--suite", suite, "--apply"])
            with patch("sys.argv", args), patch.object(board, converter, return_value=[key]) as convert, \
                    patch.object(board, "sync") as sync:
                board.main()
            convert.assert_called_once_with(board.Path("/pages"), "dev")
            sync.assert_called_once_with([key], suite != "linux")

    def test_batching(self):
        self.metrics["points"] = [point(i, i) for i in range(1, 206)]
        board.sync([self.metrics], True)
        self.assertEqual([len(batch) for _, batch in self.writes], [100, 100, 5])


class TransportTest(unittest.TestCase):
    @patch("sync_board.time.sleep")
    @patch("sync_board.http.client.HTTPSConnection")
    def test_transient_failure_retries_same_payload(self, connect, sleep):
        conn = connect.return_value
        conn.request.side_effect = [TimeoutError(), None]
        conn.getresponse.return_value.status = 204
        board.request("llgo.main.linux.cpu", [point(1, 2)], "test")
        first, second = conn.request.call_args_list
        self.assertEqual(first, second)
        self.assertEqual(first.args, ("POST", "/v1/datasets/llgo.main.linux.cpu/points"))
        self.assertEqual(json.loads(first.kwargs["body"]), {"points": [point(1, 2)]})
        self.assertEqual(first.kwargs["headers"]["Authorization"], "Bearer test")
        sleep.assert_called_once()

    @patch("sync_board.http.client.HTTPSConnection")
    def test_no_redirects_or_response_body_in_errors(self, connect):
        conn = connect.return_value
        response = conn.getresponse.return_value
        response.read.return_value = b'{"error":"private","index":0}'
        response.status = 403
        with self.assertRaises(board.Denied):
            board.request("llgo.main.linux.cpu", [point(1, 2)], "private")
        response.status = 307
        with self.assertRaisesRegex(board.SyncError, "307") as result:
            board.request("llgo.main.linux.cpu", [point(1, 2)], "private")
        self.assertNotIn("private", str(result.exception))
        self.assertEqual(connect.call_count, 2)
