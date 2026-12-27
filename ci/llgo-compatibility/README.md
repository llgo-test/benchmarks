# LLGo open-source compatibility

This job compiles and runs 200 pinned, short-mode test packages from
representative pure-Go open-source projects with both Go and LLGo. It is triggered by an LLGo release
tag notification and publishes project-, package-, and test-level results to
GitHub Pages.

Go and LLGo are intentionally run in separate Bent invocations. A compiler
failure in one configuration therefore cannot disable the baseline package in
the other. Test binaries are wrapped with `go tool test2json`, while the native
Bent stdout and driver logs are retained beside the structured report.
Each binary has the Go test harness's five-minute timeout plus an independent
six-minute `timeout` watchdog around `test2json` and the binary. The outer
deadline also contains hangs after the test harness has printed its final test
result. Bent records that package as a runner error and continues the remaining
packages; no package is omitted from the compatibility report.

The checked-in versions are the release comparison contract. Update them in a
normal reviewable PR; do not replace them with `@latest` in release data.

`projects.toml` defines the reviewed project quotas. Regenerate the embedded
Bent manifest with:

```sh
python3 ci/llgo-compatibility/generate_manifest.py \
  --output cmd/bent/configs/benchmarks-llgo-compatibility.toml
```

Generation targets linux/amd64 with cgo disabled and requires exactly 200
packages with ordinary Go test files. It excludes main packages, assembly,
cgo, integration/example trees, and testdata.

## Release tracks

Compatibility and runtime performance share the release checkout, compiler
build and Pages publishing helpers in this directory. The receiver accepts
`llgo-tag-released` for legacy releases and `llgo-newgen-released` for NewGen
releases, including prereleases such as `v2.0.0-pre.1`. Both events carry
`source_repository` and `llgo_repository` set to `xgo-dev/llgo`, the exact
`llgo_tag` and the full `llgo_commit` SHA. Both jobs verify the peeled tag.
NewGen must also be an ancestor of `dev` with the NewGen compiler layout,
because `dev` inherited the legacy history. The legacy compatibility-only
retry still accepts a commit without a tag.

NewGen uses Go 1.27.0, Clang and LLD 23 with the existing Bent test manifest.
The legacy track keeps the versions from `ci/llgo-size/llgo-version.env`.
The two histories use `newgen/data/compatibility/` and `data/compatibility/`
on the same Pages branch. Result jobs only seed missing site files at the root.

Run the fixture checks with `python3 -m unittest discover -s ci/llgo-compatibility`.
The release tests exercise local Git repositories and do not publish externally.
