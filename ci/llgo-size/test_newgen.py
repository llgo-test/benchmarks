"""NewGen routing and publication checks, using only local fixtures."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import textwrap
import tomllib
import unittest


HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
SUITE = ROOT / ".github/workflows/llgo-binary-size-suite.yml"
PERFORMANCE_WORKFLOW = ROOT / ".github/workflows/llgo-runtime-performance.yml"


class NewGenTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.env = {**os.environ, "GIT_ALLOW_PROTOCOL": "file",
                    "LLGO_TRACK": "newgen", "LLGO_COMMIT": "same-key"}

    def command(self, *args, **variables):
        return subprocess.run(args, cwd=self.root, env={**self.env, **variables},
                              check=True, text=True, capture_output=True)

    def test_selects_exact_dev_revision_without_overwriting_legacy_pin(self):
        (self.root / "ci").symlink_to(ROOT / "ci")
        block = SUITE.read_text().split("      - name: Read pinned toolchain versions", 1)[1]
        script = textwrap.dedent(block.split("        run: |\n", 1)[1].split("      - uses:", 1)[0])
        env_file = self.root / "env"
        sha = "a" * 40
        self.env.update(GITHUB_ENV=str(env_file), GITHUB_EVENT_NAME="repository_dispatch",
                        DISPATCH_SOURCE_REPOSITORY="xgo-dev/llgo", DISPATCH_LLGO_REPOSITORY="xgo-dev/llgo",
                        DISPATCH_LLGO_COMMIT=sha, MANUAL_LLGO_COMMIT="")
        self.command("bash", "-c", script)
        settings = dict(line.split("=", 1) for line in env_file.read_text().splitlines())
        self.assertEqual(settings["LLGO_BRANCH"], "dev")
        self.assertEqual(settings["LLGO_COMMIT"], sha)
        self.assertEqual(settings["GO_VERSION"], "1.27.0")
        self.assertEqual(settings["WASM_GO_VERSION"], "1.26.2")
        self.assertEqual(settings["LLVM_VERSION"], "23")
        self.command("bash", "-c", script, LLGO_TRACK="legacy")
        settings = dict(line.split("=", 1) for line in env_file.read_text().splitlines())
        self.assertEqual(settings["LLGO_BRANCH"], "main")
        self.assertEqual(settings["LLGO_COMMIT"], sha)
        for override in [{"DISPATCH_SOURCE_REPOSITORY": "other/repo"},
                         {"DISPATCH_LLGO_COMMIT": "short"}, {"LLGO_TRACK": "../other"}]:
            with self.assertRaises(subprocess.CalledProcessError):
                self.command("bash", "-c", script, **override)

    def test_newgen_publishes_separate_paired_sizes_timings_and_wasm(self):
        configs = ROOT / "cmd/bent/configs"
        modes = tomllib.loads((configs / "configurations-llgo-newgen.toml").read_text())["Configurations"]
        self.assertEqual([mode["Name"] for mode in modes], ["Go", "LLGoNoLTO", "LLGoFullLTO"])
        self.assertEqual([mode["BuildFlags"] for mode in modes[1:]], [["-Os", "-lto=off"], ["-Os", "-lto=full"]])
        cases = tomllib.loads((configs / "benchmarks-llgo-size.toml").read_text())["Benchmarks"]
        bench = self.root / "bench"
        bench.mkdir()
        for mode in modes:
            stem = "fixture." + mode["Name"]
            rows = []
            for case in cases:
                name = case["Name"]
                rows.extend(f"Benchmark{name[0].upper() + name[1:]} 1 {size} {metric}-bytes\n"
                            for metric, size in [("total", 101), ("with-dwarf", 101), ("without-dwarf", 80)])
            (bench / (stem + ".benchsize")).write_text("".join(rows))
            (bench / (stem + ".build")).write_text(
                "BenchmarkToml 1 32 build-real-ns/op 20 build-user-ns/op 10 build-sys-ns/op\n")
        self.command("bash", HERE / "report.sh", self.root)
        results = self.root / "results"
        doc = json.loads((results / "results.json").read_text())
        self.assertEqual(doc["run"]["llgoTrack"], "newgen")
        row = next(item for item in doc["benchmarks"] if item["name"] == "Toml")
        self.assertEqual(row["buildTimes"]["LLGoFullLTO"]["wallNs"], 32)
        self.assertEqual(row["sizes"]["withoutDwarf"]["LLGoFullLTO"], 80)

        remote, pages, wasm = [self.root / name for name in ("remote.git", "pages", "wasm")]
        self.command("git", "init", "--bare", remote)
        self.command("git", "init", "-b", "pages", pages)
        self.command("git", "-C", pages, "remote", "add", "origin", remote)
        legacy = pages / "data/runs/same-key.json"
        legacy.parent.mkdir(parents=True)
        legacy.write_text("legacy fixture")
        wasm.mkdir()
        (wasm / "results.json").write_text(json.dumps({"format": "wasm-file-size", "run": doc["run"]}))
        for name in ("summary.md", "sizes.tsv"):
            (wasm / name).write_text("fixture")
        publish = ["bash", HERE / "publish.sh", results, pages, HERE / "site", "", wasm]
        self.command(*publish)
        self.assertEqual(legacy.read_text(), "legacy fixture")
        self.assertFalse((pages / "data/index.json").exists())
        self.assertTrue((pages / "track.js").is_file())
        self.assertTrue((pages / "board.js").is_file())
        self.assertTrue((pages / "linux-board.js").is_file())
        self.assertTrue((pages / "wasm-board.js").is_file())
        data = pages / "newgen/data"
        for path in ["index.json", "wasm/index.json"]:
            [entry] = json.loads((data / path).read_text())["runs"]
            self.assertEqual(entry["llgoTrack"], "newgen")
            self.assertTrue((data / entry["path"]).is_file())
        self.assertTrue((data / "trends.json").is_file())
        with self.assertRaises(subprocess.CalledProcessError):
            self.command(*publish, LLGO_TRACK="legacy")

    def test_newgen_performance_uses_explicit_o2_config(self):
        configs = ROOT / "cmd/bent/configs"
        legacy = tomllib.loads((configs / "configurations-llgo-performance.toml").read_text())["Configurations"]
        newgen = tomllib.loads((configs / "configurations-llgo-performance-newgen.toml").read_text())["Configurations"]
        self.assertEqual([mode["Name"] for mode in legacy], ["Go", "LLGo", "LLGoFullLTO"])
        self.assertEqual([mode["Name"] for mode in newgen], ["Go", "LLGo", "LLGoFullLTO"])
        self.assertNotIn("BuildFlags", legacy[1])
        self.assertEqual(legacy[2]["BuildFlags"], ["-lto=full"])
        self.assertEqual(newgen[0], legacy[0])
        self.assertEqual([mode["BuildFlags"] for mode in newgen[1:]], [["-O2", "-lto=off"], ["-O2", "-lto=full"]])
        for legacy_mode, newgen_mode in zip(legacy[1:], newgen[1:]):
            for field in ("Compiler", "Root", "OmitVetFlag", "UseBuildCache", "RunFlags", "RunEnv"):
                self.assertEqual(newgen_mode[field], legacy_mode[field])

        block = PERFORMANCE_WORKFLOW.read_text().split("      - name: Run the selected Bent comparison", 1)[1]
        script = textwrap.dedent(block.split("        run: |\n", 1)[1].split("      - name:", 1)[0])
        selection = script.split("mkdir -p .ci/bent-performance\n", 1)[1].split("(\n", 1)[0]
        selection = selection + 'printf "%s\\n" "$config"\n'
        self.assertIn('-C="$config"', script)
        self.assertEqual(self.command("bash", "-c", selection, LLGO_TRACK="newgen").stdout.strip(),
                         "configurations-llgo-performance-newgen.toml")
        self.assertEqual(self.command("bash", "-c", selection, LLGO_TRACK="legacy").stdout.strip(),
                         "configurations-llgo-performance.toml")
