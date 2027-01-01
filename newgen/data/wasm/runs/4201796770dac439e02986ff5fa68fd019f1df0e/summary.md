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
| `base64` | 2322402 | LLGo · no LTO | 556361 | -76.0% |
| `base64` | 2322402 | LLGo · full LTO | 450733 | -80.6% |
| `checksum` | 2311672 | LLGo · no LTO | 544453 | -76.4% |
| `checksum` | 2311672 | LLGo · full LTO | 439498 | -81.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 708739 | -73.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 591411 | -77.6% |
| `fibonacci` | 2274375 | LLGo · no LTO | 499359 | -78.0% |
| `fibonacci` | 2274375 | LLGo · full LTO | 394215 | -82.7% |
| `gcd` | 1799468 | LLGo · no LTO | 112284 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 77565 | -95.7% |
| `glob` | 2305059 | LLGo · no LTO | 521302 | -77.4% |
| `glob` | 2305059 | LLGo · full LTO | 417167 | -81.9% |
| `grep` | 2871426 | LLGo · no LTO | 790425 | -72.5% |
| `grep` | 2871426 | LLGo · full LTO | 673570 | -76.5% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1291328 | -61.3% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1152079 | -65.5% |
| `llimport` | 8440671 | LLGo · no LTO | 4995888 | -40.8% |
| `llimport` | 8440671 | LLGo · full LTO | 4641244 | -45.0% |
| `path-report` | 2428068 | LLGo · no LTO | 612798 | -74.8% |
| `path-report` | 2428068 | LLGo · full LTO | 506164 | -79.2% |
| `prime-count` | 1799623 | LLGo · no LTO | 112367 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 77648 | -95.7% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 791634 | -71.8% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 658929 | -76.6% |
| `tsgo` | 50367588 | LLGo · no LTO | 41902659 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40993970 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 619525 | -73.1% |
| `word-count` | 2300998 | LLGo · full LTO | 512384 | -77.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.631x | 12 |
| LLGo · full LTO | 2.913x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 556361 | +222.9% |
| `base64` | 172302 | LLGo · full LTO | 450733 | +161.6% |
| `checksum` | 169609 | LLGo · no LTO | 544453 | +221.0% |
| `checksum` | 169609 | LLGo · full LTO | 439498 | +159.1% |
| `conv-wasi` | 165385 | LLGo · no LTO | 708739 | +328.5% |
| `conv-wasi` | 165385 | LLGo · full LTO | 591411 | +257.6% |
| `fibonacci` | 141855 | LLGo · no LTO | 499359 | +252.0% |
| `fibonacci` | 141855 | LLGo · full LTO | 394215 | +177.9% |
| `gcd` | 21732 | LLGo · no LTO | 112284 | +416.7% |
| `gcd` | 21732 | LLGo · full LTO | 77565 | +256.9% |
| `glob` | 136553 | LLGo · no LTO | 521302 | +281.8% |
| `glob` | 136553 | LLGo · full LTO | 417167 | +205.5% |
| `grep` | 155984 | LLGo · no LTO | 790425 | +406.7% |
| `grep` | 155984 | LLGo · full LTO | 673570 | +331.8% |
| `json-wasi` | 525666 | LLGo · no LTO | 1291328 | +145.7% |
| `json-wasi` | 525666 | LLGo · full LTO | 1152079 | +119.2% |
| `llimport` | — | LLGo · no LTO | 4995888 | — |
| `llimport` | — | LLGo · full LTO | 4641244 | — |
| `path-report` | 194133 | LLGo · no LTO | 612798 | +215.7% |
| `path-report` | 194133 | LLGo · full LTO | 506164 | +160.7% |
| `prime-count` | 21997 | LLGo · no LTO | 112367 | +410.8% |
| `prime-count` | 21997 | LLGo · full LTO | 77648 | +253.0% |
| `sha-wasi` | 351971 | LLGo · no LTO | 791634 | +124.9% |
| `sha-wasi` | 351971 | LLGo · full LTO | 658929 | +87.2% |
| `tsgo` | — | LLGo · no LTO | 41902659 | — |
| `tsgo` | — | LLGo · full LTO | 40993970 | — |
| `word-count` | 164053 | LLGo · no LTO | 619525 | +277.6% |
| `word-count` | 164053 | LLGo · full LTO | 512384 | +212.3% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.129x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 439390 | -80.7% |
| `base64` | 2275731 | LLGo · full LTO | 346231 | -84.8% |
| `checksum` | 2264417 | LLGo · no LTO | 427341 | -81.1% |
| `checksum` | 2264417 | LLGo · full LTO | 334734 | -85.2% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 594025 | -77.2% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 489288 | -81.2% |
| `fibonacci` | 2230899 | LLGo · no LTO | 391088 | -82.5% |
| `fibonacci` | 2230899 | LLGo · full LTO | 297151 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 67298 | -97.4% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1844 | -99.928% |
| `glob` | 2257634 | LLGo · no LTO | 406003 | -82.0% |
| `glob` | 2257634 | LLGo · full LTO | 314523 | -86.1% |
| `grep` | 2848917 | LLGo · no LTO | 679600 | -76.1% |
| `grep` | 2848917 | LLGo · full LTO | 573025 | -79.9% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1174308 | -64.6% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1047215 | -68.4% |
| `llimport` | 8423078 | LLGo · no LTO | 4872670 | -42.2% |
| `llimport` | 8423078 | LLGo · full LTO | 4507999 | -46.5% |
| `path-report` | 2381190 | LLGo · no LTO | 497418 | -79.1% |
| `path-report` | 2381190 | LLGo · full LTO | 404119 | -83.0% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 677154 | -75.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 556406 | -80.0% |
| `word-count` | 2253620 | LLGo · no LTO | 504215 | -77.6% |
| `word-count` | 2253620 | LLGo · full LTO | 408066 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.360x | 12 |
| LLGo · full LTO | 1.450x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 439390 | +354.1% |
| `base64` | 96760 | LLGo · full LTO | 346231 | +257.8% |
| `checksum` | 92685 | LLGo · no LTO | 427341 | +361.1% |
| `checksum` | 92685 | LLGo · full LTO | 334734 | +261.2% |
| `conv-wasi` | 201149 | LLGo · no LTO | 594025 | +195.3% |
| `conv-wasi` | 201149 | LLGo · full LTO | 489288 | +143.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 391088 | +526.9% |
| `fibonacci` | 62386 | LLGo · full LTO | 297151 | +376.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 67298 | -12.1% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1844 | -97.6% |
| `glob` | 93153 | LLGo · no LTO | 406003 | +335.8% |
| `glob` | 93153 | LLGo · full LTO | 314523 | +237.6% |
| `grep` | 303772 | LLGo · no LTO | 679600 | +123.7% |
| `grep` | 303772 | LLGo · full LTO | 573025 | +88.6% |
| `json-wasi` | 493590 | LLGo · no LTO | 1174308 | +137.9% |
| `json-wasi` | 493590 | LLGo · full LTO | 1047215 | +112.2% |
| `llimport` | — | LLGo · no LTO | 4872670 | — |
| `llimport` | — | LLGo · full LTO | 4507999 | — |
| `path-report` | 116889 | LLGo · no LTO | 497418 | +325.5% |
| `path-report` | 116889 | LLGo · full LTO | 404119 | +245.7% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 677154 | +135.6% |
| `sha-wasi` | 287449 | LLGo · full LTO | 556406 | +93.6% |
| `word-count` | 86834 | LLGo · no LTO | 504215 | +480.7% |
| `word-count` | 86834 | LLGo · full LTO | 408066 | +369.9% |
