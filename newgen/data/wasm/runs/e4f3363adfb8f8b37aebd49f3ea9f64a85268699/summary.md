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
| LLGo · no LTO | 0.230x | 14 |
| LLGo · full LTO | 0.187x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 518590 | -77.7% |
| `base64` | 2322402 | LLGo · full LTO | 416711 | -82.1% |
| `checksum` | 2311672 | LLGo · no LTO | 516468 | -77.7% |
| `checksum` | 2311672 | LLGo · full LTO | 415233 | -82.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 640479 | -75.7% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 524202 | -80.1% |
| `fibonacci` | 2274375 | LLGo · no LTO | 485381 | -78.7% |
| `fibonacci` | 2274375 | LLGo · full LTO | 385709 | -83.0% |
| `gcd` | 1799468 | LLGo · no LTO | 121770 | -93.2% |
| `gcd` | 1799468 | LLGo · full LTO | 82542 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 504810 | -78.1% |
| `glob` | 2305059 | LLGo · full LTO | 404263 | -82.5% |
| `grep` | 2871426 | LLGo · no LTO | 741119 | -74.2% |
| `grep` | 2871426 | LLGo · full LTO | 629053 | -78.1% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1079202 | -67.7% |
| `json-wasi` | 3338360 | LLGo · full LTO | 942282 | -71.8% |
| `llimport` | 8440671 | LLGo · no LTO | 4371870 | -48.2% |
| `llimport` | 8440671 | LLGo · full LTO | 4050328 | -52.0% |
| `path-report` | 2428068 | LLGo · no LTO | 594211 | -75.5% |
| `path-report` | 2428068 | LLGo · full LTO | 491012 | -79.8% |
| `prime-count` | 1799623 | LLGo · no LTO | 121854 | -93.2% |
| `prime-count` | 1799623 | LLGo · full LTO | 82624 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 717990 | -74.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 587677 | -79.1% |
| `tsgo` | 50367588 | LLGo · no LTO | 38068406 | -24.4% |
| `tsgo` | 50367588 | LLGo · full LTO | 37309681 | -25.9% |
| `word-count` | 2300998 | LLGo · no LTO | 500034 | -78.3% |
| `word-count` | 2300998 | LLGo · full LTO | 396436 | -82.8% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.423x | 12 |
| LLGo · full LTO | 2.713x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 518590 | +201.0% |
| `base64` | 172302 | LLGo · full LTO | 416711 | +141.8% |
| `checksum` | 169609 | LLGo · no LTO | 516468 | +204.5% |
| `checksum` | 169609 | LLGo · full LTO | 415233 | +144.8% |
| `conv-wasi` | 165385 | LLGo · no LTO | 640479 | +287.3% |
| `conv-wasi` | 165385 | LLGo · full LTO | 524202 | +217.0% |
| `fibonacci` | 141855 | LLGo · no LTO | 485381 | +242.2% |
| `fibonacci` | 141855 | LLGo · full LTO | 385709 | +171.9% |
| `gcd` | 21732 | LLGo · no LTO | 121770 | +460.3% |
| `gcd` | 21732 | LLGo · full LTO | 82542 | +279.8% |
| `glob` | 136553 | LLGo · no LTO | 504810 | +269.7% |
| `glob` | 136553 | LLGo · full LTO | 404263 | +196.0% |
| `grep` | 155984 | LLGo · no LTO | 741119 | +375.1% |
| `grep` | 155984 | LLGo · full LTO | 629053 | +303.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 1079202 | +105.3% |
| `json-wasi` | 525666 | LLGo · full LTO | 942282 | +79.3% |
| `llimport` | — | LLGo · no LTO | 4371870 | — |
| `llimport` | — | LLGo · full LTO | 4050328 | — |
| `path-report` | 194133 | LLGo · no LTO | 594211 | +206.1% |
| `path-report` | 194133 | LLGo · full LTO | 491012 | +152.9% |
| `prime-count` | 21997 | LLGo · no LTO | 121854 | +454.0% |
| `prime-count` | 21997 | LLGo · full LTO | 82624 | +275.6% |
| `sha-wasi` | 351971 | LLGo · no LTO | 717990 | +104.0% |
| `sha-wasi` | 351971 | LLGo · full LTO | 587677 | +67.0% |
| `tsgo` | — | LLGo · no LTO | 38068406 | — |
| `tsgo` | — | LLGo · full LTO | 37309681 | — |
| `word-count` | 164053 | LLGo · no LTO | 500034 | +204.8% |
| `word-count` | 164053 | LLGo · full LTO | 396436 | +141.7% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.078x | 13 |
| LLGo · full LTO | 0.063x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 408762 | -82.0% |
| `base64` | 2275731 | LLGo · full LTO | 319813 | -85.9% |
| `checksum` | 2264417 | LLGo · no LTO | 406603 | -82.0% |
| `checksum` | 2264417 | LLGo · full LTO | 318230 | -85.9% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 530065 | -79.7% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 426865 | -83.6% |
| `fibonacci` | 2230899 | LLGo · no LTO | 379488 | -83.0% |
| `fibonacci` | 2230899 | LLGo · full LTO | 291467 | -86.9% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 394616 | -82.5% |
| `glob` | 2257634 | LLGo · full LTO | 307339 | -86.4% |
| `grep` | 2848917 | LLGo · no LTO | 634690 | -77.7% |
| `grep` | 2848917 | LLGo · full LTO | 534056 | -81.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 965788 | -70.9% |
| `json-wasi` | 3314587 | LLGo · full LTO | 841788 | -74.6% |
| `llimport` | 8423078 | LLGo · no LTO | 4264404 | -49.4% |
| `llimport` | 8423078 | LLGo · full LTO | 3934229 | -53.3% |
| `path-report` | 2381190 | LLGo · no LTO | 483945 | -79.7% |
| `path-report` | 2381190 | LLGo · full LTO | 394756 | -83.4% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 607672 | -78.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 489920 | -82.4% |
| `word-count` | 2253620 | LLGo · no LTO | 389839 | -82.7% |
| `word-count` | 2253620 | LLGo · full LTO | 297297 | -86.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.391x | 12 |
| LLGo · full LTO | 1.106x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 408762 | +322.4% |
| `base64` | 96760 | LLGo · full LTO | 319813 | +230.5% |
| `checksum` | 92685 | LLGo · no LTO | 406603 | +338.7% |
| `checksum` | 92685 | LLGo · full LTO | 318230 | +243.3% |
| `conv-wasi` | 201149 | LLGo · no LTO | 530065 | +163.5% |
| `conv-wasi` | 201149 | LLGo · full LTO | 426865 | +112.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 379488 | +508.3% |
| `fibonacci` | 62386 | LLGo · full LTO | 291467 | +367.2% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 394616 | +323.6% |
| `glob` | 93153 | LLGo · full LTO | 307339 | +229.9% |
| `grep` | 303772 | LLGo · no LTO | 634690 | +108.9% |
| `grep` | 303772 | LLGo · full LTO | 534056 | +75.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 965788 | +95.7% |
| `json-wasi` | 493590 | LLGo · full LTO | 841788 | +70.5% |
| `llimport` | — | LLGo · no LTO | 4264404 | — |
| `llimport` | — | LLGo · full LTO | 3934229 | — |
| `path-report` | 116889 | LLGo · no LTO | 483945 | +314.0% |
| `path-report` | 116889 | LLGo · full LTO | 394756 | +237.7% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 607672 | +111.4% |
| `sha-wasi` | 287449 | LLGo · full LTO | 489920 | +70.4% |
| `word-count` | 86834 | LLGo · no LTO | 389839 | +348.9% |
| `word-count` | 86834 | LLGo · full LTO | 297297 | +242.4% |
