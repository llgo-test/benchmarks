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
| LLGo · full LTO | 0.201x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 561712 | -75.8% |
| `base64` | 2322402 | LLGo · full LTO | 457267 | -80.3% |
| `checksum` | 2311672 | LLGo · no LTO | 549817 | -76.2% |
| `checksum` | 2311672 | LLGo · full LTO | 446059 | -80.7% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 716190 | -72.9% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 598479 | -77.3% |
| `fibonacci` | 2274375 | LLGo · no LTO | 505460 | -77.8% |
| `fibonacci` | 2274375 | LLGo · full LTO | 400963 | -82.4% |
| `gcd` | 1799468 | LLGo · no LTO | 111571 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 69096 | -96.2% |
| `glob` | 2305059 | LLGo · no LTO | 526891 | -77.1% |
| `glob` | 2305059 | LLGo · full LTO | 423658 | -81.6% |
| `grep` | 2871426 | LLGo · no LTO | 797377 | -72.2% |
| `grep` | 2871426 | LLGo · full LTO | 679802 | -76.3% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1300073 | -61.1% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1159324 | -65.3% |
| `llimport` | 8440671 | LLGo · no LTO | 5044604 | -40.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4660985 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 618095 | -74.5% |
| `path-report` | 2428068 | LLGo · full LTO | 512498 | -78.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 111654 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 69179 | -96.2% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 799475 | -71.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 666522 | -76.3% |
| `tsgo` | 50367588 | LLGo · no LTO | 41903045 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40992341 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 624948 | -72.8% |
| `word-count` | 2300998 | LLGo · full LTO | 519033 | -77.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.656x | 12 |
| LLGo · full LTO | 2.888x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 561712 | +226.0% |
| `base64` | 172302 | LLGo · full LTO | 457267 | +165.4% |
| `checksum` | 169609 | LLGo · no LTO | 549817 | +224.2% |
| `checksum` | 169609 | LLGo · full LTO | 446059 | +163.0% |
| `conv-wasi` | 165385 | LLGo · no LTO | 716190 | +333.0% |
| `conv-wasi` | 165385 | LLGo · full LTO | 598479 | +261.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 505460 | +256.3% |
| `fibonacci` | 141855 | LLGo · full LTO | 400963 | +182.7% |
| `gcd` | 21732 | LLGo · no LTO | 111571 | +413.4% |
| `gcd` | 21732 | LLGo · full LTO | 69096 | +217.9% |
| `glob` | 136553 | LLGo · no LTO | 526891 | +285.9% |
| `glob` | 136553 | LLGo · full LTO | 423658 | +210.3% |
| `grep` | 155984 | LLGo · no LTO | 797377 | +411.2% |
| `grep` | 155984 | LLGo · full LTO | 679802 | +335.8% |
| `json-wasi` | 525666 | LLGo · no LTO | 1300073 | +147.3% |
| `json-wasi` | 525666 | LLGo · full LTO | 1159324 | +120.5% |
| `llimport` | — | LLGo · no LTO | 5044604 | — |
| `llimport` | — | LLGo · full LTO | 4660985 | — |
| `path-report` | 194133 | LLGo · no LTO | 618095 | +218.4% |
| `path-report` | 194133 | LLGo · full LTO | 512498 | +164.0% |
| `prime-count` | 21997 | LLGo · no LTO | 111654 | +407.6% |
| `prime-count` | 21997 | LLGo · full LTO | 69179 | +214.5% |
| `sha-wasi` | 351971 | LLGo · no LTO | 799475 | +127.1% |
| `sha-wasi` | 351971 | LLGo · full LTO | 666522 | +89.4% |
| `tsgo` | — | LLGo · no LTO | 41903045 | — |
| `tsgo` | — | LLGo · full LTO | 40992341 | — |
| `word-count` | 164053 | LLGo · no LTO | 624948 | +280.9% |
| `word-count` | 164053 | LLGo · full LTO | 519033 | +216.4% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.131x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 444195 | -80.5% |
| `base64` | 2275731 | LLGo · full LTO | 352667 | -84.5% |
| `checksum` | 2264417 | LLGo · no LTO | 432160 | -80.9% |
| `checksum` | 2264417 | LLGo · full LTO | 341192 | -84.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 600741 | -77.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 496284 | -81.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 396692 | -82.2% |
| `fibonacci` | 2230899 | LLGo · full LTO | 302615 | -86.4% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 78699 | -96.9% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1783 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 411039 | -81.8% |
| `glob` | 2257634 | LLGo · full LTO | 320920 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 686441 | -75.9% |
| `grep` | 2848917 | LLGo · full LTO | 578342 | -79.7% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1182752 | -64.3% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1054721 | -68.2% |
| `llimport` | 8423078 | LLGo · no LTO | 4922673 | -41.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4528494 | -46.2% |
| `path-report` | 2381190 | LLGo · no LTO | 502170 | -78.9% |
| `path-report` | 2381190 | LLGo · full LTO | 410354 | -82.8% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 684260 | -75.4% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 563874 | -79.7% |
| `word-count` | 2253620 | LLGo · no LTO | 509092 | -77.4% |
| `word-count` | 2253620 | LLGo · full LTO | 413349 | -81.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.401x | 12 |
| LLGo · full LTO | 1.456x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 444195 | +359.1% |
| `base64` | 96760 | LLGo · full LTO | 352667 | +264.5% |
| `checksum` | 92685 | LLGo · no LTO | 432160 | +366.3% |
| `checksum` | 92685 | LLGo · full LTO | 341192 | +268.1% |
| `conv-wasi` | 201149 | LLGo · no LTO | 600741 | +198.7% |
| `conv-wasi` | 201149 | LLGo · full LTO | 496284 | +146.7% |
| `fibonacci` | 62386 | LLGo · no LTO | 396692 | +535.9% |
| `fibonacci` | 62386 | LLGo · full LTO | 302615 | +385.1% |
| `fmtprintf` | 76584 | LLGo · no LTO | 78699 | +2.8% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1783 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 411039 | +341.3% |
| `glob` | 93153 | LLGo · full LTO | 320920 | +244.5% |
| `grep` | 303772 | LLGo · no LTO | 686441 | +126.0% |
| `grep` | 303772 | LLGo · full LTO | 578342 | +90.4% |
| `json-wasi` | 493590 | LLGo · no LTO | 1182752 | +139.6% |
| `json-wasi` | 493590 | LLGo · full LTO | 1054721 | +113.7% |
| `llimport` | — | LLGo · no LTO | 4922673 | — |
| `llimport` | — | LLGo · full LTO | 4528494 | — |
| `path-report` | 116889 | LLGo · no LTO | 502170 | +329.6% |
| `path-report` | 116889 | LLGo · full LTO | 410354 | +251.1% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `sha-wasi` | 287449 | LLGo · no LTO | 684260 | +138.0% |
| `sha-wasi` | 287449 | LLGo · full LTO | 563874 | +96.2% |
| `word-count` | 86834 | LLGo · no LTO | 509092 | +486.3% |
| `word-count` | 86834 | LLGo · full LTO | 413349 | +376.0% |
