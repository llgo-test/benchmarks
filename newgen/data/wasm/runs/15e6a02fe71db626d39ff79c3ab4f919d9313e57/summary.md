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
| LLGo · no LTO | 0.132x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 443426 | -80.5% |
| `base64` | 2275731 | LLGo · full LTO | 350269 | -84.6% |
| `checksum` | 2264417 | LLGo · no LTO | 431413 | -80.9% |
| `checksum` | 2264417 | LLGo · full LTO | 338806 | -85.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 600281 | -77.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 494192 | -81.1% |
| `fibonacci` | 2230899 | LLGo · no LTO | 396026 | -82.2% |
| `fibonacci` | 2230899 | LLGo · full LTO | 300649 | -86.5% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 80226 | -96.9% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1844 | -99.928% |
| `glob` | 2257634 | LLGo · no LTO | 410271 | -81.8% |
| `glob` | 2257634 | LLGo · full LTO | 318532 | -85.9% |
| `grep` | 2848917 | LLGo · no LTO | 685656 | -75.9% |
| `grep` | 2848917 | LLGo · full LTO | 576291 | -79.8% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1182432 | -64.3% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1052757 | -68.2% |
| `llimport` | 8423078 | LLGo · no LTO | 4921784 | -41.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4525427 | -46.3% |
| `path-report` | 2381190 | LLGo · no LTO | 501644 | -78.9% |
| `path-report` | 2381190 | LLGo · full LTO | 408177 | -82.9% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 683821 | -75.4% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 561721 | -79.8% |
| `word-count` | 2253620 | LLGo · no LTO | 508345 | -77.4% |
| `word-count` | 2253620 | LLGo · full LTO | 411373 | -81.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.414x | 12 |
| LLGo · full LTO | 1.462x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 443426 | +358.3% |
| `base64` | 96760 | LLGo · full LTO | 350269 | +262.0% |
| `checksum` | 92685 | LLGo · no LTO | 431413 | +365.5% |
| `checksum` | 92685 | LLGo · full LTO | 338806 | +265.5% |
| `conv-wasi` | 201149 | LLGo · no LTO | 600281 | +198.4% |
| `conv-wasi` | 201149 | LLGo · full LTO | 494192 | +145.7% |
| `fibonacci` | 62386 | LLGo · no LTO | 396026 | +534.8% |
| `fibonacci` | 62386 | LLGo · full LTO | 300649 | +381.9% |
| `fmtprintf` | 76584 | LLGo · no LTO | 80226 | +4.8% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1844 | -97.6% |
| `glob` | 93153 | LLGo · no LTO | 410271 | +340.4% |
| `glob` | 93153 | LLGo · full LTO | 318532 | +241.9% |
| `grep` | 303772 | LLGo · no LTO | 685656 | +125.7% |
| `grep` | 303772 | LLGo · full LTO | 576291 | +89.7% |
| `json-wasi` | 493590 | LLGo · no LTO | 1182432 | +139.6% |
| `json-wasi` | 493590 | LLGo · full LTO | 1052757 | +113.3% |
| `llimport` | — | LLGo · no LTO | 4921784 | — |
| `llimport` | — | LLGo · full LTO | 4525427 | — |
| `path-report` | 116889 | LLGo · no LTO | 501644 | +329.2% |
| `path-report` | 116889 | LLGo · full LTO | 408177 | +249.2% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 683821 | +137.9% |
| `sha-wasi` | 287449 | LLGo · full LTO | 561721 | +95.4% |
| `word-count` | 86834 | LLGo · no LTO | 508345 | +485.4% |
| `word-count` | 86834 | LLGo · full LTO | 411373 | +373.7% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.248x | 14 |
| LLGo · full LTO | 0.204x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 560454 | -75.9% |
| `base64` | 2322402 | LLGo · full LTO | 454604 | -80.4% |
| `checksum` | 2311672 | LLGo · no LTO | 548582 | -76.3% |
| `checksum` | 2311672 | LLGo · full LTO | 443408 | -80.8% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 715051 | -72.9% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 596137 | -77.4% |
| `fibonacci` | 2274375 | LLGo · no LTO | 504208 | -77.8% |
| `fibonacci` | 2274375 | LLGo · full LTO | 398364 | -82.5% |
| `gcd` | 1799468 | LLGo · no LTO | 113499 | -93.7% |
| `gcd` | 1799468 | LLGo · full LTO | 78465 | -95.6% |
| `glob` | 2305059 | LLGo · no LTO | 525635 | -77.2% |
| `glob` | 2305059 | LLGo · full LTO | 421009 | -81.7% |
| `grep` | 2871426 | LLGo · no LTO | 796182 | -72.3% |
| `grep` | 2871426 | LLGo · full LTO | 677165 | -76.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1299173 | -61.1% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1157168 | -65.3% |
| `llimport` | 8440671 | LLGo · no LTO | 5044111 | -40.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4657785 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 617082 | -74.6% |
| `path-report` | 2428068 | LLGo · full LTO | 510060 | -79.0% |
| `prime-count` | 1799623 | LLGo · no LTO | 113582 | -93.7% |
| `prime-count` | 1799623 | LLGo · full LTO | 78548 | -95.6% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 798358 | -71.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 664131 | -76.4% |
| `tsgo` | 50367588 | LLGo · no LTO | 41898098 | -16.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 40977623 | -18.6% |
| `word-count` | 2300998 | LLGo · no LTO | 623713 | -72.9% |
| `word-count` | 2300998 | LLGo · full LTO | 516374 | -77.6% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.661x | 12 |
| LLGo · full LTO | 2.938x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 560454 | +225.3% |
| `base64` | 172302 | LLGo · full LTO | 454604 | +163.8% |
| `checksum` | 169609 | LLGo · no LTO | 548582 | +223.4% |
| `checksum` | 169609 | LLGo · full LTO | 443408 | +161.4% |
| `conv-wasi` | 165385 | LLGo · no LTO | 715051 | +332.4% |
| `conv-wasi` | 165385 | LLGo · full LTO | 596137 | +260.5% |
| `fibonacci` | 141855 | LLGo · no LTO | 504208 | +255.4% |
| `fibonacci` | 141855 | LLGo · full LTO | 398364 | +180.8% |
| `gcd` | 21732 | LLGo · no LTO | 113499 | +422.3% |
| `gcd` | 21732 | LLGo · full LTO | 78465 | +261.1% |
| `glob` | 136553 | LLGo · no LTO | 525635 | +284.9% |
| `glob` | 136553 | LLGo · full LTO | 421009 | +208.3% |
| `grep` | 155984 | LLGo · no LTO | 796182 | +410.4% |
| `grep` | 155984 | LLGo · full LTO | 677165 | +334.1% |
| `json-wasi` | 525666 | LLGo · no LTO | 1299173 | +147.1% |
| `json-wasi` | 525666 | LLGo · full LTO | 1157168 | +120.1% |
| `llimport` | — | LLGo · no LTO | 5044111 | — |
| `llimport` | — | LLGo · full LTO | 4657785 | — |
| `path-report` | 194133 | LLGo · no LTO | 617082 | +217.9% |
| `path-report` | 194133 | LLGo · full LTO | 510060 | +162.7% |
| `prime-count` | 21997 | LLGo · no LTO | 113582 | +416.4% |
| `prime-count` | 21997 | LLGo · full LTO | 78548 | +257.1% |
| `sha-wasi` | 351971 | LLGo · no LTO | 798358 | +126.8% |
| `sha-wasi` | 351971 | LLGo · full LTO | 664131 | +88.7% |
| `tsgo` | — | LLGo · no LTO | 41898098 | — |
| `tsgo` | — | LLGo · full LTO | 40977623 | — |
| `word-count` | 164053 | LLGo · no LTO | 623713 | +280.2% |
| `word-count` | 164053 | LLGo · full LTO | 516374 | +214.8% |
