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
RESOLVE = CI / "llgo-compatibility/resolve-manual.sh"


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
        setup = self.origin / ".github/actions/setup-deps/action.yml"
        setup.parent.mkdir(parents=True)
        setup.write_text('inputs:\n  llvm-version:\n    default: "22"\n  other:\n    default: "19"\n')
        self.source("add", ".github")
        self.source("commit", "-m", "legacy")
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
        self.assertEqual(env["LLGO_COMMIT"], commit)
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

    def test_manual_revision_resolution(self):
        release, legacy = self.releases()
        output = self.root / "output"
        self.env.update(GITHUB_EVENT_NAME="workflow_dispatch", GITHUB_REF="refs/heads/main",
                        GITHUB_OUTPUT=str(output))
        for branch, revision, commit, tag in [
            ("dev", "", self.source("rev-parse", "dev"), ""),
            ("main", "", legacy, ""),
            ("dev", "v2.0.0-pre.1", release, "v2.0.0-pre.1"),
            ("main", "v1.0.0", legacy, "v1.0.0"),
            ("dev", release, release, ""),
        ]:
            with self.subTest(branch=branch, revision=revision):
                output.write_text("")
                self.command(RESOLVE, LLGO_BRANCH=branch, LLGO_REVISION=revision)
                values = dict(row.split("=", 1) for row in output.read_text().splitlines())
                self.assertEqual((values["commit"], values["tag"]), (commit, tag))
        for branch, revision in [("other", release), ("dev", "v2.0.0-missing"), ("dev", "../dev"),
                                 ("dev", "v1\nKEY=bad"), ("dev", release[:8])]:
            with self.subTest(branch=branch, revision=revision), self.assertRaises(subprocess.CalledProcessError):
                self.command(RESOLVE, LLGO_BRANCH=branch, LLGO_REVISION=revision)

    def test_manual_checkout(self):
        release, legacy = self.releases()
        self.env.update(GITHUB_EVENT_NAME="workflow_dispatch", GITHUB_REF="refs/heads/main",
                        DISPATCH_EVENT="", DISPATCH_SOURCE_REPOSITORY="", DISPATCH_LLGO_REPOSITORY="")
        for branch, commit, tag, track in [
            ("dev", release, "", "newgen"),
            ("dev", release, "v2.0.0-pre.1", "newgen"),
            ("main", legacy, "", "legacy"),
            ("main", legacy, "v1.0.0", "legacy"),
        ]:
            with self.subTest(branch=branch, tag=tag):
                env = self.checkout(commit, tag, MANUAL_BRANCH=branch)
                self.assertEqual((env["LLGO_TRACK"], env["LLGO_TAG"]), (track, tag))
                self.assertEqual(env["LLVM_VERSION"], "22" if branch == "main" else "23")
        for branch, commit, tag, override, reason in [
            ("dev", legacy, "", {}, "outside dev history"),
            ("main", release, "", {}, "outside main history"),
            ("other", release, "", {}, "invalid LLGo branch"),
            ("dev", "", "", {}, "invalid LLGo repository or commit"),
            ("dev", self.source("rev-parse", "v0.9.9"), "", {}, "NewGen compiler layout"),
            ("dev", self.source("rev-parse", "dev"), "v2.0.0-pre.1", {}, "expected"),
            ("dev", release, "", {"GITHUB_REF": "refs/heads/other"}, "benchmarks main"),
        ]:
            with self.subTest(branch=branch, commit=commit, tag=tag, override=override):
                with self.assertRaises(subprocess.CalledProcessError) as raised:
                    self.checkout(commit, tag, MANUAL_BRANCH=branch, **override)
                self.assertIn(reason, raised.exception.stderr)

    def test_rejects_mismatched_sha_unrelated_history_and_bad_inputs(self):
        release, legacy = self.releases()
        for commit, tag, override, reason in [
            (self.source("rev-parse", "dev"), "v2.0.0-pre.1", {}, "expected"),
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

    def pages_repository(self):
        pages = self.root / "pages"
        remote = self.root / "remote"
        self.command("git", "init", "--bare", remote)
        self.command("git", "init", "-b", "pages", pages)
        self.command("git", "remote", "add", "origin", remote, cwd=pages)
        return pages, remote

    def test_retry_drops_stale_compatibility_output(self):
        pages, _ = self.pages_repository()
        run = self.root / "run"
        (run / "bench").mkdir(parents=True)
        commit = "b" * 40
        (run / "results.json").write_text(json.dumps({"run": {"llgoCommit": commit}}))
        log = run / "LLGo.log"
        stdout = run / "bench/run.LLGo.stdout"
        log.write_text("first run")
        stdout.write_text("first results")
        publish = CI / "llgo-compatibility/publish.sh"
        self.command(publish, run, pages, CI / "llgo-size/site")
        raw = pages / "data/compatibility/runs" / commit / "raw"
        self.assertEqual((raw / "LLGo.stdout").read_text(), "first results")
        stdout.unlink()
        log.write_text("retry")
        self.command(publish, run, pages, CI / "llgo-size/site")
        self.assertEqual((raw / "LLGo.log").read_text(), "retry")
        self.assertFalse((raw / "LLGo.stdout").exists())

    def test_newgen_and_legacy_publications_share_only_the_pages_checkout(self):
        pages, remote = self.pages_repository()
        (pages / "index.html").write_text("keep existing site")
        site = self.root / "site"
        shutil.copytree(CI / "llgo-size/site", site)
        (site / "track.js").write_text("// tracks")
        run = self.root / "run"
        run.mkdir()
        for filename in ["benchstat.csv", "benchstat.txt"]:
            (run / filename).write_text("benchstat")
        tag = "v2.0.0-pre.1"
        commit = "a" * 40
        for suite in ["compatibility", "performance"]:
            publish = CI / f"llgo-{suite}/publish.sh"
            for script in ("board.js", "linux-board.js", "wasm-board.js"):
                (pages / script).unlink(missing_ok=True)
            for track in ["legacy", "newgen"]:
                metadata = {"llgoTag": tag, "llgoCommit": commit, "id": track}
                if track == "newgen":
                    metadata["llgoTrack"] = track
                for result in [metadata, {**metadata, "llgoTag": "", "id": track + "-manual"}]:
                    (run / "results.json").write_text(json.dumps({"run": result}))
                    self.command(publish, run, pages, site)
            for script in ("board.js", "linux-board.js", "wasm-board.js"):
                self.assertEqual((pages / script).read_bytes(), (site / script).read_bytes())
            for track, base in [("legacy", pages), ("newgen", pages / "newgen")]:
                index = json.loads((base / "data" / suite / "index.json").read_text())
                self.assertCountEqual([row["key"] for row in index["runs"]], [tag, commit])
                for row in index["runs"]:
                    key = row["key"]
                    self.assertEqual(row["llgoTrack"], track)
                    self.assertEqual((row["llgoCommit"], row["llgoTag"]), (commit, tag if key == tag else ""))
                    self.assertEqual(row["path"], f"{suite}/runs/{key}/results.json")
                    saved = json.loads((base / "data" / row["path"]).read_text())
                    self.assertEqual(saved["run"]["id"], track if key == tag else track + "-manual")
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
