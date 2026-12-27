# LLGo runtime performance

This job compares the pinned Go and LLGo toolchains with Bent. It runs the
checked-in cases five times each with a 500 ms benchmark target, grouped by
benchmark to reduce time-local runner noise, and publishes the raw Bent output,
native benchstat text/CSV, and a structured result used by the
runtime-performance Pages table. Benchstat uses a 90% confidence interval
because its default 95% interval requires at least six samples.

It runs only after the `xgo-dev/llgo` release workflow publishes a new tag and
dispatches the exact tag and commit. Ordinary pushes and pull requests do not
start a performance run.

The selected set contains 68 cases screened on Ubuntu/amd64 from
`benchmarks-100.toml`. The original screening compiled and ran every case
with Go, legacy LLGo and legacy LLGo full LTO. Both legacy execution-time
ratios were within 20x of the Go baseline. The workflow checks sample
completeness. Hosted-runner measurements are too variable to enforce a
performance threshold.

The `pages` branch keeps legacy runs under `data/performance/runs/<tag>/` and
NewGen runs under `newgen/data/performance/runs/<tag>/`. Both use the same
cases, repetition count and full LTO flag. The
[shared release checks](../llgo-compatibility/README.md#release-tracks) cover
prereleases and verify tags before building the compiler.

The `performance.html` view follows benchstat's layout. It uses Go as the
baseline and shows LLGo and LLGo full-LTO values, confidence ranges,
deltas and p-values side by side. The Pages root now shows the
WASM size comparison, while `linux.html` retains the Linux binary-size and
build-time history.

The suite versions come from `cmd/bent/configs/suites.toml`. Keep those versions
pinned for comparable history; update them deliberately in a reviewed change.
