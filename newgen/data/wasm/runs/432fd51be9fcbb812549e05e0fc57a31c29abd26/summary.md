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
| LLGo · no LTO | 0.248x | 14 |
| LLGo · full LTO | 0.201x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 562657 | -75.8% |
| `base64` | 2322402 | LLGo · full LTO | 458090 | -80.3% |
| `checksum` | 2311672 | LLGo · no LTO | 550762 | -76.2% |
| `checksum` | 2311672 | LLGo · full LTO | 446874 | -80.7% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 717119 | -72.8% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 599294 | -77.3% |
| `fibonacci` | 2274375 | LLGo · no LTO | 506405 | -77.7% |
| `fibonacci` | 2274375 | LLGo · full LTO | 401786 | -82.3% |
| `gcd` | 1799468 | LLGo · no LTO | 111571 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 69096 | -96.2% |
| `glob` | 2305059 | LLGo · no LTO | 527836 | -77.1% |
| `glob` | 2305059 | LLGo · full LTO | 424481 | -81.6% |
| `grep` | 2871426 | LLGo · no LTO | 798322 | -72.2% |
| `grep` | 2871426 | LLGo · full LTO | 680625 | -76.3% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1301026 | -61.0% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1160227 | -65.2% |
| `llimport` | 8440671 | LLGo · no LTO | 5045541 | -40.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4661800 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 619040 | -74.5% |
| `path-report` | 2428068 | LLGo · full LTO | 513321 | -78.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 111654 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 69179 | -96.2% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 800404 | -71.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 667337 | -76.3% |
| `tsgo` | 50367588 | LLGo · no LTO | 41903942 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40993164 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 625893 | -72.8% |
| `word-count` | 2300998 | LLGo · full LTO | 519856 | -77.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.661x | 12 |
| LLGo · full LTO | 2.892x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 562657 | +226.6% |
| `base64` | 172302 | LLGo · full LTO | 458090 | +165.9% |
| `checksum` | 169609 | LLGo · no LTO | 550762 | +224.7% |
| `checksum` | 169609 | LLGo · full LTO | 446874 | +163.5% |
| `conv-wasi` | 165385 | LLGo · no LTO | 717119 | +333.6% |
| `conv-wasi` | 165385 | LLGo · full LTO | 599294 | +262.4% |
| `fibonacci` | 141855 | LLGo · no LTO | 506405 | +257.0% |
| `fibonacci` | 141855 | LLGo · full LTO | 401786 | +183.2% |
| `gcd` | 21732 | LLGo · no LTO | 111571 | +413.4% |
| `gcd` | 21732 | LLGo · full LTO | 69096 | +217.9% |
| `glob` | 136553 | LLGo · no LTO | 527836 | +286.5% |
| `glob` | 136553 | LLGo · full LTO | 424481 | +210.9% |
| `grep` | 155984 | LLGo · no LTO | 798322 | +411.8% |
| `grep` | 155984 | LLGo · full LTO | 680625 | +336.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 1301026 | +147.5% |
| `json-wasi` | 525666 | LLGo · full LTO | 1160227 | +120.7% |
| `llimport` | — | LLGo · no LTO | 5045541 | — |
| `llimport` | — | LLGo · full LTO | 4661800 | — |
| `path-report` | 194133 | LLGo · no LTO | 619040 | +218.9% |
| `path-report` | 194133 | LLGo · full LTO | 513321 | +164.4% |
| `prime-count` | 21997 | LLGo · no LTO | 111654 | +407.6% |
| `prime-count` | 21997 | LLGo · full LTO | 69179 | +214.5% |
| `sha-wasi` | 351971 | LLGo · no LTO | 800404 | +127.4% |
| `sha-wasi` | 351971 | LLGo · full LTO | 667337 | +89.6% |
| `tsgo` | — | LLGo · no LTO | 41903942 | — |
| `tsgo` | — | LLGo · full LTO | 40993164 | — |
| `word-count` | 164053 | LLGo · no LTO | 625893 | +281.5% |
| `word-count` | 164053 | LLGo · full LTO | 519856 | +216.9% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.131x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 445135 | -80.4% |
| `base64` | 2275731 | LLGo · full LTO | 353540 | -84.5% |
| `checksum` | 2264417 | LLGo · no LTO | 433100 | -80.9% |
| `checksum` | 2264417 | LLGo · full LTO | 342057 | -84.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 601674 | -76.9% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 497150 | -80.9% |
| `fibonacci` | 2230899 | LLGo · no LTO | 397632 | -82.2% |
| `fibonacci` | 2230899 | LLGo · full LTO | 303488 | -86.4% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 78699 | -96.9% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1783 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 411979 | -81.8% |
| `glob` | 2257634 | LLGo · full LTO | 321793 | -85.7% |
| `grep` | 2848917 | LLGo · no LTO | 687382 | -75.9% |
| `grep` | 2848917 | LLGo · full LTO | 579215 | -79.7% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1183701 | -64.3% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1055603 | -68.2% |
| `llimport` | 8423078 | LLGo · no LTO | 4923606 | -41.5% |
| `llimport` | 8423078 | LLGo · full LTO | 4529358 | -46.2% |
| `path-report` | 2381190 | LLGo · no LTO | 503110 | -78.9% |
| `path-report` | 2381190 | LLGo · full LTO | 411227 | -82.7% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 685193 | -75.4% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 564740 | -79.7% |
| `word-count` | 2253620 | LLGo · no LTO | 510032 | -77.4% |
| `word-count` | 2253620 | LLGo · full LTO | 414222 | -81.6% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.405x | 12 |
| LLGo · full LTO | 1.458x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 445135 | +360.0% |
| `base64` | 96760 | LLGo · full LTO | 353540 | +265.4% |
| `checksum` | 92685 | LLGo · no LTO | 433100 | +367.3% |
| `checksum` | 92685 | LLGo · full LTO | 342057 | +269.1% |
| `conv-wasi` | 201149 | LLGo · no LTO | 601674 | +199.1% |
| `conv-wasi` | 201149 | LLGo · full LTO | 497150 | +147.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 397632 | +537.4% |
| `fibonacci` | 62386 | LLGo · full LTO | 303488 | +386.5% |
| `fmtprintf` | 76584 | LLGo · no LTO | 78699 | +2.8% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1783 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 411979 | +342.3% |
| `glob` | 93153 | LLGo · full LTO | 321793 | +245.4% |
| `grep` | 303772 | LLGo · no LTO | 687382 | +126.3% |
| `grep` | 303772 | LLGo · full LTO | 579215 | +90.7% |
| `json-wasi` | 493590 | LLGo · no LTO | 1183701 | +139.8% |
| `json-wasi` | 493590 | LLGo · full LTO | 1055603 | +113.9% |
| `llimport` | — | LLGo · no LTO | 4923606 | — |
| `llimport` | — | LLGo · full LTO | 4529358 | — |
| `path-report` | 116889 | LLGo · no LTO | 503110 | +330.4% |
| `path-report` | 116889 | LLGo · full LTO | 411227 | +251.8% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `sha-wasi` | 287449 | LLGo · no LTO | 685193 | +138.4% |
| `sha-wasi` | 287449 | LLGo · full LTO | 564740 | +96.5% |
| `word-count` | 86834 | LLGo · no LTO | 510032 | +487.4% |
| `word-count` | 86834 | LLGo · full LTO | 414222 | +377.0% |
