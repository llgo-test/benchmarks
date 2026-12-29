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
| LLGo · no LTO | 0.280x | 13 |
| LLGo · full LTO | 0.212x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 647175 | -72.1% |
| `base64` | 2322402 | LLGo · full LTO | 514247 | -77.9% |
| `checksum` | 2311672 | LLGo · no LTO | 634694 | -72.5% |
| `checksum` | 2311672 | LLGo · full LTO | 502468 | -78.3% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 946181 | -64.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 789666 | -70.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 581901 | -74.4% |
| `fibonacci` | 2274375 | LLGo · full LTO | 449082 | -80.3% |
| `grep` | 2871426 | LLGo · no LTO | 883306 | -69.2% |
| `grep` | 2871426 | LLGo · full LTO | 737313 | -74.3% |
| `glob` | 2305059 | LLGo · no LTO | 607396 | -73.6% |
| `glob` | 2305059 | LLGo · full LTO | 475637 | -79.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1541953 | -53.8% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1369350 | -59.0% |
| `llimport` | 8440671 | LLGo · no LTO | 5555251 | -34.2% |
| `llimport` | 8440671 | LLGo · full LTO | 5146690 | -39.0% |
| `path-report` | 2428068 | LLGo · no LTO | 703053 | -71.0% |
| `path-report` | 2428068 | LLGo · full LTO | 568967 | -76.6% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 1050378 | -62.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 880571 | -68.7% |
| `word-count` | 2300998 | LLGo · no LTO | 702517 | -69.5% |
| `word-count` | 2300998 | LLGo · full LTO | 568108 | -75.3% |
| `gcd` | 1799468 | LLGo · no LTO | 193975 | -89.2% |
| `gcd` | 1799468 | LLGo · full LTO | 92114 | -94.9% |
| `prime-count` | 1799623 | LLGo · no LTO | 194058 | -89.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 92197 | -94.9% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.596x | 12 |
| LLGo · full LTO | 3.423x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 647175 | +275.6% |
| `base64` | 172302 | LLGo · full LTO | 514247 | +198.5% |
| `checksum` | 169609 | LLGo · no LTO | 634694 | +274.2% |
| `checksum` | 169609 | LLGo · full LTO | 502468 | +196.3% |
| `conv-wasi` | 165385 | LLGo · no LTO | 946181 | +472.1% |
| `conv-wasi` | 165385 | LLGo · full LTO | 789666 | +377.5% |
| `fibonacci` | 141855 | LLGo · no LTO | 581901 | +310.2% |
| `fibonacci` | 141855 | LLGo · full LTO | 449082 | +216.6% |
| `grep` | 155984 | LLGo · no LTO | 883306 | +466.3% |
| `grep` | 155984 | LLGo · full LTO | 737313 | +372.7% |
| `glob` | 136553 | LLGo · no LTO | 607396 | +344.8% |
| `glob` | 136553 | LLGo · full LTO | 475637 | +248.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 1541953 | +193.3% |
| `json-wasi` | 525666 | LLGo · full LTO | 1369350 | +160.5% |
| `llimport` | — | LLGo · no LTO | 5555251 | — |
| `llimport` | — | LLGo · full LTO | 5146690 | — |
| `path-report` | 194133 | LLGo · no LTO | 703053 | +262.2% |
| `path-report` | 194133 | LLGo · full LTO | 568967 | +193.1% |
| `sha-wasi` | 351971 | LLGo · no LTO | 1050378 | +198.4% |
| `sha-wasi` | 351971 | LLGo · full LTO | 880571 | +150.2% |
| `word-count` | 164053 | LLGo · no LTO | 702517 | +328.2% |
| `word-count` | 164053 | LLGo · full LTO | 568108 | +246.3% |
| `gcd` | 21732 | LLGo · no LTO | 193975 | +792.6% |
| `gcd` | 21732 | LLGo · full LTO | 92114 | +323.9% |
| `prime-count` | 21997 | LLGo · no LTO | 194058 | +782.2% |
| `prime-count` | 21997 | LLGo · full LTO | 92197 | +319.1% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.163x | 13 |
| LLGo · full LTO | 0.121x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 520844 | -77.1% |
| `base64` | 2275731 | LLGo · full LTO | 400384 | -82.4% |
| `checksum` | 2264417 | LLGo · no LTO | 508146 | -77.6% |
| `checksum` | 2264417 | LLGo · full LTO | 388242 | -82.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 812513 | -68.8% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 669119 | -74.3% |
| `fibonacci` | 2230899 | LLGo · no LTO | 466199 | -79.1% |
| `fibonacci` | 2230899 | LLGo · full LTO | 343532 | -84.6% |
| `grep` | 2848917 | LLGo · no LTO | 765307 | -73.1% |
| `grep` | 2848917 | LLGo · full LTO | 628525 | -77.9% |
| `glob` | 2257634 | LLGo · no LTO | 484459 | -78.5% |
| `glob` | 2257634 | LLGo · full LTO | 365381 | -83.8% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1427511 | -56.9% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1267412 | -61.8% |
| `llimport` | 8423078 | LLGo · no LTO | 5421644 | -35.6% |
| `llimport` | 8423078 | LLGo · full LTO | 4999705 | -40.6% |
| `path-report` | 2381190 | LLGo · no LTO | 580062 | -75.6% |
| `path-report` | 2381190 | LLGo · full LTO | 459305 | -80.7% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 917660 | -67.0% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 760405 | -72.7% |
| `word-count` | 2253620 | LLGo · no LTO | 579582 | -74.3% |
| `word-count` | 2253620 | LLGo · full LTO | 455063 | -79.8% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 191997 | -92.5% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 51916 | -98.0% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.008x | 12 |
| LLGo · full LTO | 2.201x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 520844 | +438.3% |
| `base64` | 96760 | LLGo · full LTO | 400384 | +313.8% |
| `checksum` | 92685 | LLGo · no LTO | 508146 | +448.3% |
| `checksum` | 92685 | LLGo · full LTO | 388242 | +318.9% |
| `conv-wasi` | 201149 | LLGo · no LTO | 812513 | +303.9% |
| `conv-wasi` | 201149 | LLGo · full LTO | 669119 | +232.6% |
| `fibonacci` | 62386 | LLGo · no LTO | 466199 | +647.3% |
| `fibonacci` | 62386 | LLGo · full LTO | 343532 | +450.7% |
| `grep` | 303772 | LLGo · no LTO | 765307 | +151.9% |
| `grep` | 303772 | LLGo · full LTO | 628525 | +106.9% |
| `glob` | 93153 | LLGo · no LTO | 484459 | +420.1% |
| `glob` | 93153 | LLGo · full LTO | 365381 | +292.2% |
| `json-wasi` | 493590 | LLGo · no LTO | 1427511 | +189.2% |
| `json-wasi` | 493590 | LLGo · full LTO | 1267412 | +156.8% |
| `llimport` | — | LLGo · no LTO | 5421644 | — |
| `llimport` | — | LLGo · full LTO | 4999705 | — |
| `path-report` | 116889 | LLGo · no LTO | 580062 | +396.3% |
| `path-report` | 116889 | LLGo · full LTO | 459305 | +292.9% |
| `sha-wasi` | 287449 | LLGo · no LTO | 917660 | +219.2% |
| `sha-wasi` | 287449 | LLGo · full LTO | 760405 | +164.5% |
| `word-count` | 86834 | LLGo · no LTO | 579582 | +567.5% |
| `word-count` | 86834 | LLGo · full LTO | 455063 | +424.1% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `fmtprintf` | 76584 | LLGo · no LTO | 191997 | +150.7% |
| `fmtprintf` | 76584 | LLGo · full LTO | 51916 | -32.2% |
