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
| LLGo · full LTO | 0.067x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 423964 | -81.4% |
| `base64` | 2275731 | LLGo · full LTO | 332775 | -85.4% |
| `checksum` | 2264417 | LLGo · no LTO | 422768 | -81.3% |
| `checksum` | 2264417 | LLGo · full LTO | 332203 | -85.3% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 555717 | -78.7% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 450178 | -82.7% |
| `fibonacci` | 2230899 | LLGo · no LTO | 386658 | -82.7% |
| `fibonacci` | 2230899 | LLGo · full LTO | 297766 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 404071 | -82.1% |
| `glob` | 2257634 | LLGo · full LTO | 315202 | -86.0% |
| `grep` | 2848917 | LLGo · no LTO | 667788 | -76.6% |
| `grep` | 2848917 | LLGo · full LTO | 564828 | -80.2% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1103626 | -66.7% |
| `json-wasi` | 3314587 | LLGo · full LTO | 975032 | -70.6% |
| `llimport` | 8423078 | LLGo · no LTO | 4621722 | -45.1% |
| `llimport` | 8423078 | LLGo · full LTO | 4265294 | -49.4% |
| `path-report` | 2381190 | LLGo · no LTO | 494151 | -79.2% |
| `path-report` | 2381190 | LLGo · full LTO | 403524 | -83.1% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 636986 | -77.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 513559 | -81.5% |
| `word-count` | 2253620 | LLGo · no LTO | 502746 | -77.7% |
| `word-count` | 2253620 | LLGo · full LTO | 409100 | -81.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.471x | 12 |
| LLGo · full LTO | 1.179x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 423964 | +338.2% |
| `base64` | 96760 | LLGo · full LTO | 332775 | +243.9% |
| `checksum` | 92685 | LLGo · no LTO | 422768 | +356.1% |
| `checksum` | 92685 | LLGo · full LTO | 332203 | +258.4% |
| `conv-wasi` | 201149 | LLGo · no LTO | 555717 | +176.3% |
| `conv-wasi` | 201149 | LLGo · full LTO | 450178 | +123.8% |
| `fibonacci` | 62386 | LLGo · no LTO | 386658 | +519.8% |
| `fibonacci` | 62386 | LLGo · full LTO | 297766 | +377.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 404071 | +333.8% |
| `glob` | 93153 | LLGo · full LTO | 315202 | +238.4% |
| `grep` | 303772 | LLGo · no LTO | 667788 | +119.8% |
| `grep` | 303772 | LLGo · full LTO | 564828 | +85.9% |
| `json-wasi` | 493590 | LLGo · no LTO | 1103626 | +123.6% |
| `json-wasi` | 493590 | LLGo · full LTO | 975032 | +97.5% |
| `llimport` | — | LLGo · no LTO | 4621722 | — |
| `llimport` | — | LLGo · full LTO | 4265294 | — |
| `path-report` | 116889 | LLGo · no LTO | 494151 | +322.8% |
| `path-report` | 116889 | LLGo · full LTO | 403524 | +245.2% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 636986 | +121.6% |
| `sha-wasi` | 287449 | LLGo · full LTO | 513559 | +78.7% |
| `word-count` | 86834 | LLGo · no LTO | 502746 | +479.0% |
| `word-count` | 86834 | LLGo · full LTO | 409100 | +371.1% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.242x | 14 |
| LLGo · full LTO | 0.197x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 534897 | -77.0% |
| `base64` | 2322402 | LLGo · full LTO | 430518 | -81.5% |
| `checksum` | 2311672 | LLGo · no LTO | 533748 | -76.9% |
| `checksum` | 2311672 | LLGo · full LTO | 430084 | -81.4% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 667226 | -74.7% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 548309 | -79.2% |
| `fibonacci` | 2274375 | LLGo · no LTO | 493105 | -78.3% |
| `fibonacci` | 2274375 | LLGo · full LTO | 392496 | -82.7% |
| `gcd` | 1799468 | LLGo · no LTO | 122527 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 81631 | -95.5% |
| `glob` | 2305059 | LLGo · no LTO | 515328 | -77.6% |
| `glob` | 2305059 | LLGo · full LTO | 412924 | -82.1% |
| `grep` | 2871426 | LLGo · no LTO | 775417 | -73.0% |
| `grep` | 2871426 | LLGo · full LTO | 660765 | -77.0% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1218426 | -63.5% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1076535 | -67.8% |
| `llimport` | 8440671 | LLGo · no LTO | 4733968 | -43.9% |
| `llimport` | 8440671 | LLGo · full LTO | 4386723 | -48.0% |
| `path-report` | 2428068 | LLGo · no LTO | 605498 | -75.1% |
| `path-report` | 2428068 | LLGo · full LTO | 500586 | -79.4% |
| `prime-count` | 1799623 | LLGo · no LTO | 122611 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 81713 | -95.5% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 748385 | -73.4% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 612094 | -78.2% |
| `tsgo` | 50367588 | LLGo · no LTO | 39948762 | -20.7% |
| `tsgo` | 50367588 | LLGo · full LTO | 38992140 | -22.6% |
| `word-count` | 2300998 | LLGo · no LTO | 614021 | -73.3% |
| `word-count` | 2300998 | LLGo · full LTO | 508380 | -77.9% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.594x | 12 |
| LLGo · full LTO | 2.857x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 534897 | +210.4% |
| `base64` | 172302 | LLGo · full LTO | 430518 | +149.9% |
| `checksum` | 169609 | LLGo · no LTO | 533748 | +214.7% |
| `checksum` | 169609 | LLGo · full LTO | 430084 | +153.6% |
| `conv-wasi` | 165385 | LLGo · no LTO | 667226 | +303.4% |
| `conv-wasi` | 165385 | LLGo · full LTO | 548309 | +231.5% |
| `fibonacci` | 141855 | LLGo · no LTO | 493105 | +247.6% |
| `fibonacci` | 141855 | LLGo · full LTO | 392496 | +176.7% |
| `gcd` | 21732 | LLGo · no LTO | 122527 | +463.8% |
| `gcd` | 21732 | LLGo · full LTO | 81631 | +275.6% |
| `glob` | 136553 | LLGo · no LTO | 515328 | +277.4% |
| `glob` | 136553 | LLGo · full LTO | 412924 | +202.4% |
| `grep` | 155984 | LLGo · no LTO | 775417 | +397.1% |
| `grep` | 155984 | LLGo · full LTO | 660765 | +323.6% |
| `json-wasi` | 525666 | LLGo · no LTO | 1218426 | +131.8% |
| `json-wasi` | 525666 | LLGo · full LTO | 1076535 | +104.8% |
| `llimport` | — | LLGo · no LTO | 4733968 | — |
| `llimport` | — | LLGo · full LTO | 4386723 | — |
| `path-report` | 194133 | LLGo · no LTO | 605498 | +211.9% |
| `path-report` | 194133 | LLGo · full LTO | 500586 | +157.9% |
| `prime-count` | 21997 | LLGo · no LTO | 122611 | +457.4% |
| `prime-count` | 21997 | LLGo · full LTO | 81713 | +271.5% |
| `sha-wasi` | 351971 | LLGo · no LTO | 748385 | +112.6% |
| `sha-wasi` | 351971 | LLGo · full LTO | 612094 | +73.9% |
| `tsgo` | — | LLGo · no LTO | 39948762 | — |
| `tsgo` | — | LLGo · full LTO | 38992140 | — |
| `word-count` | 164053 | LLGo · no LTO | 614021 | +274.3% |
| `word-count` | 164053 | LLGo · full LTO | 508380 | +209.9% |
