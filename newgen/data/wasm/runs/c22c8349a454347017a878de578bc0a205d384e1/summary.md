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
| LLGo · no LTO | 0.245x | 14 |
| LLGo · full LTO | 0.199x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 555466 | -76.1% |
| `base64` | 2322402 | LLGo · full LTO | 450357 | -80.6% |
| `checksum` | 2311672 | LLGo · no LTO | 543558 | -76.5% |
| `checksum` | 2311672 | LLGo · full LTO | 439122 | -81.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 707278 | -73.2% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 590435 | -77.6% |
| `fibonacci` | 2274375 | LLGo · no LTO | 498464 | -78.1% |
| `fibonacci` | 2274375 | LLGo · full LTO | 393884 | -82.7% |
| `gcd` | 1799468 | LLGo · no LTO | 110901 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 70260 | -96.1% |
| `glob` | 2305059 | LLGo · no LTO | 520407 | -77.4% |
| `glob` | 2305059 | LLGo · full LTO | 416791 | -81.9% |
| `grep` | 2871426 | LLGo · no LTO | 789564 | -72.5% |
| `grep` | 2871426 | LLGo · full LTO | 673210 | -76.6% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1290810 | -61.3% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1151687 | -65.5% |
| `llimport` | 8440671 | LLGo · no LTO | 4996240 | -40.8% |
| `llimport` | 8440671 | LLGo · full LTO | 4640076 | -45.0% |
| `path-report` | 2428068 | LLGo · no LTO | 612027 | -74.8% |
| `path-report` | 2428068 | LLGo · full LTO | 505787 | -79.2% |
| `prime-count` | 1799623 | LLGo · no LTO | 110984 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 70343 | -96.1% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 790702 | -71.9% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 656781 | -76.6% |
| `tsgo` | 50367588 | LLGo · no LTO | 41858813 | -16.9% |
| `tsgo` | 50367588 | LLGo · full LTO | 40947410 | -18.7% |
| `word-count` | 2300998 | LLGo · no LTO | 618630 | -73.1% |
| `word-count` | 2300998 | LLGo · full LTO | 512037 | -77.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.620x | 12 |
| LLGo · full LTO | 2.863x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 555466 | +222.4% |
| `base64` | 172302 | LLGo · full LTO | 450357 | +161.4% |
| `checksum` | 169609 | LLGo · no LTO | 543558 | +220.5% |
| `checksum` | 169609 | LLGo · full LTO | 439122 | +158.9% |
| `conv-wasi` | 165385 | LLGo · no LTO | 707278 | +327.7% |
| `conv-wasi` | 165385 | LLGo · full LTO | 590435 | +257.0% |
| `fibonacci` | 141855 | LLGo · no LTO | 498464 | +251.4% |
| `fibonacci` | 141855 | LLGo · full LTO | 393884 | +177.7% |
| `gcd` | 21732 | LLGo · no LTO | 110901 | +410.3% |
| `gcd` | 21732 | LLGo · full LTO | 70260 | +223.3% |
| `glob` | 136553 | LLGo · no LTO | 520407 | +281.1% |
| `glob` | 136553 | LLGo · full LTO | 416791 | +205.2% |
| `grep` | 155984 | LLGo · no LTO | 789564 | +406.2% |
| `grep` | 155984 | LLGo · full LTO | 673210 | +331.6% |
| `json-wasi` | 525666 | LLGo · no LTO | 1290810 | +145.6% |
| `json-wasi` | 525666 | LLGo · full LTO | 1151687 | +119.1% |
| `llimport` | — | LLGo · no LTO | 4996240 | — |
| `llimport` | — | LLGo · full LTO | 4640076 | — |
| `path-report` | 194133 | LLGo · no LTO | 612027 | +215.3% |
| `path-report` | 194133 | LLGo · full LTO | 505787 | +160.5% |
| `prime-count` | 21997 | LLGo · no LTO | 110984 | +404.5% |
| `prime-count` | 21997 | LLGo · full LTO | 70343 | +219.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | 790702 | +124.6% |
| `sha-wasi` | 351971 | LLGo · full LTO | 656781 | +86.6% |
| `tsgo` | — | LLGo · no LTO | 41858813 | — |
| `tsgo` | — | LLGo · full LTO | 40947410 | — |
| `word-count` | 164053 | LLGo · no LTO | 618630 | +277.1% |
| `word-count` | 164053 | LLGo · full LTO | 512037 | +212.1% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.099x | 13 |
| LLGo · full LTO | 0.081x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 438435 | -80.7% |
| `base64` | 2275731 | LLGo · full LTO | 345695 | -84.8% |
| `checksum` | 2264417 | LLGo · no LTO | 426450 | -81.2% |
| `checksum` | 2264417 | LLGo · full LTO | 334258 | -85.2% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 591593 | -77.3% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 487143 | -81.3% |
| `fibonacci` | 2230899 | LLGo · no LTO | 390125 | -82.5% |
| `fibonacci` | 2230899 | LLGo · full LTO | 296653 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 2183 | -99.915% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1778 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 405048 | -82.1% |
| `glob` | 2257634 | LLGo · full LTO | 313987 | -86.1% |
| `grep` | 2848917 | LLGo · no LTO | 678679 | -76.2% |
| `grep` | 2848917 | LLGo · full LTO | 572522 | -79.9% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1173834 | -64.6% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1046725 | -68.4% |
| `llimport` | 8423078 | LLGo · no LTO | 4873033 | -42.1% |
| `llimport` | 8423078 | LLGo · full LTO | 4506780 | -46.5% |
| `path-report` | 2381190 | LLGo · no LTO | 496587 | -79.1% |
| `path-report` | 2381190 | LLGo · full LTO | 403574 | -83.1% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 675243 | -75.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 553145 | -80.1% |
| `word-count` | 2253620 | LLGo · no LTO | 503260 | -77.7% |
| `word-count` | 2253620 | LLGo · full LTO | 407568 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.770x | 12 |
| LLGo · full LTO | 1.443x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 438435 | +353.1% |
| `base64` | 96760 | LLGo · full LTO | 345695 | +257.3% |
| `checksum` | 92685 | LLGo · no LTO | 426450 | +360.1% |
| `checksum` | 92685 | LLGo · full LTO | 334258 | +260.6% |
| `conv-wasi` | 201149 | LLGo · no LTO | 591593 | +194.1% |
| `conv-wasi` | 201149 | LLGo · full LTO | 487143 | +142.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 390125 | +525.3% |
| `fibonacci` | 62386 | LLGo · full LTO | 296653 | +375.5% |
| `fmtprintf` | 76584 | LLGo · no LTO | 2183 | -97.1% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1778 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 405048 | +334.8% |
| `glob` | 93153 | LLGo · full LTO | 313987 | +237.1% |
| `grep` | 303772 | LLGo · no LTO | 678679 | +123.4% |
| `grep` | 303772 | LLGo · full LTO | 572522 | +88.5% |
| `json-wasi` | 493590 | LLGo · no LTO | 1173834 | +137.8% |
| `json-wasi` | 493590 | LLGo · full LTO | 1046725 | +112.1% |
| `llimport` | — | LLGo · no LTO | 4873033 | — |
| `llimport` | — | LLGo · full LTO | 4506780 | — |
| `path-report` | 116889 | LLGo · no LTO | 496587 | +324.8% |
| `path-report` | 116889 | LLGo · full LTO | 403574 | +245.3% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 675243 | +134.9% |
| `sha-wasi` | 287449 | LLGo · full LTO | 553145 | +92.4% |
| `word-count` | 86834 | LLGo · no LTO | 503260 | +479.6% |
| `word-count` | 86834 | LLGo · full LTO | 407568 | +369.4% |
