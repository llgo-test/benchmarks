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
| LLGo · no LTO | 0.097x | 13 |
| LLGo · full LTO | 0.080x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 423501 | -81.4% |
| `base64` | 2275731 | LLGo · full LTO | 330610 | -85.5% |
| `checksum` | 2264417 | LLGo · no LTO | 417580 | -81.6% |
| `checksum` | 2264417 | LLGo · full LTO | 325498 | -85.6% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 584106 | -77.6% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 479941 | -81.6% |
| `fibonacci` | 2230899 | LLGo · no LTO | 385389 | -82.7% |
| `fibonacci` | 2230899 | LLGo · full LTO | 292209 | -86.9% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 2183 | -99.915% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 1778 | -99.931% |
| `glob` | 2257634 | LLGo · no LTO | 397165 | -82.4% |
| `glob` | 2257634 | LLGo · full LTO | 306399 | -86.4% |
| `grep` | 2848917 | LLGo · no LTO | 666076 | -76.6% |
| `grep` | 2848917 | LLGo · full LTO | 560598 | -80.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1140462 | -65.6% |
| `json-wasi` | 3314587 | LLGo · full LTO | 1014119 | -69.4% |
| `llimport` | 8423078 | LLGo · no LTO | 4643725 | -44.9% |
| `llimport` | 8423078 | LLGo · full LTO | 4292051 | -49.0% |
| `path-report` | 2381190 | LLGo · no LTO | 487726 | -79.5% |
| `path-report` | 2381190 | LLGo · full LTO | 394910 | -83.4% |
| `println` | 1813244 | LLGo · no LTO | 1310 | -99.928% |
| `println` | 1813244 | LLGo · full LTO | 1141 | -99.937% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 666066 | -76.0% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 544366 | -80.4% |
| `word-count` | 2253620 | LLGo · no LTO | 495924 | -78.0% |
| `word-count` | 2253620 | LLGo · full LTO | 400310 | -82.2% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.742x | 12 |
| LLGo · full LTO | 1.416x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 423501 | +337.7% |
| `base64` | 96760 | LLGo · full LTO | 330610 | +241.7% |
| `checksum` | 92685 | LLGo · no LTO | 417580 | +350.5% |
| `checksum` | 92685 | LLGo · full LTO | 325498 | +251.2% |
| `conv-wasi` | 201149 | LLGo · no LTO | 584106 | +190.4% |
| `conv-wasi` | 201149 | LLGo · full LTO | 479941 | +138.6% |
| `fibonacci` | 62386 | LLGo · no LTO | 385389 | +517.7% |
| `fibonacci` | 62386 | LLGo · full LTO | 292209 | +368.4% |
| `fmtprintf` | 76584 | LLGo · no LTO | 2183 | -97.1% |
| `fmtprintf` | 76584 | LLGo · full LTO | 1778 | -97.7% |
| `glob` | 93153 | LLGo · no LTO | 397165 | +326.4% |
| `glob` | 93153 | LLGo · full LTO | 306399 | +228.9% |
| `grep` | 303772 | LLGo · no LTO | 666076 | +119.3% |
| `grep` | 303772 | LLGo · full LTO | 560598 | +84.5% |
| `json-wasi` | 493590 | LLGo · no LTO | 1140462 | +131.1% |
| `json-wasi` | 493590 | LLGo · full LTO | 1014119 | +105.5% |
| `llimport` | — | LLGo · no LTO | 4643725 | — |
| `llimport` | — | LLGo · full LTO | 4292051 | — |
| `path-report` | 116889 | LLGo · no LTO | 487726 | +317.3% |
| `path-report` | 116889 | LLGo · full LTO | 394910 | +237.9% |
| `println` | 20178 | LLGo · no LTO | 1310 | -93.5% |
| `println` | 20178 | LLGo · full LTO | 1141 | -94.3% |
| `sha-wasi` | 287449 | LLGo · no LTO | 666066 | +131.7% |
| `sha-wasi` | 287449 | LLGo · full LTO | 544366 | +89.4% |
| `word-count` | 86834 | LLGo · no LTO | 495924 | +471.1% |
| `word-count` | 86834 | LLGo · full LTO | 400310 | +361.0% |

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.240x | 14 |
| LLGo · full LTO | 0.195x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 538592 | -76.8% |
| `base64` | 2322402 | LLGo · full LTO | 433393 | -81.3% |
| `checksum` | 2311672 | LLGo · no LTO | 532748 | -77.0% |
| `checksum` | 2311672 | LLGo · full LTO | 428463 | -81.5% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 699735 | -73.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 583215 | -77.9% |
| `fibonacci` | 2274375 | LLGo · no LTO | 494223 | -78.3% |
| `fibonacci` | 2274375 | LLGo · full LTO | 389912 | -82.9% |
| `gcd` | 1799468 | LLGo · no LTO | 110841 | -93.8% |
| `gcd` | 1799468 | LLGo · full LTO | 70229 | -96.1% |
| `glob` | 2305059 | LLGo · no LTO | 512468 | -77.8% |
| `glob` | 2305059 | LLGo · full LTO | 409216 | -82.2% |
| `grep` | 2871426 | LLGo · no LTO | 777451 | -72.9% |
| `grep` | 2871426 | LLGo · full LTO | 661524 | -77.0% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1257920 | -62.3% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1119450 | -66.5% |
| `llimport` | 8440671 | LLGo · no LTO | 4753890 | -43.7% |
| `llimport` | 8440671 | LLGo · full LTO | 4411514 | -47.7% |
| `path-report` | 2428068 | LLGo · no LTO | 603111 | -75.2% |
| `path-report` | 2428068 | LLGo · full LTO | 497120 | -79.5% |
| `prime-count` | 1799623 | LLGo · no LTO | 110924 | -93.8% |
| `prime-count` | 1799623 | LLGo · full LTO | 70312 | -96.1% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 781469 | -72.2% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 647988 | -76.9% |
| `tsgo` | 50367588 | LLGo · no LTO | 39708828 | -21.2% |
| `tsgo` | 50367588 | LLGo · full LTO | 38819168 | -22.9% |
| `word-count` | 2300998 | LLGo · no LTO | 611239 | -73.4% |
| `word-count` | 2300998 | LLGo · full LTO | 504784 | -78.1% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.570x | 12 |
| LLGo · full LTO | 2.817x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 538592 | +212.6% |
| `base64` | 172302 | LLGo · full LTO | 433393 | +151.5% |
| `checksum` | 169609 | LLGo · no LTO | 532748 | +214.1% |
| `checksum` | 169609 | LLGo · full LTO | 428463 | +152.6% |
| `conv-wasi` | 165385 | LLGo · no LTO | 699735 | +323.1% |
| `conv-wasi` | 165385 | LLGo · full LTO | 583215 | +252.6% |
| `fibonacci` | 141855 | LLGo · no LTO | 494223 | +248.4% |
| `fibonacci` | 141855 | LLGo · full LTO | 389912 | +174.9% |
| `gcd` | 21732 | LLGo · no LTO | 110841 | +410.0% |
| `gcd` | 21732 | LLGo · full LTO | 70229 | +223.2% |
| `glob` | 136553 | LLGo · no LTO | 512468 | +275.3% |
| `glob` | 136553 | LLGo · full LTO | 409216 | +199.7% |
| `grep` | 155984 | LLGo · no LTO | 777451 | +398.4% |
| `grep` | 155984 | LLGo · full LTO | 661524 | +324.1% |
| `json-wasi` | 525666 | LLGo · no LTO | 1257920 | +139.3% |
| `json-wasi` | 525666 | LLGo · full LTO | 1119450 | +113.0% |
| `llimport` | — | LLGo · no LTO | 4753890 | — |
| `llimport` | — | LLGo · full LTO | 4411514 | — |
| `path-report` | 194133 | LLGo · no LTO | 603111 | +210.7% |
| `path-report` | 194133 | LLGo · full LTO | 497120 | +156.1% |
| `prime-count` | 21997 | LLGo · no LTO | 110924 | +404.3% |
| `prime-count` | 21997 | LLGo · full LTO | 70312 | +219.6% |
| `sha-wasi` | 351971 | LLGo · no LTO | 781469 | +122.0% |
| `sha-wasi` | 351971 | LLGo · full LTO | 647988 | +84.1% |
| `tsgo` | — | LLGo · no LTO | 39708828 | — |
| `tsgo` | — | LLGo · full LTO | 38819168 | — |
| `word-count` | 164053 | LLGo · no LTO | 611239 | +272.6% |
| `word-count` | 164053 | LLGo · full LTO | 504784 | +207.7% |
