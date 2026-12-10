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
| LLGo · no LTO | 0.854x | 11 |
| LLGo · deadcode drop | 0.530x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.733x | 11 |
| LLGo · full LTO + GlobalDCE | 0.511x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1782520 | -23.2% |
| `base64` | 2322402 | LLGo · deadcode drop | 1027300 | -55.8% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1490204 | -35.8% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 966499 | -58.4% |
| `checksum` | 2311672 | LLGo · no LTO | 1765916 | -23.6% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1015613 | -56.1% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1456951 | -37.0% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 936002 | -59.5% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2647660 | +0.3% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1492929 | -43.4% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2322141 | -12.0% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1466044 | -44.4% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1146349 | -49.6% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 920735 | -59.5% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 898331 | -60.5% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 768375 | -66.2% |
| `grep` | 2871426 | LLGo · no LTO | 2406392 | -16.2% |
| `grep` | 2871426 | LLGo · deadcode drop | 1507610 | -47.5% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2002547 | -30.3% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1405484 | -51.1% |
| `glob` | 2305059 | LLGo · no LTO | 1793509 | -22.2% |
| `glob` | 2305059 | LLGo · deadcode drop | 1017037 | -55.9% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1565283 | -32.1% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1028863 | -55.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3862895 | +15.7% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2204414 | -34.0% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3482589 | +4.3% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2329222 | -30.2% |
| `llimport` | 8440671 | LLGo · no LTO | 10277267 | +21.8% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8739518 | +3.5% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9203261 | +9.0% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8228206 | -2.5% |
| `path-report` | 2428068 | LLGo · no LTO | 1929548 | -20.5% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1144003 | -52.9% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1685880 | -30.6% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1150879 | -52.6% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2984027 | +6.2% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1792761 | -36.2% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2653066 | -5.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1790319 | -36.3% |
| `word-count` | 2300998 | LLGo · no LTO | 1760614 | -23.5% |
| `word-count` | 2300998 | LLGo · deadcode drop | 998609 | -56.6% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1533041 | -33.4% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1004730 | -56.3% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.650x | 10 |
| LLGo · deadcode drop | 6.400x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.111x | 10 |
| LLGo · full LTO + GlobalDCE | 6.190x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1782520 | +934.5% |
| `base64` | 172302 | LLGo · deadcode drop | 1027300 | +496.2% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1490204 | +764.9% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 966499 | +460.9% |
| `checksum` | 169609 | LLGo · no LTO | 1765916 | +941.2% |
| `checksum` | 169609 | LLGo · deadcode drop | 1015613 | +498.8% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1456951 | +759.0% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 936002 | +451.9% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2647660 | +1500.9% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1492929 | +802.7% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2322141 | +1304.1% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1466044 | +786.4% |
| `fibonacci` | 141855 | LLGo · no LTO | 1146349 | +708.1% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 920735 | +549.1% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 898331 | +533.3% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 768375 | +441.7% |
| `grep` | 155984 | LLGo · no LTO | 2406392 | +1442.7% |
| `grep` | 155984 | LLGo · deadcode drop | 1507610 | +866.5% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2002547 | +1183.8% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1405484 | +801.0% |
| `glob` | 136553 | LLGo · no LTO | 1793509 | +1213.4% |
| `glob` | 136553 | LLGo · deadcode drop | 1017037 | +644.8% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1565283 | +1046.3% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1028863 | +653.5% |
| `json-wasi` | 525666 | LLGo · no LTO | 3862895 | +634.9% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2204414 | +319.4% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3482589 | +562.5% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2329222 | +343.1% |
| `llimport` | — | LLGo · no LTO | 10277267 | — |
| `llimport` | — | LLGo · deadcode drop | 8739518 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9203261 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8228206 | — |
| `path-report` | 194133 | LLGo · no LTO | 1929548 | +893.9% |
| `path-report` | 194133 | LLGo · deadcode drop | 1144003 | +489.3% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1685880 | +768.4% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1150879 | +492.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2984027 | +747.8% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1792761 | +409.3% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2653066 | +653.8% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1790319 | +408.7% |
| `word-count` | 164053 | LLGo · no LTO | 1760614 | +973.2% |
| `word-count` | 164053 | LLGo · deadcode drop | 998609 | +508.7% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1533041 | +834.5% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1004730 | +512.4% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.275x | 11 |
| LLGo · deadcode drop | 0.275x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.407x | 11 |
| LLGo · full LTO + GlobalDCE | 0.300x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 485598 | -78.7% |
| `base64` | 2275731 | LLGo · deadcode drop | 485598 | -78.7% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 722654 | -68.2% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 511171 | -77.5% |
| `checksum` | 2264417 | LLGo · no LTO | 475038 | -79.0% |
| `checksum` | 2264417 | LLGo · deadcode drop | 475038 | -79.0% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 708803 | -68.7% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 494943 | -78.1% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 795546 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 795546 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1372578 | -47.4% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 887507 | -66.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 410784 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 410784 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 419244 | -81.2% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 379053 | -83.0% |
| `grep` | 2848917 | LLGo · no LTO | 797447 | -72.0% |
| `grep` | 2848917 | LLGo · deadcode drop | 797447 | -72.0% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1121703 | -60.6% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 822080 | -71.1% |
| `glob` | 2257634 | LLGo · no LTO | 463028 | -79.5% |
| `glob` | 2257634 | LLGo · deadcode drop | 463028 | -79.5% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 817850 | -63.8% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 577577 | -74.4% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1314765 | -60.3% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1314765 | -60.3% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2210739 | -33.3% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1503799 | -54.6% |
| `llimport` | 8423078 | LLGo · no LTO | 5984958 | -28.9% |
| `llimport` | 8423078 | LLGo · deadcode drop | 5984958 | -28.9% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6014588 | -28.6% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5761992 | -31.6% |
| `path-report` | 2381190 | LLGo · no LTO | 569028 | -76.1% |
| `path-report` | 2381190 | LLGo · deadcode drop | 569028 | -76.1% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 917171 | -61.5% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 676878 | -71.6% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 953967 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 953967 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1556240 | -44.0% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1054999 | -62.1% |
| `word-count` | 2253620 | LLGo · no LTO | 460768 | -79.6% |
| `word-count` | 2253620 | LLGo · deadcode drop | 460768 | -79.6% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 791073 | -64.9% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 567276 | -74.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.266x | 10 |
| LLGo · deadcode drop | 4.266x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.558x | 10 |
| LLGo · full LTO + GlobalDCE | 4.710x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 485598 | +401.9% |
| `base64` | 96760 | LLGo · deadcode drop | 485598 | +401.9% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 722654 | +646.9% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 511171 | +428.3% |
| `checksum` | 92685 | LLGo · no LTO | 475038 | +412.5% |
| `checksum` | 92685 | LLGo · deadcode drop | 475038 | +412.5% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 708803 | +664.7% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 494943 | +434.0% |
| `conv-wasi` | 201149 | LLGo · no LTO | 795546 | +295.5% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 795546 | +295.5% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1372578 | +582.4% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 887507 | +341.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 410784 | +558.5% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 410784 | +558.5% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 419244 | +572.0% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 379053 | +507.6% |
| `grep` | 303772 | LLGo · no LTO | 797447 | +162.5% |
| `grep` | 303772 | LLGo · deadcode drop | 797447 | +162.5% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1121703 | +269.3% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 822080 | +170.6% |
| `glob` | 93153 | LLGo · no LTO | 463028 | +397.1% |
| `glob` | 93153 | LLGo · deadcode drop | 463028 | +397.1% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 817850 | +778.0% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 577577 | +520.0% |
| `json-wasi` | 493590 | LLGo · no LTO | 1314765 | +166.4% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1314765 | +166.4% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2210739 | +347.9% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1503799 | +204.7% |
| `llimport` | — | LLGo · no LTO | 5984958 | — |
| `llimport` | — | LLGo · deadcode drop | 5984958 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6014588 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5761992 | — |
| `path-report` | 116889 | LLGo · no LTO | 569028 | +386.8% |
| `path-report` | 116889 | LLGo · deadcode drop | 569028 | +386.8% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 917171 | +684.7% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 676878 | +479.1% |
| `sha-wasi` | 287449 | LLGo · no LTO | 953967 | +231.9% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 953967 | +231.9% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1556240 | +441.4% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1054999 | +267.0% |
| `word-count` | 86834 | LLGo · no LTO | 460768 | +430.6% |
| `word-count` | 86834 | LLGo · deadcode drop | 460768 | +430.6% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 791073 | +811.0% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 567276 | +553.3% |
