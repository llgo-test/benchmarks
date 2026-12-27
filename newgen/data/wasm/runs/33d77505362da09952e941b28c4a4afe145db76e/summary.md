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
| base64 | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/base64.LLGoNoLTO.log](logs/base64.LLGoNoLTO.log) |
| base64 | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/base64.LLGoFullLTO.log](logs/base64.LLGoFullLTO.log) |
| base64-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/base64-js.LLGoNoLTO.log](logs/base64-js.LLGoNoLTO.log) |
| base64-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/base64-js.LLGoFullLTO.log](logs/base64-js.LLGoFullLTO.log) |
| checksum | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/checksum.LLGoNoLTO.log](logs/checksum.LLGoNoLTO.log) |
| checksum | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/checksum.LLGoFullLTO.log](logs/checksum.LLGoFullLTO.log) |
| checksum-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/checksum-js.LLGoNoLTO.log](logs/checksum-js.LLGoNoLTO.log) |
| checksum-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/checksum-js.LLGoFullLTO.log](logs/checksum-js.LLGoFullLTO.log) |
| convolution | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/convolution.LLGoNoLTO.log](logs/convolution.LLGoNoLTO.log) |
| convolution | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/convolution.LLGoFullLTO.log](logs/convolution.LLGoFullLTO.log) |
| convolution-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/convolution-js.LLGoNoLTO.log](logs/convolution-js.LLGoNoLTO.log) |
| convolution-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/convolution-js.LLGoFullLTO.log](logs/convolution-js.LLGoFullLTO.log) |
| fibonacci | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/fibonacci.LLGoNoLTO.log](logs/fibonacci.LLGoNoLTO.log) |
| fibonacci | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/fibonacci.LLGoFullLTO.log](logs/fibonacci.LLGoFullLTO.log) |
| fibonacci-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/fibonacci-js.LLGoNoLTO.log](logs/fibonacci-js.LLGoNoLTO.log) |
| fibonacci-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/fibonacci-js.LLGoFullLTO.log](logs/fibonacci-js.LLGoFullLTO.log) |
| glob | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/glob.LLGoNoLTO.log](logs/glob.LLGoNoLTO.log) |
| glob | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/glob.LLGoFullLTO.log](logs/glob.LLGoFullLTO.log) |
| glob-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/glob-js.LLGoNoLTO.log](logs/glob-js.LLGoNoLTO.log) |
| glob-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/glob-js.LLGoFullLTO.log](logs/glob-js.LLGoFullLTO.log) |
| grep | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/grep.LLGoNoLTO.log](logs/grep.LLGoNoLTO.log) |
| grep | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/grep.LLGoFullLTO.log](logs/grep.LLGoFullLTO.log) |
| grep-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/grep-js.LLGoNoLTO.log](logs/grep-js.LLGoNoLTO.log) |
| grep-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/grep-js.LLGoFullLTO.log](logs/grep-js.LLGoFullLTO.log) |
| json-roundtrip | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/json-roundtrip.LLGoNoLTO.log](logs/json-roundtrip.LLGoNoLTO.log) |
| json-roundtrip | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/json-roundtrip.LLGoFullLTO.log](logs/json-roundtrip.LLGoFullLTO.log) |
| json-roundtrip-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/json-roundtrip-js.LLGoNoLTO.log](logs/json-roundtrip-js.LLGoNoLTO.log) |
| json-roundtrip-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/json-roundtrip-js.LLGoFullLTO.log](logs/json-roundtrip-js.LLGoFullLTO.log) |
| llimport | TinyGo | optional | failed | [logs/llimport.TinyGo.log](logs/llimport.TinyGo.log) |
| llimport | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/llimport.LLGoNoLTO.log](logs/llimport.LLGoNoLTO.log) |
| llimport | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/llimport.LLGoFullLTO.log](logs/llimport.LLGoFullLTO.log) |
| llimport-js | TinyGo | optional | failed | [logs/llimport-js.TinyGo.log](logs/llimport-js.TinyGo.log) |
| llimport-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/llimport-js.LLGoNoLTO.log](logs/llimport-js.LLGoNoLTO.log) |
| llimport-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/llimport-js.LLGoFullLTO.log](logs/llimport-js.LLGoFullLTO.log) |
| path-report | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/path-report.LLGoNoLTO.log](logs/path-report.LLGoNoLTO.log) |
| path-report | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/path-report.LLGoFullLTO.log](logs/path-report.LLGoFullLTO.log) |
| path-report-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/path-report-js.LLGoNoLTO.log](logs/path-report-js.LLGoNoLTO.log) |
| path-report-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/path-report-js.LLGoFullLTO.log](logs/path-report-js.LLGoFullLTO.log) |
| sha256 | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/sha256.LLGoNoLTO.log](logs/sha256.LLGoNoLTO.log) |
| sha256 | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/sha256.LLGoFullLTO.log](logs/sha256.LLGoFullLTO.log) |
| sha256-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/sha256-js.LLGoNoLTO.log](logs/sha256-js.LLGoNoLTO.log) |
| sha256-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/sha256-js.LLGoFullLTO.log](logs/sha256-js.LLGoFullLTO.log) |
| tsgo | TinyGo | optional | failed | [logs/tsgo.TinyGo.log](logs/tsgo.TinyGo.log) |
| tsgo | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/tsgo.LLGoNoLTO.log](logs/tsgo.LLGoNoLTO.log) |
| tsgo | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/tsgo.LLGoFullLTO.log](logs/tsgo.LLGoFullLTO.log) |
| word-count | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/word-count.LLGoNoLTO.log](logs/word-count.LLGoNoLTO.log) |
| word-count | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/word-count.LLGoFullLTO.log](logs/word-count.LLGoFullLTO.log) |
| word-count-js | LLGoNoLTO | runtime.Caller unavailable | failed | [logs/word-count-js.LLGoNoLTO.log](logs/word-count-js.LLGoNoLTO.log) |
| word-count-js | LLGoFullLTO | runtime.Caller unavailable | failed | [logs/word-count-js.LLGoFullLTO.log](logs/word-count-js.LLGoFullLTO.log) |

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
| LLGo · no LTO | 0.070x | 2 |
| LLGo · full LTO | 0.031x | 2 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | — | — |
| `base64` | 2322402 | LLGo · full LTO | — | — |
| `checksum` | 2311672 | LLGo · no LTO | — | — |
| `checksum` | 2311672 | LLGo · full LTO | — | — |
| `conv-wasi` | 2638493 | LLGo · no LTO | — | — |
| `conv-wasi` | 2638493 | LLGo · full LTO | — | — |
| `fibonacci` | 2274375 | LLGo · no LTO | — | — |
| `fibonacci` | 2274375 | LLGo · full LTO | — | — |
| `gcd` | 1799468 | LLGo · no LTO | 125131 | -93.0% |
| `gcd` | 1799468 | LLGo · full LTO | 55306 | -96.9% |
| `glob` | 2305059 | LLGo · no LTO | — | — |
| `glob` | 2305059 | LLGo · full LTO | — | — |
| `grep` | 2871426 | LLGo · no LTO | — | — |
| `grep` | 2871426 | LLGo · full LTO | — | — |
| `json-wasi` | 3338360 | LLGo · no LTO | — | — |
| `json-wasi` | 3338360 | LLGo · full LTO | — | — |
| `llimport` | 8440671 | LLGo · no LTO | — | — |
| `llimport` | 8440671 | LLGo · full LTO | — | — |
| `path-report` | 2428068 | LLGo · no LTO | — | — |
| `path-report` | 2428068 | LLGo · full LTO | — | — |
| `prime-count` | 1799623 | LLGo · no LTO | 125220 | -93.0% |
| `prime-count` | 1799623 | LLGo · full LTO | 55394 | -96.9% |
| `sha-wasi` | 2811136 | LLGo · no LTO | — | — |
| `sha-wasi` | 2811136 | LLGo · full LTO | — | — |
| `tsgo` | 50367588 | LLGo · no LTO | — | — |
| `tsgo` | 50367588 | LLGo · full LTO | — | — |
| `word-count` | 2300998 | LLGo · no LTO | — | — |
| `word-count` | 2300998 | LLGo · full LTO | — | — |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 5.725x | 2 |
| LLGo · full LTO | 2.532x | 2 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | — | — |
| `base64` | 172302 | LLGo · full LTO | — | — |
| `checksum` | 169609 | LLGo · no LTO | — | — |
| `checksum` | 169609 | LLGo · full LTO | — | — |
| `conv-wasi` | 165385 | LLGo · no LTO | — | — |
| `conv-wasi` | 165385 | LLGo · full LTO | — | — |
| `fibonacci` | 141855 | LLGo · no LTO | — | — |
| `fibonacci` | 141855 | LLGo · full LTO | — | — |
| `gcd` | 21732 | LLGo · no LTO | 125131 | +475.8% |
| `gcd` | 21732 | LLGo · full LTO | 55306 | +154.5% |
| `glob` | 136553 | LLGo · no LTO | — | — |
| `glob` | 136553 | LLGo · full LTO | — | — |
| `grep` | 155984 | LLGo · no LTO | — | — |
| `grep` | 155984 | LLGo · full LTO | — | — |
| `json-wasi` | 525666 | LLGo · no LTO | — | — |
| `json-wasi` | 525666 | LLGo · full LTO | — | — |
| `llimport` | — | LLGo · no LTO | — | — |
| `llimport` | — | LLGo · full LTO | — | — |
| `path-report` | 194133 | LLGo · no LTO | — | — |
| `path-report` | 194133 | LLGo · full LTO | — | — |
| `prime-count` | 21997 | LLGo · no LTO | 125220 | +469.3% |
| `prime-count` | 21997 | LLGo · full LTO | 55394 | +151.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | — | — |
| `sha-wasi` | 351971 | LLGo · full LTO | — | — |
| `tsgo` | — | LLGo · no LTO | — | — |
| `tsgo` | — | LLGo · full LTO | — | — |
| `word-count` | 164053 | LLGo · no LTO | — | — |
| `word-count` | 164053 | LLGo · full LTO | — | — |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.000287x | 2 |
| LLGo · full LTO | 0.000221x | 2 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | — | — |
| `base64` | 2275731 | LLGo · full LTO | — | — |
| `checksum` | 2264417 | LLGo · no LTO | — | — |
| `checksum` | 2264417 | LLGo · full LTO | — | — |
| `conv-wasi` | 2608089 | LLGo · no LTO | — | — |
| `conv-wasi` | 2608089 | LLGo · full LTO | — | — |
| `fibonacci` | 2230899 | LLGo · no LTO | — | — |
| `fibonacci` | 2230899 | LLGo · full LTO | — | — |
| `fmtprintf` | 2568955 | LLGo · no LTO | 572 | -99.978% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 455 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | — | — |
| `glob` | 2257634 | LLGo · full LTO | — | — |
| `grep` | 2848917 | LLGo · no LTO | — | — |
| `grep` | 2848917 | LLGo · full LTO | — | — |
| `json-wasi` | 3314587 | LLGo · no LTO | — | — |
| `json-wasi` | 3314587 | LLGo · full LTO | — | — |
| `llimport` | 8423078 | LLGo · no LTO | — | — |
| `llimport` | 8423078 | LLGo · full LTO | — | — |
| `path-report` | 2381190 | LLGo · no LTO | — | — |
| `path-report` | 2381190 | LLGo · full LTO | — | — |
| `println` | 1813244 | LLGo · no LTO | 673 | -99.963% |
| `println` | 1813244 | LLGo · full LTO | 499 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | — | — |
| `sha-wasi` | 2780972 | LLGo · full LTO | — | — |
| `word-count` | 2253620 | LLGo · no LTO | — | — |
| `word-count` | 2253620 | LLGo · full LTO | — | — |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.016x | 2 |
| LLGo · full LTO | 0.012x | 2 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | — | — |
| `base64` | 96760 | LLGo · full LTO | — | — |
| `checksum` | 92685 | LLGo · no LTO | — | — |
| `checksum` | 92685 | LLGo · full LTO | — | — |
| `conv-wasi` | 201149 | LLGo · no LTO | — | — |
| `conv-wasi` | 201149 | LLGo · full LTO | — | — |
| `fibonacci` | 62386 | LLGo · no LTO | — | — |
| `fibonacci` | 62386 | LLGo · full LTO | — | — |
| `fmtprintf` | 76584 | LLGo · no LTO | 572 | -99.3% |
| `fmtprintf` | 76584 | LLGo · full LTO | 455 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | — | — |
| `glob` | 93153 | LLGo · full LTO | — | — |
| `grep` | 303772 | LLGo · no LTO | — | — |
| `grep` | 303772 | LLGo · full LTO | — | — |
| `json-wasi` | 493590 | LLGo · no LTO | — | — |
| `json-wasi` | 493590 | LLGo · full LTO | — | — |
| `llimport` | — | LLGo · no LTO | — | — |
| `llimport` | — | LLGo · full LTO | — | — |
| `path-report` | 116889 | LLGo · no LTO | — | — |
| `path-report` | 116889 | LLGo · full LTO | — | — |
| `println` | 20178 | LLGo · no LTO | 673 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 499 | -97.5% |
| `sha-wasi` | 287449 | LLGo · no LTO | — | — |
| `sha-wasi` | 287449 | LLGo · full LTO | — | — |
| `word-count` | 86834 | LLGo · no LTO | — | — |
| `word-count` | 86834 | LLGo · full LTO | — | — |
