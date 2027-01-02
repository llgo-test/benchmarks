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
| LLGo · no LTO | 0.082x | 13 |
| LLGo · full LTO | 0.067x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 422027 | -81.5% |
| `base64` | 2275731 | LLGo · full LTO | 331380 | -85.4% |
| `checksum` | 2264417 | LLGo · no LTO | 420135 | -81.4% |
| `checksum` | 2264417 | LLGo · full LTO | 329906 | -85.4% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 540414 | -79.3% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 435553 | -83.3% |
| `fibonacci` | 2230899 | LLGo · no LTO | 385487 | -82.7% |
| `fibonacci` | 2230899 | LLGo · full LTO | 296747 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 402457 | -82.2% |
| `glob` | 2257634 | LLGo · full LTO | 313950 | -86.1% |
| `grep` | 2848917 | LLGo · no LTO | 666713 | -76.6% |
| `grep` | 2848917 | LLGo · full LTO | 564381 | -80.2% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1078543 | -67.5% |
| `json-wasi` | 3314587 | LLGo · full LTO | 951425 | -71.3% |
| `llimport` | 8423078 | LLGo · no LTO | 4442243 | -47.3% |
| `llimport` | 8423078 | LLGo · full LTO | 4094773 | -51.4% |
| `path-report` | 2381190 | LLGo · no LTO | 492451 | -79.3% |
| `path-report` | 2381190 | LLGo · full LTO | 401918 | -83.1% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 620284 | -77.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 499798 | -82.0% |
| `word-count` | 2253620 | LLGo · no LTO | 500851 | -77.8% |
| `word-count` | 2253620 | LLGo · full LTO | 407740 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.458x | 12 |
| LLGo · full LTO | 1.168x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 422027 | +336.2% |
| `base64` | 96760 | LLGo · full LTO | 331380 | +242.5% |
| `checksum` | 92685 | LLGo · no LTO | 420135 | +353.3% |
| `checksum` | 92685 | LLGo · full LTO | 329906 | +255.9% |
| `conv-wasi` | 201149 | LLGo · no LTO | 540414 | +168.7% |
| `conv-wasi` | 201149 | LLGo · full LTO | 435553 | +116.5% |
| `fibonacci` | 62386 | LLGo · no LTO | 385487 | +517.9% |
| `fibonacci` | 62386 | LLGo · full LTO | 296747 | +375.7% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 402457 | +332.0% |
| `glob` | 93153 | LLGo · full LTO | 313950 | +237.0% |
| `grep` | 303772 | LLGo · no LTO | 666713 | +119.5% |
| `grep` | 303772 | LLGo · full LTO | 564381 | +85.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1078543 | +118.5% |
| `json-wasi` | 493590 | LLGo · full LTO | 951425 | +92.8% |
| `llimport` | — | LLGo · no LTO | 4442243 | — |
| `llimport` | — | LLGo · full LTO | 4094773 | — |
| `path-report` | 116889 | LLGo · no LTO | 492451 | +321.3% |
| `path-report` | 116889 | LLGo · full LTO | 401918 | +243.8% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 620284 | +115.8% |
| `sha-wasi` | 287449 | LLGo · full LTO | 499798 | +73.9% |
| `word-count` | 86834 | LLGo · no LTO | 500851 | +476.8% |
| `word-count` | 86834 | LLGo · full LTO | 407740 | +369.6% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.239x | 14 |
| LLGo · full LTO | 0.195x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 532724 | -77.1% |
| `base64` | 2322402 | LLGo · full LTO | 429159 | -81.5% |
| `checksum` | 2311672 | LLGo · no LTO | 530877 | -77.0% |
| `checksum` | 2311672 | LLGo · full LTO | 427824 | -81.5% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 651684 | -75.3% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 533733 | -79.8% |
| `fibonacci` | 2274375 | LLGo · no LTO | 491953 | -78.4% |
| `fibonacci` | 2274375 | LLGo · full LTO | 391516 | -82.8% |
| `gcd` | 1799468 | LLGo · no LTO | 123027 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 82003 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 513478 | -77.7% |
| `glob` | 2305059 | LLGo · full LTO | 411708 | -82.1% |
| `grep` | 2871426 | LLGo · no LTO | 774008 | -73.0% |
| `grep` | 2871426 | LLGo · full LTO | 660264 | -77.0% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1192941 | -64.3% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1052839 | -68.5% |
| `llimport` | 8440671 | LLGo · no LTO | 4553073 | -46.1% |
| `llimport` | 8440671 | LLGo · full LTO | 4214264 | -50.1% |
| `path-report` | 2428068 | LLGo · no LTO | 603562 | -75.1% |
| `path-report` | 2428068 | LLGo · full LTO | 499016 | -79.4% |
| `prime-count` | 1799623 | LLGo · no LTO | 123111 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82085 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 731460 | -74.0% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 598408 | -78.7% |
| `tsgo` | 50367588 | LLGo · no LTO | 39241318 | -22.1% |
| `tsgo` | 50367588 | LLGo · full LTO | 38266679 | -24.0% |
| `word-count` | 2300998 | LLGo · no LTO | 611889 | -73.4% |
| `word-count` | 2300998 | LLGo · full LTO | 507056 | -78.0% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.569x | 12 |
| LLGo · full LTO | 2.837x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 532724 | +209.2% |
| `base64` | 172302 | LLGo · full LTO | 429159 | +149.1% |
| `checksum` | 169609 | LLGo · no LTO | 530877 | +213.0% |
| `checksum` | 169609 | LLGo · full LTO | 427824 | +152.2% |
| `conv-wasi` | 165385 | LLGo · no LTO | 651684 | +294.0% |
| `conv-wasi` | 165385 | LLGo · full LTO | 533733 | +222.7% |
| `fibonacci` | 141855 | LLGo · no LTO | 491953 | +246.8% |
| `fibonacci` | 141855 | LLGo · full LTO | 391516 | +176.0% |
| `gcd` | 21732 | LLGo · no LTO | 123027 | +466.1% |
| `gcd` | 21732 | LLGo · full LTO | 82003 | +277.3% |
| `glob` | 136553 | LLGo · no LTO | 513478 | +276.0% |
| `glob` | 136553 | LLGo · full LTO | 411708 | +201.5% |
| `grep` | 155984 | LLGo · no LTO | 774008 | +396.2% |
| `grep` | 155984 | LLGo · full LTO | 660264 | +323.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 1192941 | +126.9% |
| `json-wasi` | 525666 | LLGo · full LTO | 1052839 | +100.3% |
| `llimport` | — | LLGo · no LTO | 4553073 | — |
| `llimport` | — | LLGo · full LTO | 4214264 | — |
| `path-report` | 194133 | LLGo · no LTO | 603562 | +210.9% |
| `path-report` | 194133 | LLGo · full LTO | 499016 | +157.0% |
| `prime-count` | 21997 | LLGo · no LTO | 123111 | +459.7% |
| `prime-count` | 21997 | LLGo · full LTO | 82085 | +273.2% |
| `sha-wasi` | 351971 | LLGo · no LTO | 731460 | +107.8% |
| `sha-wasi` | 351971 | LLGo · full LTO | 598408 | +70.0% |
| `tsgo` | — | LLGo · no LTO | 39241318 | — |
| `tsgo` | — | LLGo · full LTO | 38266679 | — |
| `word-count` | 164053 | LLGo · no LTO | 611889 | +273.0% |
| `word-count` | 164053 | LLGo · full LTO | 507056 | +209.1% |
