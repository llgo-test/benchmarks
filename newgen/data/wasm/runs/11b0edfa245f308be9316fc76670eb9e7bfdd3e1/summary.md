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
| LLGo · no LTO | 0.245x | 14 |
| LLGo · full LTO | 0.199x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 556298 | -76.0% |
| `base64` | 2322402 | LLGo · full LTO | 451427 | -80.6% |
| `checksum` | 2311672 | LLGo · no LTO | 544382 | -76.5% |
| `checksum` | 2311672 | LLGo · full LTO | 440184 | -81.0% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 708570 | -73.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 591957 | -77.6% |
| `fibonacci` | 2274375 | LLGo · no LTO | 499268 | -78.0% |
| `fibonacci` | 2274375 | LLGo · full LTO | 394917 | -82.6% |
| `gcd` | 1799468 | LLGo · no LTO | 110856 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 70238 | -96.1% |
| `glob` | 2305059 | LLGo · no LTO | 521239 | -77.4% |
| `glob` | 2305059 | LLGo · full LTO | 417861 | -81.9% |
| `grep` | 2871426 | LLGo · no LTO | 790412 | -72.5% |
| `grep` | 2871426 | LLGo · full LTO | 674259 | -76.5% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1293582 | -61.3% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1154544 | -65.4% |
| `llimport` | 8440671 | LLGo · no LTO | 5000090 | -40.8% |
| `llimport` | 8440671 | LLGo · full LTO | 4643783 | -45.0% |
| `path-report` | 2428068 | LLGo · no LTO | 612859 | -74.8% |
| `path-report` | 2428068 | LLGo · full LTO | 506841 | -79.1% |
| `prime-count` | 1799623 | LLGo · no LTO | 110939 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 70321 | -96.1% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 792018 | -71.8% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 658303 | -76.6% |
| `tsgo` | 50367588 | LLGo · no LTO | 41863667 | -16.9% |
| `tsgo` | 50367588 | LLGo · full LTO | 40951846 | -18.7% |
| `word-count` | 2300998 | LLGo · no LTO | 619446 | -73.1% |
| `word-count` | 2300998 | LLGo · full LTO | 513091 | -77.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.624x | 12 |
| LLGo · full LTO | 2.869x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 556298 | +222.9% |
| `base64` | 172302 | LLGo · full LTO | 451427 | +162.0% |
| `checksum` | 169609 | LLGo · no LTO | 544382 | +221.0% |
| `checksum` | 169609 | LLGo · full LTO | 440184 | +159.5% |
| `conv-wasi` | 165385 | LLGo · no LTO | 708570 | +328.4% |
| `conv-wasi` | 165385 | LLGo · full LTO | 591957 | +257.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 499268 | +252.0% |
| `fibonacci` | 141855 | LLGo · full LTO | 394917 | +178.4% |
| `gcd` | 21732 | LLGo · no LTO | 110856 | +410.1% |
| `gcd` | 21732 | LLGo · full LTO | 70238 | +223.2% |
| `glob` | 136553 | LLGo · no LTO | 521239 | +281.7% |
| `glob` | 136553 | LLGo · full LTO | 417861 | +206.0% |
| `grep` | 155984 | LLGo · no LTO | 790412 | +406.7% |
| `grep` | 155984 | LLGo · full LTO | 674259 | +332.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 1293582 | +146.1% |
| `json-wasi` | 525666 | LLGo · full LTO | 1154544 | +119.6% |
| `llimport` | — | LLGo · no LTO | 5000090 | — |
| `llimport` | — | LLGo · full LTO | 4643783 | — |
| `path-report` | 194133 | LLGo · no LTO | 612859 | +215.7% |
| `path-report` | 194133 | LLGo · full LTO | 506841 | +161.1% |
| `prime-count` | 21997 | LLGo · no LTO | 110939 | +404.3% |
| `prime-count` | 21997 | LLGo · full LTO | 70321 | +219.7% |
| `sha-wasi` | 351971 | LLGo · no LTO | 792018 | +125.0% |
| `sha-wasi` | 351971 | LLGo · full LTO | 658303 | +87.0% |
| `tsgo` | — | LLGo · no LTO | 41863667 | — |
| `tsgo` | — | LLGo · full LTO | 40951846 | — |
| `word-count` | 164053 | LLGo · no LTO | 619446 | +277.6% |
| `word-count` | 164053 | LLGo · full LTO | 513091 | +212.8% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.099x | 13 |
| LLGo · full LTO | 0.082x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 438549 | -80.7% |
| `base64` | 2275731 | LLGo · full LTO | 346042 | -84.8% |
| `checksum` | 2264417 | LLGo · no LTO | 426556 | -81.2% |
| `checksum` | 2264417 | LLGo · full LTO | 334597 | -85.2% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 592167 | -77.3% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 487950 | -81.3% |
| `fibonacci` | 2230899 | LLGo · no LTO | 390219 | -82.5% |
| `fibonacci` | 2230899 | LLGo · full LTO | 296971 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 2183 | -99.915% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1778 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 405162 | -82.1% |
| `glob` | 2257634 | LLGo · full LTO | 314334 | -86.1% |
| `grep` | 2848917 | LLGo · no LTO | 678809 | -76.2% |
| `grep` | 2848917 | LLGo · full LTO | 572856 | -79.9% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1175888 | -64.5% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1048876 | -68.4% |
| `llimport` | 8423078 | LLGo · no LTO | 4876149 | -42.1% |
| `llimport` | 8423078 | LLGo · full LTO | 4509767 | -46.5% |
| `path-report` | 2381190 | LLGo · no LTO | 496701 | -79.1% |
| `path-report` | 2381190 | LLGo · full LTO | 403921 | -83.0% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 675841 | -75.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 553944 | -80.1% |
| `word-count` | 2253620 | LLGo · no LTO | 503358 | -77.7% |
| `word-count` | 2253620 | LLGo · full LTO | 407899 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.771x | 12 |
| LLGo · full LTO | 1.445x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 438549 | +353.2% |
| `base64` | 96760 | LLGo · full LTO | 346042 | +257.6% |
| `checksum` | 92685 | LLGo · no LTO | 426556 | +360.2% |
| `checksum` | 92685 | LLGo · full LTO | 334597 | +261.0% |
| `conv-wasi` | 201149 | LLGo · no LTO | 592167 | +194.4% |
| `conv-wasi` | 201149 | LLGo · full LTO | 487950 | +142.6% |
| `fibonacci` | 62386 | LLGo · no LTO | 390219 | +525.5% |
| `fibonacci` | 62386 | LLGo · full LTO | 296971 | +376.0% |
| `fmtprintf` | 76584 | LLGo · no LTO | 2183 | -97.1% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1778 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 405162 | +334.9% |
| `glob` | 93153 | LLGo · full LTO | 314334 | +237.4% |
| `grep` | 303772 | LLGo · no LTO | 678809 | +123.5% |
| `grep` | 303772 | LLGo · full LTO | 572856 | +88.6% |
| `json-wasi` | 493590 | LLGo · no LTO | 1175888 | +138.2% |
| `json-wasi` | 493590 | LLGo · full LTO | 1048876 | +112.5% |
| `llimport` | — | LLGo · no LTO | 4876149 | — |
| `llimport` | — | LLGo · full LTO | 4509767 | — |
| `path-report` | 116889 | LLGo · no LTO | 496701 | +324.9% |
| `path-report` | 116889 | LLGo · full LTO | 403921 | +245.6% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 675841 | +135.1% |
| `sha-wasi` | 287449 | LLGo · full LTO | 553944 | +92.7% |
| `word-count` | 86834 | LLGo · no LTO | 503358 | +479.7% |
| `word-count` | 86834 | LLGo · full LTO | 407899 | +369.7% |
