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
| LLGo · no LTO | 0.131x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 444995 | -80.4% |
| `base64` | 2275731 | LLGo · full LTO | 353460 | -84.5% |
| `checksum` | 2264417 | LLGo · no LTO | 432960 | -80.9% |
| `checksum` | 2264417 | LLGo · full LTO | 341977 | -84.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 601534 | -76.9% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 497070 | -80.9% |
| `fibonacci` | 2230899 | LLGo · no LTO | 397492 | -82.2% |
| `fibonacci` | 2230899 | LLGo · full LTO | 303408 | -86.4% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 78699 | -96.9% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1783 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 411839 | -81.8% |
| `glob` | 2257634 | LLGo · full LTO | 321713 | -85.7% |
| `grep` | 2848917 | LLGo · no LTO | 687242 | -75.9% |
| `grep` | 2848917 | LLGo · full LTO | 579135 | -79.7% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1183561 | -64.3% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1055523 | -68.2% |
| `llimport` | 8423078 | LLGo · no LTO | 4923466 | -41.5% |
| `llimport` | 8423078 | LLGo · full LTO | 4529247 | -46.2% |
| `path-report` | 2381190 | LLGo · no LTO | 502970 | -78.9% |
| `path-report` | 2381190 | LLGo · full LTO | 411147 | -82.7% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 685053 | -75.4% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 564660 | -79.7% |
| `word-count` | 2253620 | LLGo · no LTO | 509892 | -77.4% |
| `word-count` | 2253620 | LLGo · full LTO | 414142 | -81.6% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.404x | 12 |
| LLGo · full LTO | 1.458x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 444995 | +359.9% |
| `base64` | 96760 | LLGo · full LTO | 353460 | +265.3% |
| `checksum` | 92685 | LLGo · no LTO | 432960 | +367.1% |
| `checksum` | 92685 | LLGo · full LTO | 341977 | +269.0% |
| `conv-wasi` | 201149 | LLGo · no LTO | 601534 | +199.0% |
| `conv-wasi` | 201149 | LLGo · full LTO | 497070 | +147.1% |
| `fibonacci` | 62386 | LLGo · no LTO | 397492 | +537.1% |
| `fibonacci` | 62386 | LLGo · full LTO | 303408 | +386.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 78699 | +2.8% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1783 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 411839 | +342.1% |
| `glob` | 93153 | LLGo · full LTO | 321713 | +245.4% |
| `grep` | 303772 | LLGo · no LTO | 687242 | +126.2% |
| `grep` | 303772 | LLGo · full LTO | 579135 | +90.6% |
| `json-wasi` | 493590 | LLGo · no LTO | 1183561 | +139.8% |
| `json-wasi` | 493590 | LLGo · full LTO | 1055523 | +113.8% |
| `llimport` | — | LLGo · no LTO | 4923466 | — |
| `llimport` | — | LLGo · full LTO | 4529247 | — |
| `path-report` | 116889 | LLGo · no LTO | 502970 | +330.3% |
| `path-report` | 116889 | LLGo · full LTO | 411147 | +251.7% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `sha-wasi` | 287449 | LLGo · no LTO | 685053 | +138.3% |
| `sha-wasi` | 287449 | LLGo · full LTO | 564660 | +96.4% |
| `word-count` | 86834 | LLGo · no LTO | 509892 | +487.2% |
| `word-count` | 86834 | LLGo · full LTO | 414142 | +376.9% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.248x | 14 |
| LLGo · full LTO | 0.201x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 562517 | -75.8% |
| `base64` | 2322402 | LLGo · full LTO | 457979 | -80.3% |
| `checksum` | 2311672 | LLGo · no LTO | 550622 | -76.2% |
| `checksum` | 2311672 | LLGo · full LTO | 446763 | -80.7% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 716979 | -72.8% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 599183 | -77.3% |
| `fibonacci` | 2274375 | LLGo · no LTO | 506265 | -77.7% |
| `fibonacci` | 2274375 | LLGo · full LTO | 401675 | -82.3% |
| `gcd` | 1799468 | LLGo · no LTO | 111571 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 69096 | -96.2% |
| `glob` | 2305059 | LLGo · no LTO | 527696 | -77.1% |
| `glob` | 2305059 | LLGo · full LTO | 424370 | -81.6% |
| `grep` | 2871426 | LLGo · no LTO | 798182 | -72.2% |
| `grep` | 2871426 | LLGo · full LTO | 680514 | -76.3% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1300886 | -61.0% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1160116 | -65.2% |
| `llimport` | 8440671 | LLGo · no LTO | 5045401 | -40.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4661689 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 618900 | -74.5% |
| `path-report` | 2428068 | LLGo · full LTO | 513210 | -78.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 111654 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 69179 | -96.2% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 800264 | -71.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 667226 | -76.3% |
| `tsgo` | 50367588 | LLGo · no LTO | 41903802 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40993053 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 625753 | -72.8% |
| `word-count` | 2300998 | LLGo · full LTO | 519745 | -77.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.660x | 12 |
| LLGo · full LTO | 2.891x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 562517 | +226.5% |
| `base64` | 172302 | LLGo · full LTO | 457979 | +165.8% |
| `checksum` | 169609 | LLGo · no LTO | 550622 | +224.6% |
| `checksum` | 169609 | LLGo · full LTO | 446763 | +163.4% |
| `conv-wasi` | 165385 | LLGo · no LTO | 716979 | +333.5% |
| `conv-wasi` | 165385 | LLGo · full LTO | 599183 | +262.3% |
| `fibonacci` | 141855 | LLGo · no LTO | 506265 | +256.9% |
| `fibonacci` | 141855 | LLGo · full LTO | 401675 | +183.2% |
| `gcd` | 21732 | LLGo · no LTO | 111571 | +413.4% |
| `gcd` | 21732 | LLGo · full LTO | 69096 | +217.9% |
| `glob` | 136553 | LLGo · no LTO | 527696 | +286.4% |
| `glob` | 136553 | LLGo · full LTO | 424370 | +210.8% |
| `grep` | 155984 | LLGo · no LTO | 798182 | +411.7% |
| `grep` | 155984 | LLGo · full LTO | 680514 | +336.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 1300886 | +147.5% |
| `json-wasi` | 525666 | LLGo · full LTO | 1160116 | +120.7% |
| `llimport` | — | LLGo · no LTO | 5045401 | — |
| `llimport` | — | LLGo · full LTO | 4661689 | — |
| `path-report` | 194133 | LLGo · no LTO | 618900 | +218.8% |
| `path-report` | 194133 | LLGo · full LTO | 513210 | +164.4% |
| `prime-count` | 21997 | LLGo · no LTO | 111654 | +407.6% |
| `prime-count` | 21997 | LLGo · full LTO | 69179 | +214.5% |
| `sha-wasi` | 351971 | LLGo · no LTO | 800264 | +127.4% |
| `sha-wasi` | 351971 | LLGo · full LTO | 667226 | +89.6% |
| `tsgo` | — | LLGo · no LTO | 41903802 | — |
| `tsgo` | — | LLGo · full LTO | 40993053 | — |
| `word-count` | 164053 | LLGo · no LTO | 625753 | +281.4% |
| `word-count` | 164053 | LLGo · full LTO | 519745 | +216.8% |
