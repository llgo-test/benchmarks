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
| `base64` | 2322402 | LLGo · no LTO | 623782 | -73.1% |
| `base64` | 2322402 | LLGo · full LTO | 471802 | -79.7% |
| `checksum` | 2311672 | LLGo · no LTO | 611303 | -73.6% |
| `checksum` | 2311672 | LLGo · full LTO | 460036 | -80.1% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 921046 | -65.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 761308 | -71.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 558212 | -75.5% |
| `fibonacci` | 2274375 | LLGo · full LTO | 406459 | -82.1% |
| `grep` | 2871426 | LLGo · no LTO | 859767 | -70.1% |
| `grep` | 2871426 | LLGo · full LTO | 694341 | -75.8% |
| `glob` | 2305059 | LLGo · no LTO | 584067 | -74.7% |
| `glob` | 2305059 | LLGo · full LTO | 433342 | -81.2% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1516553 | -54.6% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1340331 | -59.9% |
| `llimport` | 8440671 | LLGo · no LTO | 5530227 | -34.5% |
| `llimport` | 8440671 | LLGo · full LTO | 5111955 | -39.4% |
| `path-report` | 2428068 | LLGo · no LTO | 679725 | -72.0% |
| `path-report` | 2428068 | LLGo · full LTO | 526730 | -78.3% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 1025188 | -63.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 851787 | -69.7% |
| `word-count` | 2300998 | LLGo · no LTO | 679192 | -70.5% |
| `word-count` | 2300998 | LLGo · full LTO | 525815 | -77.1% |
| `gcd` | 1799468 | LLGo · no LTO | 177419 | -90.1% |
| `gcd` | 1799468 | LLGo · full LTO | 42713 | -97.6% |
| `prime-count` | 1799623 | LLGo · no LTO | 177502 | -90.1% |
| `prime-count` | 1799623 | LLGo · full LTO | 77980 | -95.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.410x | 12 |
| LLGo · full LTO | 2.993x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 623782 | +262.0% |
| `base64` | 172302 | LLGo · full LTO | 471802 | +173.8% |
| `checksum` | 169609 | LLGo · no LTO | 611303 | +260.4% |
| `checksum` | 169609 | LLGo · full LTO | 460036 | +171.2% |
| `conv-wasi` | 165385 | LLGo · no LTO | 921046 | +456.9% |
| `conv-wasi` | 165385 | LLGo · full LTO | 761308 | +360.3% |
| `fibonacci` | 141855 | LLGo · no LTO | 558212 | +293.5% |
| `fibonacci` | 141855 | LLGo · full LTO | 406459 | +186.5% |
| `grep` | 155984 | LLGo · no LTO | 859767 | +451.2% |
| `grep` | 155984 | LLGo · full LTO | 694341 | +345.1% |
| `glob` | 136553 | LLGo · no LTO | 584067 | +327.7% |
| `glob` | 136553 | LLGo · full LTO | 433342 | +217.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 1516553 | +188.5% |
| `json-wasi` | 525666 | LLGo · full LTO | 1340331 | +155.0% |
| `llimport` | — | LLGo · no LTO | 5530227 | — |
| `llimport` | — | LLGo · full LTO | 5111955 | — |
| `path-report` | 194133 | LLGo · no LTO | 679725 | +250.1% |
| `path-report` | 194133 | LLGo · full LTO | 526730 | +171.3% |
| `sha-wasi` | 351971 | LLGo · no LTO | 1025188 | +191.3% |
| `sha-wasi` | 351971 | LLGo · full LTO | 851787 | +142.0% |
| `word-count` | 164053 | LLGo · no LTO | 679192 | +314.0% |
| `word-count` | 164053 | LLGo · full LTO | 525815 | +220.5% |
| `gcd` | 21732 | LLGo · no LTO | 177419 | +716.4% |
| `gcd` | 21732 | LLGo · full LTO | 42713 | +96.5% |
| `prime-count` | 21997 | LLGo · no LTO | 177502 | +706.9% |
| `prime-count` | 21997 | LLGo · full LTO | 77980 | +254.5% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.162x | 13 |
| LLGo · full LTO | 0.117x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 516938 | -77.3% |
| `base64` | 2275731 | LLGo · full LTO | 373875 | -83.6% |
| `checksum` | 2264417 | LLGo · no LTO | 504159 | -77.7% |
| `checksum` | 2264417 | LLGo · full LTO | 361669 | -84.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 808525 | -69.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 658618 | -74.7% |
| `fibonacci` | 2230899 | LLGo · no LTO | 461770 | -79.3% |
| `fibonacci` | 2230899 | LLGo · full LTO | 316628 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 761401 | -73.3% |
| `grep` | 2848917 | LLGo · full LTO | 602009 | -78.9% |
| `glob` | 2257634 | LLGo · no LTO | 480553 | -78.7% |
| `glob` | 2257634 | LLGo · full LTO | 338926 | -85.0% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1423611 | -57.1% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1256920 | -62.1% |
| `llimport` | 8423078 | LLGo · no LTO | 5417706 | -35.7% |
| `llimport` | 8423078 | LLGo · full LTO | 4985785 | -40.8% |
| `path-report` | 2381190 | LLGo · no LTO | 576156 | -75.8% |
| `path-report` | 2381190 | LLGo · full LTO | 432916 | -81.8% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 913672 | -67.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 749825 | -73.0% |
| `word-count` | 2253620 | LLGo · no LTO | 575675 | -74.5% |
| `word-count` | 2253620 | LLGo · full LTO | 428617 | -81.0% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 191320 | -92.6% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 51565 | -98.0% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.992x | 12 |
| LLGo · full LTO | 2.110x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 516938 | +434.2% |
| `base64` | 96760 | LLGo · full LTO | 373875 | +286.4% |
| `checksum` | 92685 | LLGo · no LTO | 504159 | +443.9% |
| `checksum` | 92685 | LLGo · full LTO | 361669 | +290.2% |
| `conv-wasi` | 201149 | LLGo · no LTO | 808525 | +302.0% |
| `conv-wasi` | 201149 | LLGo · full LTO | 658618 | +227.4% |
| `fibonacci` | 62386 | LLGo · no LTO | 461770 | +640.2% |
| `fibonacci` | 62386 | LLGo · full LTO | 316628 | +407.5% |
| `grep` | 303772 | LLGo · no LTO | 761401 | +150.6% |
| `grep` | 303772 | LLGo · full LTO | 602009 | +98.2% |
| `glob` | 93153 | LLGo · no LTO | 480553 | +415.9% |
| `glob` | 93153 | LLGo · full LTO | 338926 | +263.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1423611 | +188.4% |
| `json-wasi` | 493590 | LLGo · full LTO | 1256920 | +154.6% |
| `llimport` | — | LLGo · no LTO | 5417706 | — |
| `llimport` | — | LLGo · full LTO | 4985785 | — |
| `path-report` | 116889 | LLGo · no LTO | 576156 | +392.9% |
| `path-report` | 116889 | LLGo · full LTO | 432916 | +270.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 913672 | +217.9% |
| `sha-wasi` | 287449 | LLGo · full LTO | 749825 | +160.9% |
| `word-count` | 86834 | LLGo · no LTO | 575675 | +563.0% |
| `word-count` | 86834 | LLGo · full LTO | 428617 | +393.6% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `fmtprintf` | 76584 | LLGo · no LTO | 191320 | +149.8% |
| `fmtprintf` | 76584 | LLGo · full LTO | 51565 | -32.7% |
