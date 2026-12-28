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
