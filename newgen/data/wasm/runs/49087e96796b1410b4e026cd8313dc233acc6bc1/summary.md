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

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.083x | 13 |
| LLGo · full LTO | 0.068x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 425375 | -81.3% |
| `base64` | 2275731 | LLGo · full LTO | 333907 | -85.3% |
| `checksum` | 2264417 | LLGo · no LTO | 423878 | -81.3% |
| `checksum` | 2264417 | LLGo · full LTO | 333020 | -85.3% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 557257 | -78.6% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 452277 | -82.7% |
| `fibonacci` | 2230899 | LLGo · no LTO | 387478 | -82.6% |
| `fibonacci` | 2230899 | LLGo · full LTO | 298358 | -86.6% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 404892 | -82.1% |
| `glob` | 2257634 | LLGo · full LTO | 315729 | -86.0% |
| `grep` | 2848917 | LLGo · no LTO | 669638 | -76.5% |
| `grep` | 2848917 | LLGo · full LTO | 566363 | -80.1% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1107256 | -66.6% |
| `json-wasi` | 3314587 | LLGo · full LTO | 980701 | -70.4% |
| `llimport` | 8423078 | LLGo · no LTO | 4634758 | -45.0% |
| `llimport` | 8423078 | LLGo · full LTO | 4277583 | -49.2% |
| `path-report` | 2381190 | LLGo · no LTO | 495267 | -79.2% |
| `path-report` | 2381190 | LLGo · full LTO | 404251 | -83.0% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 638929 | -77.0% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 516080 | -81.4% |
| `word-count` | 2253620 | LLGo · no LTO | 503641 | -77.7% |
| `word-count` | 2253620 | LLGo · full LTO | 409633 | -81.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.474x | 12 |
| LLGo · full LTO | 1.182x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 425375 | +339.6% |
| `base64` | 96760 | LLGo · full LTO | 333907 | +245.1% |
| `checksum` | 92685 | LLGo · no LTO | 423878 | +357.3% |
| `checksum` | 92685 | LLGo · full LTO | 333020 | +259.3% |
| `conv-wasi` | 201149 | LLGo · no LTO | 557257 | +177.0% |
| `conv-wasi` | 201149 | LLGo · full LTO | 452277 | +124.8% |
| `fibonacci` | 62386 | LLGo · no LTO | 387478 | +521.1% |
| `fibonacci` | 62386 | LLGo · full LTO | 298358 | +378.2% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 404892 | +334.7% |
| `glob` | 93153 | LLGo · full LTO | 315729 | +238.9% |
| `grep` | 303772 | LLGo · no LTO | 669638 | +120.4% |
| `grep` | 303772 | LLGo · full LTO | 566363 | +86.4% |
| `json-wasi` | 493590 | LLGo · no LTO | 1107256 | +124.3% |
| `json-wasi` | 493590 | LLGo · full LTO | 980701 | +98.7% |
| `llimport` | — | LLGo · no LTO | 4634758 | — |
| `llimport` | — | LLGo · full LTO | 4277583 | — |
| `path-report` | 116889 | LLGo · no LTO | 495267 | +323.7% |
| `path-report` | 116889 | LLGo · full LTO | 404251 | +245.8% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 638929 | +122.3% |
| `sha-wasi` | 287449 | LLGo · full LTO | 516080 | +79.5% |
| `word-count` | 86834 | LLGo · no LTO | 503641 | +480.0% |
| `word-count` | 86834 | LLGo · full LTO | 409633 | +371.7% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.243x | 14 |
| LLGo · full LTO | 0.198x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 537608 | -76.9% |
| `base64` | 2322402 | LLGo · full LTO | 432322 | -81.4% |
| `checksum` | 2311672 | LLGo · no LTO | 536158 | -76.8% |
| `checksum` | 2311672 | LLGo · full LTO | 431573 | -81.3% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 670066 | -74.6% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 551090 | -79.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 495204 | -78.2% |
| `fibonacci` | 2274375 | LLGo · full LTO | 393748 | -82.7% |
| `gcd` | 1799468 | LLGo · no LTO | 122956 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 81928 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 517428 | -77.6% |
| `glob` | 2305059 | LLGo · full LTO | 414116 | -82.0% |
| `grep` | 2871426 | LLGo · no LTO | 778545 | -72.9% |
| `grep` | 2871426 | LLGo · full LTO | 662985 | -76.9% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1223362 | -63.4% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1082921 | -67.6% |
| `llimport` | 8440671 | LLGo · no LTO | 4748282 | -43.7% |
| `llimport` | 8440671 | LLGo · full LTO | 4399888 | -47.9% |
| `path-report` | 2428068 | LLGo · no LTO | 607893 | -75.0% |
| `path-report` | 2428068 | LLGo · full LTO | 502021 | -79.3% |
| `prime-count` | 1799623 | LLGo · no LTO | 123040 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82010 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 751628 | -73.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 615297 | -78.1% |
| `tsgo` | 50367588 | LLGo · no LTO | 40000879 | -20.6% |
| `tsgo` | 50367588 | LLGo · full LTO | 39039979 | -22.5% |
| `word-count` | 2300998 | LLGo · no LTO | 616195 | -73.2% |
| `word-count` | 2300998 | LLGo · full LTO | 509617 | -77.9% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.609x | 12 |
| LLGo · full LTO | 2.868x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 537608 | +212.0% |
| `base64` | 172302 | LLGo · full LTO | 432322 | +150.9% |
| `checksum` | 169609 | LLGo · no LTO | 536158 | +216.1% |
| `checksum` | 169609 | LLGo · full LTO | 431573 | +154.5% |
| `conv-wasi` | 165385 | LLGo · no LTO | 670066 | +305.2% |
| `conv-wasi` | 165385 | LLGo · full LTO | 551090 | +233.2% |
| `fibonacci` | 141855 | LLGo · no LTO | 495204 | +249.1% |
| `fibonacci` | 141855 | LLGo · full LTO | 393748 | +177.6% |
| `gcd` | 21732 | LLGo · no LTO | 122956 | +465.8% |
| `gcd` | 21732 | LLGo · full LTO | 81928 | +277.0% |
| `glob` | 136553 | LLGo · no LTO | 517428 | +278.9% |
| `glob` | 136553 | LLGo · full LTO | 414116 | +203.3% |
| `grep` | 155984 | LLGo · no LTO | 778545 | +399.1% |
| `grep` | 155984 | LLGo · full LTO | 662985 | +325.0% |
| `json-wasi` | 525666 | LLGo · no LTO | 1223362 | +132.7% |
| `json-wasi` | 525666 | LLGo · full LTO | 1082921 | +106.0% |
| `llimport` | — | LLGo · no LTO | 4748282 | — |
| `llimport` | — | LLGo · full LTO | 4399888 | — |
| `path-report` | 194133 | LLGo · no LTO | 607893 | +213.1% |
| `path-report` | 194133 | LLGo · full LTO | 502021 | +158.6% |
| `prime-count` | 21997 | LLGo · no LTO | 123040 | +459.3% |
| `prime-count` | 21997 | LLGo · full LTO | 82010 | +272.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | 751628 | +113.5% |
| `sha-wasi` | 351971 | LLGo · full LTO | 615297 | +74.8% |
| `tsgo` | — | LLGo · no LTO | 40000879 | — |
| `tsgo` | — | LLGo · full LTO | 39039979 | — |
| `word-count` | 164053 | LLGo · no LTO | 616195 | +275.6% |
| `word-count` | 164053 | LLGo · full LTO | 509617 | +210.6% |
