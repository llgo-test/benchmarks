# LLGo binary-size CI

## Compiler history

The dashboard defaults to **main**. Select **dev** or
[open the dev WASI view](https://llgo-test.github.io/benchmarks/?track=dev).
Navigation, search and chart data follow the selected LLGo branch.
Old links with `?track=newgen` still select `dev`. The archive identifiers
are stable across label changes.

| LLGo branch | Report field `llgoTrack` | Pages directory |
| --- | --- | --- |
| `main` | `legacy` | `data/` |
| `dev` | `newgen` | `newgen/data/` |

The `llgoMainIndex` field gives the first-parent position within the selected
branch. The `ref` field identifies the benchmarks workflow checkout.

- `llgo-main-updated` runs the dispatched SHA and updates the `main` pin.
  `llgo-dev-updated` runs the dispatched SHA without changing that pin.
  Only first-parent commits on LLGo `dev` are accepted for the dev history.
- To replay a revision, run **LLGo binary size** on benchmarks `main` with
  `track=dev` and an optional full `llgo_commit`. An empty SHA selects
  the current dev tip once for both runners. Native backfills need
  [LLGo #3542](https://github.com/xgo-dev/llgo/pull/3542) or later for `-a`. The existing `suite` and
  `wasm_only` options still apply. The test job for a dev configuration
  change runs the standard suite on the PR without publishing.
- Both branches measure the same nine native cases and verify DWARF pairs.
  The dev branch uses Go 1.27.0, LLVM 23 and explicit `-Os -lto=off` and `-Os -lto=full`
  (matching `main`'s default `-Os`, since `dev` defaults to `-O0`).
  It has no legacy pass plugin. Bent requests a full rebuild (`-a`) for
  all three compilers because the dev compiler does not
  produce a standard-library cache seed. Compare timings within one branch.
  The [WASM protocol](../llgo-wasm-size/README.md) keeps per-app Go toolchains.
- Configure the receiving workflows before enabling the LLGo sender.
  Keep the generation identifier and data path stable if the upstream branch
  is renamed. Changing the branch selector is a separate migration.

## Measurements on main

The workflow builds a small Bent subset in six configurations:

1. native Go;
2. LLGo without LTO;
3. LLGo without LTO and with Go deadcode drop enabled;
4. LLGo full LTO with GlobalDCE disabled;
5. LLGo full LTO with GlobalDCE enabled;
6. LLGo full LTO, GlobalDCE, and the MethodByName LTO plugin.

The Bent suites include `toml`, `aws_restjson`, `dustin_humanize` (its
`BenchmarkParseBigBytes` case), `k8s_workqueue`, `uber_zap`, `gorm_schema`,
`etcdctl`, `XGo`, and `iXGo`. These cover widely used AWS SDK,
human-readable byte parsing, Kubernetes, Uber, GORM, the etcd command-line client,
and the Go+ toolchain. The GORM schema package is a real MethodByName consumer: its
package-global readonly `callbackTypes` slice supplies the callback names used
by `reflect.Value.MethodByName`. It therefore exercises the plugin through the
same `go test -c` path as the other test-mode results.
The etcdctl case sets `BuildMode = "build"` and exercises the new `go build` /
`llgo build` path against `go.etcd.io/etcd/etcdctl/v3`. All configurations use
Bent's configured build concurrency.

Every benchmark/configuration pair is built exactly once. Each configuration
first prewarms the standard-library packages required by the selected suites.
Every measured build then receives a private copy of that seed, so it can reuse
the standard library but cannot reuse module dependencies or target packages
compiled by an earlier pair. Native Go and LLGo follow the same cache policy;
the workflow also disables setup-go's cross-run build-cache restore. LLGo's
package-cache fingerprint still separates the LTO and plugin configurations.
The required suite set explicitly includes `dustin_humanize`'s `BenchmarkParseBigBytes`.
The report includes every configured case even when its Go baseline or all its
builds are missing. Missing measurements are `null`, displayed as gaps, and
excluded from comparisons. It writes partial results before returning failure.
Bent limits compile failures to the affected configuration and suite, allowing
other configurations and cases to continue; `-build-only` returns failure after
completing the remaining builds if any dependency acquisition or measured build failed.

`llgo-version.env` supplies the default pinned LLGo, Go, LLVM, and TinyGo
versions for branch and manual runs. The workflow also runs when Bent itself changes, so its
compiler integration remains covered. The workflow stores a Markdown summary
and TSV result as an artifact. The summary also contains Bent's native per-case
build timings; `build-times.tsv`, `timing-summary.md`, `download-timings.log`,
and raw `.build` files are retained for diagnosing slow downloads or builds.
The pinned LLVM toolchain is installed from the versioned apt.llvm.org
repository after its signing-key fingerprint is checked.
The dashboard treats Bent's `user + sys` time as the comparable build-time
metric. Wall time remains visible as a reference because concurrent builds and
runner scheduling can make it unsuitable for commit-to-commit comparisons.
The published dashboard presents wall time as its primary human-facing duration
and retains `user + sys` as secondary diagnostic context. Binary size and wall
time use separate commit matrices on the same page; each cell is ranked against
the other build modes for the same benchmark and commit, with smaller values
receiving the stronger favorable background. Matrix rows are visually grouped
by benchmark: the benchmark name appears once at the start of its build modes,
and a full-width separator marks the next benchmark. The row set is the union
of every published run, so a historical benchmark remains visible with `—` in
commit columns where it was not produced.

The `llgo-main-updated` repository-dispatch event from `xgo-dev/llgo` starts a
binary-size build directly with the complete dispatched SHA. A separate,
coalescible job updates `LLGO_COMMIT` on the benchmarks `main` branch to the
current LLGo main tip; coalescing that bookkeeping cannot discard a benchmark
revision. Distinct LLGo commits use distinct build concurrency keys, so a burst
of merges may run in parallel but every LLGo `main` update retains a comparable
data point. GitHub requires the receiver workflow to be on the benchmarks
repository's default branch before it can receive this event.
The workflow sources `timing.sh` for its shared CI step timing output.
Bent schedules benchmark/configuration builds serially; each LLGo invocation
uses the compiler's own package-level parallelism.


## Publishing and history

The workflow keeps Bent's native benchsize files, the existing Markdown summary, and TSV report in the uploaded artifact. It also emits results.json as a small publication index derived from those native records; the raw files remain the source for detailed inspection.

For pushes to `main`, LLGo merge dispatches, and manual runs from `main`, the
workflow copies the structured result into the pages branch. The Pages root is
the WASI binary-size comparison against Go; `wasm-tinygo.html` compares against
TinyGo. `js-wasm.html` and `js-wasm-tinygo.html` provide the corresponding
JS/WASM comparisons for the same applications plus tsgo. All four views show
four LLGo modes and filter the shared results by target. Linux ELF
size history is split into `linux.html` (without DWARF) and
`linux-dwarf.html` (with DWARF, including historical original sizes). Each page
shows its own size table, A/B size summary, and size trend, alongside the same
original build times.

Both Linux charts default to **All**. For each commit and build mode, the
chart averages the individual benchmark ratios against Go (Go = 100%).
Size and wall time use separate pairs of positive measurements. Hover over
a point to see the sample count. Missing pairs are excluded, and an empty
sample leaves a gap. Choosing a single benchmark restores absolute sizes
and durations. The tables and A/B comparisons keep their original units.

Pull requests that change the
LLGo pin or benchmark cases run the full matrix without publishing; other
changes use the lightweight Go-only validation job described below.
The Board sync and the Pages fallback both use retained `build-times.tsv`
files when historical `results.json` documents lack timing fields.
New documents additionally record runner metadata for the prominent
environment strip. Commit-to-commit deltas remain hidden until the reader
enables comparison and selects two commit columns.

Changes that only touch the dashboard source or its publication scripts use the
separate `llgo-binary-size-pages.yml` workflow. That path publishes the updated
site directly without rebuilding benchmarks, and its publication jobs are
restricted to `main`; pull-request builds cannot publish Pages.

The benchmark and page-only workflows use separate concurrency keys. Pages
publication retries from the latest `pages` tip if parallel benchmark runs
finish together. The index records each result's position on LLGo's first-parent
`main` history and displays commits in that order rather than build completion
order; the dashboard keeps the newest commits on the first page and orders its
columns newest to oldest. Trend charts reverse that selection for chronological
left-to-right display.

Pull requests that change the committed LLGo version, Bent, the LLGo-size
benchmark/configuration files, or the suite definitions used by those cases
run the full six-way matrix and upload the `llgo-binary-size` artifact for
review. They do not publish history. A PR outside that scope uses the separate
Go-only validation job, so dependency acquisition, compilation, and execution
remain checked without rebuilding LLGo or the five LLGo binary-size variants.

Published history is keyed by the full LLGo commit, so rerunning one commit
updates its existing entry instead of adding another build-round entry.

The same full benchmark job also runs the applications under `ci/llgo-wasm-size`.
WASM and native build failures do not prevent the other family from running.
The job uploads logs and partial results and publishes whichever families have
structured reports, then reports failures using the original step outcomes.
Pages deployment depends on successful publication, so a failed benchmark cell
does not prevent the other results from becoming visible. Setup and result
validation errors remain errors; failures are never converted to zero-byte data.
See that directory's README for the per-application shared-toolchain protocol
and the matching LLVM 23 compiler and linker. Full WASM binaries remain in the workflow artifacts; Pages stores compact
JSON, TSV, and Markdown results together with diagnostic logs.

### First-time repository setup

The first publisher run creates the `pages` branch automatically. Before that
run, configure the repository's Pages source as **GitHub Actions** and allow
workflows to write repository contents. In `xgo-dev/llgo`, configure
`BENCHMARKS_DISPATCH_TOKEN` with permission to dispatch to
`llgo-test/benchmarks`; this token is required only by the small sender workflow
that runs after `main` advances.

### Linux DWARF size pairs

Each configuration builds once with `-ldflags='-s=false -w=false'`. Bent's
`benchsize` checks the ELF for a nonempty `.debug_info` (or `.zdebug_info`),
then runs `llvm-strip --strip-debug` on a temporary copy and verifies that
no `.debug_*` or `.zdebug_*` sections remain. It leaves the original binary
and ordinary symbol tables intact. This measures DWARF removal, not a fully
stripped `-s -w` build. Compiler defaults for DWARF compression are unchanged.
LLVM's `llvm-readelf` and `llvm-strip`, and Python 3, must be on PATH.

The raw Bent output includes `with-dwarf-bytes` and `without-dwarf-bytes`;
`total-bytes` remains the original file size. Schema v2 adds per-benchmark
`sizes.withDwarf` and `sizes.withoutDwarf` maps and a `sizeProtocol` descriptor.
Both variants have downloadable TSV files. Build times measure the single
compilation, excluding the subsequent strip and size measurements.

The Linux dashboard shows separate tables, Go-relative comparisons, A/B deltas,
and trends for the two variants. Historical runs without paired measurements use their original
`values` in the with-DWARF table, comparisons, and trends. Their without-DWARF
values remain missing. Paired runs always use their explicit measurements;
a missing value is never replaced by the original total. Missing DWARF, strip failures, or missing measurements fail the
report while still preserving partial results for publication.

## Linux history on Board

### Dashboard reads

Both Linux views read [Board](https://board.xgo.dev) anonymously. Each page
loads `runs`, the selected size variant, `wall` and `cpu` for the selected
branch in parallel. Each request uses `?limit=0` so pagination, search and
**All commits** can reach older revisions. **Latest 200** limits the initial
chart view. A point only appears after its SHA is in the run catalog.
The dashboard matches columns by `case.configuration` and points by full
SHA and first-parent position. The tables, rankings, Go comparisons and
A/B summaries use the same in-memory measurements as the two trends.

The page also reads the selected branch's Pages index in parallel. If a
commit is missing from Board, or its position, run ID, attempt or report
timestamp differs, the page uses the archive and displays **Pages (sync
pending)**. This covers reruns of older commits. Unindexed main builds
remain exclusive to Pages. A missing or unreadable index does not prevent
a healthy Board response from being displayed.

If a Board read fails, exceeds eight seconds or yields inconsistent data,
the entire view uses the selected branch's Pages archive. Open `linux.html?source=pages` or
`linux-dwarf.html?track=dev&source=pages` to bypass Board for one page.
The **Raw run index** link always opens the archive. If the Pages trend file
is also unavailable, the charts show the current table page and display a
notice. Reload to retry the full history.

The page passes two trends to `Board.render`, one for size and one for wall
time. Both the widget and the built-in charts use the same **All** ratios
and single-case measurements. **Samples** shows the valid pairs for the
selected revision. **Latest coverage** flags incomplete modes at the tip.
Hover or use the arrow keys to inspect a revision. Click a point to hold
its details while moving to the PR link.
Select two dates under **Compare commits** to mark A and B on both charts.
If the widget fails to load or render, the built-in SVG charts use the same
Board data. The widget's integrity hash in `site/board.js` pins the
reviewed v0.2.0 script. Review future widget changes and update the hash
when adopting a new version.

### Synchronization

The [Board sync workflow](../../.github/workflows/llgo-board-sync.yml) mirrors
the latest published `pages` archive after the binary-size and site refresh
workflows finish. A failed build can still publish useful measurements.
Board failures do not block Pages. Concurrent publications are reconciled
from the latest branch tip, including both tracks. Changes to the sync
implementation on main also trigger reconciliation.

For a read-only preview, run **Sync Linux benchmarks to Board** manually
on `main` with **Write differences to Board** unchecked, or run locally
against a fresh checkout of the `pages` branch:

```sh
python3 ci/llgo-size/sync_board.py /path/to/pages
python3 ci/llgo-size/sync_board.py /path/to/pages --track dev
```

Each dataset uses the full LLGo SHA as X and the first-parent index as
its order. Manual main builds without a first-parent position stay on
Pages until they receive an index. IDs use `llgo.main.linux.` or `llgo.dev.linux.` followed by
`withdwarf`, `withoutdwarf` (bytes), `wall`, `cpu` (nanoseconds), or `runs`.
Metric columns use `case.configuration`. Missing values remain null.
New or changed runs share a single `meta.revision` across the four metrics
and the run catalog. The publisher writes the catalog last, after checking
the metrics. If a rerun is interrupted, readers reject metrics whose
revision differs from the catalog. An unchanged legacy run keeps its
original representation when all five stored points match the archive
apart from the absent revision. This avoids rewriting historical points.
Board commits each batch separately. Retry a failed run to reconcile
partial writes, then check the preview reports zero differences. No
points are deleted. Unexpected commits or changed series require review.

### Writer setup and correction

Use the `board-linux` GitHub environment in `llgo-test/benchmarks`, restricted
to the `main` branch. Issue a separate [Board token](https://board.xgo.dev/admin)
for each dataset with **Insert**, **Rewrite within 7 days** and no delete
access. Store each in the corresponding environment secret named
`BOARD_LINUX_<TRACK>_<METRIC>` in uppercase, e.g. `BOARD_LINUX_DEV_CPU`.
Rotate before expiry. The publishing step alone receives the tokens.
To apply a reviewed change manually, select **Write differences to Board**
or add `--apply` locally with the required secrets in the environment.

The seven-day correction window starts at first insertion into Board.
A denied correction fails the workflow and identifies the affected SHA.
Other commits can still sync. For an older correction, review the diff
against the current archive, use a short-lived rewrite token locally for
the affected dataset, verify readback and revoke it. Keep unrestricted
history access out of CI.
