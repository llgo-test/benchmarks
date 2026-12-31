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
| LLGo · no LTO | 0.247x | 14 |
| LLGo · full LTO | 0.201x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 560359 | -75.9% |
| `base64` | 2322402 | LLGo · full LTO | 456236 | -80.4% |
| `checksum` | 2311672 | LLGo · no LTO | 548487 | -76.3% |
| `checksum` | 2311672 | LLGo · full LTO | 445040 | -80.7% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 714921 | -72.9% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 597526 | -77.4% |
| `fibonacci` | 2274375 | LLGo · no LTO | 504113 | -77.8% |
| `fibonacci` | 2274375 | LLGo · full LTO | 399929 | -82.4% |
| `gcd` | 1799468 | LLGo · no LTO | 112679 | -93.7% |
| `gcd` | 1799468 | LLGo · full LTO | 70084 | -96.1% |
| `glob` | 2305059 | LLGo · no LTO | 525540 | -77.2% |
| `glob` | 2305059 | LLGo · full LTO | 422629 | -81.7% |
| `grep` | 2871426 | LLGo · no LTO | 796087 | -72.3% |
| `grep` | 2871426 | LLGo · full LTO | 678813 | -76.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1298828 | -61.1% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1158269 | -65.3% |
| `llimport` | 8440671 | LLGo · no LTO | 5043981 | -40.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4660078 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 616987 | -74.6% |
| `path-report` | 2428068 | LLGo · full LTO | 511680 | -78.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 112762 | -93.7% |
| `prime-count` | 1799623 | LLGo · full LTO | 70167 | -96.1% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 798228 | -71.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 665571 | -76.3% |
| `tsgo` | 50367588 | LLGo · no LTO | 41897629 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40987025 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 623618 | -72.9% |
| `word-count` | 2300998 | LLGo · full LTO | 518001 | -77.5% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.656x | 12 |
| LLGo · full LTO | 2.890x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 560359 | +225.2% |
| `base64` | 172302 | LLGo · full LTO | 456236 | +164.8% |
| `checksum` | 169609 | LLGo · no LTO | 548487 | +223.4% |
| `checksum` | 169609 | LLGo · full LTO | 445040 | +162.4% |
| `conv-wasi` | 165385 | LLGo · no LTO | 714921 | +332.3% |
| `conv-wasi` | 165385 | LLGo · full LTO | 597526 | +261.3% |
| `fibonacci` | 141855 | LLGo · no LTO | 504113 | +255.4% |
| `fibonacci` | 141855 | LLGo · full LTO | 399929 | +181.9% |
| `gcd` | 21732 | LLGo · no LTO | 112679 | +418.5% |
| `gcd` | 21732 | LLGo · full LTO | 70084 | +222.5% |
| `glob` | 136553 | LLGo · no LTO | 525540 | +284.9% |
| `glob` | 136553 | LLGo · full LTO | 422629 | +209.5% |
| `grep` | 155984 | LLGo · no LTO | 796087 | +410.4% |
| `grep` | 155984 | LLGo · full LTO | 678813 | +335.2% |
| `json-wasi` | 525666 | LLGo · no LTO | 1298828 | +147.1% |
| `json-wasi` | 525666 | LLGo · full LTO | 1158269 | +120.3% |
| `llimport` | — | LLGo · no LTO | 5043981 | — |
| `llimport` | — | LLGo · full LTO | 4660078 | — |
| `path-report` | 194133 | LLGo · no LTO | 616987 | +217.8% |
| `path-report` | 194133 | LLGo · full LTO | 511680 | +163.6% |
| `prime-count` | 21997 | LLGo · no LTO | 112762 | +412.6% |
| `prime-count` | 21997 | LLGo · full LTO | 70167 | +219.0% |
| `sha-wasi` | 351971 | LLGo · no LTO | 798228 | +126.8% |
| `sha-wasi` | 351971 | LLGo · full LTO | 665571 | +89.1% |
| `tsgo` | — | LLGo · no LTO | 41897629 | — |
| `tsgo` | — | LLGo · full LTO | 40987025 | — |
| `word-count` | 164053 | LLGo · no LTO | 623618 | +280.1% |
| `word-count` | 164053 | LLGo · full LTO | 518001 | +215.8% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.132x | 13 |
| LLGo · full LTO | 0.083x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 443584 | -80.5% |
| `base64` | 2275731 | LLGo · full LTO | 351729 | -84.5% |
| `checksum` | 2264417 | LLGo · no LTO | 431571 | -80.9% |
| `checksum` | 2264417 | LLGo · full LTO | 340266 | -85.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 600404 | -77.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 495409 | -81.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 396184 | -82.2% |
| `fibonacci` | 2230899 | LLGo · full LTO | 301664 | -86.5% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 79662 | -96.9% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1844 | -99.928% |
| `glob` | 2257634 | LLGo · no LTO | 410429 | -81.8% |
| `glob` | 2257634 | LLGo · full LTO | 319984 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 685814 | -75.9% |
| `grep` | 2848917 | LLGo · full LTO | 577339 | -79.7% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1182340 | -64.3% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1053686 | -68.2% |
| `llimport` | 8423078 | LLGo · no LTO | 4921907 | -41.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4527412 | -46.2% |
| `path-report` | 2381190 | LLGo · no LTO | 501802 | -78.9% |
| `path-report` | 2381190 | LLGo · full LTO | 409629 | -82.8% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 683944 | -75.4% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 562989 | -79.8% |
| `word-count` | 2253620 | LLGo · no LTO | 508503 | -77.4% |
| `word-count` | 2253620 | LLGo · full LTO | 412404 | -81.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.413x | 12 |
| LLGo · full LTO | 1.466x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 443584 | +358.4% |
| `base64` | 96760 | LLGo · full LTO | 351729 | +263.5% |
| `checksum` | 92685 | LLGo · no LTO | 431571 | +365.6% |
| `checksum` | 92685 | LLGo · full LTO | 340266 | +267.1% |
| `conv-wasi` | 201149 | LLGo · no LTO | 600404 | +198.5% |
| `conv-wasi` | 201149 | LLGo · full LTO | 495409 | +146.3% |
| `fibonacci` | 62386 | LLGo · no LTO | 396184 | +535.1% |
| `fibonacci` | 62386 | LLGo · full LTO | 301664 | +383.5% |
| `fmtprintf` | 76584 | LLGo · no LTO | 79662 | +4.0% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1844 | -97.6% |
| `glob` | 93153 | LLGo · no LTO | 410429 | +340.6% |
| `glob` | 93153 | LLGo · full LTO | 319984 | +243.5% |
| `grep` | 303772 | LLGo · no LTO | 685814 | +125.8% |
| `grep` | 303772 | LLGo · full LTO | 577339 | +90.1% |
| `json-wasi` | 493590 | LLGo · no LTO | 1182340 | +139.5% |
| `json-wasi` | 493590 | LLGo · full LTO | 1053686 | +113.5% |
| `llimport` | — | LLGo · no LTO | 4921907 | — |
| `llimport` | — | LLGo · full LTO | 4527412 | — |
| `path-report` | 116889 | LLGo · no LTO | 501802 | +329.3% |
| `path-report` | 116889 | LLGo · full LTO | 409629 | +250.4% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 683944 | +137.9% |
| `sha-wasi` | 287449 | LLGo · full LTO | 562989 | +95.9% |
| `word-count` | 86834 | LLGo · no LTO | 508503 | +485.6% |
| `word-count` | 86834 | LLGo · full LTO | 412404 | +374.9% |
