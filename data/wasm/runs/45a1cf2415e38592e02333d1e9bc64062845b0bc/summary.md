# WASM binary size

Per-application WASM host (wasip1 or js); smaller is better. JS glue is excluded.
Each application uses the same pinned Go toolchain across compilers; per-application versions are recorded below.

- Go: `build -trimpath '-ldflags=-s -w'`
- TinyGo: `build -opt=z -no-debug`
- LLGo · no LTO: `build -a -Oz`
- LLGo · deadcode drop: `build -a -Oz -deadcodedrop`
- LLGo · full LTO (GlobalDCE off): `CCFLAGS='-flto=full' LDFLAGS='-Wl,--lto-O2' build -a -Oz -lto=full -globaldce=false`
- LLGo · full LTO + GlobalDCE: `CCFLAGS='-flto=full -fvirtual-function-elimination -fwhole-program-vtables' LDFLAGS='-Wl,--lto-O2' build -a -Oz -lto=full -globaldce=true`

LLGo uses target-specific upstream Emscripten/Binaryen processing; see the recorded protocol.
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

## js/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.855x | 11 |
| LLGo · deadcode drop | 0.530x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.736x | 11 |
| LLGo · full LTO + GlobalDCE | 0.513x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1785432 | -23.1% |
| `base64` | 2322402 | LLGo · deadcode drop | 1029276 | -55.7% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1496102 | -35.6% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 972317 | -58.1% |
| `checksum` | 2311672 | LLGo · no LTO | 1768832 | -23.5% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1017592 | -56.0% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1462273 | -36.7% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 941283 | -59.3% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2650240 | +0.4% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1495046 | -43.3% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2327059 | -11.8% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1471243 | -44.2% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1149296 | -49.5% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 922718 | -59.4% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 903576 | -60.3% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 773629 | -66.0% |
| `grep` | 2871426 | LLGo · no LTO | 2409040 | -16.1% |
| `grep` | 2871426 | LLGo · deadcode drop | 1509612 | -47.4% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2007715 | -30.1% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1411104 | -50.9% |
| `glob` | 2305059 | LLGo · no LTO | 1796428 | -22.1% |
| `glob` | 2305059 | LLGo · deadcode drop | 1019011 | -55.8% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1570600 | -31.9% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1034128 | -55.1% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3865278 | +15.8% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2206537 | -33.9% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3487887 | +4.5% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2335567 | -30.0% |
| `llimport` | 8440671 | LLGo · no LTO | 10281389 | +21.8% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8743153 | +3.6% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9206467 | +9.1% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8231301 | -2.5% |
| `path-report` | 2428068 | LLGo · no LTO | 1932445 | -20.4% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1145983 | -52.8% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1691273 | -30.3% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1156142 | -52.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2986617 | +6.2% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1794868 | -36.2% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2658605 | -5.4% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1796180 | -36.1% |
| `word-count` | 2300998 | LLGo · no LTO | 1763517 | -23.4% |
| `word-count` | 2300998 | LLGo · deadcode drop | 1000778 | -56.5% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1538355 | -33.1% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1010087 | -56.1% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.665x | 10 |
| LLGo · deadcode drop | 6.411x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.140x | 10 |
| LLGo · full LTO + GlobalDCE | 6.219x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1785432 | +936.2% |
| `base64` | 172302 | LLGo · deadcode drop | 1029276 | +497.4% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1496102 | +768.3% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 972317 | +464.3% |
| `checksum` | 169609 | LLGo · no LTO | 1768832 | +942.9% |
| `checksum` | 169609 | LLGo · deadcode drop | 1017592 | +500.0% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1462273 | +762.1% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 941283 | +455.0% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2650240 | +1502.5% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1495046 | +804.0% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2327059 | +1307.1% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1471243 | +789.6% |
| `fibonacci` | 141855 | LLGo · no LTO | 1149296 | +710.2% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 922718 | +550.5% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 903576 | +537.0% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 773629 | +445.4% |
| `grep` | 155984 | LLGo · no LTO | 2409040 | +1444.4% |
| `grep` | 155984 | LLGo · deadcode drop | 1509612 | +867.8% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2007715 | +1187.1% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1411104 | +804.6% |
| `glob` | 136553 | LLGo · no LTO | 1796428 | +1215.6% |
| `glob` | 136553 | LLGo · deadcode drop | 1019011 | +646.2% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1570600 | +1050.2% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1034128 | +657.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 3865278 | +635.3% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2206537 | +319.8% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3487887 | +563.5% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2335567 | +344.3% |
| `llimport` | — | LLGo · no LTO | 10281389 | — |
| `llimport` | — | LLGo · deadcode drop | 8743153 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9206467 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8231301 | — |
| `path-report` | 194133 | LLGo · no LTO | 1932445 | +895.4% |
| `path-report` | 194133 | LLGo · deadcode drop | 1145983 | +490.3% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1691273 | +771.2% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1156142 | +495.5% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2986617 | +748.5% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1794868 | +409.9% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2658605 | +655.3% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1796180 | +410.3% |
| `word-count` | 164053 | LLGo · no LTO | 1763517 | +975.0% |
| `word-count` | 164053 | LLGo · deadcode drop | 1000778 | +510.0% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1538355 | +837.7% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1010087 | +515.7% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.275x | 11 |
| LLGo · deadcode drop | 0.275x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.407x | 11 |
| LLGo · full LTO + GlobalDCE | 0.300x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 485715 | -78.7% |
| `base64` | 2275731 | LLGo · deadcode drop | 485715 | -78.7% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 722690 | -68.2% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 511223 | -77.5% |
| `checksum` | 2264417 | LLGo · no LTO | 475137 | -79.0% |
| `checksum` | 2264417 | LLGo · deadcode drop | 475137 | -79.0% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 708839 | -68.7% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 494995 | -78.1% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 795645 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 795645 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1375105 | -47.3% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 887559 | -66.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 410899 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 410899 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 419288 | -81.2% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 379105 | -83.0% |
| `grep` | 2848917 | LLGo · no LTO | 797562 | -72.0% |
| `grep` | 2848917 | LLGo · deadcode drop | 797562 | -72.0% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1121747 | -60.6% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 822132 | -71.1% |
| `glob` | 2257634 | LLGo · no LTO | 463127 | -79.5% |
| `glob` | 2257634 | LLGo · deadcode drop | 463127 | -79.5% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 817886 | -63.8% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 577629 | -74.4% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1314842 | -60.3% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1314842 | -60.3% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2214045 | -33.2% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1504425 | -54.6% |
| `llimport` | 8423078 | LLGo · no LTO | 5987794 | -28.9% |
| `llimport` | 8423078 | LLGo · deadcode drop | 5987794 | -28.9% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6017251 | -28.6% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5764707 | -31.6% |
| `path-report` | 2381190 | LLGo · no LTO | 569143 | -76.1% |
| `path-report` | 2381190 | LLGo · deadcode drop | 569143 | -76.1% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 917215 | -61.5% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 676930 | -71.6% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 954068 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 954068 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1558904 | -43.9% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1055059 | -62.1% |
| `word-count` | 2253620 | LLGo · no LTO | 460867 | -79.5% |
| `word-count` | 2253620 | LLGo · deadcode drop | 460867 | -79.5% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 791109 | -64.9% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 567328 | -74.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.267x | 10 |
| LLGo · deadcode drop | 4.267x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.562x | 10 |
| LLGo · full LTO + GlobalDCE | 4.710x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 485715 | +402.0% |
| `base64` | 96760 | LLGo · deadcode drop | 485715 | +402.0% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 722690 | +646.9% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 511223 | +428.3% |
| `checksum` | 92685 | LLGo · no LTO | 475137 | +412.6% |
| `checksum` | 92685 | LLGo · deadcode drop | 475137 | +412.6% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 708839 | +664.8% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 494995 | +434.1% |
| `conv-wasi` | 201149 | LLGo · no LTO | 795645 | +295.6% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 795645 | +295.6% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1375105 | +583.6% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 887559 | +341.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 410899 | +558.6% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 410899 | +558.6% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 419288 | +572.1% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 379105 | +507.7% |
| `grep` | 303772 | LLGo · no LTO | 797562 | +162.6% |
| `grep` | 303772 | LLGo · deadcode drop | 797562 | +162.6% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1121747 | +269.3% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 822132 | +170.6% |
| `glob` | 93153 | LLGo · no LTO | 463127 | +397.2% |
| `glob` | 93153 | LLGo · deadcode drop | 463127 | +397.2% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 817886 | +778.0% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 577629 | +520.1% |
| `json-wasi` | 493590 | LLGo · no LTO | 1314842 | +166.4% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1314842 | +166.4% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2214045 | +348.6% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1504425 | +204.8% |
| `llimport` | — | LLGo · no LTO | 5987794 | — |
| `llimport` | — | LLGo · deadcode drop | 5987794 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6017251 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5764707 | — |
| `path-report` | 116889 | LLGo · no LTO | 569143 | +386.9% |
| `path-report` | 116889 | LLGo · deadcode drop | 569143 | +386.9% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 917215 | +684.7% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 676930 | +479.1% |
| `sha-wasi` | 287449 | LLGo · no LTO | 954068 | +231.9% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 954068 | +231.9% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1558904 | +442.3% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1055059 | +267.0% |
| `word-count` | 86834 | LLGo · no LTO | 460867 | +430.7% |
| `word-count` | 86834 | LLGo · deadcode drop | 460867 | +430.7% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 791109 | +811.1% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 567328 | +553.3% |
