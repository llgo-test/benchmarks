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
| `base64` | 2275731 | LLGo · no LTO | 408856 | -82.0% |
| `base64` | 2275731 | LLGo · full LTO | 319910 | -85.9% |
| `checksum` | 2264417 | LLGo · no LTO | 406697 | -82.0% |
| `checksum` | 2264417 | LLGo · full LTO | 318327 | -85.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 530159 | -79.7% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 426962 | -83.6% |
| `fibonacci` | 2230899 | LLGo · no LTO | 379582 | -83.0% |
| `fibonacci` | 2230899 | LLGo · full LTO | 291564 | -86.9% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 394710 | -82.5% |
| `glob` | 2257634 | LLGo · full LTO | 307436 | -86.4% |
| `grep` | 2848917 | LLGo · no LTO | 634784 | -77.7% |
| `grep` | 2848917 | LLGo · full LTO | 534153 | -81.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 965882 | -70.9% |
| `json-wasi` | 3314587 | LLGo · full LTO | 841885 | -74.6% |
| `llimport` | 8423078 | LLGo · no LTO | 4264321 | -49.4% |
| `llimport` | 8423078 | LLGo · full LTO | 3934284 | -53.3% |
| `path-report` | 2381190 | LLGo · no LTO | 484039 | -79.7% |
| `path-report` | 2381190 | LLGo · full LTO | 394853 | -83.4% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 607766 | -78.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 490017 | -82.4% |
| `word-count` | 2253620 | LLGo · no LTO | 389933 | -82.7% |
| `word-count` | 2253620 | LLGo · full LTO | 297394 | -86.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.391x | 12 |
| LLGo · full LTO | 1.106x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 408856 | +322.5% |
| `base64` | 96760 | LLGo · full LTO | 319910 | +230.6% |
| `checksum` | 92685 | LLGo · no LTO | 406697 | +338.8% |
| `checksum` | 92685 | LLGo · full LTO | 318327 | +243.5% |
| `conv-wasi` | 201149 | LLGo · no LTO | 530159 | +163.6% |
| `conv-wasi` | 201149 | LLGo · full LTO | 426962 | +112.3% |
| `fibonacci` | 62386 | LLGo · no LTO | 379582 | +508.4% |
| `fibonacci` | 62386 | LLGo · full LTO | 291564 | +367.4% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 394710 | +323.7% |
| `glob` | 93153 | LLGo · full LTO | 307436 | +230.0% |
| `grep` | 303772 | LLGo · no LTO | 634784 | +109.0% |
| `grep` | 303772 | LLGo · full LTO | 534153 | +75.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 965882 | +95.7% |
| `json-wasi` | 493590 | LLGo · full LTO | 841885 | +70.6% |
| `llimport` | — | LLGo · no LTO | 4264321 | — |
| `llimport` | — | LLGo · full LTO | 3934284 | — |
| `path-report` | 116889 | LLGo · no LTO | 484039 | +314.1% |
| `path-report` | 116889 | LLGo · full LTO | 394853 | +237.8% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 607766 | +111.4% |
| `sha-wasi` | 287449 | LLGo · full LTO | 490017 | +70.5% |
| `word-count` | 86834 | LLGo · no LTO | 389933 | +349.1% |
| `word-count` | 86834 | LLGo · full LTO | 297394 | +242.5% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.230x | 14 |
| LLGo · full LTO | 0.187x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 518532 | -77.7% |
| `base64` | 2322402 | LLGo · full LTO | 416648 | -82.1% |
| `checksum` | 2311672 | LLGo · no LTO | 516410 | -77.7% |
| `checksum` | 2311672 | LLGo · full LTO | 415170 | -82.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 640421 | -75.7% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 524139 | -80.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 485323 | -78.7% |
| `fibonacci` | 2274375 | LLGo · full LTO | 385646 | -83.0% |
| `gcd` | 1799468 | LLGo · no LTO | 121864 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 82642 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 504752 | -78.1% |
| `glob` | 2305059 | LLGo · full LTO | 404200 | -82.5% |
| `grep` | 2871426 | LLGo · no LTO | 741061 | -74.2% |
| `grep` | 2871426 | LLGo · full LTO | 628998 | -78.1% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1079144 | -67.7% |
| `json-wasi` | 3338360 | LLGo · full LTO | 942219 | -71.8% |
| `llimport` | 8440671 | LLGo · no LTO | 4371635 | -48.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4050224 | -52.0% |
| `path-report` | 2428068 | LLGo · no LTO | 594153 | -75.5% |
| `path-report` | 2428068 | LLGo · full LTO | 490949 | -79.8% |
| `prime-count` | 1799623 | LLGo · no LTO | 121948 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82724 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 717932 | -74.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 587614 | -79.1% |
| `tsgo` | 50367588 | LLGo · no LTO | 38068180 | -24.4% |
| `tsgo` | 50367588 | LLGo · full LTO | 37309536 | -25.9% |
| `word-count` | 2300998 | LLGo · no LTO | 499976 | -78.3% |
| `word-count` | 2300998 | LLGo · full LTO | 396373 | -82.8% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.423x | 12 |
| LLGo · full LTO | 2.713x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 518532 | +200.9% |
| `base64` | 172302 | LLGo · full LTO | 416648 | +141.8% |
| `checksum` | 169609 | LLGo · no LTO | 516410 | +204.5% |
| `checksum` | 169609 | LLGo · full LTO | 415170 | +144.8% |
| `conv-wasi` | 165385 | LLGo · no LTO | 640421 | +287.2% |
| `conv-wasi` | 165385 | LLGo · full LTO | 524139 | +216.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 485323 | +242.1% |
| `fibonacci` | 141855 | LLGo · full LTO | 385646 | +171.9% |
| `gcd` | 21732 | LLGo · no LTO | 121864 | +460.8% |
| `gcd` | 21732 | LLGo · full LTO | 82642 | +280.3% |
| `glob` | 136553 | LLGo · no LTO | 504752 | +269.6% |
| `glob` | 136553 | LLGo · full LTO | 404200 | +196.0% |
| `grep` | 155984 | LLGo · no LTO | 741061 | +375.1% |
| `grep` | 155984 | LLGo · full LTO | 628998 | +303.2% |
| `json-wasi` | 525666 | LLGo · no LTO | 1079144 | +105.3% |
| `json-wasi` | 525666 | LLGo · full LTO | 942219 | +79.2% |
| `llimport` | — | LLGo · no LTO | 4371635 | — |
| `llimport` | — | LLGo · full LTO | 4050224 | — |
| `path-report` | 194133 | LLGo · no LTO | 594153 | +206.1% |
| `path-report` | 194133 | LLGo · full LTO | 490949 | +152.9% |
| `prime-count` | 21997 | LLGo · no LTO | 121948 | +454.4% |
| `prime-count` | 21997 | LLGo · full LTO | 82724 | +276.1% |
| `sha-wasi` | 351971 | LLGo · no LTO | 717932 | +104.0% |
| `sha-wasi` | 351971 | LLGo · full LTO | 587614 | +66.9% |
| `tsgo` | — | LLGo · no LTO | 38068180 | — |
| `tsgo` | — | LLGo · full LTO | 37309536 | — |
| `word-count` | 164053 | LLGo · no LTO | 499976 | +204.8% |
| `word-count` | 164053 | LLGo · full LTO | 396373 | +141.6% |
