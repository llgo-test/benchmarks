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
| LLGo · no LTO | 0.240x | 14 |
| LLGo · full LTO | 0.196x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 533578 | -77.0% |
| `base64` | 2322402 | LLGo · full LTO | 430010 | -81.5% |
| `checksum` | 2311672 | LLGo · no LTO | 531592 | -77.0% |
| `checksum` | 2311672 | LLGo · full LTO | 428542 | -81.5% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 653391 | -75.2% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 535400 | -79.7% |
| `fibonacci` | 2274375 | LLGo · no LTO | 492632 | -78.3% |
| `fibonacci` | 2274375 | LLGo · full LTO | 392194 | -82.8% |
| `gcd` | 1799468 | LLGo · no LTO | 122966 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 82003 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 514332 | -77.7% |
| `glob` | 2305059 | LLGo · full LTO | 412559 | -82.1% |
| `grep` | 2871426 | LLGo · no LTO | 773992 | -73.0% |
| `grep` | 2871426 | LLGo · full LTO | 660072 | -77.0% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1201880 | -64.0% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1060988 | -68.2% |
| `llimport` | 8440671 | LLGo · no LTO | 4621974 | -45.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4282920 | -49.3% |
| `path-report` | 2428068 | LLGo · no LTO | 604416 | -75.1% |
| `path-report` | 2428068 | LLGo · full LTO | 499859 | -79.4% |
| `prime-count` | 1799623 | LLGo · no LTO | 123050 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82085 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 733067 | -73.9% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 599937 | -78.7% |
| `tsgo` | 50367588 | LLGo · no LTO | 39730688 | -21.1% |
| `tsgo` | 50367588 | LLGo · full LTO | 38762361 | -23.0% |
| `word-count` | 2300998 | LLGo · no LTO | 612743 | -73.4% |
| `word-count` | 2300998 | LLGo · full LTO | 507907 | -77.9% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.575x | 12 |
| LLGo · full LTO | 2.843x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 533578 | +209.7% |
| `base64` | 172302 | LLGo · full LTO | 430010 | +149.6% |
| `checksum` | 169609 | LLGo · no LTO | 531592 | +213.4% |
| `checksum` | 169609 | LLGo · full LTO | 428542 | +152.7% |
| `conv-wasi` | 165385 | LLGo · no LTO | 653391 | +295.1% |
| `conv-wasi` | 165385 | LLGo · full LTO | 535400 | +223.7% |
| `fibonacci` | 141855 | LLGo · no LTO | 492632 | +247.3% |
| `fibonacci` | 141855 | LLGo · full LTO | 392194 | +176.5% |
| `gcd` | 21732 | LLGo · no LTO | 122966 | +465.8% |
| `gcd` | 21732 | LLGo · full LTO | 82003 | +277.3% |
| `glob` | 136553 | LLGo · no LTO | 514332 | +276.7% |
| `glob` | 136553 | LLGo · full LTO | 412559 | +202.1% |
| `grep` | 155984 | LLGo · no LTO | 773992 | +396.2% |
| `grep` | 155984 | LLGo · full LTO | 660072 | +323.2% |
| `json-wasi` | 525666 | LLGo · no LTO | 1201880 | +128.6% |
| `json-wasi` | 525666 | LLGo · full LTO | 1060988 | +101.8% |
| `llimport` | — | LLGo · no LTO | 4621974 | — |
| `llimport` | — | LLGo · full LTO | 4282920 | — |
| `path-report` | 194133 | LLGo · no LTO | 604416 | +211.3% |
| `path-report` | 194133 | LLGo · full LTO | 499859 | +157.5% |
| `prime-count` | 21997 | LLGo · no LTO | 123050 | +459.4% |
| `prime-count` | 21997 | LLGo · full LTO | 82085 | +273.2% |
| `sha-wasi` | 351971 | LLGo · no LTO | 733067 | +108.3% |
| `sha-wasi` | 351971 | LLGo · full LTO | 599937 | +70.5% |
| `tsgo` | — | LLGo · no LTO | 39730688 | — |
| `tsgo` | — | LLGo · full LTO | 38762361 | — |
| `word-count` | 164053 | LLGo · no LTO | 612743 | +273.5% |
| `word-count` | 164053 | LLGo · full LTO | 507907 | +209.6% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.082x | 13 |
| LLGo · full LTO | 0.067x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 423069 | -81.4% |
| `base64` | 2275731 | LLGo · full LTO | 332415 | -85.4% |
| `checksum` | 2264417 | LLGo · no LTO | 421038 | -81.4% |
| `checksum` | 2264417 | LLGo · full LTO | 330808 | -85.4% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 542307 | -79.2% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 437401 | -83.2% |
| `fibonacci` | 2230899 | LLGo · no LTO | 386354 | -82.7% |
| `fibonacci` | 2230899 | LLGo · full LTO | 297612 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 403499 | -82.1% |
| `glob` | 2257634 | LLGo · full LTO | 314985 | -86.0% |
| `grep` | 2848917 | LLGo · no LTO | 666829 | -76.6% |
| `grep` | 2848917 | LLGo · full LTO | 564325 | -80.2% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1087662 | -67.2% |
| `json-wasi` | 3314587 | LLGo · full LTO | 959752 | -71.0% |
| `llimport` | 8423078 | LLGo · no LTO | 4510744 | -46.4% |
| `llimport` | 8423078 | LLGo · full LTO | 4162429 | -50.6% |
| `path-report` | 2381190 | LLGo · no LTO | 493493 | -79.3% |
| `path-report` | 2381190 | LLGo · full LTO | 402945 | -83.1% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 622092 | -77.6% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 501531 | -82.0% |
| `word-count` | 2253620 | LLGo · no LTO | 501893 | -77.7% |
| `word-count` | 2253620 | LLGo · full LTO | 408775 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.461x | 12 |
| LLGo · full LTO | 1.172x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 423069 | +337.2% |
| `base64` | 96760 | LLGo · full LTO | 332415 | +243.5% |
| `checksum` | 92685 | LLGo · no LTO | 421038 | +354.3% |
| `checksum` | 92685 | LLGo · full LTO | 330808 | +256.9% |
| `conv-wasi` | 201149 | LLGo · no LTO | 542307 | +169.6% |
| `conv-wasi` | 201149 | LLGo · full LTO | 437401 | +117.5% |
| `fibonacci` | 62386 | LLGo · no LTO | 386354 | +519.3% |
| `fibonacci` | 62386 | LLGo · full LTO | 297612 | +377.0% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 403499 | +333.2% |
| `glob` | 93153 | LLGo · full LTO | 314985 | +238.1% |
| `grep` | 303772 | LLGo · no LTO | 666829 | +119.5% |
| `grep` | 303772 | LLGo · full LTO | 564325 | +85.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1087662 | +120.4% |
| `json-wasi` | 493590 | LLGo · full LTO | 959752 | +94.4% |
| `llimport` | — | LLGo · no LTO | 4510744 | — |
| `llimport` | — | LLGo · full LTO | 4162429 | — |
| `path-report` | 116889 | LLGo · no LTO | 493493 | +322.2% |
| `path-report` | 116889 | LLGo · full LTO | 402945 | +244.7% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 622092 | +116.4% |
| `sha-wasi` | 287449 | LLGo · full LTO | 501531 | +74.5% |
| `word-count` | 86834 | LLGo · no LTO | 501893 | +478.0% |
| `word-count` | 86834 | LLGo · full LTO | 408775 | +370.8% |
