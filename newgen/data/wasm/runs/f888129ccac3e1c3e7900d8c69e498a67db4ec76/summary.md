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
| LLGo · no LTO | 0.078x | 13 |
| LLGo · full LTO | 0.063x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 408504 | -82.0% |
| `base64` | 2275731 | LLGo · full LTO | 319566 | -86.0% |
| `checksum` | 2264417 | LLGo · no LTO | 406345 | -82.1% |
| `checksum` | 2264417 | LLGo · full LTO | 317983 | -86.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 530008 | -79.7% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 426819 | -83.6% |
| `fibonacci` | 2230899 | LLGo · no LTO | 379230 | -83.0% |
| `fibonacci` | 2230899 | LLGo · full LTO | 291220 | -86.9% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 394358 | -82.5% |
| `glob` | 2257634 | LLGo · full LTO | 307092 | -86.4% |
| `grep` | 2848917 | LLGo · no LTO | 634432 | -77.7% |
| `grep` | 2848917 | LLGo · full LTO | 533809 | -81.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 965699 | -70.9% |
| `json-wasi` | 3314587 | LLGo · full LTO | 841710 | -74.6% |
| `llimport` | 8423078 | LLGo · no LTO | 4264170 | -49.4% |
| `llimport` | 8423078 | LLGo · full LTO | 3934138 | -53.3% |
| `path-report` | 2381190 | LLGo · no LTO | 483687 | -79.7% |
| `path-report` | 2381190 | LLGo · full LTO | 394509 | -83.4% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 607615 | -78.2% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 489874 | -82.4% |
| `word-count` | 2253620 | LLGo · no LTO | 389581 | -82.7% |
| `word-count` | 2253620 | LLGo · full LTO | 297050 | -86.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.390x | 12 |
| LLGo · full LTO | 1.105x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 408504 | +322.2% |
| `base64` | 96760 | LLGo · full LTO | 319566 | +230.3% |
| `checksum` | 92685 | LLGo · no LTO | 406345 | +338.4% |
| `checksum` | 92685 | LLGo · full LTO | 317983 | +243.1% |
| `conv-wasi` | 201149 | LLGo · no LTO | 530008 | +163.5% |
| `conv-wasi` | 201149 | LLGo · full LTO | 426819 | +112.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 379230 | +507.9% |
| `fibonacci` | 62386 | LLGo · full LTO | 291220 | +366.8% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 394358 | +323.3% |
| `glob` | 93153 | LLGo · full LTO | 307092 | +229.7% |
| `grep` | 303772 | LLGo · no LTO | 634432 | +108.9% |
| `grep` | 303772 | LLGo · full LTO | 533809 | +75.7% |
| `json-wasi` | 493590 | LLGo · no LTO | 965699 | +95.6% |
| `json-wasi` | 493590 | LLGo · full LTO | 841710 | +70.5% |
| `llimport` | — | LLGo · no LTO | 4264170 | — |
| `llimport` | — | LLGo · full LTO | 3934138 | — |
| `path-report` | 116889 | LLGo · no LTO | 483687 | +313.8% |
| `path-report` | 116889 | LLGo · full LTO | 394509 | +237.5% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 607615 | +111.4% |
| `sha-wasi` | 287449 | LLGo · full LTO | 489874 | +70.4% |
| `word-count` | 86834 | LLGo · no LTO | 389581 | +348.7% |
| `word-count` | 86834 | LLGo · full LTO | 297050 | +242.1% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.230x | 14 |
| LLGo · full LTO | 0.187x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 518180 | -77.7% |
| `base64` | 2322402 | LLGo · full LTO | 416304 | -82.1% |
| `checksum` | 2311672 | LLGo · no LTO | 516058 | -77.7% |
| `checksum` | 2311672 | LLGo · full LTO | 414826 | -82.1% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 640270 | -75.7% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 523996 | -80.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 484971 | -78.7% |
| `fibonacci` | 2274375 | LLGo · full LTO | 385302 | -83.1% |
| `gcd` | 1799468 | LLGo · no LTO | 122065 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 82843 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 504400 | -78.1% |
| `glob` | 2305059 | LLGo · full LTO | 403856 | -82.5% |
| `grep` | 2871426 | LLGo · no LTO | 740709 | -74.2% |
| `grep` | 2871426 | LLGo · full LTO | 628654 | -78.1% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1078969 | -67.7% |
| `json-wasi` | 3338360 | LLGo · full LTO | 942052 | -71.8% |
| `llimport` | 8440671 | LLGo · no LTO | 4371484 | -48.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4050078 | -52.0% |
| `path-report` | 2428068 | LLGo · no LTO | 593801 | -75.5% |
| `path-report` | 2428068 | LLGo · full LTO | 490597 | -79.8% |
| `prime-count` | 1799623 | LLGo · no LTO | 122149 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82925 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 717781 | -74.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 587471 | -79.1% |
| `tsgo` | 50367588 | LLGo · no LTO | 38056588 | -24.4% |
| `tsgo` | 50367588 | LLGo · full LTO | 37297992 | -25.9% |
| `word-count` | 2300998 | LLGo · no LTO | 499624 | -78.3% |
| `word-count` | 2300998 | LLGo · full LTO | 396029 | -82.8% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.423x | 12 |
| LLGo · full LTO | 2.713x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 518180 | +200.7% |
| `base64` | 172302 | LLGo · full LTO | 416304 | +141.6% |
| `checksum` | 169609 | LLGo · no LTO | 516058 | +204.3% |
| `checksum` | 169609 | LLGo · full LTO | 414826 | +144.6% |
| `conv-wasi` | 165385 | LLGo · no LTO | 640270 | +287.1% |
| `conv-wasi` | 165385 | LLGo · full LTO | 523996 | +216.8% |
| `fibonacci` | 141855 | LLGo · no LTO | 484971 | +241.9% |
| `fibonacci` | 141855 | LLGo · full LTO | 385302 | +171.6% |
| `gcd` | 21732 | LLGo · no LTO | 122065 | +461.7% |
| `gcd` | 21732 | LLGo · full LTO | 82843 | +281.2% |
| `glob` | 136553 | LLGo · no LTO | 504400 | +269.4% |
| `glob` | 136553 | LLGo · full LTO | 403856 | +195.8% |
| `grep` | 155984 | LLGo · no LTO | 740709 | +374.9% |
| `grep` | 155984 | LLGo · full LTO | 628654 | +303.0% |
| `json-wasi` | 525666 | LLGo · no LTO | 1078969 | +105.3% |
| `json-wasi` | 525666 | LLGo · full LTO | 942052 | +79.2% |
| `llimport` | — | LLGo · no LTO | 4371484 | — |
| `llimport` | — | LLGo · full LTO | 4050078 | — |
| `path-report` | 194133 | LLGo · no LTO | 593801 | +205.9% |
| `path-report` | 194133 | LLGo · full LTO | 490597 | +152.7% |
| `prime-count` | 21997 | LLGo · no LTO | 122149 | +455.3% |
| `prime-count` | 21997 | LLGo · full LTO | 82925 | +277.0% |
| `sha-wasi` | 351971 | LLGo · no LTO | 717781 | +103.9% |
| `sha-wasi` | 351971 | LLGo · full LTO | 587471 | +66.9% |
| `tsgo` | — | LLGo · no LTO | 38056588 | — |
| `tsgo` | — | LLGo · full LTO | 37297992 | — |
| `word-count` | 164053 | LLGo · no LTO | 499624 | +204.6% |
| `word-count` | 164053 | LLGo · full LTO | 396029 | +141.4% |
