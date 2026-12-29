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
| `base64` | 2322402 | LLGo · no LTO | 624887 | -73.1% |
| `base64` | 2322402 | LLGo · full LTO | 472837 | -79.6% |
| `checksum` | 2311672 | LLGo · no LTO | 612700 | -73.5% |
| `checksum` | 2311672 | LLGo · full LTO | 461418 | -80.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 921869 | -65.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 762329 | -71.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 559243 | -75.4% |
| `fibonacci` | 2274375 | LLGo · full LTO | 407421 | -82.1% |
| `grep` | 2871426 | LLGo · no LTO | 860898 | -70.0% |
| `grep` | 2871426 | LLGo · full LTO | 695629 | -75.8% |
| `glob` | 2305059 | LLGo · no LTO | 585171 | -74.6% |
| `glob` | 2305059 | LLGo · full LTO | 434377 | -81.2% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1518111 | -54.5% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1342059 | -59.8% |
| `llimport` | 8440671 | LLGo · no LTO | 5532589 | -34.5% |
| `llimport` | 8440671 | LLGo · full LTO | 5115069 | -39.4% |
| `path-report` | 2428068 | LLGo · no LTO | 680759 | -72.0% |
| `path-report` | 2428068 | LLGo · full LTO | 527687 | -78.3% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 1025966 | -63.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 852805 | -69.7% |
| `word-count` | 2300998 | LLGo · no LTO | 680296 | -70.4% |
| `word-count` | 2300998 | LLGo · full LTO | 526850 | -77.1% |
| `gcd` | 1799468 | LLGo · no LTO | 177393 | -90.1% |
| `gcd` | 1799468 | LLGo · full LTO | 42713 | -97.6% |
| `prime-count` | 1799623 | LLGo · no LTO | 177476 | -90.1% |
| `prime-count` | 1799623 | LLGo · full LTO | 77971 | -95.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.415x | 12 |
| LLGo · full LTO | 2.998x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 624887 | +262.7% |
| `base64` | 172302 | LLGo · full LTO | 472837 | +174.4% |
| `checksum` | 169609 | LLGo · no LTO | 612700 | +261.2% |
| `checksum` | 169609 | LLGo · full LTO | 461418 | +172.0% |
| `conv-wasi` | 165385 | LLGo · no LTO | 921869 | +457.4% |
| `conv-wasi` | 165385 | LLGo · full LTO | 762329 | +360.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 559243 | +294.2% |
| `fibonacci` | 141855 | LLGo · full LTO | 407421 | +187.2% |
| `grep` | 155984 | LLGo · no LTO | 860898 | +451.9% |
| `grep` | 155984 | LLGo · full LTO | 695629 | +346.0% |
| `glob` | 136553 | LLGo · no LTO | 585171 | +328.5% |
| `glob` | 136553 | LLGo · full LTO | 434377 | +218.1% |
| `json-wasi` | 525666 | LLGo · no LTO | 1518111 | +188.8% |
| `json-wasi` | 525666 | LLGo · full LTO | 1342059 | +155.3% |
| `llimport` | — | LLGo · no LTO | 5532589 | — |
| `llimport` | — | LLGo · full LTO | 5115069 | — |
| `path-report` | 194133 | LLGo · no LTO | 680759 | +250.7% |
| `path-report` | 194133 | LLGo · full LTO | 527687 | +171.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | 1025966 | +191.5% |
| `sha-wasi` | 351971 | LLGo · full LTO | 852805 | +142.3% |
| `word-count` | 164053 | LLGo · no LTO | 680296 | +314.7% |
| `word-count` | 164053 | LLGo · full LTO | 526850 | +221.1% |
| `gcd` | 21732 | LLGo · no LTO | 177393 | +716.3% |
| `gcd` | 21732 | LLGo · full LTO | 42713 | +96.5% |
| `prime-count` | 21997 | LLGo · no LTO | 177476 | +706.8% |
| `prime-count` | 21997 | LLGo · full LTO | 77971 | +254.5% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.162x | 13 |
| LLGo · full LTO | 0.117x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 517700 | -77.3% |
| `base64` | 2275731 | LLGo · full LTO | 374672 | -83.5% |
| `checksum` | 2264417 | LLGo · no LTO | 505214 | -77.7% |
| `checksum` | 2264417 | LLGo · full LTO | 362804 | -84.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 808882 | -69.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 659260 | -74.7% |
| `fibonacci` | 2230899 | LLGo · no LTO | 462532 | -79.3% |
| `fibonacci` | 2230899 | LLGo · full LTO | 317425 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 762190 | -73.2% |
| `grep` | 2848917 | LLGo · full LTO | 603042 | -78.8% |
| `glob` | 2257634 | LLGo · no LTO | 481315 | -78.7% |
| `glob` | 2257634 | LLGo · full LTO | 339706 | -85.0% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1424664 | -57.0% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1258214 | -62.0% |
| `llimport` | 8423078 | LLGo · no LTO | 5419153 | -35.7% |
| `llimport` | 8423078 | LLGo · full LTO | 4988122 | -40.8% |
| `path-report` | 2381190 | LLGo · no LTO | 576848 | -75.8% |
| `path-report` | 2381190 | LLGo · full LTO | 433618 | -81.8% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 913984 | -67.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 750464 | -73.0% |
| `word-count` | 2253620 | LLGo · no LTO | 576437 | -74.4% |
| `word-count` | 2253620 | LLGo · full LTO | 429414 | -80.9% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 191029 | -92.6% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 51565 | -98.0% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.994x | 12 |
| LLGo · full LTO | 2.113x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 517700 | +435.0% |
| `base64` | 96760 | LLGo · full LTO | 374672 | +287.2% |
| `checksum` | 92685 | LLGo · no LTO | 505214 | +445.1% |
| `checksum` | 92685 | LLGo · full LTO | 362804 | +291.4% |
| `conv-wasi` | 201149 | LLGo · no LTO | 808882 | +302.1% |
| `conv-wasi` | 201149 | LLGo · full LTO | 659260 | +227.7% |
| `fibonacci` | 62386 | LLGo · no LTO | 462532 | +641.4% |
| `fibonacci` | 62386 | LLGo · full LTO | 317425 | +408.8% |
| `grep` | 303772 | LLGo · no LTO | 762190 | +150.9% |
| `grep` | 303772 | LLGo · full LTO | 603042 | +98.5% |
| `glob` | 93153 | LLGo · no LTO | 481315 | +416.7% |
| `glob` | 93153 | LLGo · full LTO | 339706 | +264.7% |
| `json-wasi` | 493590 | LLGo · no LTO | 1424664 | +188.6% |
| `json-wasi` | 493590 | LLGo · full LTO | 1258214 | +154.9% |
| `llimport` | — | LLGo · no LTO | 5419153 | — |
| `llimport` | — | LLGo · full LTO | 4988122 | — |
| `path-report` | 116889 | LLGo · no LTO | 576848 | +393.5% |
| `path-report` | 116889 | LLGo · full LTO | 433618 | +271.0% |
| `sha-wasi` | 287449 | LLGo · no LTO | 913984 | +218.0% |
| `sha-wasi` | 287449 | LLGo · full LTO | 750464 | +161.1% |
| `word-count` | 86834 | LLGo · no LTO | 576437 | +563.8% |
| `word-count` | 86834 | LLGo · full LTO | 429414 | +394.5% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `fmtprintf` | 76584 | LLGo · no LTO | 191029 | +149.4% |
| `fmtprintf` | 76584 | LLGo · full LTO | 51565 | -32.7% |
