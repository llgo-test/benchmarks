# Go, TinyGo, and LLGo WASM application-size CI

The benchmark on `main` builds twelve command-line applications for `wasip1/wasm` or `js/wasm` with
the native Go compiler, TinyGo, and LLGo, then compares the final `.wasm` file
sizes. These are application workloads rather than single-package probes. The
suite covers image convolution, JSON processing, SHA-256, a streaming Base64
codec, multi-hash checksums, recursive computation, regular-expression and
wildcard filters, an HTML path report, Unicode-aware text statistics, and Go
package import/type metadata processing, and the TypeScript Go compiler.

## Measurements on dev

The `dev` workflow (`LLGO_TRACK=newgen` internally) selects LLVM 23 and two LLGo modes, `-Oz -lto=off`
and `-Oz -lto=full`. Both WASI and GoJS emit the final `.wasm` directly
through `wasm-ld`. Only TinyGo uses Binaryen on this track. Go, TinyGo and
LLGo share each application's pinned Go toolchain. The runner sets
`GOROOT` to match `GOTOOLCHAIN` on `dev`, including the Go 1.27 apps.

The `dev` suite keeps every application in `apps.tsv`. The standard job also runs
four required cases from [apps-newgen.tsv](apps-newgen.tsv). The `main` suite
keeps its original application set.

- WASI uses the `println` and `fmtprintf` programs from
  [LLGo's binary-size benchmarks](https://github.com/xgo-dev/llgo/tree/dd575e350633012826b2b2dcd9cd0ffd9042a557/benchmark/binary_size).
  Both print `Hello, world`.
- JS uses host imports `bench.sample() → i32` and `bench.publish(i32)`
  to keep the inputs dynamic and the results observable. `gcd-js` consumes
  two unsigned inputs. For 210 and 84 it publishes 42. `prime-count-js`
  counts primes through the low 16 bits of one input. For 100 it publishes 25.

The freestanding runtime on `dev` currently lacks `runtime.Caller` for
`internal/reflectlite`. The runner still builds all original applications.
For those LLGo builds only, the specific `LLGO0200` diagnostic for this
missing function produces a CI warning. Affected cells retain `failed`,
a null size, the compiler log and a `knownIssue` annotation. New cases,
required baselines, timeouts and other LLGo failures still fail the run.
Remove the exception from `report.py` when the runtime supports this API.

**All** reflects the valid application pairs at each revision. Check the
sample count before comparing revisions. When only the two new cases for a
host build, that host's LLGo trend represents those two cases. It does not
measure the full application set. The `dev` workflow publishes under
`newgen/data/wasm/` to keep these histories separate.

## Measurements on main and shared inputs

External applications are **not stored in this repository**. `apps.tsv` records
an HTTPS repository URL, a full commit SHA, and the upstream command directory
or Go entry file. `prepare_sources.py` fetches that exact commit at test time,
checks the resolved HEAD and clean working tree, and builds directly from the
upstream checkout. The original source, `go.mod`, and `go.sum` are not rewritten.
The six local fixtures remain under `apps/`.

See [`THIRD_PARTY.md`](THIRD_PARTY.md) for the external repositories and entries.
Fibonacci's upstream has no Go module, so its original `main.go` is built as a
file argument without synthesizing a module. The other commands use their
original modules and command-package paths.

All compilers use the same Go toolchain **for a given application**. The default
is `GO_VERSION` from `ci/llgo-size/llgo-version.env`; an explicit `go_version` in
`apps.tsv` handles an upstream module that requires a newer release. The `goos` column selects the host per application (old manifests default to `wasip1`). Each
result records the application's Go version, repository, commit, and entry.
The Go toolchain is fixed through `GOTOOLCHAIN`, and `GOFLAGS=-mod=readonly`
prevents automatic module edits. The runner disables ambient Go workspaces and
checks that external checkouts remain unchanged after every build.

`llimport` keeps upstream's Go 1.27.0 requirement. Go and all four LLGo builds
are required. TinyGo 0.41.1 supports Go through 1.26, so it is attempted as an
optional build; the incompatibility produces a missing value and a compiler
log. Ordinary package imports spawn an external `go` command, which WASI cannot
run. Usage output and importing `unsafe` are limited runtime smoke checks,
not a claim of complete package-import functionality under WASI.

The newer toolchain needed to build LLGo itself is pinned separately as
`LLGO_BUILD_GO_VERSION`. Go uses `-trimpath -ldflags='-s -w'`, TinyGo uses
`-opt=z -no-debug`, and LLGo uses `-Oz` with the pinned LLVM 23 toolchain.
TinyGo's upstream Binaryen 132 is pinned independently of LLGo's patched
Binaryen. CI installs LLGo's release using the selected compiler revision's
`setup-binaryen` action and checksums (currently `llgo-v132.3`), then passes its
`wasm-opt` through `LLGO_WASMOPT`/`WASMOPT` and its directory through
`EM_BINARYEN_ROOT`. CI checks the tool versions before building applications
and records the LLGo wasm-opt SHA-256 in each report.

For JS/WASM, CI uses Emscripten 6.0.8 to match the pinned LLGo revision.
Its bundled Clang must understand the LLVM 23 IR that LLGo emits, including
`target_mem` in the `memory` attribute. Keep the SDK in sync with LLGo's
WASM workflow when updating LLVM.

`run.sh` writes `results.json`, `summary.md`, `sizes.tsv`, compiler logs, and the
six sets of WASM binaries. CI uploads the complete directory as an artifact;
`archive.py` publishes JSON, Markdown, TSV, and compiler logs to the
`pages` branch. Published history is keyed by the full LLGo commit, matching the
Linux binary-size history.

For historical repairs, dispatch `LLGo binary size` with a full `llgo_commit`
and `suite=standard` to exclude tsgo. Set `wasm_only=true` when native results
already exist. Publication replaces only the standard WASM rows for that
commit, retaining tsgo rows and native history. Leave `wasm_only=false` to
recover a revision missing both native and WASM results.

The site has two views, **WASM binary size (vs. Go)** (`index.html`) and
**WASM binary size (vs. TinyGo)** (`wasm-tinygo.html`). Both use the same run.
Each view shows its baseline plus four LLGo configurations at `-Oz`:

| Configuration | LLGo flags | Additional clang environment |
| --- | --- | --- |
| no LTO | `-Oz` | none |
| deadcode drop | `-Oz -deadcodedrop` | none |
| full LTO, GlobalDCE off | `-Oz -lto=full -globaldce=false` | `CCFLAGS=-flto=full`, `LDFLAGS=-Wl,--lto-O2` |
| full LTO + GlobalDCE | `-Oz -lto=full -globaldce=true` | `CCFLAGS='-flto=full -fvirtual-function-elimination -fwhole-program-vtables'`, `LDFLAGS=-Wl,--lto-O2` |

The benchmark keeps the explicit clang flags for consistency with earlier
WASI measurements. All LLGo builds use `-a` to avoid reusing archives built
with different clang flags. WASI requires matching LLVM 23 versions of
Clang and `wasm-ld`. `--lto-O2` matches LLGo's size-optimization linker
setting on Linux. For JS, Emscripten controls its own post-link processing.
On both targets, LLGo's explicit `-Oz` also requests a final `wasm-opt -Oz`.

Put the pinned Binaryen's `bin` directory before TinyGo's `bin` on `PATH`:
the Linux TinyGo release bundles an older `wasm-opt`. The runner verifies the
resolved Binaryen version so this cannot silently change the baseline.
`report.py` is the source of truth for flags and records the complete protocol.
No LTO pass plugin is used for WASM.

`apps.tsv` explicitly declares TinyGo as `required` or `optional`. Existing
TinyGo-compatible applications remain required. Optional builds are still
attempted: compiler failure or invalid WASM output leaves a `null` value,
`failed` build status, and a compiler log. Go and all LLGo configurations are
required. A failed build does not stop later configurations or applications.
After all builds, the runner writes the complete report and returns failure
if any required build failed. CI preserves artifacts, runs the native Bent
matrix, and publishes available results before reporting the overall failure.
Optional TinyGo failures do not fail the job. Invalid or stale output files
are never measured. `sizes.tsv` has one row per application/configuration with
`app`, `config`, `bytes`, and `status` columns.

Schema v2 records all six configurations, nullable values, build statuses and
log paths. The archive preserves these logs, while existing v1 history stays
unchanged. The frontend maps a legacy `LLGo` value to `LLGoNoLTO` only. Missing
baselines leave ratios, ranks and history points empty while retaining LLGo
absolute sizes. Each baseline's geometric mean uses only applications with
positive values for both sides and reports its own sample count; an empty
sample set has a null ratio.

Run the orchestration/report/archive tests with
`python3 -m unittest discover -s ci/llgo-wasm-size -p 'test_*.py' -v`,
frontend behavior tests with `node --test ci/llgo-wasm-size/test_wasm_site.cjs`,
and `shellcheck ci/llgo-wasm-size/run.sh`. The fake compiler tests exercise
required/optional failures and WASM headers; they do not substitute for the
real six-configuration matrix.

## WASI and JS/WASM views

The existing WASI views compare Go and TinyGo against four LLGo modes.
The two JS/WASM views (`js-wasm.html` and `js-wasm-tinygo.html`) use the
same applications, source revisions, entries, and compiler configurations,
plus `tsgo`. Each page filters tables, trends, and geometric means by target;
historical rows without target metadata remain WASI-only.

The trend chart above the table defaults to **All** applications and the
latest 200 revisions. For each revision and compiler mode, it divides each
application's size by its Go or TinyGo size on the same revision, then takes
the arithmetic mean of those ratios. Each application has equal weight.
For example, ratios of 50% and 200% plot at 125%. The baseline is 100% in
both the All and single-application views. Point tooltips show the number
of valid pairs (`n`). Missing sizes are excluded, and a revision with no
valid pairs leaves a gap for that mode. The table retains its signed
percentage differences and the latest revision's geometric mean.

`tsgo` downloads microsoft/TypeScript at
`c975de5011fb7dfb32a491cf3fcf02d4f811f50e` and builds the original
`tsc/cmd/tsc` entry in its unchanged nested module with Go 1.27.0.
It follows the same build-size measurement and presentation as every other
application, with no application-specific runtime checks. TinyGo is optional,
as for llimport, because 0.41.1 does not support Go 1.27.

All four LLGo configurations retain `-Oz`. Local no-LTO qualification on
LLGo `4dbedca26aaa` produced a 96,005,826-byte JS/WASM artifact in 781 seconds.
This does not establish success of the other configurations or runtime
correctness. For JS targets, LLGo emits `.mjs` plus `.wasm`; measurements
count only the final `.wasm`, with both retained in the CI artifact.

Builds run serially in the existing job (there is no parallel configuration
matrix). `GOFLAGS=-mod=readonly -p=1`, `GOMAXPROCS=2`, and `BINARYEN_CORES=2`
limit concurrency. They do not guarantee that a single optimization task will
fit in runner RAM. Each compiler invocation has a 1200-second process-group
timeout via the existing `ci/llgo-size/bin/llgo-build-timeout` wrapper
(`LLGO_BUILD_TIMEOUT_SECONDS`), shared with the native size task. Successful, failed, and timed-out builds
remain distinct. Missing sizes are null, later configurations still run, logs
and exit codes are archived, and required failures/timeouts fail the task after
the partial report is written. The existing workflow publishes partial reports.

### Isolated tsgo runner

The `standard` suite builds the other 22 WASI/JS applications and all existing
Linux benchmarks. The `tsgo` suite builds only tsgo's six WASM configurations
on a separate runner. Both call the same reusable workflow, with independent
artifact upload, publication, and Pages deployment; neither waits for the
other. `WASM_SUITE` selects rows from the shared manifest. Publication replaces
only that suite's rows for the LLGo revision, preserving the other suite's
results regardless of completion order. A lost tsgo runner cannot prevent the
standard suite from publishing. No size or failure is fabricated when a runner
is lost before it produces a report.

The tsgo suite uses `GOMAXPROCS=1` and `BINARYEN_CORES=1`; standard builds
retain 2. During tsgo builds, a 15-second sampler streams available RAM, swap,
OOM counters, cgroup memory usage/limits, and the ten largest process RSS
values to the job log and `memory.log` in the artifact. Samples are diagnostic,
not exact peak measurements; concurrency changes do not bound individual
optimizer memory use. Compiler flags are unchanged. Each tsgo configuration
has a 3600-second build timeout to test whether the previous 1200-second
timeouts were caused by slower single-threaded builds; standard WASM and
native builds retain their 1200-second limits.

## WASM history on Board

The four views read [Board](https://board.xgo.dev) without credentials.
The status badge shows the current source. Each page requests three datasets
for `main` or `dev` in parallel. For example, the WASI view on `dev` uses
`llgo.dev.wasm.runs`, `llgo.dev.wasm.baseline` and `llgo.dev.wasm.wasi`.
Switching between applications or history ranges reuses the loaded data.

| Suffix | Contents | main columns | dev columns |
| --- | --- | ---: | ---: |
| `baseline` | Go and TinyGo bytes for both targets | 46 | 54 |
| `wasi` | LLGo bytes for WASI | 44 | 26 |
| `js` | LLGo bytes for JS/WASM | 48 | 28 |
| `runs` | Application count, run metadata, rows and build failures | 1 | 1 |

Board allows 64 columns per dataset. The publisher fixes `applicationID.configuration`
columns in manifest order, with the additional dev applications last.
Adding, removing or reordering applications or compilers requires planning
a schema migration first. The writer stops if a dataset's columns change.

Each point uses the full LLGo commit SHA and its first-parent position.
The publisher writes the three byte datasets first, checks the results,
then publishes the run catalog. The catalog records which applications
were actually attempted, including builds that failed. Missing bytes stay
null. Historical schema-v1 LLGo measurements map only to no LTO.
A commit with only a JS result leaves a gap in WASI history. The WASI
summary and download links continue to use the latest WASI report.

When a second suite arrives for the same SHA, the publisher reads the merged
Pages report and replaces that revision. All four points carry a common
version in `meta.revision`. The dashboard matches by SHA and checks the
position and version before using the data. A mismatch, a read error or
an eight-second timeout switches the whole page to the original archive.

The page checks the selected branch's Pages index in parallel. It shows
**Pages (sync pending)** if Board lacks an indexed commit or disagrees on
its position, run ID, attempt or report timestamp. The last job to publish
can have the earlier timestamp when the standard and tsgo jobs finish out
of order. For the same workflow attempt, the index's `benchmarkCount`
lets the reader prefer the merged report over a partial one on either
side. Older indexes still work without this field. Board remains usable
if the index is unavailable.

Use `?source=pages` or `?track=dev&source=pages` for direct comparison.
The raw JSON and TSV links always refer to Pages. If an individual Pages
report fails to load, its chart position remains a gap and its table
column is marked unavailable. The summary uses the latest readable report
for the selected target. **Retry** fetches only failed reports and keeps
the selected application, range and filters.

The page computes the ratios, ranks and coverage before calling
`Board.render`. Use the arrow keys to inspect a point, or click to hold
the details and follow its Commit link. If the pinned widget cannot load
or render, the built-in SVG uses the same data and links points directly
to commits.

### Publishing and verification

[Sync WASM benchmarks to Board](../../.github/workflows/llgo-wasm-board-sync.yml)
runs after binary-size or site-refresh workflows finish on the canonical
main branch, including partial publications from failed builds. It also
runs when the synchronization code or manifests change on main. The job
checks out the latest `pages` branch, so Board can briefly lag publication.
Linux synchronization runs separately.

For a read-only comparison against a current checkout of `pages`, run

```sh
python3 ci/llgo-size/sync_board.py /path/to/pages --suite wasm
python3 ci/llgo-size/sync_board.py /path/to/pages --suite wasm --track dev
```

A matching archive reports zero new and zero changed points for every dataset.
The manual workflow defaults to a preview. Select **Write differences to Board**
to apply and verify a correction. The publisher never deletes points.

Restrict the `board-wasm` environment to the `main` branch. Use a separate
writer for each dataset with insert and rewrite within seven days of first
insertion, with deletion disabled. Store tokens as environment secrets
`BOARD_WASM_<TRACK>_<SUFFIX>` in uppercase, for example `BOARD_WASM_DEV_JS`.
Rotate each token before expiry. For older corrections follow the
[writer procedure](../llgo-size/README.md#writer-setup-and-correction)
with the WASM environment and `--suite wasm`.
