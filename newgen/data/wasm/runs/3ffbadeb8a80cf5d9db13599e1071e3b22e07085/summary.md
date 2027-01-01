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
| `base64` | 2322402 | LLGo · no LTO | 556297 | -76.0% |
| `base64` | 2322402 | LLGo · full LTO | 450677 | -80.6% |
| `checksum` | 2311672 | LLGo · no LTO | 544389 | -76.5% |
| `checksum` | 2311672 | LLGo · full LTO | 439442 | -81.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 708647 | -73.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 591317 | -77.6% |
| `fibonacci` | 2274375 | LLGo · no LTO | 499295 | -78.0% |
| `fibonacci` | 2274375 | LLGo · full LTO | 394159 | -82.7% |
| `gcd` | 1799468 | LLGo · no LTO | 111892 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 77151 | -95.7% |
| `glob` | 2305059 | LLGo · no LTO | 521238 | -77.4% |
| `glob` | 2305059 | LLGo · full LTO | 417111 | -81.9% |
| `grep` | 2871426 | LLGo · no LTO | 790361 | -72.5% |
| `grep` | 2871426 | LLGo · full LTO | 673506 | -76.5% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1291204 | -61.3% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1151881 | -65.5% |
| `llimport` | 8440671 | LLGo · no LTO | 4995648 | -40.8% |
| `llimport` | 8440671 | LLGo · full LTO | 4640704 | -45.0% |
| `path-report` | 2428068 | LLGo · no LTO | 612734 | -74.8% |
| `path-report` | 2428068 | LLGo · full LTO | 506108 | -79.2% |
| `prime-count` | 1799623 | LLGo · no LTO | 111975 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 77234 | -95.7% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 791542 | -71.8% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 658835 | -76.6% |
| `tsgo` | 50367588 | LLGo · no LTO | 41898105 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40990048 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 619461 | -73.1% |
| `word-count` | 2300998 | LLGo · full LTO | 512328 | -77.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.629x | 12 |
| LLGo · full LTO | 2.911x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 556297 | +222.9% |
| `base64` | 172302 | LLGo · full LTO | 450677 | +161.6% |
| `checksum` | 169609 | LLGo · no LTO | 544389 | +221.0% |
| `checksum` | 169609 | LLGo · full LTO | 439442 | +159.1% |
| `conv-wasi` | 165385 | LLGo · no LTO | 708647 | +328.5% |
| `conv-wasi` | 165385 | LLGo · full LTO | 591317 | +257.5% |
| `fibonacci` | 141855 | LLGo · no LTO | 499295 | +252.0% |
| `fibonacci` | 141855 | LLGo · full LTO | 394159 | +177.9% |
| `gcd` | 21732 | LLGo · no LTO | 111892 | +414.9% |
| `gcd` | 21732 | LLGo · full LTO | 77151 | +255.0% |
| `glob` | 136553 | LLGo · no LTO | 521238 | +281.7% |
| `glob` | 136553 | LLGo · full LTO | 417111 | +205.5% |
| `grep` | 155984 | LLGo · no LTO | 790361 | +406.7% |
| `grep` | 155984 | LLGo · full LTO | 673506 | +331.8% |
| `json-wasi` | 525666 | LLGo · no LTO | 1291204 | +145.6% |
| `json-wasi` | 525666 | LLGo · full LTO | 1151881 | +119.1% |
| `llimport` | — | LLGo · no LTO | 4995648 | — |
| `llimport` | — | LLGo · full LTO | 4640704 | — |
| `path-report` | 194133 | LLGo · no LTO | 612734 | +215.6% |
| `path-report` | 194133 | LLGo · full LTO | 506108 | +160.7% |
| `prime-count` | 21997 | LLGo · no LTO | 111975 | +409.0% |
| `prime-count` | 21997 | LLGo · full LTO | 77234 | +251.1% |
| `sha-wasi` | 351971 | LLGo · no LTO | 791542 | +124.9% |
| `sha-wasi` | 351971 | LLGo · full LTO | 658835 | +87.2% |
| `tsgo` | — | LLGo · no LTO | 41898105 | — |
| `tsgo` | — | LLGo · full LTO | 40990048 | — |
| `word-count` | 164053 | LLGo · no LTO | 619461 | +277.6% |
| `word-count` | 164053 | LLGo · full LTO | 512328 | +212.3% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.129x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 439382 | -80.7% |
| `base64` | 2275731 | LLGo · full LTO | 346231 | -84.8% |
| `checksum` | 2264417 | LLGo · no LTO | 427333 | -81.1% |
| `checksum` | 2264417 | LLGo · full LTO | 334734 | -85.2% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 593989 | -77.2% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 489250 | -81.2% |
| `fibonacci` | 2230899 | LLGo · no LTO | 391080 | -82.5% |
| `fibonacci` | 2230899 | LLGo · full LTO | 297151 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 66906 | -97.4% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1844 | -99.928% |
| `glob` | 2257634 | LLGo · no LTO | 405995 | -82.0% |
| `glob` | 2257634 | LLGo · full LTO | 314523 | -86.1% |
| `grep` | 2848917 | LLGo · no LTO | 679592 | -76.1% |
| `grep` | 2848917 | LLGo · full LTO | 573017 | -79.9% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1174232 | -64.6% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1047065 | -68.4% |
| `llimport` | 8423078 | LLGo · no LTO | 4872478 | -42.2% |
| `llimport` | 8423078 | LLGo · full LTO | 4507523 | -46.5% |
| `path-report` | 2381190 | LLGo · no LTO | 497410 | -79.1% |
| `path-report` | 2381190 | LLGo · full LTO | 404111 | -83.0% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 677118 | -75.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 556376 | -80.0% |
| `word-count` | 2253620 | LLGo · no LTO | 504207 | -77.6% |
| `word-count` | 2253620 | LLGo · full LTO | 408066 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.359x | 12 |
| LLGo · full LTO | 1.450x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 439382 | +354.1% |
| `base64` | 96760 | LLGo · full LTO | 346231 | +257.8% |
| `checksum` | 92685 | LLGo · no LTO | 427333 | +361.1% |
| `checksum` | 92685 | LLGo · full LTO | 334734 | +261.2% |
| `conv-wasi` | 201149 | LLGo · no LTO | 593989 | +195.3% |
| `conv-wasi` | 201149 | LLGo · full LTO | 489250 | +143.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 391080 | +526.9% |
| `fibonacci` | 62386 | LLGo · full LTO | 297151 | +376.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 66906 | -12.6% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1844 | -97.6% |
| `glob` | 93153 | LLGo · no LTO | 405995 | +335.8% |
| `glob` | 93153 | LLGo · full LTO | 314523 | +237.6% |
| `grep` | 303772 | LLGo · no LTO | 679592 | +123.7% |
| `grep` | 303772 | LLGo · full LTO | 573017 | +88.6% |
| `json-wasi` | 493590 | LLGo · no LTO | 1174232 | +137.9% |
| `json-wasi` | 493590 | LLGo · full LTO | 1047065 | +112.1% |
| `llimport` | — | LLGo · no LTO | 4872478 | — |
| `llimport` | — | LLGo · full LTO | 4507523 | — |
| `path-report` | 116889 | LLGo · no LTO | 497410 | +325.5% |
| `path-report` | 116889 | LLGo · full LTO | 404111 | +245.7% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 677118 | +135.6% |
| `sha-wasi` | 287449 | LLGo · full LTO | 556376 | +93.6% |
| `word-count` | 86834 | LLGo · no LTO | 504207 | +480.7% |
| `word-count` | 86834 | LLGo · full LTO | 408066 | +369.9% |
