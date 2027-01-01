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
| LLGo · full LTO | 0.200x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 537877 | -76.8% |
| `base64` | 2322402 | LLGo · full LTO | 432599 | -81.4% |
| `checksum` | 2311672 | LLGo · no LTO | 536675 | -76.8% |
| `checksum` | 2311672 | LLGo · full LTO | 432095 | -81.3% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 684474 | -74.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 565185 | -78.6% |
| `fibonacci` | 2274375 | LLGo · no LTO | 495473 | -78.2% |
| `fibonacci` | 2274375 | LLGo · full LTO | 394025 | -82.7% |
| `gcd` | 1799468 | LLGo · no LTO | 122956 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 81928 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 517697 | -77.5% |
| `glob` | 2305059 | LLGo · full LTO | 414393 | -82.0% |
| `grep` | 2871426 | LLGo · no LTO | 778830 | -72.9% |
| `grep` | 2871426 | LLGo · full LTO | 663277 | -76.9% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1261087 | -62.2% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1120455 | -66.4% |
| `llimport` | 8440671 | LLGo · no LTO | 4776463 | -43.4% |
| `llimport` | 8440671 | LLGo · full LTO | 4412529 | -47.7% |
| `path-report` | 2428068 | LLGo · no LTO | 608124 | -75.0% |
| `path-report` | 2428068 | LLGo · full LTO | 502260 | -79.3% |
| `prime-count` | 1799623 | LLGo · no LTO | 123040 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82010 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 766931 | -72.7% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 630224 | -77.6% |
| `tsgo` | 50367588 | LLGo · no LTO | 41062510 | -18.5% |
| `tsgo` | 50367588 | LLGo · full LTO | 40057742 | -20.5% |
| `word-count` | 2300998 | LLGo · no LTO | 616520 | -73.2% |
| `word-count` | 2300998 | LLGo · full LTO | 509950 | -77.8% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.632x | 12 |
| LLGo · full LTO | 2.889x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 537877 | +212.2% |
| `base64` | 172302 | LLGo · full LTO | 432599 | +151.1% |
| `checksum` | 169609 | LLGo · no LTO | 536675 | +216.4% |
| `checksum` | 169609 | LLGo · full LTO | 432095 | +154.8% |
| `conv-wasi` | 165385 | LLGo · no LTO | 684474 | +313.9% |
| `conv-wasi` | 165385 | LLGo · full LTO | 565185 | +241.7% |
| `fibonacci` | 141855 | LLGo · no LTO | 495473 | +249.3% |
| `fibonacci` | 141855 | LLGo · full LTO | 394025 | +177.8% |
| `gcd` | 21732 | LLGo · no LTO | 122956 | +465.8% |
| `gcd` | 21732 | LLGo · full LTO | 81928 | +277.0% |
| `glob` | 136553 | LLGo · no LTO | 517697 | +279.1% |
| `glob` | 136553 | LLGo · full LTO | 414393 | +203.5% |
| `grep` | 155984 | LLGo · no LTO | 778830 | +399.3% |
| `grep` | 155984 | LLGo · full LTO | 663277 | +325.2% |
| `json-wasi` | 525666 | LLGo · no LTO | 1261087 | +139.9% |
| `json-wasi` | 525666 | LLGo · full LTO | 1120455 | +113.1% |
| `llimport` | — | LLGo · no LTO | 4776463 | — |
| `llimport` | — | LLGo · full LTO | 4412529 | — |
| `path-report` | 194133 | LLGo · no LTO | 608124 | +213.3% |
| `path-report` | 194133 | LLGo · full LTO | 502260 | +158.7% |
| `prime-count` | 21997 | LLGo · no LTO | 123040 | +459.3% |
| `prime-count` | 21997 | LLGo · full LTO | 82010 | +272.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | 766931 | +117.9% |
| `sha-wasi` | 351971 | LLGo · full LTO | 630224 | +79.1% |
| `tsgo` | — | LLGo · no LTO | 41062510 | — |
| `tsgo` | — | LLGo · full LTO | 40057742 | — |
| `word-count` | 164053 | LLGo · no LTO | 616520 | +275.8% |
| `word-count` | 164053 | LLGo · full LTO | 509950 | +210.8% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.084x | 13 |
| LLGo · full LTO | 0.068x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 425668 | -81.3% |
| `base64` | 2275731 | LLGo · full LTO | 334192 | -85.3% |
| `checksum` | 2264417 | LLGo · no LTO | 424419 | -81.3% |
| `checksum` | 2264417 | LLGo · full LTO | 333550 | -85.3% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 571654 | -78.1% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 466383 | -82.1% |
| `fibonacci` | 2230899 | LLGo · no LTO | 387771 | -82.6% |
| `fibonacci` | 2230899 | LLGo · full LTO | 298643 | -86.6% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 405185 | -82.1% |
| `glob` | 2257634 | LLGo · full LTO | 316014 | -86.0% |
| `grep` | 2848917 | LLGo · no LTO | 669947 | -76.5% |
| `grep` | 2848917 | LLGo · full LTO | 566663 | -80.1% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1144897 | -65.5% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1018228 | -69.3% |
| `llimport` | 8423078 | LLGo · no LTO | 4662963 | -44.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4290248 | -49.1% |
| `path-report` | 2381190 | LLGo · no LTO | 495522 | -79.2% |
| `path-report` | 2381190 | LLGo · full LTO | 404498 | -83.0% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 654221 | -76.5% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 531021 | -80.9% |
| `word-count` | 2253620 | LLGo · no LTO | 503990 | -77.6% |
| `word-count` | 2253620 | LLGo · full LTO | 409974 | -81.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.485x | 12 |
| LLGo · full LTO | 1.193x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 425668 | +339.9% |
| `base64` | 96760 | LLGo · full LTO | 334192 | +245.4% |
| `checksum` | 92685 | LLGo · no LTO | 424419 | +357.9% |
| `checksum` | 92685 | LLGo · full LTO | 333550 | +259.9% |
| `conv-wasi` | 201149 | LLGo · no LTO | 571654 | +184.2% |
| `conv-wasi` | 201149 | LLGo · full LTO | 466383 | +131.9% |
| `fibonacci` | 62386 | LLGo · no LTO | 387771 | +521.6% |
| `fibonacci` | 62386 | LLGo · full LTO | 298643 | +378.7% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 405185 | +335.0% |
| `glob` | 93153 | LLGo · full LTO | 316014 | +239.2% |
| `grep` | 303772 | LLGo · no LTO | 669947 | +120.5% |
| `grep` | 303772 | LLGo · full LTO | 566663 | +86.5% |
| `json-wasi` | 493590 | LLGo · no LTO | 1144897 | +132.0% |
| `json-wasi` | 493590 | LLGo · full LTO | 1018228 | +106.3% |
| `llimport` | — | LLGo · no LTO | 4662963 | — |
| `llimport` | — | LLGo · full LTO | 4290248 | — |
| `path-report` | 116889 | LLGo · no LTO | 495522 | +323.9% |
| `path-report` | 116889 | LLGo · full LTO | 404498 | +246.1% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 654221 | +127.6% |
| `sha-wasi` | 287449 | LLGo · full LTO | 531021 | +84.7% |
| `word-count` | 86834 | LLGo · no LTO | 503990 | +480.4% |
| `word-count` | 86834 | LLGo · full LTO | 409974 | +372.1% |
