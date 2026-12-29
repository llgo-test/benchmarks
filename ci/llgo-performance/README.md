# LLGo runtime performance

This job compares the pinned Go and LLGo toolchains with Bent. It runs the
checked-in cases five times each with a 500 ms benchmark target, grouped by
benchmark to reduce time-local runner noise, and publishes the raw Bent output,
native benchstat text/CSV, and a structured result used by the
runtime-performance Pages table. Benchstat uses a 90% confidence interval
because its default 95% interval requires at least six samples.

The `xgo-dev/llgo` release workflow sends the exact tag and commit. To run
performance alone or alongside compatibility without publishing an LLGo
release, use [LLGo manual benchmarks](../llgo-compatibility/README.md#manual-benchmarks).
Ordinary pushes and pull requests do not start a performance run.

The selected set contains 68 cases screened on Ubuntu/amd64 from
`benchmarks-100.toml`. The original screening compiled and ran every case
with Go, legacy LLGo and legacy LLGo full LTO. Both legacy execution-time
ratios were within 20x of the Go baseline. The workflow checks sample
completeness. Hosted-runner measurements are too variable to enforce a
performance threshold.

The `pages` branch keeps `main` runs under `data/performance/runs/<tag-or-sha>/` and
`dev` runs under `newgen/data/performance/runs/<tag-or-sha>/`. Both use the same
cases and repetition count. Because LLGo `dev` defaults to `-O0` when no
optimization flag is passed, `dev` uses
`configurations-llgo-performance-newgen.toml` with explicit `-O2 -lto=off` and
`-O2 -lto=full`, while `main` keeps `configurations-llgo-performance.toml`. The
[shared release checks](../llgo-compatibility/README.md#release-tracks) cover
prereleases and verify tags before building the compiler.

The `performance.html` view follows benchstat's layout. It uses Go as the
baseline and shows LLGo and LLGo full-LTO values, confidence ranges,
deltas and p-values side by side. The Pages root now shows the
WASM size comparison, while `linux.html` retains the Linux binary-size and
build-time history.

The suite versions come from `cmd/bent/configs/suites.toml`. Keep those versions
pinned for comparable history; update them deliberately in a reviewed change.

## Runtime history on Board

[main](https://llgo-test.github.io/benchmarks/performance.html) and
[dev](https://llgo-test.github.io/benchmarks/performance.html?track=dev)
each read one public dataset, `llgo.main.performance.runtime` or
`llgo.dev.performance.runtime`. Each release tag (or full LLGo commit SHA
for an untagged run) identifies one point. Order follows the Pages publication
timestamp in UTC microseconds. A rerun replaces the complete point, including
the statistics used to build the table.

The default **All** view plots Go, LLGo and LLGo full LTO, in that order.
Go is 100%. For each compiler, divide each case's median time by its Go median
from the same run, then take the arithmetic mean of the ratios and multiply by
100. Lower is faster. A value of 120% means 20% more time per operation.
Every case has equal weight. The tooltip shows how many cases were measured
out of the union across the selected branch. The case mix, CPU and compiler
versions can change between runs.

Select one benchmark to see absolute medians. The full benchstat `shortname`
identifies each subcase. A case missing from a release leaves a gap. The
table selector independently changes the report and download links. Board
stores the per-case medians, confidence intervals, deltas and p-values in
the same point's metadata. Raw samples, text and CSV remain on Pages.
The page checks the small Pages index for newer reports and falls back to
Pages if Board is behind, unavailable or inconsistent. Append `?source=pages`
or `?track=dev&source=pages` to bypass Board. Without the widget, the page
renders the same values as SVG.

### Sync and recovery

[Sync runtime performance to Board](../../.github/workflows/llgo-performance-board-sync.yml)
reconciles both tracks after release and manual performance jobs, Pages
refreshes and publisher changes. PR checks use fixtures without credentials.
The `board-performance` GitHub environment allows only the `main` branch.
It contains two independent secrets, `BOARD_PERFORMANCE_MAIN_RUNTIME` and
`BOARD_PERFORMANCE_DEV_RUNTIME`. Each token allows inserts and rewrites within
seven days of first insertion in its own dataset. Keep delete disabled.
Rotate each token before expiry using the Board admin portal and update its
environment secret.

Preview differences with a current checkout of the `pages` branch.

```sh
python3 ci/llgo-size/sync_board.py /path/to/pages --suite performance
```

Add `--track main` or `--track dev` to check a single branch. Manual workflow
dispatch also defaults to preview. Select **Write differences to Board** on
`main` to apply and verify updates. The sync never deletes history. Review
corrections older than seven days separately. If a report exceeds Board's
64 KiB metadata limit, the converter fails before writing either dataset.
