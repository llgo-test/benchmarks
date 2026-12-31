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
| `base64` | 2275731 | LLGo · no LTO | 440721 | -80.6% |
| `base64` | 2275731 | LLGo · full LTO | 347451 | -84.7% |
| `checksum` | 2264417 | LLGo · no LTO | 428704 | -81.1% |
| `checksum` | 2264417 | LLGo · full LTO | 335989 | -85.2% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 597148 | -77.1% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 491019 | -81.2% |
| `fibonacci` | 2230899 | LLGo · no LTO | 393315 | -82.4% |
| `fibonacci` | 2230899 | LLGo · full LTO | 298403 | -86.6% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 79938 | -96.9% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1844 | -99.928% |
| `glob` | 2257634 | LLGo · no LTO | 407564 | -81.9% |
| `glob` | 2257634 | LLGo · full LTO | 315737 | -86.0% |
| `grep` | 2848917 | LLGo · no LTO | 682778 | -76.0% |
| `grep` | 2848917 | LLGo · full LTO | 574045 | -79.9% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1179134 | -64.4% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1049324 | -68.3% |
| `llimport` | 8423078 | LLGo · no LTO | 4919882 | -41.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4523406 | -46.3% |
| `path-report` | 2381190 | LLGo · no LTO | 498933 | -79.0% |
| `path-report` | 2381190 | LLGo · full LTO | 405376 | -83.0% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 680412 | -75.5% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 558175 | -79.9% |
| `word-count` | 2253620 | LLGo · no LTO | 505634 | -77.6% |
| `word-count` | 2253620 | LLGo · full LTO | 409123 | -81.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.402x | 12 |
| LLGo · full LTO | 1.454x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 440721 | +355.5% |
| `base64` | 96760 | LLGo · full LTO | 347451 | +259.1% |
| `checksum` | 92685 | LLGo · no LTO | 428704 | +362.5% |
| `checksum` | 92685 | LLGo · full LTO | 335989 | +262.5% |
| `conv-wasi` | 201149 | LLGo · no LTO | 597148 | +196.9% |
| `conv-wasi` | 201149 | LLGo · full LTO | 491019 | +144.1% |
| `fibonacci` | 62386 | LLGo · no LTO | 393315 | +530.5% |
| `fibonacci` | 62386 | LLGo · full LTO | 298403 | +378.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 79938 | +4.4% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1844 | -97.6% |
| `glob` | 93153 | LLGo · no LTO | 407564 | +337.5% |
| `glob` | 93153 | LLGo · full LTO | 315737 | +238.9% |
| `grep` | 303772 | LLGo · no LTO | 682778 | +124.8% |
| `grep` | 303772 | LLGo · full LTO | 574045 | +89.0% |
| `json-wasi` | 493590 | LLGo · no LTO | 1179134 | +138.9% |
| `json-wasi` | 493590 | LLGo · full LTO | 1049324 | +112.6% |
| `llimport` | — | LLGo · no LTO | 4919882 | — |
| `llimport` | — | LLGo · full LTO | 4523406 | — |
| `path-report` | 116889 | LLGo · no LTO | 498933 | +326.8% |
| `path-report` | 116889 | LLGo · full LTO | 405376 | +246.8% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 680412 | +136.7% |
| `sha-wasi` | 287449 | LLGo · full LTO | 558175 | +94.2% |
| `word-count` | 86834 | LLGo · no LTO | 505634 | +482.3% |
| `word-count` | 86834 | LLGo · full LTO | 409123 | +371.2% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.247x | 14 |
| LLGo · full LTO | 0.203x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 558145 | -76.0% |
| `base64` | 2322402 | LLGo · full LTO | 452114 | -80.5% |
| `checksum` | 2311672 | LLGo · no LTO | 546269 | -76.4% |
| `checksum` | 2311672 | LLGo · full LTO | 440914 | -80.9% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 712314 | -73.0% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 593292 | -77.5% |
| `fibonacci` | 2274375 | LLGo · no LTO | 501877 | -77.9% |
| `fibonacci` | 2274375 | LLGo · full LTO | 395799 | -82.6% |
| `gcd` | 1799468 | LLGo · no LTO | 113016 | -93.7% |
| `gcd` | 1799468 | LLGo · full LTO | 77768 | -95.7% |
| `glob` | 2305059 | LLGo · no LTO | 523324 | -77.3% |
| `glob` | 2305059 | LLGo · full LTO | 418542 | -81.8% |
| `grep` | 2871426 | LLGo · no LTO | 793700 | -72.4% |
| `grep` | 2871426 | LLGo · full LTO | 674620 | -76.5% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1296271 | -61.2% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1154063 | -65.4% |
| `llimport` | 8440671 | LLGo · no LTO | 5042892 | -40.3% |
| `llimport` | 8440671 | LLGo · full LTO | 4656449 | -44.8% |
| `path-report` | 2428068 | LLGo · no LTO | 614767 | -74.7% |
| `path-report` | 2428068 | LLGo · full LTO | 507587 | -79.1% |
| `prime-count` | 1799623 | LLGo · no LTO | 113099 | -93.7% |
| `prime-count` | 1799623 | LLGo · full LTO | 77851 | -95.7% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 795345 | -71.7% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 660913 | -76.5% |
| `tsgo` | 50367588 | LLGo · no LTO | 41944353 | -16.7% |
| `tsgo` | 50367588 | LLGo · full LTO | 41026408 | -18.5% |
| `word-count` | 2300998 | LLGo · no LTO | 621398 | -73.0% |
| `word-count` | 2300998 | LLGo · full LTO | 513825 | -77.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.647x | 12 |
| LLGo · full LTO | 2.922x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 558145 | +223.9% |
| `base64` | 172302 | LLGo · full LTO | 452114 | +162.4% |
| `checksum` | 169609 | LLGo · no LTO | 546269 | +222.1% |
| `checksum` | 169609 | LLGo · full LTO | 440914 | +160.0% |
| `conv-wasi` | 165385 | LLGo · no LTO | 712314 | +330.7% |
| `conv-wasi` | 165385 | LLGo · full LTO | 593292 | +258.7% |
| `fibonacci` | 141855 | LLGo · no LTO | 501877 | +253.8% |
| `fibonacci` | 141855 | LLGo · full LTO | 395799 | +179.0% |
| `gcd` | 21732 | LLGo · no LTO | 113016 | +420.0% |
| `gcd` | 21732 | LLGo · full LTO | 77768 | +257.9% |
| `glob` | 136553 | LLGo · no LTO | 523324 | +283.2% |
| `glob` | 136553 | LLGo · full LTO | 418542 | +206.5% |
| `grep` | 155984 | LLGo · no LTO | 793700 | +408.8% |
| `grep` | 155984 | LLGo · full LTO | 674620 | +332.5% |
| `json-wasi` | 525666 | LLGo · no LTO | 1296271 | +146.6% |
| `json-wasi` | 525666 | LLGo · full LTO | 1154063 | +119.5% |
| `llimport` | — | LLGo · no LTO | 5042892 | — |
| `llimport` | — | LLGo · full LTO | 4656449 | — |
| `path-report` | 194133 | LLGo · no LTO | 614767 | +216.7% |
| `path-report` | 194133 | LLGo · full LTO | 507587 | +161.5% |
| `prime-count` | 21997 | LLGo · no LTO | 113099 | +414.2% |
| `prime-count` | 21997 | LLGo · full LTO | 77851 | +253.9% |
| `sha-wasi` | 351971 | LLGo · no LTO | 795345 | +126.0% |
| `sha-wasi` | 351971 | LLGo · full LTO | 660913 | +87.8% |
| `tsgo` | — | LLGo · no LTO | 41944353 | — |
| `tsgo` | — | LLGo · full LTO | 41026408 | — |
| `word-count` | 164053 | LLGo · no LTO | 621398 | +278.8% |
| `word-count` | 164053 | LLGo · full LTO | 513825 | +213.2% |
