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
| `base64` | 2322402 | LLGo · no LTO | 561754 | -75.8% |
| `base64` | 2322402 | LLGo · full LTO | 457796 | -80.3% |
| `checksum` | 2311672 | LLGo · no LTO | 549862 | -76.2% |
| `checksum` | 2311672 | LLGo · full LTO | 446591 | -80.7% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 716240 | -72.9% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 599032 | -77.3% |
| `fibonacci` | 2274375 | LLGo · no LTO | 505508 | -77.8% |
| `fibonacci` | 2274375 | LLGo · full LTO | 401498 | -82.3% |
| `gcd` | 1799468 | LLGo · no LTO | 111918 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 69186 | -96.2% |
| `glob` | 2305059 | LLGo · no LTO | 526935 | -77.1% |
| `glob` | 2305059 | LLGo · full LTO | 424189 | -81.6% |
| `grep` | 2871426 | LLGo · no LTO | 797463 | -72.2% |
| `grep` | 2871426 | LLGo · full LTO | 680364 | -76.3% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1300100 | -61.1% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1159839 | -65.3% |
| `llimport` | 8440671 | LLGo · no LTO | 5045201 | -40.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4661479 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 618250 | -74.5% |
| `path-report` | 2428068 | LLGo · full LTO | 513136 | -78.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 112001 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 69269 | -96.2% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 799527 | -71.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 667077 | -76.3% |
| `tsgo` | 50367588 | LLGo · no LTO | 41899062 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40988618 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 624993 | -72.8% |
| `word-count` | 2300998 | LLGo · full LTO | 519565 | -77.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.659x | 12 |
| LLGo · full LTO | 2.891x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 561754 | +226.0% |
| `base64` | 172302 | LLGo · full LTO | 457796 | +165.7% |
| `checksum` | 169609 | LLGo · no LTO | 549862 | +224.2% |
| `checksum` | 169609 | LLGo · full LTO | 446591 | +163.3% |
| `conv-wasi` | 165385 | LLGo · no LTO | 716240 | +333.1% |
| `conv-wasi` | 165385 | LLGo · full LTO | 599032 | +262.2% |
| `fibonacci` | 141855 | LLGo · no LTO | 505508 | +256.4% |
| `fibonacci` | 141855 | LLGo · full LTO | 401498 | +183.0% |
| `gcd` | 21732 | LLGo · no LTO | 111918 | +415.0% |
| `gcd` | 21732 | LLGo · full LTO | 69186 | +218.4% |
| `glob` | 136553 | LLGo · no LTO | 526935 | +285.9% |
| `glob` | 136553 | LLGo · full LTO | 424189 | +210.6% |
| `grep` | 155984 | LLGo · no LTO | 797463 | +411.2% |
| `grep` | 155984 | LLGo · full LTO | 680364 | +336.2% |
| `json-wasi` | 525666 | LLGo · no LTO | 1300100 | +147.3% |
| `json-wasi` | 525666 | LLGo · full LTO | 1159839 | +120.6% |
| `llimport` | — | LLGo · no LTO | 5045201 | — |
| `llimport` | — | LLGo · full LTO | 4661479 | — |
| `path-report` | 194133 | LLGo · no LTO | 618250 | +218.5% |
| `path-report` | 194133 | LLGo · full LTO | 513136 | +164.3% |
| `prime-count` | 21997 | LLGo · no LTO | 112001 | +409.2% |
| `prime-count` | 21997 | LLGo · full LTO | 69269 | +214.9% |
| `sha-wasi` | 351971 | LLGo · no LTO | 799527 | +127.2% |
| `sha-wasi` | 351971 | LLGo · full LTO | 667077 | +89.5% |
| `tsgo` | — | LLGo · no LTO | 41899062 | — |
| `tsgo` | — | LLGo · full LTO | 40988618 | — |
| `word-count` | 164053 | LLGo · no LTO | 624993 | +281.0% |
| `word-count` | 164053 | LLGo · full LTO | 519565 | +216.7% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.131x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 444965 | -80.4% |
| `base64` | 2275731 | LLGo · full LTO | 352818 | -84.5% |
| `checksum` | 2264417 | LLGo · no LTO | 432933 | -80.9% |
| `checksum` | 2264417 | LLGo · full LTO | 341346 | -84.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 601519 | -76.9% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 496459 | -81.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 397468 | -82.2% |
| `fibonacci` | 2230899 | LLGo · full LTO | 302768 | -86.4% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 78858 | -96.9% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1783 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 411811 | -81.8% |
| `glob` | 2257634 | LLGo · full LTO | 321073 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 687255 | -75.9% |
| `grep` | 2848917 | LLGo · full LTO | 578518 | -79.7% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1183507 | -64.3% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1054858 | -68.2% |
| `llimport` | 8423078 | LLGo · no LTO | 4923009 | -41.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4528818 | -46.2% |
| `path-report` | 2381190 | LLGo · no LTO | 503053 | -78.9% |
| `path-report` | 2381190 | LLGo · full LTO | 410614 | -82.8% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 685040 | -75.4% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 564051 | -79.7% |
| `word-count` | 2253620 | LLGo · no LTO | 509865 | -77.4% |
| `word-count` | 2253620 | LLGo · full LTO | 413495 | -81.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.405x | 12 |
| LLGo · full LTO | 1.456x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 444965 | +359.9% |
| `base64` | 96760 | LLGo · full LTO | 352818 | +264.6% |
| `checksum` | 92685 | LLGo · no LTO | 432933 | +367.1% |
| `checksum` | 92685 | LLGo · full LTO | 341346 | +268.3% |
| `conv-wasi` | 201149 | LLGo · no LTO | 601519 | +199.0% |
| `conv-wasi` | 201149 | LLGo · full LTO | 496459 | +146.8% |
| `fibonacci` | 62386 | LLGo · no LTO | 397468 | +537.1% |
| `fibonacci` | 62386 | LLGo · full LTO | 302768 | +385.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 78858 | +3.0% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1783 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 411811 | +342.1% |
| `glob` | 93153 | LLGo · full LTO | 321073 | +244.7% |
| `grep` | 303772 | LLGo · no LTO | 687255 | +126.2% |
| `grep` | 303772 | LLGo · full LTO | 578518 | +90.4% |
| `json-wasi` | 493590 | LLGo · no LTO | 1183507 | +139.8% |
| `json-wasi` | 493590 | LLGo · full LTO | 1054858 | +113.7% |
| `llimport` | — | LLGo · no LTO | 4923009 | — |
| `llimport` | — | LLGo · full LTO | 4528818 | — |
| `path-report` | 116889 | LLGo · no LTO | 503053 | +330.4% |
| `path-report` | 116889 | LLGo · full LTO | 410614 | +251.3% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `sha-wasi` | 287449 | LLGo · no LTO | 685040 | +138.3% |
| `sha-wasi` | 287449 | LLGo · full LTO | 564051 | +96.2% |
| `word-count` | 86834 | LLGo · no LTO | 509865 | +487.2% |
| `word-count` | 86834 | LLGo · full LTO | 413495 | +376.2% |
