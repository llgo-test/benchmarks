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
| LLGo · no LTO | 0.238x | 14 |
| LLGo · full LTO | 0.194x | 14 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 529957 | -77.2% |
| `base64` | 2322402 | LLGo · full LTO | 426950 | -81.6% |
| `checksum` | 2311672 | LLGo · no LTO | 528335 | -77.1% |
| `checksum` | 2311672 | LLGo · full LTO | 425917 | -81.6% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 646844 | -75.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO | 529702 | -79.9% |
| `fibonacci` | 2274375 | LLGo · no LTO | 490197 | -78.4% |
| `fibonacci` | 2274375 | LLGo · full LTO | 390130 | -82.8% |
| `gcd` | 1799468 | LLGo · no LTO | 123485 | -93.1% |
| `gcd` | 1799468 | LLGo · full LTO | 82223 | -95.4% |
| `glob` | 2305059 | LLGo · no LTO | 510983 | -77.8% |
| `glob` | 2305059 | LLGo · full LTO | 409796 | -82.2% |
| `grep` | 2871426 | LLGo · no LTO | 767223 | -73.3% |
| `grep` | 2871426 | LLGo · full LTO | 654536 | -77.2% |
| `json-wasi` | 3338360 | LLGo · no LTO | 1181424 | -64.6% |
| `json-wasi` | 3338360 | LLGo · full LTO | 1043375 | -68.7% |
| `llimport` | 8440671 | LLGo · no LTO | 4470794 | -47.0% |
| `llimport` | 8440671 | LLGo · full LTO | 4144433 | -50.9% |
| `path-report` | 2428068 | LLGo · no LTO | 600665 | -75.3% |
| `path-report` | 2428068 | LLGo · full LTO | 496802 | -79.5% |
| `prime-count` | 1799623 | LLGo · no LTO | 123569 | -93.1% |
| `prime-count` | 1799623 | LLGo · full LTO | 82305 | -95.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 725509 | -74.2% |
| `sha-wasi` | 2811136 | LLGo · full LTO | 593535 | -78.9% |
| `tsgo` | 50367588 | LLGo · no LTO | 38862608 | -22.8% |
| `tsgo` | 50367588 | LLGo · full LTO | 37949757 | -24.7% |
| `word-count` | 2300998 | LLGo · no LTO | 609716 | -73.5% |
| `word-count` | 2300998 | LLGo · full LTO | 505520 | -78.0% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 3.553x | 12 |
| LLGo · full LTO | 2.825x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 529957 | +207.6% |
| `base64` | 172302 | LLGo · full LTO | 426950 | +147.8% |
| `checksum` | 169609 | LLGo · no LTO | 528335 | +211.5% |
| `checksum` | 169609 | LLGo · full LTO | 425917 | +151.1% |
| `conv-wasi` | 165385 | LLGo · no LTO | 646844 | +291.1% |
| `conv-wasi` | 165385 | LLGo · full LTO | 529702 | +220.3% |
| `fibonacci` | 141855 | LLGo · no LTO | 490197 | +245.6% |
| `fibonacci` | 141855 | LLGo · full LTO | 390130 | +175.0% |
| `gcd` | 21732 | LLGo · no LTO | 123485 | +468.2% |
| `gcd` | 21732 | LLGo · full LTO | 82223 | +278.3% |
| `glob` | 136553 | LLGo · no LTO | 510983 | +274.2% |
| `glob` | 136553 | LLGo · full LTO | 409796 | +200.1% |
| `grep` | 155984 | LLGo · no LTO | 767223 | +391.9% |
| `grep` | 155984 | LLGo · full LTO | 654536 | +319.6% |
| `json-wasi` | 525666 | LLGo · no LTO | 1181424 | +124.7% |
| `json-wasi` | 525666 | LLGo · full LTO | 1043375 | +98.5% |
| `llimport` | — | LLGo · no LTO | 4470794 | — |
| `llimport` | — | LLGo · full LTO | 4144433 | — |
| `path-report` | 194133 | LLGo · no LTO | 600665 | +209.4% |
| `path-report` | 194133 | LLGo · full LTO | 496802 | +155.9% |
| `prime-count` | 21997 | LLGo · no LTO | 123569 | +461.8% |
| `prime-count` | 21997 | LLGo · full LTO | 82305 | +274.2% |
| `sha-wasi` | 351971 | LLGo · no LTO | 725509 | +106.1% |
| `sha-wasi` | 351971 | LLGo · full LTO | 593535 | +68.6% |
| `tsgo` | — | LLGo · no LTO | 38862608 | — |
| `tsgo` | — | LLGo · full LTO | 37949757 | — |
| `word-count` | 164053 | LLGo · no LTO | 609716 | +271.7% |
| `word-count` | 164053 | LLGo · full LTO | 505520 | +208.1% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.082x | 13 |
| LLGo · full LTO | 0.066x | 13 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 419862 | -81.6% |
| `base64` | 2275731 | LLGo · full LTO | 329777 | -85.5% |
| `checksum` | 2264417 | LLGo · no LTO | 418195 | -81.5% |
| `checksum` | 2264417 | LLGo · full LTO | 328605 | -85.5% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 536176 | -79.4% |
| `conv-wasi` | 2608089 | LLGo · full LTO | 432112 | -83.4% |
| `fibonacci` | 2230899 | LLGo · no LTO | 384220 | -82.8% |
| `fibonacci` | 2230899 | LLGo · full LTO | 295806 | -86.7% |
| `fmtprintf` | 2568955 | LLGo · no LTO | 609 | -99.976% |
| `fmtprintf` | 2568955 | LLGo · full LTO | 457 | -99.982% |
| `glob` | 2257634 | LLGo · no LTO | 400567 | -82.3% |
| `glob` | 2257634 | LLGo · full LTO | 312642 | -86.2% |
| `grep` | 2848917 | LLGo · no LTO | 660510 | -76.8% |
| `grep` | 2848917 | LLGo · full LTO | 559241 | -80.4% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1067651 | -67.8% |
| `json-wasi` | 3314587 | LLGo · full LTO | 942571 | -71.6% |
| `llimport` | 8423078 | LLGo · no LTO | 4361519 | -48.2% |
| `llimport` | 8423078 | LLGo · full LTO | 4026407 | -52.2% |
| `path-report` | 2381190 | LLGo · no LTO | 490159 | -79.4% |
| `path-report` | 2381190 | LLGo · full LTO | 400308 | -83.2% |
| `println` | 1813244 | LLGo · no LTO | 656 | -99.964% |
| `println` | 1813244 | LLGo · full LTO | 515 | -99.972% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 614935 | -77.9% |
| `sha-wasi` | 2780972 | LLGo · full LTO | 495515 | -82.2% |
| `word-count` | 2253620 | LLGo · no LTO | 499283 | -77.8% |
| `word-count` | 2253620 | LLGo · full LTO | 406808 | -81.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 1.450x | 12 |
| LLGo · full LTO | 1.163x | 12 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 419862 | +333.9% |
| `base64` | 96760 | LLGo · full LTO | 329777 | +240.8% |
| `checksum` | 92685 | LLGo · no LTO | 418195 | +351.2% |
| `checksum` | 92685 | LLGo · full LTO | 328605 | +254.5% |
| `conv-wasi` | 201149 | LLGo · no LTO | 536176 | +166.6% |
| `conv-wasi` | 201149 | LLGo · full LTO | 432112 | +114.8% |
| `fibonacci` | 62386 | LLGo · no LTO | 384220 | +515.9% |
| `fibonacci` | 62386 | LLGo · full LTO | 295806 | +374.2% |
| `fmtprintf` | 76584 | LLGo · no LTO | 609 | -99.2% |
| `fmtprintf` | 76584 | LLGo · full LTO | 457 | -99.4% |
| `glob` | 93153 | LLGo · no LTO | 400567 | +330.0% |
| `glob` | 93153 | LLGo · full LTO | 312642 | +235.6% |
| `grep` | 303772 | LLGo · no LTO | 660510 | +117.4% |
| `grep` | 303772 | LLGo · full LTO | 559241 | +84.1% |
| `json-wasi` | 493590 | LLGo · no LTO | 1067651 | +116.3% |
| `json-wasi` | 493590 | LLGo · full LTO | 942571 | +91.0% |
| `llimport` | — | LLGo · no LTO | 4361519 | — |
| `llimport` | — | LLGo · full LTO | 4026407 | — |
| `path-report` | 116889 | LLGo · no LTO | 490159 | +319.3% |
| `path-report` | 116889 | LLGo · full LTO | 400308 | +242.5% |
| `println` | 20178 | LLGo · no LTO | 656 | -96.7% |
| `println` | 20178 | LLGo · full LTO | 515 | -97.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 614935 | +113.9% |
| `sha-wasi` | 287449 | LLGo · full LTO | 495515 | +72.4% |
| `word-count` | 86834 | LLGo · no LTO | 499283 | +475.0% |
| `word-count` | 86834 | LLGo · full LTO | 406808 | +368.5% |
