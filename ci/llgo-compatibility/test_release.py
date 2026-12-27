"""Exercise both release jobs against local Git repositories only."""
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest


CI = Path(__file__).resolve().parents[1]
CHECKOUT = CI / "llgo-compatibility/checkout-release.sh"


class ReleaseTest(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        self.origin = self.root / "source"
        self.env = {
            **os.environ,
            "GIT_ALLOW_PROTOCOL": "file",
            "GIT_CONFIG_GLOBAL": os.devnull,
            "GIT_CONFIG_COUNT": "1",
            "GIT_CONFIG_KEY_0": f"url.{self.origin.as_uri()}.insteadOf",
            "GIT_CONFIG_VALUE_0": "https://github.com/xgo-dev/llgo.git",
            "GITHUB_EVENT_NAME": "repository_dispatch",
            "DISPATCH_EVENT": "llgo-newgen-released",
            "DISPATCH_SOURCE_REPOSITORY": "xgo-dev/llgo",
            "DISPATCH_LLGO_REPOSITORY": "xgo-dev/llgo",
        }

    def command(self, *args, cwd=None, **variables):
        return subprocess.run(args, cwd=cwd or self.root, env={**self.env, **variables},
                              check=True, capture_output=True, text=True).stdout.strip()

    def source(self, *args):
        return self.command("git", *args, cwd=self.origin)

    def releases(self):
        self.command("git", "init", "-b", "dev", self.origin)
        self.source("config", "user.name", "Fixture")
        self.source("config", "user.email", "fixture@example.com")
        self.source("config", "uploadpack.allowFilter", "true")
        (self.origin / "file").write_text("released")
        self.source("add", "file")
        self.source("commit", "-m", "shared history")
        self.source("tag", "v0.9.9")
        (self.origin / "cmd/llgo").mkdir(parents=True)
        (self.origin / "cmd/llgo/flags.go").write_text("package main")
        self.source("add", "cmd/llgo/flags.go")
        self.source("commit", "-m", "release")
        self.source("tag", "-a", "v2.0.0-pre.1", "-m", "prerelease")
        release = self.source("rev-parse", "HEAD")
        self.source("commit", "--allow-empty", "-m", "advance dev")
        self.source("checkout", "-b", "main", "v0.9.9")
        self.source("commit", "--allow-empty", "-m", "legacy")
        self.source("tag", "v1.0.0")
        return release, self.source("rev-parse", "HEAD")

    def checkout(self, commit, tag, **variables):
        work = Path(tempfile.mkdtemp(dir=self.root))
        env_file = work / "env"
        self.command(CHECKOUT, cwd=work, GITHUB_ENV=str(env_file),
                     DISPATCH_LLGO_TAG=tag, DISPATCH_LLGO_COMMIT=commit, **variables)
        self.assertEqual(self.command("git", "rev-parse", "HEAD", cwd=work / ".ci/llgo"), commit)
        self.assertEqual((work / ".ci/llgo/file").read_text(), "released")
        env = dict(row.split("=", 1) for row in env_file.read_text().splitlines())
        self.assertEqual((work / ".ci/go-version").read_text().strip(), env["GO_VERSION"])
        return env

    def test_release_tracks_and_legacy_retry(self):
        release, legacy = self.releases()
        env = self.checkout(release, "v2.0.0-pre.1")
        self.assertEqual(env["LLGO_TRACK"], "newgen")
        self.assertEqual(env["LLVM_VERSION"], "23")
        self.assertEqual(env["GO_VERSION"], "1.27.0")
        env = self.checkout(legacy, "v1.0.0", DISPATCH_EVENT="llgo-tag-released")
        self.assertEqual(env["LLGO_TRACK"], "legacy")
        env = self.checkout(legacy, "", DISPATCH_EVENT="llgo-compatibility-rerun")
        self.assertEqual(env["LLGO_TAG"], "")

    def test_rejects_mismatched_sha_unrelated_history_and_bad_inputs(self):
        release, legacy = self.releases()
        for commit, tag, override, reason in [
            (legacy, "v2.0.0-pre.1", {}, "expected"),
            (legacy, "v1.0.0", {}, "outside dev history"),
            (self.source("rev-parse", "v0.9.9"), "v0.9.9", {}, "NewGen compiler layout"),
            (release[:8], "v2.0.0-pre.1", {}, "invalid LLGo repository or commit"),
            (release, "v2.0.0-pre.1", {"DISPATCH_SOURCE_REPOSITORY": "other/repo"}, "repository"),
            (release, "v2.0.0-pre.1", {"DISPATCH_LLGO_REPOSITORY": "other/repo"}, "repository"),
            (release, "", {}, "invalid LLGo release tag"),
            (release, "../dev", {}, "invalid LLGo release tag"),
            (release, "v1\nKEY=bad", {}, "invalid LLGo release tag"),
        ]:
            with self.subTest(tag=tag, commit=commit, override=override):
                with self.assertRaises(subprocess.CalledProcessError) as raised:
                    self.checkout(commit, tag, **override)
                self.assertIn(reason, raised.exception.stderr)

    def test_newgen_and_legacy_publications_share_only_the_pages_checkout(self):
        pages = self.root / "pages"
        remote = self.root / "remote"
        self.command("git", "init", "--bare", remote)
        self.command("git", "init", "-b", "pages", pages)
        self.command("git", "remote", "add", "origin", remote, cwd=pages)
        (pages / "index.html").write_text("keep existing site")
        site = self.root / "site"
        shutil.copytree(CI / "llgo-size/site", site)
        (site / "track.js").write_text("// tracks")
        run = self.root / "run"
        run.mkdir()
        for filename in ["benchstat.csv", "benchstat.txt"]:
            (run / filename).write_text("benchstat")
        tag = "v2.0.0-pre.1"
        for suite in ["compatibility", "performance"]:
            publish = CI / f"llgo-{suite}/publish.sh"
            for track in ["legacy", "newgen"]:
                metadata = {"llgoTag": tag, "id": track}
                if track == "newgen":
                    metadata["llgoTrack"] = track
                (run / "results.json").write_text(json.dumps({"run": metadata}))
                self.command(publish, run, pages, site)
            for track, base in [("legacy", pages), ("newgen", pages / "newgen")]:
                index = json.loads((base / "data" / suite / "index.json").read_text())
                [row] = index["runs"]
                self.assertEqual(row["llgoTrack"], track)
                self.assertEqual(row["path"], f"{suite}/runs/{tag}/results.json")
                saved = json.loads((base / "data" / row["path"]).read_text())
                self.assertEqual(saved["run"]["id"], track)
            for unsafe in [{"llgoTag": ".."}, {"llgoTag": tag, "llgoTrack": "../../other"}]:
                (run / "results.json").write_text(json.dumps({"run": unsafe}))
                with self.assertRaises(subprocess.CalledProcessError):
                    self.command(publish, run, pages, site)
        self.assertEqual((pages / "index.html").read_text(), "keep existing site")
        self.assertEqual((pages / "track.js").read_text(), "// tracks")
        self.assertFalse((pages / "newgen/track.js").exists())
        self.assertFalse((pages / "newgen/.git").exists())
        self.assertEqual(self.command("git", "rev-parse", "HEAD", cwd=pages),
                         self.command("git", "rev-parse", "pages", cwd=remote))
