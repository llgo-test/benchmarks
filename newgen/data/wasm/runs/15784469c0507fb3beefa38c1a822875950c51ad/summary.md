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
| LLGo · no LTO | 0.244x | 14 |
| LLGo · full LTO | 0.198x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 538901 | -76.8% |
| `base64` | 2322402 | LLGo · full LTO | 432085 | -81.4% |
| `checksum` | 2311672 | LLGo · no LTO | 537331 | -76.8% |
| `checksum` | 2311672 | LLGo · full LTO | 431353 | -81.3% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 685257 | -74.0% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 565484 | -78.6% |
| `fibonacci` | 2274375 | LLGo · no LTO | 497035 | -78.1% |
| `fibonacci` | 2274375 | LLGo · full LTO | 393653 | -82.7% |
| `gcd` | 1799468 | LLGo · no LTO | 119377 | -93.4% |
| `gcd` | 1799468 | LLGo · full LTO | 76265 | -95.8% |
| `glob` | 2305059 | LLGo · no LTO | 518756 | -77.5% |
| `glob` | 2305059 | LLGo · full LTO | 413852 | -82.0% |
| `grep` | 2871426 | LLGo · no LTO | 780567 | -72.8% |
| `grep` | 2871426 | LLGo · full LTO | 663316 | -76.9% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1263682 | -62.1% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1124016 | -66.3% |
| `llimport` | 8440671 | LLGo · no LTO | 4750441 | -43.7% |
| `llimport` | 8440671 | LLGo · full LTO | 4405267 | -47.8% |
| `path-report` | 2428068 | LLGo · no LTO | 609375 | -74.9% |
| `path-report` | 2428068 | LLGo · full LTO | 501940 | -79.3% |
| `prime-count` | 1799623 | LLGo · no LTO | 119460 | -93.4% |
| `prime-count` | 1799623 | LLGo · full LTO | 76348 | -95.8% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 767291 | -72.7% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 630531 | -77.6% |
| `tsgo` | 50367588 | LLGo · no LTO | 40844190 | -18.9% |
| `tsgo` | 50367588 | LLGo · full LTO | 39959227 | -20.7% |
| `word-count` | 2300998 | LLGo · no LTO | 617576 | -73.2% |
| `word-count` | 2300998 | LLGo · full LTO | 509463 | -77.9% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.619x | 12 |
| LLGo · full LTO | 2.854x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 538901 | +212.8% |
| `base64` | 172302 | LLGo · full LTO | 432085 | +150.8% |
| `checksum` | 169609 | LLGo · no LTO | 537331 | +216.8% |
| `checksum` | 169609 | LLGo · full LTO | 431353 | +154.3% |
| `conv-wasi` | 165385 | LLGo · no LTO | 685257 | +314.3% |
| `conv-wasi` | 165385 | LLGo · full LTO | 565484 | +241.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 497035 | +250.4% |
| `fibonacci` | 141855 | LLGo · full LTO | 393653 | +177.5% |
| `gcd` | 21732 | LLGo · no LTO | 119377 | +449.3% |
| `gcd` | 21732 | LLGo · full LTO | 76265 | +250.9% |
| `glob` | 136553 | LLGo · no LTO | 518756 | +279.9% |
| `glob` | 136553 | LLGo · full LTO | 413852 | +203.1% |
| `grep` | 155984 | LLGo · no LTO | 780567 | +400.4% |
| `grep` | 155984 | LLGo · full LTO | 663316 | +325.2% |
| `json-wasi` | 525666 | LLGo · no LTO | 1263682 | +140.4% |
| `json-wasi` | 525666 | LLGo · full LTO | 1124016 | +113.8% |
| `llimport` | — | LLGo · no LTO | 4750441 | — |
| `llimport` | — | LLGo · full LTO | 4405267 | — |
| `path-report` | 194133 | LLGo · no LTO | 609375 | +213.9% |
| `path-report` | 194133 | LLGo · full LTO | 501940 | +158.6% |
| `prime-count` | 21997 | LLGo · no LTO | 119460 | +443.1% |
| `prime-count` | 21997 | LLGo · full LTO | 76348 | +247.1% |
| `sha-wasi` | 351971 | LLGo · no LTO | 767291 | +118.0% |
| `sha-wasi` | 351971 | LLGo · full LTO | 630531 | +79.1% |
| `tsgo` | — | LLGo · no LTO | 40844190 | — |
| `tsgo` | — | LLGo · full LTO | 39959227 | — |
| `word-count` | 164053 | LLGo · no LTO | 617576 | +276.4% |
| `word-count` | 164053 | LLGo · full LTO | 509463 | +210.5% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.092x | 13 |
| LLGo · full LTO | 0.075x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 422728 | -81.4% |
| `base64` | 2275731 | LLGo · full LTO | 331340 | -85.4% |
| `checksum` | 2264417 | LLGo · no LTO | 421111 | -81.4% |
| `checksum` | 2264417 | LLGo · full LTO | 330462 | -85.4% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 568421 | -78.2% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 464201 | -82.2% |
| `fibonacci` | 2230899 | LLGo · no LTO | 385368 | -82.7% |
| `fibonacci` | 2230899 | LLGo · full LTO | 295899 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 2183 | -99.915% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1778 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 402286 | -82.2% |
| `glob` | 2257634 | LLGo · full LTO | 313137 | -86.1% |
| `grep` | 2848917 | LLGo · no LTO | 667781 | -76.6% |
| `grep` | 2848917 | LLGo · full LTO | 564316 | -80.2% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1143495 | -65.5% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1019070 | -69.3% |
| `llimport` | 8423078 | LLGo · no LTO | 4633059 | -45.0% |
| `llimport` | 8423078 | LLGo · full LTO | 4281035 | -49.2% |
| `path-report` | 2381190 | LLGo · no LTO | 492823 | -79.3% |
| `path-report` | 2381190 | LLGo · full LTO | 401852 | -83.1% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 650578 | -76.6% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 528857 | -81.0% |
| `word-count` | 2253620 | LLGo · no LTO | 501088 | -77.8% |
| `word-count` | 2253620 | LLGo · full LTO | 407137 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.644x | 12 |
| LLGo · full LTO | 1.329x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 422728 | +336.9% |
| `base64` | 96760 | LLGo · full LTO | 331340 | +242.4% |
| `checksum` | 92685 | LLGo · no LTO | 421111 | +354.3% |
| `checksum` | 92685 | LLGo · full LTO | 330462 | +256.5% |
| `conv-wasi` | 201149 | LLGo · no LTO | 568421 | +182.6% |
| `conv-wasi` | 201149 | LLGo · full LTO | 464201 | +130.8% |
| `fibonacci` | 62386 | LLGo · no LTO | 385368 | +517.7% |
| `fibonacci` | 62386 | LLGo · full LTO | 295899 | +374.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 2183 | -97.1% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1778 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 402286 | +331.9% |
| `glob` | 93153 | LLGo · full LTO | 313137 | +236.2% |
| `grep` | 303772 | LLGo · no LTO | 667781 | +119.8% |
| `grep` | 303772 | LLGo · full LTO | 564316 | +85.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1143495 | +131.7% |
| `json-wasi` | 493590 | LLGo · full LTO | 1019070 | +106.5% |
| `llimport` | — | LLGo · no LTO | 4633059 | — |
| `llimport` | — | LLGo · full LTO | 4281035 | — |
| `path-report` | 116889 | LLGo · no LTO | 492823 | +321.6% |
| `path-report` | 116889 | LLGo · full LTO | 401852 | +243.8% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 650578 | +126.3% |
| `sha-wasi` | 287449 | LLGo · full LTO | 528857 | +84.0% |
| `word-count` | 86834 | LLGo · no LTO | 501088 | +477.1% |
| `word-count` | 86834 | LLGo · full LTO | 407137 | +368.9% |
