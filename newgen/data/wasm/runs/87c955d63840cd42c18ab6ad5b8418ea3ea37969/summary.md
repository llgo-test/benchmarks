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
| LLGo · full LTO | 0.201x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 559968 | -75.9% |
| `base64` | 2322402 | LLGo · full LTO | 457422 | -80.3% |
| `checksum` | 2311672 | LLGo · no LTO | 548073 | -76.3% |
| `checksum` | 2311672 | LLGo · full LTO | 446206 | -80.7% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 714430 | -72.9% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 598626 | -77.3% |
| `fibonacci` | 2274375 | LLGo · no LTO | 503716 | -77.9% |
| `fibonacci` | 2274375 | LLGo · full LTO | 401118 | -82.4% |
| `gcd` | 1799468 | LLGo · no LTO | 109680 | -93.9% |
| `gcd` | 1799468 | LLGo · full LTO | 68831 | -96.2% |
| `glob` | 2305059 | LLGo · no LTO | 525147 | -77.2% |
| `glob` | 2305059 | LLGo · full LTO | 423813 | -81.6% |
| `grep` | 2871426 | LLGo · no LTO | 795633 | -72.3% |
| `grep` | 2871426 | LLGo · full LTO | 679957 | -76.3% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1298337 | -61.1% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1159559 | -65.3% |
| `llimport` | 8440671 | LLGo · no LTO | 5039194 | -40.3% |
| `llimport` | 8440671 | LLGo · full LTO | 4658271 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 616351 | -74.6% |
| `path-report` | 2428068 | LLGo · full LTO | 512653 | -78.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 109763 | -93.9% |
| `prime-count` | 1799623 | LLGo · full LTO | 68914 | -96.2% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 797715 | -71.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 666669 | -76.3% |
| `tsgo` | 50367588 | LLGo · no LTO | 41894275 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40989283 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 623204 | -72.9% |
| `word-count` | 2300998 | LLGo · full LTO | 519188 | -77.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.638x | 12 |
| LLGo · full LTO | 2.887x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 559968 | +225.0% |
| `base64` | 172302 | LLGo · full LTO | 457422 | +165.5% |
| `checksum` | 169609 | LLGo · no LTO | 548073 | +223.1% |
| `checksum` | 169609 | LLGo · full LTO | 446206 | +163.1% |
| `conv-wasi` | 165385 | LLGo · no LTO | 714430 | +332.0% |
| `conv-wasi` | 165385 | LLGo · full LTO | 598626 | +262.0% |
| `fibonacci` | 141855 | LLGo · no LTO | 503716 | +255.1% |
| `fibonacci` | 141855 | LLGo · full LTO | 401118 | +182.8% |
| `gcd` | 21732 | LLGo · no LTO | 109680 | +404.7% |
| `gcd` | 21732 | LLGo · full LTO | 68831 | +216.7% |
| `glob` | 136553 | LLGo · no LTO | 525147 | +284.6% |
| `glob` | 136553 | LLGo · full LTO | 423813 | +210.4% |
| `grep` | 155984 | LLGo · no LTO | 795633 | +410.1% |
| `grep` | 155984 | LLGo · full LTO | 679957 | +335.9% |
| `json-wasi` | 525666 | LLGo · no LTO | 1298337 | +147.0% |
| `json-wasi` | 525666 | LLGo · full LTO | 1159559 | +120.6% |
| `llimport` | — | LLGo · no LTO | 5039194 | — |
| `llimport` | — | LLGo · full LTO | 4658271 | — |
| `path-report` | 194133 | LLGo · no LTO | 616351 | +217.5% |
| `path-report` | 194133 | LLGo · full LTO | 512653 | +164.1% |
| `prime-count` | 21997 | LLGo · no LTO | 109763 | +399.0% |
| `prime-count` | 21997 | LLGo · full LTO | 68914 | +213.3% |
| `sha-wasi` | 351971 | LLGo · no LTO | 797715 | +126.6% |
| `sha-wasi` | 351971 | LLGo · full LTO | 666669 | +89.4% |
| `tsgo` | — | LLGo · no LTO | 41894275 | — |
| `tsgo` | — | LLGo · full LTO | 40989283 | — |
| `word-count` | 164053 | LLGo · no LTO | 623204 | +279.9% |
| `word-count` | 164053 | LLGo · full LTO | 519188 | +216.5% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.131x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 442520 | -80.6% |
| `base64` | 2275731 | LLGo · full LTO | 352954 | -84.5% |
| `checksum` | 2264417 | LLGo · no LTO | 430485 | -81.0% |
| `checksum` | 2264417 | LLGo · full LTO | 341471 | -84.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 599059 | -77.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 496564 | -81.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 395017 | -82.3% |
| `fibonacci` | 2230899 | LLGo · full LTO | 303115 | -86.4% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 77039 | -97.0% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1783 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 409364 | -81.9% |
| `glob` | 2257634 | LLGo · full LTO | 321207 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 684767 | -76.0% |
| `grep` | 2848917 | LLGo · full LTO | 578842 | -79.7% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1181086 | -64.4% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1055017 | -68.2% |
| `llimport` | 8423078 | LLGo · no LTO | 4917333 | -41.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4525918 | -46.3% |
| `path-report` | 2381190 | LLGo · no LTO | 500495 | -79.0% |
| `path-report` | 2381190 | LLGo · full LTO | 410641 | -82.8% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 682578 | -75.5% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 564154 | -79.7% |
| `word-count` | 2253620 | LLGo · no LTO | 507417 | -77.5% |
| `word-count` | 2253620 | LLGo · full LTO | 413849 | -81.6% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.391x | 12 |
| LLGo · full LTO | 1.457x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 442520 | +357.3% |
| `base64` | 96760 | LLGo · full LTO | 352954 | +264.8% |
| `checksum` | 92685 | LLGo · no LTO | 430485 | +364.5% |
| `checksum` | 92685 | LLGo · full LTO | 341471 | +268.4% |
| `conv-wasi` | 201149 | LLGo · no LTO | 599059 | +197.8% |
| `conv-wasi` | 201149 | LLGo · full LTO | 496564 | +146.9% |
| `fibonacci` | 62386 | LLGo · no LTO | 395017 | +533.2% |
| `fibonacci` | 62386 | LLGo · full LTO | 303115 | +385.9% |
| `fmtprintf` | 76584 | LLGo · no LTO | 77039 | +0.6% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1783 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 409364 | +339.5% |
| `glob` | 93153 | LLGo · full LTO | 321207 | +244.8% |
| `grep` | 303772 | LLGo · no LTO | 684767 | +125.4% |
| `grep` | 303772 | LLGo · full LTO | 578842 | +90.6% |
| `json-wasi` | 493590 | LLGo · no LTO | 1181086 | +139.3% |
| `json-wasi` | 493590 | LLGo · full LTO | 1055017 | +113.7% |
| `llimport` | — | LLGo · no LTO | 4917333 | — |
| `llimport` | — | LLGo · full LTO | 4525918 | — |
| `path-report` | 116889 | LLGo · no LTO | 500495 | +328.2% |
| `path-report` | 116889 | LLGo · full LTO | 410641 | +251.3% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `sha-wasi` | 287449 | LLGo · no LTO | 682578 | +137.5% |
| `sha-wasi` | 287449 | LLGo · full LTO | 564154 | +96.3% |
| `word-count` | 86834 | LLGo · no LTO | 507417 | +484.4% |
| `word-count` | 86834 | LLGo · full LTO | 413849 | +376.6% |
