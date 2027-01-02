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
| LLGo · no LTO | 0.081x | 13 |
| LLGo · full LTO | 0.066x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 415795 | -81.7% |
| `base64` | 2275731 | LLGo · full LTO | 326333 | -85.7% |
| `checksum` | 2264417 | LLGo · no LTO | 413660 | -81.7% |
| `checksum` | 2264417 | LLGo · full LTO | 324737 | -85.7% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 532333 | -79.6% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 428891 | -83.6% |
| `fibonacci` | 2230899 | LLGo · no LTO | 381071 | -82.9% |
| `fibonacci` | 2230899 | LLGo · full LTO | 293168 | -86.9% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 396655 | -82.4% |
| `glob` | 2257634 | LLGo · full LTO | 309353 | -86.3% |
| `grep` | 2848917 | LLGo · no LTO | 655868 | -77.0% |
| `grep` | 2848917 | LLGo · full LTO | 555214 | -80.5% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1059837 | -68.0% |
| `json-wasi` | 3314587 | LLGo · full LTO | 935362 | -71.8% |
| `llimport` | 8423078 | LLGo · no LTO | 4293707 | -49.0% |
| `llimport` | 8423078 | LLGo · full LTO | 3960962 | -53.0% |
| `path-report` | 2381190 | LLGo · no LTO | 486092 | -79.6% |
| `path-report` | 2381190 | LLGo · full LTO | 396856 | -83.3% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 610669 | -78.0% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 491919 | -82.3% |
| `word-count` | 2253620 | LLGo · no LTO | 495552 | -78.0% |
| `word-count` | 2253620 | LLGo · full LTO | 403692 | -82.1% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.440x | 12 |
| LLGo · full LTO | 1.154x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 415795 | +329.7% |
| `base64` | 96760 | LLGo · full LTO | 326333 | +237.3% |
| `checksum` | 92685 | LLGo · no LTO | 413660 | +346.3% |
| `checksum` | 92685 | LLGo · full LTO | 324737 | +250.4% |
| `conv-wasi` | 201149 | LLGo · no LTO | 532333 | +164.6% |
| `conv-wasi` | 201149 | LLGo · full LTO | 428891 | +113.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 381071 | +510.8% |
| `fibonacci` | 62386 | LLGo · full LTO | 293168 | +369.9% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 396655 | +325.8% |
| `glob` | 93153 | LLGo · full LTO | 309353 | +232.1% |
| `grep` | 303772 | LLGo · no LTO | 655868 | +115.9% |
| `grep` | 303772 | LLGo · full LTO | 555214 | +82.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1059837 | +114.7% |
| `json-wasi` | 493590 | LLGo · full LTO | 935362 | +89.5% |
| `llimport` | — | LLGo · no LTO | 4293707 | — |
| `llimport` | — | LLGo · full LTO | 3960962 | — |
| `path-report` | 116889 | LLGo · no LTO | 486092 | +315.9% |
| `path-report` | 116889 | LLGo · full LTO | 396856 | +239.5% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 610669 | +112.4% |
| `sha-wasi` | 287449 | LLGo · full LTO | 491919 | +71.1% |
| `word-count` | 86834 | LLGo · no LTO | 495552 | +470.7% |
| `word-count` | 86834 | LLGo · full LTO | 403692 | +364.9% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.236x | 14 |
| LLGo · full LTO | 0.193x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 525411 | -77.4% |
| `base64` | 2322402 | LLGo · full LTO | 423014 | -81.8% |
| `checksum` | 2311672 | LLGo · no LTO | 523305 | -77.4% |
| `checksum` | 2311672 | LLGo · full LTO | 421557 | -81.8% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 642506 | -75.6% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 525990 | -80.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 486711 | -78.6% |
| `fibonacci` | 2274375 | LLGo · full LTO | 387166 | -83.0% |
| `gcd` | 1799468 | LLGo · no LTO | 122065 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 82843 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 506592 | -78.0% |
| `glob` | 2305059 | LLGo · full LTO | 406023 | -82.4% |
| `grep` | 2871426 | LLGo · no LTO | 762050 | -73.5% |
| `grep` | 2871426 | LLGo · full LTO | 649973 | -77.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1173063 | -64.9% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1035638 | -69.0% |
| `llimport` | 8440671 | LLGo · no LTO | 4400927 | -47.9% |
| `llimport` | 8440671 | LLGo · full LTO | 4076795 | -51.7% |
| `path-report` | 2428068 | LLGo · no LTO | 596111 | -75.4% |
| `path-report` | 2428068 | LLGo · full LTO | 492874 | -79.7% |
| `prime-count` | 1799623 | LLGo · no LTO | 122149 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82925 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 720748 | -74.4% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 589448 | -79.0% |
| `tsgo` | 50367588 | LLGo · no LTO | 38249481 | -24.1% |
| `tsgo` | 50367588 | LLGo · full LTO | 37335988 | -25.9% |
| `word-count` | 2300998 | LLGo · no LTO | 605498 | -73.7% |
| `word-count` | 2300998 | LLGo · full LTO | 501920 | -78.2% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.524x | 12 |
| LLGo · full LTO | 2.809x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 525411 | +204.9% |
| `base64` | 172302 | LLGo · full LTO | 423014 | +145.5% |
| `checksum` | 169609 | LLGo · no LTO | 523305 | +208.5% |
| `checksum` | 169609 | LLGo · full LTO | 421557 | +148.5% |
| `conv-wasi` | 165385 | LLGo · no LTO | 642506 | +288.5% |
| `conv-wasi` | 165385 | LLGo · full LTO | 525990 | +218.0% |
| `fibonacci` | 141855 | LLGo · no LTO | 486711 | +243.1% |
| `fibonacci` | 141855 | LLGo · full LTO | 387166 | +172.9% |
| `gcd` | 21732 | LLGo · no LTO | 122065 | +461.7% |
| `gcd` | 21732 | LLGo · full LTO | 82843 | +281.2% |
| `glob` | 136553 | LLGo · no LTO | 506592 | +271.0% |
| `glob` | 136553 | LLGo · full LTO | 406023 | +197.3% |
| `grep` | 155984 | LLGo · no LTO | 762050 | +388.5% |
| `grep` | 155984 | LLGo · full LTO | 649973 | +316.7% |
| `json-wasi` | 525666 | LLGo · no LTO | 1173063 | +123.2% |
| `json-wasi` | 525666 | LLGo · full LTO | 1035638 | +97.0% |
| `llimport` | — | LLGo · no LTO | 4400927 | — |
| `llimport` | — | LLGo · full LTO | 4076795 | — |
| `path-report` | 194133 | LLGo · no LTO | 596111 | +207.1% |
| `path-report` | 194133 | LLGo · full LTO | 492874 | +153.9% |
| `prime-count` | 21997 | LLGo · no LTO | 122149 | +455.3% |
| `prime-count` | 21997 | LLGo · full LTO | 82925 | +277.0% |
| `sha-wasi` | 351971 | LLGo · no LTO | 720748 | +104.8% |
| `sha-wasi` | 351971 | LLGo · full LTO | 589448 | +67.5% |
| `tsgo` | — | LLGo · no LTO | 38249481 | — |
| `tsgo` | — | LLGo · full LTO | 37335988 | — |
| `word-count` | 164053 | LLGo · no LTO | 605498 | +269.1% |
| `word-count` | 164053 | LLGo · full LTO | 501920 | +205.9% |
