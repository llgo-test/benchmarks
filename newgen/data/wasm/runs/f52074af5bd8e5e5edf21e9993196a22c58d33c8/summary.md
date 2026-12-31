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
| `base64` | 2322402 | LLGo · no LTO | 560719 | -75.9% |
| `base64` | 2322402 | LLGo · full LTO | 456735 | -80.3% |
| `checksum` | 2311672 | LLGo · no LTO | 548847 | -76.3% |
| `checksum` | 2311672 | LLGo · full LTO | 445539 | -80.7% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 715220 | -72.9% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 597964 | -77.3% |
| `fibonacci` | 2274375 | LLGo · no LTO | 504473 | -77.8% |
| `fibonacci` | 2274375 | LLGo · full LTO | 400428 | -82.4% |
| `gcd` | 1799468 | LLGo · no LTO | 112618 | -93.7% |
| `gcd` | 1799468 | LLGo · full LTO | 70023 | -96.1% |
| `glob` | 2305059 | LLGo · no LTO | 525900 | -77.2% |
| `glob` | 2305059 | LLGo · full LTO | 423128 | -81.6% |
| `grep` | 2871426 | LLGo · no LTO | 796447 | -72.3% |
| `grep` | 2871426 | LLGo · full LTO | 679312 | -76.3% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1299135 | -61.1% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1158715 | -65.3% |
| `llimport` | 8440671 | LLGo · no LTO | 5044280 | -40.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4660513 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 617347 | -74.6% |
| `path-report` | 2428068 | LLGo · full LTO | 512179 | -78.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 112701 | -93.7% |
| `prime-count` | 1799623 | LLGo · full LTO | 70106 | -96.1% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 798527 | -71.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 666009 | -76.3% |
| `tsgo` | 50367588 | LLGo · no LTO | 41897936 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40987480 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 623978 | -72.9% |
| `word-count` | 2300998 | LLGo · full LTO | 518500 | -77.5% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.658x | 12 |
| LLGo · full LTO | 2.892x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 560719 | +225.4% |
| `base64` | 172302 | LLGo · full LTO | 456735 | +165.1% |
| `checksum` | 169609 | LLGo · no LTO | 548847 | +223.6% |
| `checksum` | 169609 | LLGo · full LTO | 445539 | +162.7% |
| `conv-wasi` | 165385 | LLGo · no LTO | 715220 | +332.5% |
| `conv-wasi` | 165385 | LLGo · full LTO | 597964 | +261.6% |
| `fibonacci` | 141855 | LLGo · no LTO | 504473 | +255.6% |
| `fibonacci` | 141855 | LLGo · full LTO | 400428 | +182.3% |
| `gcd` | 21732 | LLGo · no LTO | 112618 | +418.2% |
| `gcd` | 21732 | LLGo · full LTO | 70023 | +222.2% |
| `glob` | 136553 | LLGo · no LTO | 525900 | +285.1% |
| `glob` | 136553 | LLGo · full LTO | 423128 | +209.9% |
| `grep` | 155984 | LLGo · no LTO | 796447 | +410.6% |
| `grep` | 155984 | LLGo · full LTO | 679312 | +335.5% |
| `json-wasi` | 525666 | LLGo · no LTO | 1299135 | +147.1% |
| `json-wasi` | 525666 | LLGo · full LTO | 1158715 | +120.4% |
| `llimport` | — | LLGo · no LTO | 5044280 | — |
| `llimport` | — | LLGo · full LTO | 4660513 | — |
| `path-report` | 194133 | LLGo · no LTO | 617347 | +218.0% |
| `path-report` | 194133 | LLGo · full LTO | 512179 | +163.8% |
| `prime-count` | 21997 | LLGo · no LTO | 112701 | +412.3% |
| `prime-count` | 21997 | LLGo · full LTO | 70106 | +218.7% |
| `sha-wasi` | 351971 | LLGo · no LTO | 798527 | +126.9% |
| `sha-wasi` | 351971 | LLGo · full LTO | 666009 | +89.2% |
| `tsgo` | — | LLGo · no LTO | 41897936 | — |
| `tsgo` | — | LLGo · full LTO | 40987480 | — |
| `word-count` | 164053 | LLGo · no LTO | 623978 | +280.4% |
| `word-count` | 164053 | LLGo · full LTO | 518500 | +216.1% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.131x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 443944 | -80.5% |
| `base64` | 2275731 | LLGo · full LTO | 352192 | -84.5% |
| `checksum` | 2264417 | LLGo · no LTO | 431931 | -80.9% |
| `checksum` | 2264417 | LLGo · full LTO | 340729 | -85.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 600703 | -77.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 495811 | -81.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 396544 | -82.2% |
| `fibonacci` | 2230899 | LLGo · full LTO | 302127 | -86.5% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 79601 | -96.9% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1783 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 410789 | -81.8% |
| `glob` | 2257634 | LLGo · full LTO | 320447 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 686174 | -75.9% |
| `grep` | 2848917 | LLGo · full LTO | 577802 | -79.7% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1182647 | -64.3% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1054096 | -68.2% |
| `llimport` | 8423078 | LLGo · no LTO | 4922206 | -41.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4527811 | -46.2% |
| `path-report` | 2381190 | LLGo · no LTO | 502162 | -78.9% |
| `path-report` | 2381190 | LLGo · full LTO | 410092 | -82.8% |
| `println` | 1813244 | LLGo · no LTO | 1249 | -99.931% |
| `println` | 1813244 | LLGo · full LTO | 1080 | -99.940% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 684243 | -75.4% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 563391 | -79.7% |
| `word-count` | 2253620 | LLGo · no LTO | 508863 | -77.4% |
| `word-count` | 2253620 | LLGo · full LTO | 412867 | -81.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.404x | 12 |
| LLGo · full LTO | 1.456x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 443944 | +358.8% |
| `base64` | 96760 | LLGo · full LTO | 352192 | +264.0% |
| `checksum` | 92685 | LLGo · no LTO | 431931 | +366.0% |
| `checksum` | 92685 | LLGo · full LTO | 340729 | +267.6% |
| `conv-wasi` | 201149 | LLGo · no LTO | 600703 | +198.6% |
| `conv-wasi` | 201149 | LLGo · full LTO | 495811 | +146.5% |
| `fibonacci` | 62386 | LLGo · no LTO | 396544 | +535.6% |
| `fibonacci` | 62386 | LLGo · full LTO | 302127 | +384.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 79601 | +3.9% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1783 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 410789 | +341.0% |
| `glob` | 93153 | LLGo · full LTO | 320447 | +244.0% |
| `grep` | 303772 | LLGo · no LTO | 686174 | +125.9% |
| `grep` | 303772 | LLGo · full LTO | 577802 | +90.2% |
| `json-wasi` | 493590 | LLGo · no LTO | 1182647 | +139.6% |
| `json-wasi` | 493590 | LLGo · full LTO | 1054096 | +113.6% |
| `llimport` | — | LLGo · no LTO | 4922206 | — |
| `llimport` | — | LLGo · full LTO | 4527811 | — |
| `path-report` | 116889 | LLGo · no LTO | 502162 | +329.6% |
| `path-report` | 116889 | LLGo · full LTO | 410092 | +250.8% |
| `println` | 20178 | LLGo · no LTO | 1249 | -93.8% |
| `println` | 20178 | LLGo · full LTO | 1080 | -94.6% |
| `sha-wasi` | 287449 | LLGo · no LTO | 684243 | +138.0% |
| `sha-wasi` | 287449 | LLGo · full LTO | 563391 | +96.0% |
| `word-count` | 86834 | LLGo · no LTO | 508863 | +486.0% |
| `word-count` | 86834 | LLGo · full LTO | 412867 | +375.5% |
