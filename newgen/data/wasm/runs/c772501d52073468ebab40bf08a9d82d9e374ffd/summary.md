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
| LLGo · no LTO | 0.083x | 13 |
| LLGo · full LTO | 0.067x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 425139 | -81.3% |
| `base64` | 2275731 | LLGo · full LTO | 333813 | -85.3% |
| `checksum` | 2264417 | LLGo · no LTO | 423943 | -81.3% |
| `checksum` | 2264417 | LLGo · full LTO | 333241 | -85.3% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 556856 | -78.6% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 451204 | -82.7% |
| `fibonacci` | 2230899 | LLGo · no LTO | 387833 | -82.6% |
| `fibonacci` | 2230899 | LLGo · full LTO | 298804 | -86.6% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 405246 | -82.0% |
| `glob` | 2257634 | LLGo · full LTO | 316240 | -86.0% |
| `grep` | 2848917 | LLGo · no LTO | 669150 | -76.5% |
| `grep` | 2848917 | LLGo · full LTO | 566056 | -80.1% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1104666 | -66.7% |
| `json-wasi` | 3314587 | LLGo · full LTO | 975972 | -70.6% |
| `llimport` | 8423078 | LLGo · no LTO | 4623662 | -45.1% |
| `llimport` | 8423078 | LLGo · full LTO | 4267093 | -49.3% |
| `path-report` | 2381190 | LLGo · no LTO | 495298 | -79.2% |
| `path-report` | 2381190 | LLGo · full LTO | 404527 | -83.0% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 638125 | -77.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 514585 | -81.5% |
| `word-count` | 2253620 | LLGo · no LTO | 503921 | -77.6% |
| `word-count` | 2253620 | LLGo · full LTO | 410138 | -81.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.473x | 12 |
| LLGo · full LTO | 1.182x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 425139 | +339.4% |
| `base64` | 96760 | LLGo · full LTO | 333813 | +245.0% |
| `checksum` | 92685 | LLGo · no LTO | 423943 | +357.4% |
| `checksum` | 92685 | LLGo · full LTO | 333241 | +259.5% |
| `conv-wasi` | 201149 | LLGo · no LTO | 556856 | +176.8% |
| `conv-wasi` | 201149 | LLGo · full LTO | 451204 | +124.3% |
| `fibonacci` | 62386 | LLGo · no LTO | 387833 | +521.7% |
| `fibonacci` | 62386 | LLGo · full LTO | 298804 | +379.0% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 405246 | +335.0% |
| `glob` | 93153 | LLGo · full LTO | 316240 | +239.5% |
| `grep` | 303772 | LLGo · no LTO | 669150 | +120.3% |
| `grep` | 303772 | LLGo · full LTO | 566056 | +86.3% |
| `json-wasi` | 493590 | LLGo · no LTO | 1104666 | +123.8% |
| `json-wasi` | 493590 | LLGo · full LTO | 975972 | +97.7% |
| `llimport` | — | LLGo · no LTO | 4623662 | — |
| `llimport` | — | LLGo · full LTO | 4267093 | — |
| `path-report` | 116889 | LLGo · no LTO | 495298 | +323.7% |
| `path-report` | 116889 | LLGo · full LTO | 404527 | +246.1% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 638125 | +122.0% |
| `sha-wasi` | 287449 | LLGo · full LTO | 514585 | +79.0% |
| `word-count` | 86834 | LLGo · no LTO | 503921 | +480.3% |
| `word-count` | 86834 | LLGo · full LTO | 410138 | +372.3% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.242x | 14 |
| LLGo · full LTO | 0.198x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 536075 | -76.9% |
| `base64` | 2322402 | LLGo · full LTO | 431556 | -81.4% |
| `checksum` | 2311672 | LLGo · no LTO | 534925 | -76.9% |
| `checksum` | 2311672 | LLGo · full LTO | 431122 | -81.4% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 668365 | -74.7% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 549336 | -79.2% |
| `fibonacci` | 2274375 | LLGo · no LTO | 494280 | -78.3% |
| `fibonacci` | 2274375 | LLGo · full LTO | 393534 | -82.7% |
| `gcd` | 1799468 | LLGo · no LTO | 122966 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 82003 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 516505 | -77.6% |
| `glob` | 2305059 | LLGo · full LTO | 413962 | -82.0% |
| `grep` | 2871426 | LLGo · no LTO | 776780 | -72.9% |
| `grep` | 2871426 | LLGo · full LTO | 661993 | -76.9% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1219464 | -63.5% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1077475 | -67.7% |
| `llimport` | 8440671 | LLGo · no LTO | 4735829 | -43.9% |
| `llimport` | 8440671 | LLGo · full LTO | 4388482 | -48.0% |
| `path-report` | 2428068 | LLGo · no LTO | 606647 | -75.0% |
| `path-report` | 2428068 | LLGo · full LTO | 501589 | -79.3% |
| `prime-count` | 1799623 | LLGo · no LTO | 123050 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82085 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 749525 | -73.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 613121 | -78.2% |
| `tsgo` | 50367588 | LLGo · no LTO | 39950760 | -20.7% |
| `tsgo` | 50367588 | LLGo · full LTO | 38993874 | -22.6% |
| `word-count` | 2300998 | LLGo · no LTO | 615197 | -73.3% |
| `word-count` | 2300998 | LLGo · full LTO | 509418 | -77.9% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.602x | 12 |
| LLGo · full LTO | 2.864x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 536075 | +211.1% |
| `base64` | 172302 | LLGo · full LTO | 431556 | +150.5% |
| `checksum` | 169609 | LLGo · no LTO | 534925 | +215.4% |
| `checksum` | 169609 | LLGo · full LTO | 431122 | +154.2% |
| `conv-wasi` | 165385 | LLGo · no LTO | 668365 | +304.1% |
| `conv-wasi` | 165385 | LLGo · full LTO | 549336 | +232.2% |
| `fibonacci` | 141855 | LLGo · no LTO | 494280 | +248.4% |
| `fibonacci` | 141855 | LLGo · full LTO | 393534 | +177.4% |
| `gcd` | 21732 | LLGo · no LTO | 122966 | +465.8% |
| `gcd` | 21732 | LLGo · full LTO | 82003 | +277.3% |
| `glob` | 136553 | LLGo · no LTO | 516505 | +278.2% |
| `glob` | 136553 | LLGo · full LTO | 413962 | +203.2% |
| `grep` | 155984 | LLGo · no LTO | 776780 | +398.0% |
| `grep` | 155984 | LLGo · full LTO | 661993 | +324.4% |
| `json-wasi` | 525666 | LLGo · no LTO | 1219464 | +132.0% |
| `json-wasi` | 525666 | LLGo · full LTO | 1077475 | +105.0% |
| `llimport` | — | LLGo · no LTO | 4735829 | — |
| `llimport` | — | LLGo · full LTO | 4388482 | — |
| `path-report` | 194133 | LLGo · no LTO | 606647 | +212.5% |
| `path-report` | 194133 | LLGo · full LTO | 501589 | +158.4% |
| `prime-count` | 21997 | LLGo · no LTO | 123050 | +459.4% |
| `prime-count` | 21997 | LLGo · full LTO | 82085 | +273.2% |
| `sha-wasi` | 351971 | LLGo · no LTO | 749525 | +113.0% |
| `sha-wasi` | 351971 | LLGo · full LTO | 613121 | +74.2% |
| `tsgo` | — | LLGo · no LTO | 39950760 | — |
| `tsgo` | — | LLGo · full LTO | 38993874 | — |
| `word-count` | 164053 | LLGo · no LTO | 615197 | +275.0% |
| `word-count` | 164053 | LLGo · full LTO | 509418 | +210.5% |
