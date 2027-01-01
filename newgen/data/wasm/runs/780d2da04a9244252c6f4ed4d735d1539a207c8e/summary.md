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
| LLGo · no LTO | 0.246x | 14 |
| LLGo · full LTO | 0.202x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 556313 | -76.0% |
| `base64` | 2322402 | LLGo · full LTO | 451139 | -80.6% |
| `checksum` | 2311672 | LLGo · no LTO | 544405 | -76.4% |
| `checksum` | 2311672 | LLGo · full LTO | 439904 | -81.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 708651 | -73.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 591741 | -77.6% |
| `fibonacci` | 2274375 | LLGo · no LTO | 499311 | -78.0% |
| `fibonacci` | 2274375 | LLGo · full LTO | 394650 | -82.6% |
| `gcd` | 1799468 | LLGo · no LTO | 111883 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 77877 | -95.7% |
| `glob` | 2305059 | LLGo · no LTO | 521254 | -77.4% |
| `glob` | 2305059 | LLGo · full LTO | 417573 | -81.9% |
| `grep` | 2871426 | LLGo · no LTO | 790377 | -72.5% |
| `grep` | 2871426 | LLGo · full LTO | 673974 | -76.5% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1291208 | -61.3% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1152258 | -65.5% |
| `llimport` | 8440671 | LLGo · no LTO | 4995665 | -40.8% |
| `llimport` | 8440671 | LLGo · full LTO | 4641079 | -45.0% |
| `path-report` | 2428068 | LLGo · no LTO | 612750 | -74.8% |
| `path-report` | 2428068 | LLGo · full LTO | 506570 | -79.1% |
| `prime-count` | 1799623 | LLGo · no LTO | 111966 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 77960 | -95.7% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 791546 | -71.8% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 659259 | -76.5% |
| `tsgo` | 50367588 | LLGo · no LTO | 41898031 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40990341 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 619477 | -73.1% |
| `word-count` | 2300998 | LLGo · full LTO | 512819 | -77.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.629x | 12 |
| LLGo · full LTO | 2.917x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 556313 | +222.9% |
| `base64` | 172302 | LLGo · full LTO | 451139 | +161.8% |
| `checksum` | 169609 | LLGo · no LTO | 544405 | +221.0% |
| `checksum` | 169609 | LLGo · full LTO | 439904 | +159.4% |
| `conv-wasi` | 165385 | LLGo · no LTO | 708651 | +328.5% |
| `conv-wasi` | 165385 | LLGo · full LTO | 591741 | +257.8% |
| `fibonacci` | 141855 | LLGo · no LTO | 499311 | +252.0% |
| `fibonacci` | 141855 | LLGo · full LTO | 394650 | +178.2% |
| `gcd` | 21732 | LLGo · no LTO | 111883 | +414.8% |
| `gcd` | 21732 | LLGo · full LTO | 77877 | +258.4% |
| `glob` | 136553 | LLGo · no LTO | 521254 | +281.7% |
| `glob` | 136553 | LLGo · full LTO | 417573 | +205.8% |
| `grep` | 155984 | LLGo · no LTO | 790377 | +406.7% |
| `grep` | 155984 | LLGo · full LTO | 673974 | +332.1% |
| `json-wasi` | 525666 | LLGo · no LTO | 1291208 | +145.6% |
| `json-wasi` | 525666 | LLGo · full LTO | 1152258 | +119.2% |
| `llimport` | — | LLGo · no LTO | 4995665 | — |
| `llimport` | — | LLGo · full LTO | 4641079 | — |
| `path-report` | 194133 | LLGo · no LTO | 612750 | +215.6% |
| `path-report` | 194133 | LLGo · full LTO | 506570 | +160.9% |
| `prime-count` | 21997 | LLGo · no LTO | 111966 | +409.0% |
| `prime-count` | 21997 | LLGo · full LTO | 77960 | +254.4% |
| `sha-wasi` | 351971 | LLGo · no LTO | 791546 | +124.9% |
| `sha-wasi` | 351971 | LLGo · full LTO | 659259 | +87.3% |
| `tsgo` | — | LLGo · no LTO | 41898031 | — |
| `tsgo` | — | LLGo · full LTO | 40990341 | — |
| `word-count` | 164053 | LLGo · no LTO | 619477 | +277.6% |
| `word-count` | 164053 | LLGo · full LTO | 512819 | +212.6% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.129x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 439374 | -80.7% |
| `base64` | 2275731 | LLGo · full LTO | 346629 | -84.8% |
| `checksum` | 2264417 | LLGo · no LTO | 427325 | -81.1% |
| `checksum` | 2264417 | LLGo · full LTO | 335132 | -85.2% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 594025 | -77.2% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 489640 | -81.2% |
| `fibonacci` | 2230899 | LLGo · no LTO | 391072 | -82.5% |
| `fibonacci` | 2230899 | LLGo · full LTO | 297587 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 66848 | -97.4% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1844 | -99.928% |
| `glob` | 2257634 | LLGo · no LTO | 405987 | -82.0% |
| `glob` | 2257634 | LLGo · full LTO | 314921 | -86.1% |
| `grep` | 2848917 | LLGo · no LTO | 679584 | -76.1% |
| `grep` | 2848917 | LLGo · full LTO | 573430 | -79.9% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1174268 | -64.6% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1047400 | -68.4% |
| `llimport` | 8423078 | LLGo · no LTO | 4872527 | -42.2% |
| `llimport` | 8423078 | LLGo · full LTO | 4507856 | -46.5% |
| `path-report` | 2381190 | LLGo · no LTO | 497402 | -79.1% |
| `path-report` | 2381190 | LLGo · full LTO | 404509 | -83.0% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 677154 | -75.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 556766 | -80.0% |
| `word-count` | 2253620 | LLGo · no LTO | 504199 | -77.6% |
| `word-count` | 2253620 | LLGo · full LTO | 408502 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.359x | 12 |
| LLGo · full LTO | 1.451x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 439374 | +354.1% |
| `base64` | 96760 | LLGo · full LTO | 346629 | +258.2% |
| `checksum` | 92685 | LLGo · no LTO | 427325 | +361.1% |
| `checksum` | 92685 | LLGo · full LTO | 335132 | +261.6% |
| `conv-wasi` | 201149 | LLGo · no LTO | 594025 | +195.3% |
| `conv-wasi` | 201149 | LLGo · full LTO | 489640 | +143.4% |
| `fibonacci` | 62386 | LLGo · no LTO | 391072 | +526.9% |
| `fibonacci` | 62386 | LLGo · full LTO | 297587 | +377.0% |
| `fmtprintf` | 76584 | LLGo · no LTO | 66848 | -12.7% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1844 | -97.6% |
| `glob` | 93153 | LLGo · no LTO | 405987 | +335.8% |
| `glob` | 93153 | LLGo · full LTO | 314921 | +238.1% |
| `grep` | 303772 | LLGo · no LTO | 679584 | +123.7% |
| `grep` | 303772 | LLGo · full LTO | 573430 | +88.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1174268 | +137.9% |
| `json-wasi` | 493590 | LLGo · full LTO | 1047400 | +112.2% |
| `llimport` | — | LLGo · no LTO | 4872527 | — |
| `llimport` | — | LLGo · full LTO | 4507856 | — |
| `path-report` | 116889 | LLGo · no LTO | 497402 | +325.5% |
| `path-report` | 116889 | LLGo · full LTO | 404509 | +246.1% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 677154 | +135.6% |
| `sha-wasi` | 287449 | LLGo · full LTO | 556766 | +93.7% |
| `word-count` | 86834 | LLGo · no LTO | 504199 | +480.6% |
| `word-count` | 86834 | LLGo · full LTO | 408502 | +370.4% |
