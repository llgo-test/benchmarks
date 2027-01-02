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
| LLGo · no LTO | 0.236x | 14 |
| LLGo · full LTO | 0.193x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 525323 | -77.4% |
| `base64` | 2322402 | LLGo · full LTO | 422940 | -81.8% |
| `checksum` | 2311672 | LLGo · no LTO | 523201 | -77.4% |
| `checksum` | 2311672 | LLGo · full LTO | 421483 | -81.8% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 641978 | -75.7% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 525700 | -80.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 486535 | -78.6% |
| `fibonacci` | 2274375 | LLGo · full LTO | 387076 | -83.0% |
| `gcd` | 1799468 | LLGo · no LTO | 122065 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 82843 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 506496 | -78.0% |
| `glob` | 2305059 | LLGo · full LTO | 405949 | -82.4% |
| `grep` | 2871426 | LLGo · no LTO | 761962 | -73.5% |
| `grep` | 2871426 | LLGo · full LTO | 649899 | -77.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1172263 | -64.9% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1035348 | -69.0% |
| `llimport` | 8440671 | LLGo · no LTO | 4397910 | -47.9% |
| `llimport` | 8440671 | LLGo · full LTO | 4075706 | -51.7% |
| `path-report` | 2428068 | LLGo · no LTO | 595991 | -75.5% |
| `path-report` | 2428068 | LLGo · full LTO | 492792 | -79.7% |
| `prime-count` | 1799623 | LLGo · no LTO | 122149 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82925 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 720020 | -74.4% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 589150 | -79.0% |
| `tsgo` | 50367588 | LLGo · no LTO | 38089275 | -24.4% |
| `tsgo` | 50367588 | LLGo · full LTO | 37332522 | -25.9% |
| `word-count` | 2300998 | LLGo · no LTO | 605410 | -73.7% |
| `word-count` | 2300998 | LLGo · full LTO | 501846 | -78.2% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.523x | 12 |
| LLGo · full LTO | 2.809x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 525323 | +204.9% |
| `base64` | 172302 | LLGo · full LTO | 422940 | +145.5% |
| `checksum` | 169609 | LLGo · no LTO | 523201 | +208.5% |
| `checksum` | 169609 | LLGo · full LTO | 421483 | +148.5% |
| `conv-wasi` | 165385 | LLGo · no LTO | 641978 | +288.2% |
| `conv-wasi` | 165385 | LLGo · full LTO | 525700 | +217.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 486535 | +243.0% |
| `fibonacci` | 141855 | LLGo · full LTO | 387076 | +172.9% |
| `gcd` | 21732 | LLGo · no LTO | 122065 | +461.7% |
| `gcd` | 21732 | LLGo · full LTO | 82843 | +281.2% |
| `glob` | 136553 | LLGo · no LTO | 506496 | +270.9% |
| `glob` | 136553 | LLGo · full LTO | 405949 | +197.3% |
| `grep` | 155984 | LLGo · no LTO | 761962 | +388.5% |
| `grep` | 155984 | LLGo · full LTO | 649899 | +316.6% |
| `json-wasi` | 525666 | LLGo · no LTO | 1172263 | +123.0% |
| `json-wasi` | 525666 | LLGo · full LTO | 1035348 | +97.0% |
| `llimport` | — | LLGo · no LTO | 4397910 | — |
| `llimport` | — | LLGo · full LTO | 4075706 | — |
| `path-report` | 194133 | LLGo · no LTO | 595991 | +207.0% |
| `path-report` | 194133 | LLGo · full LTO | 492792 | +153.8% |
| `prime-count` | 21997 | LLGo · no LTO | 122149 | +455.3% |
| `prime-count` | 21997 | LLGo · full LTO | 82925 | +277.0% |
| `sha-wasi` | 351971 | LLGo · no LTO | 720020 | +104.6% |
| `sha-wasi` | 351971 | LLGo · full LTO | 589150 | +67.4% |
| `tsgo` | — | LLGo · no LTO | 38089275 | — |
| `tsgo` | — | LLGo · full LTO | 37332522 | — |
| `word-count` | 164053 | LLGo · no LTO | 605410 | +269.0% |
| `word-count` | 164053 | LLGo · full LTO | 501846 | +205.9% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.081x | 13 |
| LLGo · full LTO | 0.066x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 415731 | -81.7% |
| `base64` | 2275731 | LLGo · full LTO | 326309 | -85.7% |
| `checksum` | 2264417 | LLGo · no LTO | 413580 | -81.7% |
| `checksum` | 2264417 | LLGo · full LTO | 324721 | -85.7% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 531845 | -79.6% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 428659 | -83.6% |
| `fibonacci` | 2230899 | LLGo · no LTO | 380919 | -82.9% |
| `fibonacci` | 2230899 | LLGo · full LTO | 293144 | -86.9% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 396583 | -82.4% |
| `glob` | 2257634 | LLGo · full LTO | 309329 | -86.3% |
| `grep` | 2848917 | LLGo · no LTO | 655804 | -77.0% |
| `grep` | 2848917 | LLGo · full LTO | 555190 | -80.5% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1059109 | -68.0% |
| `json-wasi` | 3314587 | LLGo · full LTO | 935138 | -71.8% |
| `llimport` | 8423078 | LLGo · no LTO | 4290778 | -49.1% |
| `llimport` | 8423078 | LLGo · full LTO | 3959979 | -53.0% |
| `path-report` | 2381190 | LLGo · no LTO | 485996 | -79.6% |
| `path-report` | 2381190 | LLGo · full LTO | 396840 | -83.3% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 609973 | -78.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 491695 | -82.3% |
| `word-count` | 2253620 | LLGo · no LTO | 495488 | -78.0% |
| `word-count` | 2253620 | LLGo · full LTO | 403668 | -82.1% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.440x | 12 |
| LLGo · full LTO | 1.154x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 415731 | +329.7% |
| `base64` | 96760 | LLGo · full LTO | 326309 | +237.2% |
| `checksum` | 92685 | LLGo · no LTO | 413580 | +346.2% |
| `checksum` | 92685 | LLGo · full LTO | 324721 | +250.3% |
| `conv-wasi` | 201149 | LLGo · no LTO | 531845 | +164.4% |
| `conv-wasi` | 201149 | LLGo · full LTO | 428659 | +113.1% |
| `fibonacci` | 62386 | LLGo · no LTO | 380919 | +510.6% |
| `fibonacci` | 62386 | LLGo · full LTO | 293144 | +369.9% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 396583 | +325.7% |
| `glob` | 93153 | LLGo · full LTO | 309329 | +232.1% |
| `grep` | 303772 | LLGo · no LTO | 655804 | +115.9% |
| `grep` | 303772 | LLGo · full LTO | 555190 | +82.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1059109 | +114.6% |
| `json-wasi` | 493590 | LLGo · full LTO | 935138 | +89.5% |
| `llimport` | — | LLGo · no LTO | 4290778 | — |
| `llimport` | — | LLGo · full LTO | 3959979 | — |
| `path-report` | 116889 | LLGo · no LTO | 485996 | +315.8% |
| `path-report` | 116889 | LLGo · full LTO | 396840 | +239.5% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 609973 | +112.2% |
| `sha-wasi` | 287449 | LLGo · full LTO | 491695 | +71.1% |
| `word-count` | 86834 | LLGo · no LTO | 495488 | +470.6% |
| `word-count` | 86834 | LLGo · full LTO | 403668 | +364.9% |
