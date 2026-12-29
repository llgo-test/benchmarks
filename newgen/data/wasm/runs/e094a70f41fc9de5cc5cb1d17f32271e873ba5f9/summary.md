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
| LLGo · no LTO | 0.162x | 13 |
| LLGo · full LTO | 0.121x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 514893 | -77.4% |
| `base64` | 2275731 | LLGo · full LTO | 394457 | -82.7% |
| `checksum` | 2264417 | LLGo · no LTO | 502578 | -77.8% |
| `checksum` | 2264417 | LLGo · full LTO | 382694 | -83.1% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 812105 | -68.9% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 668711 | -74.4% |
| `fibonacci` | 2230899 | LLGo · no LTO | 466053 | -79.1% |
| `fibonacci` | 2230899 | LLGo · full LTO | 343386 | -84.6% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 191997 | -92.5% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 51916 | -98.0% |
| `glob` | 2257634 | LLGo · no LTO | 483881 | -78.6% |
| `glob` | 2257634 | LLGo · full LTO | 364803 | -83.8% |
| `grep` | 2848917 | LLGo · no LTO | 764899 | -73.2% |
| `grep` | 2848917 | LLGo · full LTO | 628117 | -78.0% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1426798 | -57.0% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1266801 | -61.8% |
| `llimport` | 8423078 | LLGo · no LTO | 5408262 | -35.8% |
| `llimport` | 8423078 | LLGo · full LTO | 4986804 | -40.8% |
| `path-report` | 2381190 | LLGo · no LTO | 579484 | -75.7% |
| `path-report` | 2381190 | LLGo · full LTO | 458727 | -80.7% |
| `println` | 1813244 | LLGo · no LTO | 1239 | -99.932% |
| `println` | 1813244 | LLGo · full LTO | 1065 | -99.941% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 917252 | -67.0% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 759997 | -72.7% |
| `word-count` | 2253620 | LLGo · no LTO | 579174 | -74.3% |
| `word-count` | 2253620 | LLGo · full LTO | 454655 | -79.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.001x | 12 |
| LLGo · full LTO | 2.194x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 514893 | +432.1% |
| `base64` | 96760 | LLGo · full LTO | 394457 | +307.7% |
| `checksum` | 92685 | LLGo · no LTO | 502578 | +442.2% |
| `checksum` | 92685 | LLGo · full LTO | 382694 | +312.9% |
| `conv-wasi` | 201149 | LLGo · no LTO | 812105 | +303.7% |
| `conv-wasi` | 201149 | LLGo · full LTO | 668711 | +232.4% |
| `fibonacci` | 62386 | LLGo · no LTO | 466053 | +647.0% |
| `fibonacci` | 62386 | LLGo · full LTO | 343386 | +450.4% |
| `fmtprintf` | 76584 | LLGo · no LTO | 191997 | +150.7% |
| `fmtprintf` | 76584 | LLGo · full LTO | 51916 | -32.2% |
| `glob` | 93153 | LLGo · no LTO | 483881 | +419.4% |
| `glob` | 93153 | LLGo · full LTO | 364803 | +291.6% |
| `grep` | 303772 | LLGo · no LTO | 764899 | +151.8% |
| `grep` | 303772 | LLGo · full LTO | 628117 | +106.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1426798 | +189.1% |
| `json-wasi` | 493590 | LLGo · full LTO | 1266801 | +156.7% |
| `llimport` | — | LLGo · no LTO | 5408262 | — |
| `llimport` | — | LLGo · full LTO | 4986804 | — |
| `path-report` | 116889 | LLGo · no LTO | 579484 | +395.8% |
| `path-report` | 116889 | LLGo · full LTO | 458727 | +292.4% |
| `println` | 20178 | LLGo · no LTO | 1239 | -93.9% |
| `println` | 20178 | LLGo · full LTO | 1065 | -94.7% |
| `sha-wasi` | 287449 | LLGo · no LTO | 917252 | +219.1% |
| `sha-wasi` | 287449 | LLGo · full LTO | 759997 | +164.4% |
| `word-count` | 86834 | LLGo · no LTO | 579174 | +567.0% |
| `word-count` | 86834 | LLGo · full LTO | 454655 | +423.6% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.303x | 14 |
| LLGo · full LTO | 0.233x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 638610 | -72.5% |
| `base64` | 2322402 | LLGo · full LTO | 505811 | -78.2% |
| `checksum` | 2311672 | LLGo · no LTO | 626512 | -72.9% |
| `checksum` | 2311672 | LLGo · full LTO | 494411 | -78.6% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 944603 | -64.2% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 788197 | -70.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 581171 | -74.4% |
| `fibonacci` | 2274375 | LLGo · full LTO | 448457 | -80.3% |
| `gcd` | 1799468 | LLGo · no LTO | 193975 | -89.2% |
| `gcd` | 1799468 | LLGo · full LTO | 92114 | -94.9% |
| `glob` | 2305059 | LLGo · no LTO | 606084 | -73.7% |
| `glob` | 2305059 | LLGo · full LTO | 474430 | -79.4% |
| `grep` | 2871426 | LLGo · no LTO | 882164 | -69.3% |
| `grep` | 2871426 | LLGo · full LTO | 736276 | -74.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1537816 | -53.9% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1365421 | -59.1% |
| `llimport` | 8440671 | LLGo · no LTO | 5540667 | -34.4% |
| `llimport` | 8440671 | LLGo · full LTO | 5132594 | -39.2% |
| `path-report` | 2428068 | LLGo · no LTO | 701741 | -71.1% |
| `path-report` | 2428068 | LLGo · full LTO | 567760 | -76.6% |
| `prime-count` | 1799623 | LLGo · no LTO | 194058 | -89.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 92197 | -94.9% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 1048800 | -62.7% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 879102 | -68.7% |
| `tsgo` | 50367588 | LLGo · no LTO | 43054744 | -14.5% |
| `tsgo` | 50367588 | LLGo · full LTO | 42132836 | -16.3% |
| `word-count` | 2300998 | LLGo · no LTO | 701375 | -69.5% |
| `word-count` | 2300998 | LLGo · full LTO | 567071 | -75.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.581x | 12 |
| LLGo · full LTO | 3.409x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 638610 | +270.6% |
| `base64` | 172302 | LLGo · full LTO | 505811 | +193.6% |
| `checksum` | 169609 | LLGo · no LTO | 626512 | +269.4% |
| `checksum` | 169609 | LLGo · full LTO | 494411 | +191.5% |
| `conv-wasi` | 165385 | LLGo · no LTO | 944603 | +471.2% |
| `conv-wasi` | 165385 | LLGo · full LTO | 788197 | +376.6% |
| `fibonacci` | 141855 | LLGo · no LTO | 581171 | +309.7% |
| `fibonacci` | 141855 | LLGo · full LTO | 448457 | +216.1% |
| `gcd` | 21732 | LLGo · no LTO | 193975 | +792.6% |
| `gcd` | 21732 | LLGo · full LTO | 92114 | +323.9% |
| `glob` | 136553 | LLGo · no LTO | 606084 | +343.8% |
| `glob` | 136553 | LLGo · full LTO | 474430 | +247.4% |
| `grep` | 155984 | LLGo · no LTO | 882164 | +465.5% |
| `grep` | 155984 | LLGo · full LTO | 736276 | +372.0% |
| `json-wasi` | 525666 | LLGo · no LTO | 1537816 | +192.5% |
| `json-wasi` | 525666 | LLGo · full LTO | 1365421 | +159.8% |
| `llimport` | — | LLGo · no LTO | 5540667 | — |
| `llimport` | — | LLGo · full LTO | 5132594 | — |
| `path-report` | 194133 | LLGo · no LTO | 701741 | +261.5% |
| `path-report` | 194133 | LLGo · full LTO | 567760 | +192.5% |
| `prime-count` | 21997 | LLGo · no LTO | 194058 | +782.2% |
| `prime-count` | 21997 | LLGo · full LTO | 92197 | +319.1% |
| `sha-wasi` | 351971 | LLGo · no LTO | 1048800 | +198.0% |
| `sha-wasi` | 351971 | LLGo · full LTO | 879102 | +149.8% |
| `tsgo` | — | LLGo · no LTO | 43054744 | — |
| `tsgo` | — | LLGo · full LTO | 42132836 | — |
| `word-count` | 164053 | LLGo · no LTO | 701375 | +327.5% |
| `word-count` | 164053 | LLGo · full LTO | 567071 | +245.7% |
