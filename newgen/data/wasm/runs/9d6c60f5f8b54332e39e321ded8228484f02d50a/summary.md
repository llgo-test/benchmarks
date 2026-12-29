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

| Application | Target | Go toolchain | Source repository | Commit | Entry |
| --- | --- | --- | --- | --- | --- |
| base64 | wasip1/wasm | 1.26.2 | - | - | base64 |
| checksum | wasip1/wasm | 1.26.2 | - | - | checksum |
| convolution | wasip1/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/conv-wasi |
| fibonacci | wasip1/wasm | 1.26.2 | https://github.com/mattn/wasi-benchmark.git | c7d73b7b1e03b352791f91ed207c6b9c79559453 | main.go |
| grep | wasip1/wasm | 1.26.2 | - | - | grep |
| glob | wasip1/wasm | 1.26.2 | - | - | glob |
| json-roundtrip | wasip1/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/json-wasi |
| llimport | wasip1/wasm | 1.27.0 | https://github.com/goplus/llcppg.git | d62a300b00d567ce2737ab085cef18c06d43f7d7 | cmd/llimport |
| path-report | wasip1/wasm | 1.26.2 | - | - | path-report |
| sha256 | wasip1/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/sha-wasi |
| word-count | wasip1/wasm | 1.26.2 | - | - | word-count |
| base64-js | js/wasm | 1.26.2 | - | - | base64 |
| checksum-js | js/wasm | 1.26.2 | - | - | checksum |
| convolution-js | js/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/conv-wasi |
| fibonacci-js | js/wasm | 1.26.2 | https://github.com/mattn/wasi-benchmark.git | c7d73b7b1e03b352791f91ed207c6b9c79559453 | main.go |
| grep-js | js/wasm | 1.26.2 | - | - | grep |
| glob-js | js/wasm | 1.26.2 | - | - | glob |
| json-roundtrip-js | js/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/json-wasi |
| llimport-js | js/wasm | 1.27.0 | https://github.com/goplus/llcppg.git | d62a300b00d567ce2737ab085cef18c06d43f7d7 | cmd/llimport |
| path-report-js | js/wasm | 1.26.2 | - | - | path-report |
| sha256-js | js/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/sha-wasi |
| word-count-js | js/wasm | 1.26.2 | - | - | word-count |
| println | wasip1/wasm | 1.26.2 | - | - | println |
| fmtprintf | wasip1/wasm | 1.26.2 | - | - | fmtprintf |
| gcd-js | js/wasm | 1.26.2 | - | - | gcd |
| prime-count-js | js/wasm | 1.26.2 | - | - | prime-count |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.270x | 13 |
| LLGo · full LTO | 0.188x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 624902 | -73.1% |
| `base64` | 2322402 | LLGo · full LTO | 472844 | -79.6% |
| `checksum` | 2311672 | LLGo · no LTO | 612715 | -73.5% |
| `checksum` | 2311672 | LLGo · full LTO | 461425 | -80.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 921884 | -65.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 762336 | -71.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 559258 | -75.4% |
| `fibonacci` | 2274375 | LLGo · full LTO | 407428 | -82.1% |
| `grep` | 2871426 | LLGo · no LTO | 860913 | -70.0% |
| `grep` | 2871426 | LLGo · full LTO | 695636 | -75.8% |
| `glob` | 2305059 | LLGo · no LTO | 585186 | -74.6% |
| `glob` | 2305059 | LLGo · full LTO | 434384 | -81.2% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1518126 | -54.5% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1342066 | -59.8% |
| `llimport` | 8440671 | LLGo · no LTO | 5532415 | -34.5% |
| `llimport` | 8440671 | LLGo · full LTO | 5114914 | -39.4% |
| `path-report` | 2428068 | LLGo · no LTO | 680774 | -72.0% |
| `path-report` | 2428068 | LLGo · full LTO | 527694 | -78.3% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 1025981 | -63.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 852812 | -69.7% |
| `word-count` | 2300998 | LLGo · no LTO | 680311 | -70.4% |
| `word-count` | 2300998 | LLGo · full LTO | 526857 | -77.1% |
| `gcd` | 1799468 | LLGo · no LTO | 177397 | -90.1% |
| `gcd` | 1799468 | LLGo · full LTO | 42713 | -97.6% |
| `prime-count` | 1799623 | LLGo · no LTO | 177480 | -90.1% |
| `prime-count` | 1799623 | LLGo · full LTO | 77971 | -95.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.415x | 12 |
| LLGo · full LTO | 2.998x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 624902 | +262.7% |
| `base64` | 172302 | LLGo · full LTO | 472844 | +174.4% |
| `checksum` | 169609 | LLGo · no LTO | 612715 | +261.3% |
| `checksum` | 169609 | LLGo · full LTO | 461425 | +172.1% |
| `conv-wasi` | 165385 | LLGo · no LTO | 921884 | +457.4% |
| `conv-wasi` | 165385 | LLGo · full LTO | 762336 | +360.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 559258 | +294.2% |
| `fibonacci` | 141855 | LLGo · full LTO | 407428 | +187.2% |
| `grep` | 155984 | LLGo · no LTO | 860913 | +451.9% |
| `grep` | 155984 | LLGo · full LTO | 695636 | +346.0% |
| `glob` | 136553 | LLGo · no LTO | 585186 | +328.5% |
| `glob` | 136553 | LLGo · full LTO | 434384 | +218.1% |
| `json-wasi` | 525666 | LLGo · no LTO | 1518126 | +188.8% |
| `json-wasi` | 525666 | LLGo · full LTO | 1342066 | +155.3% |
| `llimport` | — | LLGo · no LTO | 5532415 | — |
| `llimport` | — | LLGo · full LTO | 5114914 | — |
| `path-report` | 194133 | LLGo · no LTO | 680774 | +250.7% |
| `path-report` | 194133 | LLGo · full LTO | 527694 | +171.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | 1025981 | +191.5% |
| `sha-wasi` | 351971 | LLGo · full LTO | 852812 | +142.3% |
| `word-count` | 164053 | LLGo · no LTO | 680311 | +314.7% |
| `word-count` | 164053 | LLGo · full LTO | 526857 | +221.2% |
| `gcd` | 21732 | LLGo · no LTO | 177397 | +716.3% |
| `gcd` | 21732 | LLGo · full LTO | 42713 | +96.5% |
| `prime-count` | 21997 | LLGo · no LTO | 177480 | +706.8% |
| `prime-count` | 21997 | LLGo · full LTO | 77971 | +254.5% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.162x | 13 |
| LLGo · full LTO | 0.117x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 517918 | -77.2% |
| `base64` | 2275731 | LLGo · full LTO | 374814 | -83.5% |
| `checksum` | 2264417 | LLGo · no LTO | 505432 | -77.7% |
| `checksum` | 2264417 | LLGo · full LTO | 362946 | -84.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 809100 | -69.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 659402 | -74.7% |
| `fibonacci` | 2230899 | LLGo · no LTO | 462750 | -79.3% |
| `fibonacci` | 2230899 | LLGo · full LTO | 317567 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 762408 | -73.2% |
| `grep` | 2848917 | LLGo · full LTO | 603184 | -78.8% |
| `glob` | 2257634 | LLGo · no LTO | 481533 | -78.7% |
| `glob` | 2257634 | LLGo · full LTO | 339848 | -84.9% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1424882 | -57.0% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1258356 | -62.0% |
| `llimport` | 8423078 | LLGo · no LTO | 5419182 | -35.7% |
| `llimport` | 8423078 | LLGo · full LTO | 4988086 | -40.8% |
| `path-report` | 2381190 | LLGo · no LTO | 577066 | -75.8% |
| `path-report` | 2381190 | LLGo · full LTO | 433760 | -81.8% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 914202 | -67.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 750606 | -73.0% |
| `word-count` | 2253620 | LLGo · no LTO | 576655 | -74.4% |
| `word-count` | 2253620 | LLGo · full LTO | 429556 | -80.9% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 191247 | -92.6% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 51565 | -98.0% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.995x | 12 |
| LLGo · full LTO | 2.114x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 517918 | +435.3% |
| `base64` | 96760 | LLGo · full LTO | 374814 | +287.4% |
| `checksum` | 92685 | LLGo · no LTO | 505432 | +445.3% |
| `checksum` | 92685 | LLGo · full LTO | 362946 | +291.6% |
| `conv-wasi` | 201149 | LLGo · no LTO | 809100 | +302.2% |
| `conv-wasi` | 201149 | LLGo · full LTO | 659402 | +227.8% |
| `fibonacci` | 62386 | LLGo · no LTO | 462750 | +641.8% |
| `fibonacci` | 62386 | LLGo · full LTO | 317567 | +409.0% |
| `grep` | 303772 | LLGo · no LTO | 762408 | +151.0% |
| `grep` | 303772 | LLGo · full LTO | 603184 | +98.6% |
| `glob` | 93153 | LLGo · no LTO | 481533 | +416.9% |
| `glob` | 93153 | LLGo · full LTO | 339848 | +264.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1424882 | +188.7% |
| `json-wasi` | 493590 | LLGo · full LTO | 1258356 | +154.9% |
| `llimport` | — | LLGo · no LTO | 5419182 | — |
| `llimport` | — | LLGo · full LTO | 4988086 | — |
| `path-report` | 116889 | LLGo · no LTO | 577066 | +393.7% |
| `path-report` | 116889 | LLGo · full LTO | 433760 | +271.1% |
| `sha-wasi` | 287449 | LLGo · no LTO | 914202 | +218.0% |
| `sha-wasi` | 287449 | LLGo · full LTO | 750606 | +161.1% |
| `word-count` | 86834 | LLGo · no LTO | 576655 | +564.1% |
| `word-count` | 86834 | LLGo · full LTO | 429556 | +394.7% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `fmtprintf` | 76584 | LLGo · no LTO | 191247 | +149.7% |
| `fmtprintf` | 76584 | LLGo · full LTO | 51565 | -32.7% |
