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
| `base64` | 2322402 | LLGo · no LTO | 537899 | -76.8% |
| `base64` | 2322402 | LLGo · full LTO | 433521 | -81.3% |
| `checksum` | 2311672 | LLGo · no LTO | 532055 | -77.0% |
| `checksum` | 2311672 | LLGo · full LTO | 428591 | -81.5% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 698840 | -73.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 583188 | -77.9% |
| `fibonacci` | 2274375 | LLGo · no LTO | 493530 | -78.3% |
| `fibonacci` | 2274375 | LLGo · full LTO | 390040 | -82.9% |
| `gcd` | 1799468 | LLGo · no LTO | 111042 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 70494 | -96.1% |
| `glob` | 2305059 | LLGo · no LTO | 511775 | -77.8% |
| `glob` | 2305059 | LLGo · full LTO | 409344 | -82.2% |
| `grep` | 2871426 | LLGo · no LTO | 776209 | -73.0% |
| `grep` | 2871426 | LLGo · full LTO | 661401 | -77.0% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1256470 | -62.4% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1119511 | -66.5% |
| `llimport` | 8440671 | LLGo · no LTO | 4752948 | -43.7% |
| `llimport` | 8440671 | LLGo · full LTO | 4411965 | -47.7% |
| `path-report` | 2428068 | LLGo · no LTO | 602224 | -75.2% |
| `path-report` | 2428068 | LLGo · full LTO | 497248 | -79.5% |
| `prime-count` | 1799623 | LLGo · no LTO | 111125 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 70577 | -96.1% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 780574 | -72.2% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 647961 | -77.0% |
| `tsgo` | 50367588 | LLGo · no LTO | 39690600 | -21.2% |
| `tsgo` | 50367588 | LLGo · full LTO | 38804881 | -23.0% |
| `word-count` | 2300998 | LLGo · no LTO | 610546 | -73.5% |
| `word-count` | 2300998 | LLGo · full LTO | 504912 | -78.1% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.567x | 12 |
| LLGo · full LTO | 2.819x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 537899 | +212.2% |
| `base64` | 172302 | LLGo · full LTO | 433521 | +151.6% |
| `checksum` | 169609 | LLGo · no LTO | 532055 | +213.7% |
| `checksum` | 169609 | LLGo · full LTO | 428591 | +152.7% |
| `conv-wasi` | 165385 | LLGo · no LTO | 698840 | +322.6% |
| `conv-wasi` | 165385 | LLGo · full LTO | 583188 | +252.6% |
| `fibonacci` | 141855 | LLGo · no LTO | 493530 | +247.9% |
| `fibonacci` | 141855 | LLGo · full LTO | 390040 | +175.0% |
| `gcd` | 21732 | LLGo · no LTO | 111042 | +411.0% |
| `gcd` | 21732 | LLGo · full LTO | 70494 | +224.4% |
| `glob` | 136553 | LLGo · no LTO | 511775 | +274.8% |
| `glob` | 136553 | LLGo · full LTO | 409344 | +199.8% |
| `grep` | 155984 | LLGo · no LTO | 776209 | +397.6% |
| `grep` | 155984 | LLGo · full LTO | 661401 | +324.0% |
| `json-wasi` | 525666 | LLGo · no LTO | 1256470 | +139.0% |
| `json-wasi` | 525666 | LLGo · full LTO | 1119511 | +113.0% |
| `llimport` | — | LLGo · no LTO | 4752948 | — |
| `llimport` | — | LLGo · full LTO | 4411965 | — |
| `path-report` | 194133 | LLGo · no LTO | 602224 | +210.2% |
| `path-report` | 194133 | LLGo · full LTO | 497248 | +156.1% |
| `prime-count` | 21997 | LLGo · no LTO | 111125 | +405.2% |
| `prime-count` | 21997 | LLGo · full LTO | 70577 | +220.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | 780574 | +121.8% |
| `sha-wasi` | 351971 | LLGo · full LTO | 647961 | +84.1% |
| `tsgo` | — | LLGo · no LTO | 39690600 | — |
| `tsgo` | — | LLGo · full LTO | 38804881 | — |
| `word-count` | 164053 | LLGo · no LTO | 610546 | +272.2% |
| `word-count` | 164053 | LLGo · full LTO | 504912 | +207.8% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.097x | 13 |
| LLGo · full LTO | 0.080x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 422865 | -81.4% |
| `base64` | 2275731 | LLGo · full LTO | 330760 | -85.5% |
| `checksum` | 2264417 | LLGo · no LTO | 416944 | -81.6% |
| `checksum` | 2264417 | LLGo · full LTO | 325648 | -85.6% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 583268 | -77.6% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 479936 | -81.6% |
| `fibonacci` | 2230899 | LLGo · no LTO | 384753 | -82.8% |
| `fibonacci` | 2230899 | LLGo · full LTO | 292294 | -86.9% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 2183 | -99.915% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1778 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 396529 | -82.4% |
| `glob` | 2257634 | LLGo · full LTO | 306549 | -86.4% |
| `grep` | 2848917 | LLGo · no LTO | 664891 | -76.7% |
| `grep` | 2848917 | LLGo · full LTO | 560432 | -80.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1139067 | -65.6% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1014202 | -69.4% |
| `llimport` | 8423078 | LLGo · no LTO | 4642723 | -44.9% |
| `llimport` | 8423078 | LLGo · full LTO | 4292431 | -49.0% |
| `path-report` | 2381190 | LLGo · no LTO | 486896 | -79.6% |
| `path-report` | 2381190 | LLGo · full LTO | 395060 | -83.4% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 665228 | -76.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 544361 | -80.4% |
| `word-count` | 2253620 | LLGo · no LTO | 495288 | -78.0% |
| `word-count` | 2253620 | LLGo · full LTO | 400395 | -82.2% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.740x | 12 |
| LLGo · full LTO | 1.416x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 422865 | +337.0% |
| `base64` | 96760 | LLGo · full LTO | 330760 | +241.8% |
| `checksum` | 92685 | LLGo · no LTO | 416944 | +349.9% |
| `checksum` | 92685 | LLGo · full LTO | 325648 | +251.3% |
| `conv-wasi` | 201149 | LLGo · no LTO | 583268 | +190.0% |
| `conv-wasi` | 201149 | LLGo · full LTO | 479936 | +138.6% |
| `fibonacci` | 62386 | LLGo · no LTO | 384753 | +516.7% |
| `fibonacci` | 62386 | LLGo · full LTO | 292294 | +368.5% |
| `fmtprintf` | 76584 | LLGo · no LTO | 2183 | -97.1% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1778 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 396529 | +325.7% |
| `glob` | 93153 | LLGo · full LTO | 306549 | +229.1% |
| `grep` | 303772 | LLGo · no LTO | 664891 | +118.9% |
| `grep` | 303772 | LLGo · full LTO | 560432 | +84.5% |
| `json-wasi` | 493590 | LLGo · no LTO | 1139067 | +130.8% |
| `json-wasi` | 493590 | LLGo · full LTO | 1014202 | +105.5% |
| `llimport` | — | LLGo · no LTO | 4642723 | — |
| `llimport` | — | LLGo · full LTO | 4292431 | — |
| `path-report` | 116889 | LLGo · no LTO | 486896 | +316.5% |
| `path-report` | 116889 | LLGo · full LTO | 395060 | +238.0% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 665228 | +131.4% |
| `sha-wasi` | 287449 | LLGo · full LTO | 544361 | +89.4% |
| `word-count` | 86834 | LLGo · no LTO | 495288 | +470.4% |
| `word-count` | 86834 | LLGo · full LTO | 400395 | +361.1% |
