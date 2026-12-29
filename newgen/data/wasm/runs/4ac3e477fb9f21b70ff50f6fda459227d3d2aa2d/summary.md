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
| `base64` | 2322402 | LLGo · no LTO | 625022 | -73.1% |
| `base64` | 2322402 | LLGo · full LTO | 472964 | -79.6% |
| `checksum` | 2311672 | LLGo · no LTO | 612835 | -73.5% |
| `checksum` | 2311672 | LLGo · full LTO | 461545 | -80.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 922004 | -65.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 762456 | -71.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 559378 | -75.4% |
| `fibonacci` | 2274375 | LLGo · full LTO | 407548 | -82.1% |
| `grep` | 2871426 | LLGo · no LTO | 861033 | -70.0% |
| `grep` | 2871426 | LLGo · full LTO | 695756 | -75.8% |
| `glob` | 2305059 | LLGo · no LTO | 585306 | -74.6% |
| `glob` | 2305059 | LLGo · full LTO | 434504 | -81.1% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1518246 | -54.5% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1342186 | -59.8% |
| `llimport` | 8440671 | LLGo · no LTO | 5532369 | -34.5% |
| `llimport` | 8440671 | LLGo · full LTO | 5114848 | -39.4% |
| `path-report` | 2428068 | LLGo · no LTO | 680894 | -72.0% |
| `path-report` | 2428068 | LLGo · full LTO | 527814 | -78.3% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 1026101 | -63.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 852932 | -69.7% |
| `word-count` | 2300998 | LLGo · no LTO | 680431 | -70.4% |
| `word-count` | 2300998 | LLGo · full LTO | 526977 | -77.1% |
| `gcd` | 1799468 | LLGo · no LTO | 177397 | -90.1% |
| `gcd` | 1799468 | LLGo · full LTO | 42713 | -97.6% |
| `prime-count` | 1799623 | LLGo · no LTO | 177480 | -90.1% |
| `prime-count` | 1799623 | LLGo · full LTO | 77971 | -95.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.416x | 12 |
| LLGo · full LTO | 2.999x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 625022 | +262.7% |
| `base64` | 172302 | LLGo · full LTO | 472964 | +174.5% |
| `checksum` | 169609 | LLGo · no LTO | 612835 | +261.3% |
| `checksum` | 169609 | LLGo · full LTO | 461545 | +172.1% |
| `conv-wasi` | 165385 | LLGo · no LTO | 922004 | +457.5% |
| `conv-wasi` | 165385 | LLGo · full LTO | 762456 | +361.0% |
| `fibonacci` | 141855 | LLGo · no LTO | 559378 | +294.3% |
| `fibonacci` | 141855 | LLGo · full LTO | 407548 | +187.3% |
| `grep` | 155984 | LLGo · no LTO | 861033 | +452.0% |
| `grep` | 155984 | LLGo · full LTO | 695756 | +346.0% |
| `glob` | 136553 | LLGo · no LTO | 585306 | +328.6% |
| `glob` | 136553 | LLGo · full LTO | 434504 | +218.2% |
| `json-wasi` | 525666 | LLGo · no LTO | 1518246 | +188.8% |
| `json-wasi` | 525666 | LLGo · full LTO | 1342186 | +155.3% |
| `llimport` | — | LLGo · no LTO | 5532369 | — |
| `llimport` | — | LLGo · full LTO | 5114848 | — |
| `path-report` | 194133 | LLGo · no LTO | 680894 | +250.7% |
| `path-report` | 194133 | LLGo · full LTO | 527814 | +171.9% |
| `sha-wasi` | 351971 | LLGo · no LTO | 1026101 | +191.5% |
| `sha-wasi` | 351971 | LLGo · full LTO | 852932 | +142.3% |
| `word-count` | 164053 | LLGo · no LTO | 680431 | +314.8% |
| `word-count` | 164053 | LLGo · full LTO | 526977 | +221.2% |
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
| `base64` | 2275731 | LLGo · no LTO | 518061 | -77.2% |
| `base64` | 2275731 | LLGo · full LTO | 374934 | -83.5% |
| `checksum` | 2264417 | LLGo · no LTO | 505575 | -77.7% |
| `checksum` | 2264417 | LLGo · full LTO | 363066 | -84.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 809243 | -69.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 659522 | -74.7% |
| `fibonacci` | 2230899 | LLGo · no LTO | 462893 | -79.3% |
| `fibonacci` | 2230899 | LLGo · full LTO | 317687 | -85.8% |
| `grep` | 2848917 | LLGo · no LTO | 762551 | -73.2% |
| `grep` | 2848917 | LLGo · full LTO | 603304 | -78.8% |
| `glob` | 2257634 | LLGo · no LTO | 481676 | -78.7% |
| `glob` | 2257634 | LLGo · full LTO | 339968 | -84.9% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1425025 | -57.0% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1258476 | -62.0% |
| `llimport` | 8423078 | LLGo · no LTO | 5419159 | -35.7% |
| `llimport` | 8423078 | LLGo · full LTO | 4988020 | -40.8% |
| `path-report` | 2381190 | LLGo · no LTO | 577209 | -75.8% |
| `path-report` | 2381190 | LLGo · full LTO | 433880 | -81.8% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 914345 | -67.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 750726 | -73.0% |
| `word-count` | 2253620 | LLGo · no LTO | 576798 | -74.4% |
| `word-count` | 2253620 | LLGo · full LTO | 429676 | -80.9% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 191298 | -92.6% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 51565 | -98.0% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 2.996x | 12 |
| LLGo · full LTO | 2.114x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 518061 | +435.4% |
| `base64` | 96760 | LLGo · full LTO | 374934 | +287.5% |
| `checksum` | 92685 | LLGo · no LTO | 505575 | +445.5% |
| `checksum` | 92685 | LLGo · full LTO | 363066 | +291.7% |
| `conv-wasi` | 201149 | LLGo · no LTO | 809243 | +302.3% |
| `conv-wasi` | 201149 | LLGo · full LTO | 659522 | +227.9% |
| `fibonacci` | 62386 | LLGo · no LTO | 462893 | +642.0% |
| `fibonacci` | 62386 | LLGo · full LTO | 317687 | +409.2% |
| `grep` | 303772 | LLGo · no LTO | 762551 | +151.0% |
| `grep` | 303772 | LLGo · full LTO | 603304 | +98.6% |
| `glob` | 93153 | LLGo · no LTO | 481676 | +417.1% |
| `glob` | 93153 | LLGo · full LTO | 339968 | +265.0% |
| `json-wasi` | 493590 | LLGo · no LTO | 1425025 | +188.7% |
| `json-wasi` | 493590 | LLGo · full LTO | 1258476 | +155.0% |
| `llimport` | — | LLGo · no LTO | 5419159 | — |
| `llimport` | — | LLGo · full LTO | 4988020 | — |
| `path-report` | 116889 | LLGo · no LTO | 577209 | +393.8% |
| `path-report` | 116889 | LLGo · full LTO | 433880 | +271.2% |
| `sha-wasi` | 287449 | LLGo · no LTO | 914345 | +218.1% |
| `sha-wasi` | 287449 | LLGo · full LTO | 750726 | +161.2% |
| `word-count` | 86834 | LLGo · no LTO | 576798 | +564.3% |
| `word-count` | 86834 | LLGo · full LTO | 429676 | +394.8% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `fmtprintf` | 76584 | LLGo · no LTO | 191298 | +149.8% |
| `fmtprintf` | 76584 | LLGo · full LTO | 51565 | -32.7% |
