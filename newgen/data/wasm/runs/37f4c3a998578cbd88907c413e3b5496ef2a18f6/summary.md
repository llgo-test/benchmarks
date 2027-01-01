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
| LLGo · no LTO | 0.097x | 13 |
| LLGo · full LTO | 0.080x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 425749 | -81.3% |
| `base64` | 2275731 | LLGo · full LTO | 334572 | -85.3% |
| `checksum` | 2264417 | LLGo · no LTO | 424133 | -81.3% |
| `checksum` | 2264417 | LLGo · full LTO | 333694 | -85.3% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 571752 | -78.1% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 467753 | -82.1% |
| `fibonacci` | 2230899 | LLGo · no LTO | 388359 | -82.6% |
| `fibonacci` | 2230899 | LLGo · full LTO | 299096 | -86.6% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 2183 | -99.915% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1778 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 405247 | -82.0% |
| `glob` | 2257634 | LLGo · full LTO | 316301 | -86.0% |
| `grep` | 2848917 | LLGo · no LTO | 670993 | -76.4% |
| `grep` | 2848917 | LLGo · full LTO | 567680 | -80.1% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1147118 | -65.4% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1023103 | -69.1% |
| `llimport` | 8423078 | LLGo · no LTO | 4638812 | -44.9% |
| `llimport` | 8423078 | LLGo · full LTO | 4286355 | -49.1% |
| `path-report` | 2381190 | LLGo · no LTO | 495784 | -79.2% |
| `path-report` | 2381190 | LLGo · full LTO | 404996 | -83.0% |
| `println` | 1813244 | LLGo · no LTO | 1288 | -99.929% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 653953 | -76.5% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 532459 | -80.9% |
| `word-count` | 2253620 | LLGo · no LTO | 504049 | -77.6% |
| `word-count` | 2253620 | LLGo · full LTO | 410255 | -81.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.747x | 12 |
| LLGo · full LTO | 1.429x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 425749 | +340.0% |
| `base64` | 96760 | LLGo · full LTO | 334572 | +245.8% |
| `checksum` | 92685 | LLGo · no LTO | 424133 | +357.6% |
| `checksum` | 92685 | LLGo · full LTO | 333694 | +260.0% |
| `conv-wasi` | 201149 | LLGo · no LTO | 571752 | +184.2% |
| `conv-wasi` | 201149 | LLGo · full LTO | 467753 | +132.5% |
| `fibonacci` | 62386 | LLGo · no LTO | 388359 | +522.5% |
| `fibonacci` | 62386 | LLGo · full LTO | 299096 | +379.4% |
| `fmtprintf` | 76584 | LLGo · no LTO | 2183 | -97.1% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1778 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 405247 | +335.0% |
| `glob` | 93153 | LLGo · full LTO | 316301 | +239.5% |
| `grep` | 303772 | LLGo · no LTO | 670993 | +120.9% |
| `grep` | 303772 | LLGo · full LTO | 567680 | +86.9% |
| `json-wasi` | 493590 | LLGo · no LTO | 1147118 | +132.4% |
| `json-wasi` | 493590 | LLGo · full LTO | 1023103 | +107.3% |
| `llimport` | — | LLGo · no LTO | 4638812 | — |
| `llimport` | — | LLGo · full LTO | 4286355 | — |
| `path-report` | 116889 | LLGo · no LTO | 495784 | +324.1% |
| `path-report` | 116889 | LLGo · full LTO | 404996 | +246.5% |
| `println` | 20178 | LLGo · no LTO | 1288 | -93.6% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 653953 | +127.5% |
| `sha-wasi` | 287449 | LLGo · full LTO | 532459 | +85.2% |
| `word-count` | 86834 | LLGo · no LTO | 504049 | +480.5% |
| `word-count` | 86834 | LLGo · full LTO | 410255 | +372.5% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.243x | 14 |
| LLGo · full LTO | 0.198x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 537833 | -76.8% |
| `base64` | 2322402 | LLGo · full LTO | 432088 | -81.4% |
| `checksum` | 2311672 | LLGo · no LTO | 536263 | -76.8% |
| `checksum` | 2311672 | LLGo · full LTO | 431348 | -81.3% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 684251 | -74.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 565635 | -78.6% |
| `fibonacci` | 2274375 | LLGo · no LTO | 496023 | -78.2% |
| `fibonacci` | 2274375 | LLGo · full LTO | 393713 | -82.7% |
| `gcd` | 1799468 | LLGo · no LTO | 119347 | -93.4% |
| `gcd` | 1799468 | LLGo · full LTO | 76240 | -95.8% |
| `glob` | 2305059 | LLGo · no LTO | 517688 | -77.5% |
| `glob` | 2305059 | LLGo · full LTO | 413855 | -82.0% |
| `grep` | 2871426 | LLGo · no LTO | 779499 | -72.9% |
| `grep` | 2871426 | LLGo · full LTO | 663308 | -76.9% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1262654 | -62.2% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1124183 | -66.3% |
| `llimport` | 8440671 | LLGo · no LTO | 4748964 | -43.7% |
| `llimport` | 8440671 | LLGo · full LTO | 4405337 | -47.8% |
| `path-report` | 2428068 | LLGo · no LTO | 608316 | -74.9% |
| `path-report` | 2428068 | LLGo · full LTO | 501935 | -79.3% |
| `prime-count` | 1799623 | LLGo · no LTO | 119430 | -93.4% |
| `prime-count` | 1799623 | LLGo · full LTO | 76323 | -95.8% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 766293 | -72.7% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 630690 | -77.6% |
| `tsgo` | 50367588 | LLGo · no LTO | 40842168 | -18.9% |
| `tsgo` | 50367588 | LLGo · full LTO | 39959039 | -20.7% |
| `word-count` | 2300998 | LLGo · no LTO | 616510 | -73.2% |
| `word-count` | 2300998 | LLGo · full LTO | 509466 | -77.9% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.614x | 12 |
| LLGo · full LTO | 2.854x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 537833 | +212.1% |
| `base64` | 172302 | LLGo · full LTO | 432088 | +150.8% |
| `checksum` | 169609 | LLGo · no LTO | 536263 | +216.2% |
| `checksum` | 169609 | LLGo · full LTO | 431348 | +154.3% |
| `conv-wasi` | 165385 | LLGo · no LTO | 684251 | +313.7% |
| `conv-wasi` | 165385 | LLGo · full LTO | 565635 | +242.0% |
| `fibonacci` | 141855 | LLGo · no LTO | 496023 | +249.7% |
| `fibonacci` | 141855 | LLGo · full LTO | 393713 | +177.5% |
| `gcd` | 21732 | LLGo · no LTO | 119347 | +449.2% |
| `gcd` | 21732 | LLGo · full LTO | 76240 | +250.8% |
| `glob` | 136553 | LLGo · no LTO | 517688 | +279.1% |
| `glob` | 136553 | LLGo · full LTO | 413855 | +203.1% |
| `grep` | 155984 | LLGo · no LTO | 779499 | +399.7% |
| `grep` | 155984 | LLGo · full LTO | 663308 | +325.2% |
| `json-wasi` | 525666 | LLGo · no LTO | 1262654 | +140.2% |
| `json-wasi` | 525666 | LLGo · full LTO | 1124183 | +113.9% |
| `llimport` | — | LLGo · no LTO | 4748964 | — |
| `llimport` | — | LLGo · full LTO | 4405337 | — |
| `path-report` | 194133 | LLGo · no LTO | 608316 | +213.4% |
| `path-report` | 194133 | LLGo · full LTO | 501935 | +158.6% |
| `prime-count` | 21997 | LLGo · no LTO | 119430 | +442.9% |
| `prime-count` | 21997 | LLGo · full LTO | 76323 | +247.0% |
| `sha-wasi` | 351971 | LLGo · no LTO | 766293 | +117.7% |
| `sha-wasi` | 351971 | LLGo · full LTO | 630690 | +79.2% |
| `tsgo` | — | LLGo · no LTO | 40842168 | — |
| `tsgo` | — | LLGo · full LTO | 39959039 | — |
| `word-count` | 164053 | LLGo · no LTO | 616510 | +275.8% |
| `word-count` | 164053 | LLGo · full LTO | 509466 | +210.5% |
