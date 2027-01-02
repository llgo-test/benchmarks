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
| LLGo · no LTO | 0.240x | 14 |
| LLGo · full LTO | 0.195x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 533154 | -77.0% |
| `base64` | 2322402 | LLGo · full LTO | 429473 | -81.5% |
| `checksum` | 2311672 | LLGo · no LTO | 531307 | -77.0% |
| `checksum` | 2311672 | LLGo · full LTO | 428138 | -81.5% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 652114 | -75.3% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 534047 | -79.8% |
| `fibonacci` | 2274375 | LLGo · no LTO | 492383 | -78.4% |
| `fibonacci` | 2274375 | LLGo · full LTO | 391830 | -82.8% |
| `gcd` | 1799468 | LLGo · no LTO | 123468 | -93.1% |
| `gcd` | 1799468 | LLGo · full LTO | 82255 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 513908 | -77.7% |
| `glob` | 2305059 | LLGo · full LTO | 412022 | -82.1% |
| `grep` | 2871426 | LLGo · no LTO | 774438 | -73.0% |
| `grep` | 2871426 | LLGo · full LTO | 660578 | -77.0% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1193371 | -64.3% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1053153 | -68.5% |
| `llimport` | 8440671 | LLGo · no LTO | 4553505 | -46.1% |
| `llimport` | 8440671 | LLGo · full LTO | 4214574 | -50.1% |
| `path-report` | 2428068 | LLGo · no LTO | 603992 | -75.1% |
| `path-report` | 2428068 | LLGo · full LTO | 499330 | -79.4% |
| `prime-count` | 1799623 | LLGo · no LTO | 123552 | -93.1% |
| `prime-count` | 1799623 | LLGo · full LTO | 82337 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 731890 | -74.0% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 598722 | -78.7% |
| `tsgo` | 50367588 | LLGo · no LTO | 39241813 | -22.1% |
| `tsgo` | 50367588 | LLGo · full LTO | 38267050 | -24.0% |
| `word-count` | 2300998 | LLGo · no LTO | 612319 | -73.4% |
| `word-count` | 2300998 | LLGo · full LTO | 507370 | -78.0% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.573x | 12 |
| LLGo · full LTO | 2.840x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 533154 | +209.4% |
| `base64` | 172302 | LLGo · full LTO | 429473 | +149.3% |
| `checksum` | 169609 | LLGo · no LTO | 531307 | +213.3% |
| `checksum` | 169609 | LLGo · full LTO | 428138 | +152.4% |
| `conv-wasi` | 165385 | LLGo · no LTO | 652114 | +294.3% |
| `conv-wasi` | 165385 | LLGo · full LTO | 534047 | +222.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 492383 | +247.1% |
| `fibonacci` | 141855 | LLGo · full LTO | 391830 | +176.2% |
| `gcd` | 21732 | LLGo · no LTO | 123468 | +468.1% |
| `gcd` | 21732 | LLGo · full LTO | 82255 | +278.5% |
| `glob` | 136553 | LLGo · no LTO | 513908 | +276.3% |
| `glob` | 136553 | LLGo · full LTO | 412022 | +201.7% |
| `grep` | 155984 | LLGo · no LTO | 774438 | +396.5% |
| `grep` | 155984 | LLGo · full LTO | 660578 | +323.5% |
| `json-wasi` | 525666 | LLGo · no LTO | 1193371 | +127.0% |
| `json-wasi` | 525666 | LLGo · full LTO | 1053153 | +100.3% |
| `llimport` | — | LLGo · no LTO | 4553505 | — |
| `llimport` | — | LLGo · full LTO | 4214574 | — |
| `path-report` | 194133 | LLGo · no LTO | 603992 | +211.1% |
| `path-report` | 194133 | LLGo · full LTO | 499330 | +157.2% |
| `prime-count` | 21997 | LLGo · no LTO | 123552 | +461.7% |
| `prime-count` | 21997 | LLGo · full LTO | 82337 | +274.3% |
| `sha-wasi` | 351971 | LLGo · no LTO | 731890 | +107.9% |
| `sha-wasi` | 351971 | LLGo · full LTO | 598722 | +70.1% |
| `tsgo` | — | LLGo · no LTO | 39241813 | — |
| `tsgo` | — | LLGo · full LTO | 38267050 | — |
| `word-count` | 164053 | LLGo · no LTO | 612319 | +273.2% |
| `word-count` | 164053 | LLGo · full LTO | 507370 | +209.3% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.082x | 13 |
| LLGo · full LTO | 0.067x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 422434 | -81.4% |
| `base64` | 2275731 | LLGo · full LTO | 331688 | -85.4% |
| `checksum` | 2264417 | LLGo · no LTO | 420542 | -81.4% |
| `checksum` | 2264417 | LLGo · full LTO | 330214 | -85.4% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 540821 | -79.3% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 435861 | -83.3% |
| `fibonacci` | 2230899 | LLGo · no LTO | 385894 | -82.7% |
| `fibonacci` | 2230899 | LLGo · full LTO | 297055 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 402864 | -82.2% |
| `glob` | 2257634 | LLGo · full LTO | 314258 | -86.1% |
| `grep` | 2848917 | LLGo · no LTO | 667120 | -76.6% |
| `grep` | 2848917 | LLGo · full LTO | 564689 | -80.2% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1078950 | -67.4% |
| `json-wasi` | 3314587 | LLGo · full LTO | 951733 | -71.3% |
| `llimport` | 8423078 | LLGo · no LTO | 4442646 | -47.3% |
| `llimport` | 8423078 | LLGo · full LTO | 4095079 | -51.4% |
| `path-report` | 2381190 | LLGo · no LTO | 492858 | -79.3% |
| `path-report` | 2381190 | LLGo · full LTO | 402226 | -83.1% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 620691 | -77.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 500106 | -82.0% |
| `word-count` | 2253620 | LLGo · no LTO | 501258 | -77.8% |
| `word-count` | 2253620 | LLGo · full LTO | 408048 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.459x | 12 |
| LLGo · full LTO | 1.169x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 422434 | +336.6% |
| `base64` | 96760 | LLGo · full LTO | 331688 | +242.8% |
| `checksum` | 92685 | LLGo · no LTO | 420542 | +353.7% |
| `checksum` | 92685 | LLGo · full LTO | 330214 | +256.3% |
| `conv-wasi` | 201149 | LLGo · no LTO | 540821 | +168.9% |
| `conv-wasi` | 201149 | LLGo · full LTO | 435861 | +116.7% |
| `fibonacci` | 62386 | LLGo · no LTO | 385894 | +518.6% |
| `fibonacci` | 62386 | LLGo · full LTO | 297055 | +376.2% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 402864 | +332.5% |
| `glob` | 93153 | LLGo · full LTO | 314258 | +237.4% |
| `grep` | 303772 | LLGo · no LTO | 667120 | +119.6% |
| `grep` | 303772 | LLGo · full LTO | 564689 | +85.9% |
| `json-wasi` | 493590 | LLGo · no LTO | 1078950 | +118.6% |
| `json-wasi` | 493590 | LLGo · full LTO | 951733 | +92.8% |
| `llimport` | — | LLGo · no LTO | 4442646 | — |
| `llimport` | — | LLGo · full LTO | 4095079 | — |
| `path-report` | 116889 | LLGo · no LTO | 492858 | +321.6% |
| `path-report` | 116889 | LLGo · full LTO | 402226 | +244.1% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 620691 | +115.9% |
| `sha-wasi` | 287449 | LLGo · full LTO | 500106 | +74.0% |
| `word-count` | 86834 | LLGo · no LTO | 501258 | +477.3% |
| `word-count` | 86834 | LLGo · full LTO | 408048 | +369.9% |
