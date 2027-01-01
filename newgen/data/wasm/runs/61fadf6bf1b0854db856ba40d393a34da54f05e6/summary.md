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
| LLGo · no LTO | 0.236x | 14 |
| LLGo · full LTO | 0.190x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 522293 | -77.5% |
| `base64` | 2322402 | LLGo · full LTO | 417403 | -82.0% |
| `checksum` | 2311672 | LLGo · no LTO | 520214 | -77.5% |
| `checksum` | 2311672 | LLGo · full LTO | 416200 | -82.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 668047 | -74.7% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 550294 | -79.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 481588 | -78.8% |
| `fibonacci` | 2274375 | LLGo · full LTO | 380038 | -83.3% |
| `gcd` | 1799468 | LLGo · no LTO | 110465 | -93.9% |
| `gcd` | 1799468 | LLGo · full LTO | 69804 | -96.1% |
| `glob` | 2305059 | LLGo · no LTO | 502313 | -78.2% |
| `glob` | 2305059 | LLGo · full LTO | 399340 | -82.7% |
| `grep` | 2871426 | LLGo · no LTO | 763092 | -73.4% |
| `grep` | 2871426 | LLGo · full LTO | 647739 | -77.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1241248 | -62.8% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1103684 | -66.9% |
| `llimport` | 8440671 | LLGo · no LTO | 4659683 | -44.8% |
| `llimport` | 8440671 | LLGo · full LTO | 4319656 | -48.8% |
| `path-report` | 2428068 | LLGo · no LTO | 592762 | -75.6% |
| `path-report` | 2428068 | LLGo · full LTO | 487236 | -79.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 110548 | -93.9% |
| `prime-count` | 1799623 | LLGo · full LTO | 69887 | -96.1% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 749595 | -73.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 614910 | -78.1% |
| `tsgo` | 50367588 | LLGo · no LTO | 40160617 | -20.3% |
| `tsgo` | 50367588 | LLGo · full LTO | 39277499 | -22.0% |
| `word-count` | 2300998 | LLGo · no LTO | 601309 | -73.9% |
| `word-count` | 2300998 | LLGo · full LTO | 495125 | -78.5% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.493x | 12 |
| LLGo · full LTO | 2.744x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 522293 | +203.1% |
| `base64` | 172302 | LLGo · full LTO | 417403 | +142.3% |
| `checksum` | 169609 | LLGo · no LTO | 520214 | +206.7% |
| `checksum` | 169609 | LLGo · full LTO | 416200 | +145.4% |
| `conv-wasi` | 165385 | LLGo · no LTO | 668047 | +303.9% |
| `conv-wasi` | 165385 | LLGo · full LTO | 550294 | +232.7% |
| `fibonacci` | 141855 | LLGo · no LTO | 481588 | +239.5% |
| `fibonacci` | 141855 | LLGo · full LTO | 380038 | +167.9% |
| `gcd` | 21732 | LLGo · no LTO | 110465 | +408.3% |
| `gcd` | 21732 | LLGo · full LTO | 69804 | +221.2% |
| `glob` | 136553 | LLGo · no LTO | 502313 | +267.9% |
| `glob` | 136553 | LLGo · full LTO | 399340 | +192.4% |
| `grep` | 155984 | LLGo · no LTO | 763092 | +389.2% |
| `grep` | 155984 | LLGo · full LTO | 647739 | +315.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 1241248 | +136.1% |
| `json-wasi` | 525666 | LLGo · full LTO | 1103684 | +110.0% |
| `llimport` | — | LLGo · no LTO | 4659683 | — |
| `llimport` | — | LLGo · full LTO | 4319656 | — |
| `path-report` | 194133 | LLGo · no LTO | 592762 | +205.3% |
| `path-report` | 194133 | LLGo · full LTO | 487236 | +151.0% |
| `prime-count` | 21997 | LLGo · no LTO | 110548 | +402.6% |
| `prime-count` | 21997 | LLGo · full LTO | 69887 | +217.7% |
| `sha-wasi` | 351971 | LLGo · no LTO | 749595 | +113.0% |
| `sha-wasi` | 351971 | LLGo · full LTO | 614910 | +74.7% |
| `tsgo` | — | LLGo · no LTO | 40160617 | — |
| `tsgo` | — | LLGo · full LTO | 39277499 | — |
| `word-count` | 164053 | LLGo · no LTO | 601309 | +266.5% |
| `word-count` | 164053 | LLGo · full LTO | 495125 | +201.8% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.095x | 13 |
| LLGo · full LTO | 0.078x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 410735 | -82.0% |
| `base64` | 2275731 | LLGo · full LTO | 320400 | -85.9% |
| `checksum` | 2264417 | LLGo · no LTO | 408624 | -82.0% |
| `checksum` | 2264417 | LLGo · full LTO | 319059 | -85.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 556094 | -78.7% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 452920 | -82.6% |
| `fibonacci` | 2230899 | LLGo · no LTO | 374298 | -83.2% |
| `fibonacci` | 2230899 | LLGo · full LTO | 285761 | -87.2% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 2183 | -99.915% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1778 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 390395 | -82.7% |
| `glob` | 2257634 | LLGo · full LTO | 302291 | -86.6% |
| `grep` | 2848917 | LLGo · no LTO | 655162 | -77.0% |
| `grep` | 2848917 | LLGo · full LTO | 552653 | -80.6% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1126324 | -66.0% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1003152 | -69.7% |
| `llimport` | 8423078 | LLGo · no LTO | 4551704 | -46.0% |
| `llimport` | 8423078 | LLGo · full LTO | 4202978 | -50.1% |
| `path-report` | 2381190 | LLGo · no LTO | 480762 | -79.8% |
| `path-report` | 2381190 | LLGo · full LTO | 390794 | -83.6% |
| `println` | 1813244 | LLGo · no LTO | 1288 | -99.929% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 637802 | -77.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 517187 | -81.4% |
| `word-count` | 2253620 | LLGo · no LTO | 489379 | -78.3% |
| `word-count` | 2253620 | LLGo · full LTO | 396419 | -82.4% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.704x | 12 |
| LLGo · full LTO | 1.387x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 410735 | +324.5% |
| `base64` | 96760 | LLGo · full LTO | 320400 | +231.1% |
| `checksum` | 92685 | LLGo · no LTO | 408624 | +340.9% |
| `checksum` | 92685 | LLGo · full LTO | 319059 | +244.2% |
| `conv-wasi` | 201149 | LLGo · no LTO | 556094 | +176.5% |
| `conv-wasi` | 201149 | LLGo · full LTO | 452920 | +125.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 374298 | +500.0% |
| `fibonacci` | 62386 | LLGo · full LTO | 285761 | +358.1% |
| `fmtprintf` | 76584 | LLGo · no LTO | 2183 | -97.1% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1778 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 390395 | +319.1% |
| `glob` | 93153 | LLGo · full LTO | 302291 | +224.5% |
| `grep` | 303772 | LLGo · no LTO | 655162 | +115.7% |
| `grep` | 303772 | LLGo · full LTO | 552653 | +81.9% |
| `json-wasi` | 493590 | LLGo · no LTO | 1126324 | +128.2% |
| `json-wasi` | 493590 | LLGo · full LTO | 1003152 | +103.2% |
| `llimport` | — | LLGo · no LTO | 4551704 | — |
| `llimport` | — | LLGo · full LTO | 4202978 | — |
| `path-report` | 116889 | LLGo · no LTO | 480762 | +311.3% |
| `path-report` | 116889 | LLGo · full LTO | 390794 | +234.3% |
| `println` | 20178 | LLGo · no LTO | 1288 | -93.6% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 637802 | +121.9% |
| `sha-wasi` | 287449 | LLGo · full LTO | 517187 | +79.9% |
| `word-count` | 86834 | LLGo · no LTO | 489379 | +463.6% |
| `word-count` | 86834 | LLGo · full LTO | 396419 | +356.5% |
