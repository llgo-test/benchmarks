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
| LLGo · no LTO | 0.229x | 14 |
| LLGo · full LTO | 0.187x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 517071 | -77.7% |
| `base64` | 2322402 | LLGo · full LTO | 416329 | -82.1% |
| `checksum` | 2311672 | LLGo · no LTO | 514949 | -77.7% |
| `checksum` | 2311672 | LLGo · full LTO | 414851 | -82.1% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 638960 | -75.8% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 523820 | -80.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 483861 | -78.7% |
| `fibonacci` | 2274375 | LLGo · full LTO | 385327 | -83.1% |
| `gcd` | 1799468 | LLGo · no LTO | 121770 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 82542 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 503290 | -78.2% |
| `glob` | 2305059 | LLGo · full LTO | 403881 | -82.5% |
| `grep` | 2871426 | LLGo · no LTO | 739600 | -74.2% |
| `grep` | 2871426 | LLGo · full LTO | 628671 | -78.1% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1077683 | -67.7% |
| `json-wasi` | 3338360 | LLGo · full LTO | 941900 | -71.8% |
| `llimport` | 8440671 | LLGo · no LTO | 4372252 | -48.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4049766 | -52.0% |
| `path-report` | 2428068 | LLGo · no LTO | 592692 | -75.6% |
| `path-report` | 2428068 | LLGo · full LTO | 490630 | -79.8% |
| `prime-count` | 1799623 | LLGo · no LTO | 121854 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82624 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 716471 | -74.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 587295 | -79.1% |
| `tsgo` | 50367588 | LLGo · no LTO | 38068888 | -24.4% |
| `tsgo` | 50367588 | LLGo · full LTO | 37309354 | -25.9% |
| `word-count` | 2300998 | LLGo · no LTO | 498514 | -78.3% |
| `word-count` | 2300998 | LLGo · full LTO | 396054 | -82.8% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.416x | 12 |
| LLGo · full LTO | 2.711x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 517071 | +200.1% |
| `base64` | 172302 | LLGo · full LTO | 416329 | +141.6% |
| `checksum` | 169609 | LLGo · no LTO | 514949 | +203.6% |
| `checksum` | 169609 | LLGo · full LTO | 414851 | +144.6% |
| `conv-wasi` | 165385 | LLGo · no LTO | 638960 | +286.3% |
| `conv-wasi` | 165385 | LLGo · full LTO | 523820 | +216.7% |
| `fibonacci` | 141855 | LLGo · no LTO | 483861 | +241.1% |
| `fibonacci` | 141855 | LLGo · full LTO | 385327 | +171.6% |
| `gcd` | 21732 | LLGo · no LTO | 121770 | +460.3% |
| `gcd` | 21732 | LLGo · full LTO | 82542 | +279.8% |
| `glob` | 136553 | LLGo · no LTO | 503290 | +268.6% |
| `glob` | 136553 | LLGo · full LTO | 403881 | +195.8% |
| `grep` | 155984 | LLGo · no LTO | 739600 | +374.2% |
| `grep` | 155984 | LLGo · full LTO | 628671 | +303.0% |
| `json-wasi` | 525666 | LLGo · no LTO | 1077683 | +105.0% |
| `json-wasi` | 525666 | LLGo · full LTO | 941900 | +79.2% |
| `llimport` | — | LLGo · no LTO | 4372252 | — |
| `llimport` | — | LLGo · full LTO | 4049766 | — |
| `path-report` | 194133 | LLGo · no LTO | 592692 | +205.3% |
| `path-report` | 194133 | LLGo · full LTO | 490630 | +152.7% |
| `prime-count` | 21997 | LLGo · no LTO | 121854 | +454.0% |
| `prime-count` | 21997 | LLGo · full LTO | 82624 | +275.6% |
| `sha-wasi` | 351971 | LLGo · no LTO | 716471 | +103.6% |
| `sha-wasi` | 351971 | LLGo · full LTO | 587295 | +66.9% |
| `tsgo` | — | LLGo · no LTO | 38068888 | — |
| `tsgo` | — | LLGo · full LTO | 37309354 | — |
| `word-count` | 164053 | LLGo · no LTO | 498514 | +203.9% |
| `word-count` | 164053 | LLGo · full LTO | 396054 | +141.4% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.078x | 13 |
| LLGo · full LTO | 0.063x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 408832 | -82.0% |
| `base64` | 2275731 | LLGo · full LTO | 319879 | -85.9% |
| `checksum` | 2264417 | LLGo · no LTO | 406673 | -82.0% |
| `checksum` | 2264417 | LLGo · full LTO | 318296 | -85.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 530135 | -79.7% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 426932 | -83.6% |
| `fibonacci` | 2230899 | LLGo · no LTO | 379558 | -83.0% |
| `fibonacci` | 2230899 | LLGo · full LTO | 291534 | -86.9% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 394686 | -82.5% |
| `glob` | 2257634 | LLGo · full LTO | 307406 | -86.4% |
| `grep` | 2848917 | LLGo · no LTO | 634760 | -77.7% |
| `grep` | 2848917 | LLGo · full LTO | 534123 | -81.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 965858 | -70.9% |
| `json-wasi` | 3314587 | LLGo · full LTO | 841855 | -74.6% |
| `llimport` | 8423078 | LLGo · no LTO | 4264733 | -49.4% |
| `llimport` | 8423078 | LLGo · full LTO | 3933594 | -53.3% |
| `path-report` | 2381190 | LLGo · no LTO | 484015 | -79.7% |
| `path-report` | 2381190 | LLGo · full LTO | 394823 | -83.4% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 607742 | -78.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 489987 | -82.4% |
| `word-count` | 2253620 | LLGo · no LTO | 389909 | -82.7% |
| `word-count` | 2253620 | LLGo · full LTO | 297363 | -86.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.391x | 12 |
| LLGo · full LTO | 1.106x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 408832 | +322.5% |
| `base64` | 96760 | LLGo · full LTO | 319879 | +230.6% |
| `checksum` | 92685 | LLGo · no LTO | 406673 | +338.8% |
| `checksum` | 92685 | LLGo · full LTO | 318296 | +243.4% |
| `conv-wasi` | 201149 | LLGo · no LTO | 530135 | +163.6% |
| `conv-wasi` | 201149 | LLGo · full LTO | 426932 | +112.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 379558 | +508.4% |
| `fibonacci` | 62386 | LLGo · full LTO | 291534 | +367.3% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 394686 | +323.7% |
| `glob` | 93153 | LLGo · full LTO | 307406 | +230.0% |
| `grep` | 303772 | LLGo · no LTO | 634760 | +109.0% |
| `grep` | 303772 | LLGo · full LTO | 534123 | +75.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 965858 | +95.7% |
| `json-wasi` | 493590 | LLGo · full LTO | 841855 | +70.6% |
| `llimport` | — | LLGo · no LTO | 4264733 | — |
| `llimport` | — | LLGo · full LTO | 3933594 | — |
| `path-report` | 116889 | LLGo · no LTO | 484015 | +314.1% |
| `path-report` | 116889 | LLGo · full LTO | 394823 | +237.8% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 607742 | +111.4% |
| `sha-wasi` | 287449 | LLGo · full LTO | 489987 | +70.5% |
| `word-count` | 86834 | LLGo · no LTO | 389909 | +349.0% |
| `word-count` | 86834 | LLGo · full LTO | 297363 | +242.4% |
