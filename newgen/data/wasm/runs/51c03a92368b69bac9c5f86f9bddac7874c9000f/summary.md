# WASM binary size

Per-application WASM host (wasip1 or js); smaller is better. JS glue is excluded.
Each application uses the same pinned Go toolchain across compilers; per-application versions are recorded below.

- Go: `build -trimpath '-ldflags=-s -w'`
- TinyGo: `build -opt=z -no-debug`
- LLGo · no LTO: `build -Oz -lto=off`
- LLGo · full LTO: `build -Oz -lto=full`

LLGo dev emits .wasm directly via wasm-ld.
TinyGo uses its separately pinned Binaryen release.
Failed builds are shown as — and excluded from comparisons; logs are included in the CI artifact.

## Failed builds

| Application | Configuration | Policy | Status | Log |
| --- | --- | --- | --- | --- |
| llimport | TinyGo | optional | failed | [logs/llimport.TinyGo.log](logs/llimport.TinyGo.log) |
| llimport-js | TinyGo | optional | failed | [logs/llimport-js.TinyGo.log](logs/llimport-js.TinyGo.log) |
| tsgo | TinyGo | optional | failed | [logs/tsgo.TinyGo.log](logs/tsgo.TinyGo.log) |

| Application | Target | Go toolchain | Source repository | Commit | Entry |
| --- | --- | --- | --- | --- | --- |
| base64 | wasip1/wasm | 1.26.2 | - | - | base64 |
| base64-js | js/wasm | 1.26.2 | - | - | base64 |
| checksum | wasip1/wasm | 1.26.2 | - | - | checksum |
| checksum-js | js/wasm | 1.26.2 | - | - | checksum |
| convolution | wasip1/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/conv-wasi |
| convolution-js | js/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/conv-wasi |
| fibonacci | wasip1/wasm | 1.26.2 | https://github.com/mattn/wasi-benchmark.git | c7d73b7b1e03b352791f91ed207c6b9c79559453 | main.go |
| fibonacci-js | js/wasm | 1.26.2 | https://github.com/mattn/wasi-benchmark.git | c7d73b7b1e03b352791f91ed207c6b9c79559453 | main.go |
| fmtprintf | wasip1/wasm | 1.26.2 | - | - | fmtprintf |
| gcd-js | js/wasm | 1.26.2 | - | - | gcd |
| glob | wasip1/wasm | 1.26.2 | - | - | glob |
| glob-js | js/wasm | 1.26.2 | - | - | glob |
| grep | wasip1/wasm | 1.26.2 | - | - | grep |
| grep-js | js/wasm | 1.26.2 | - | - | grep |
| json-roundtrip | wasip1/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/json-wasi |
| json-roundtrip-js | js/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/json-wasi |
| llimport | wasip1/wasm | 1.27.0 | https://github.com/goplus/llcppg.git | d62a300b00d567ce2737ab085cef18c06d43f7d7 | cmd/llimport |
| llimport-js | js/wasm | 1.27.0 | https://github.com/goplus/llcppg.git | d62a300b00d567ce2737ab085cef18c06d43f7d7 | cmd/llimport |
| path-report | wasip1/wasm | 1.26.2 | - | - | path-report |
| path-report-js | js/wasm | 1.26.2 | - | - | path-report |
| prime-count-js | js/wasm | 1.26.2 | - | - | prime-count |
| println | wasip1/wasm | 1.26.2 | - | - | println |
| sha256 | wasip1/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/sha-wasi |
| sha256-js | js/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/sha-wasi |
| tsgo | js/wasm | 1.27.0 | https://github.com/microsoft/TypeScript.git | c975de5011fb7dfb32a491cf3fcf02d4f811f50e | tsc/cmd/tsc |
| word-count | wasip1/wasm | 1.26.2 | - | - | word-count |
| word-count-js | js/wasm | 1.26.2 | - | - | word-count |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.247x | 14 |
| LLGo · full LTO | 0.200x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 559983 | -75.9% |
| `base64` | 2322402 | LLGo · full LTO | 456119 | -80.4% |
| `checksum` | 2311672 | LLGo · no LTO | 548091 | -76.3% |
| `checksum` | 2311672 | LLGo · full LTO | 444914 | -80.8% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 714483 | -72.9% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 597347 | -77.4% |
| `fibonacci` | 2274375 | LLGo · no LTO | 503737 | -77.9% |
| `fibonacci` | 2274375 | LLGo · full LTO | 399812 | -82.4% |
| `gcd` | 1799468 | LLGo · no LTO | 111567 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 69126 | -96.2% |
| `glob` | 2305059 | LLGo · no LTO | 525164 | -77.2% |
| `glob` | 2305059 | LLGo · full LTO | 422512 | -81.7% |
| `grep` | 2871426 | LLGo · no LTO | 795692 | -72.3% |
| `grep` | 2871426 | LLGo · full LTO | 678684 | -76.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1298242 | -61.1% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1158049 | -65.3% |
| `llimport` | 8440671 | LLGo · no LTO | 5043426 | -40.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4659796 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 616479 | -74.6% |
| `path-report` | 2428068 | LLGo · full LTO | 511459 | -78.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 111650 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 69209 | -96.2% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 797770 | -71.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 665392 | -76.3% |
| `tsgo` | 50367588 | LLGo · no LTO | 41897068 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40986792 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 623222 | -72.9% |
| `word-count` | 2300998 | LLGo · full LTO | 517886 | -77.5% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.648x | 12 |
| LLGo · full LTO | 2.883x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 559983 | +225.0% |
| `base64` | 172302 | LLGo · full LTO | 456119 | +164.7% |
| `checksum` | 169609 | LLGo · no LTO | 548091 | +223.1% |
| `checksum` | 169609 | LLGo · full LTO | 444914 | +162.3% |
| `conv-wasi` | 165385 | LLGo · no LTO | 714483 | +332.0% |
| `conv-wasi` | 165385 | LLGo · full LTO | 597347 | +261.2% |
| `fibonacci` | 141855 | LLGo · no LTO | 503737 | +255.1% |
| `fibonacci` | 141855 | LLGo · full LTO | 399812 | +181.8% |
| `gcd` | 21732 | LLGo · no LTO | 111567 | +413.4% |
| `gcd` | 21732 | LLGo · full LTO | 69126 | +218.1% |
| `glob` | 136553 | LLGo · no LTO | 525164 | +284.6% |
| `glob` | 136553 | LLGo · full LTO | 422512 | +209.4% |
| `grep` | 155984 | LLGo · no LTO | 795692 | +410.1% |
| `grep` | 155984 | LLGo · full LTO | 678684 | +335.1% |
| `json-wasi` | 525666 | LLGo · no LTO | 1298242 | +147.0% |
| `json-wasi` | 525666 | LLGo · full LTO | 1158049 | +120.3% |
| `llimport` | — | LLGo · no LTO | 5043426 | — |
| `llimport` | — | LLGo · full LTO | 4659796 | — |
| `path-report` | 194133 | LLGo · no LTO | 616479 | +217.6% |
| `path-report` | 194133 | LLGo · full LTO | 511459 | +163.5% |
| `prime-count` | 21997 | LLGo · no LTO | 111650 | +407.6% |
| `prime-count` | 21997 | LLGo · full LTO | 69209 | +214.6% |
| `sha-wasi` | 351971 | LLGo · no LTO | 797770 | +126.7% |
| `sha-wasi` | 351971 | LLGo · full LTO | 665392 | +89.0% |
| `tsgo` | — | LLGo · no LTO | 41897068 | — |
| `tsgo` | — | LLGo · full LTO | 40986792 | — |
| `word-count` | 164053 | LLGo · no LTO | 623222 | +279.9% |
| `word-count` | 164053 | LLGo · full LTO | 517886 | +215.7% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.131x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 443230 | -80.5% |
| `base64` | 2275731 | LLGo · full LTO | 351603 | -84.5% |
| `checksum` | 2264417 | LLGo · no LTO | 431197 | -81.0% |
| `checksum` | 2264417 | LLGo · full LTO | 340131 | -85.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 599996 | -77.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 495229 | -81.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 395839 | -82.3% |
| `fibonacci` | 2230899 | LLGo · full LTO | 301538 | -86.5% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 78572 | -96.9% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1783 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 410075 | -81.8% |
| `glob` | 2257634 | LLGo · full LTO | 319858 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 685439 | -75.9% |
| `grep` | 2848917 | LLGo · full LTO | 577218 | -79.7% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1181803 | -64.3% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1053462 | -68.2% |
| `llimport` | 8423078 | LLGo · no LTO | 4921366 | -41.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4527111 | -46.3% |
| `path-report` | 2381190 | LLGo · no LTO | 501317 | -78.9% |
| `path-report` | 2381190 | LLGo · full LTO | 409399 | -82.8% |
| `println` | 1813244 | LLGo · no LTO | 1249 | -99.931% |
| `println` | 1813244 | LLGo · full LTO | 1080 | -99.940% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 683517 | -75.4% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 562809 | -79.8% |
| `word-count` | 2253620 | LLGo · no LTO | 508129 | -77.5% |
| `word-count` | 2253620 | LLGo · full LTO | 412280 | -81.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.399x | 12 |
| LLGo · full LTO | 1.455x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 443230 | +358.1% |
| `base64` | 96760 | LLGo · full LTO | 351603 | +263.4% |
| `checksum` | 92685 | LLGo · no LTO | 431197 | +365.2% |
| `checksum` | 92685 | LLGo · full LTO | 340131 | +267.0% |
| `conv-wasi` | 201149 | LLGo · no LTO | 599996 | +198.3% |
| `conv-wasi` | 201149 | LLGo · full LTO | 495229 | +146.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 395839 | +534.5% |
| `fibonacci` | 62386 | LLGo · full LTO | 301538 | +383.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 78572 | +2.6% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1783 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 410075 | +340.2% |
| `glob` | 93153 | LLGo · full LTO | 319858 | +243.4% |
| `grep` | 303772 | LLGo · no LTO | 685439 | +125.6% |
| `grep` | 303772 | LLGo · full LTO | 577218 | +90.0% |
| `json-wasi` | 493590 | LLGo · no LTO | 1181803 | +139.4% |
| `json-wasi` | 493590 | LLGo · full LTO | 1053462 | +113.4% |
| `llimport` | — | LLGo · no LTO | 4921366 | — |
| `llimport` | — | LLGo · full LTO | 4527111 | — |
| `path-report` | 116889 | LLGo · no LTO | 501317 | +328.9% |
| `path-report` | 116889 | LLGo · full LTO | 409399 | +250.2% |
| `println` | 20178 | LLGo · no LTO | 1249 | -93.8% |
| `println` | 20178 | LLGo · full LTO | 1080 | -94.6% |
| `sha-wasi` | 287449 | LLGo · no LTO | 683517 | +137.8% |
| `sha-wasi` | 287449 | LLGo · full LTO | 562809 | +95.8% |
| `word-count` | 86834 | LLGo · no LTO | 508129 | +485.2% |
| `word-count` | 86834 | LLGo · full LTO | 412280 | +374.8% |
