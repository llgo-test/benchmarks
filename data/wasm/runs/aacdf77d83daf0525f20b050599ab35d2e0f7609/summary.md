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
| base64-js | js/wasm | 1.26.2 | - | - | base64 |
| checksum | wasip1/wasm | 1.26.2 | - | - | checksum |
| checksum-js | js/wasm | 1.26.2 | - | - | checksum |
| convolution | wasip1/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/conv-wasi |
| convolution-js | js/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/conv-wasi |
| fibonacci | wasip1/wasm | 1.26.2 | https://github.com/mattn/wasi-benchmark.git | c7d73b7b1e03b352791f91ed207c6b9c79559453 | main.go |
| fibonacci-js | js/wasm | 1.26.2 | https://github.com/mattn/wasi-benchmark.git | c7d73b7b1e03b352791f91ed207c6b9c79559453 | main.go |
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
| sha256 | wasip1/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/sha-wasi |
| sha256-js | js/wasm | 1.26.2 | https://github.com/universonic/go-rust-wasm-bench.git | 6d1b98c971d6206c313a6d1233d9f2687c50febe | go/cmd/sha-wasi |
| word-count | wasip1/wasm | 1.26.2 | - | - | word-count |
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
| `base64` | 2322402 | LLGo · no LTO | 1785242 | -23.1% |
| `base64` | 2322402 | LLGo · deadcode drop | 1028911 | -55.7% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1496830 | -35.5% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 972815 | -58.1% |
| `checksum` | 2311672 | LLGo · no LTO | 1768324 | -23.5% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1017288 | -56.0% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1462593 | -36.7% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 941767 | -59.3% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2649788 | +0.4% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1494501 | -43.4% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2327551 | -11.8% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1471537 | -44.2% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1148977 | -49.5% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 922397 | -59.4% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 904137 | -60.2% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 774107 | -66.0% |
| `glob` | 2305059 | LLGo · no LTO | 1796261 | -22.1% |
| `glob` | 2305059 | LLGo · deadcode drop | 1018708 | -55.8% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1571253 | -31.8% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1034607 | -55.1% |
| `grep` | 2871426 | LLGo · no LTO | 2408722 | -16.1% |
| `grep` | 2871426 | LLGo · deadcode drop | 1509170 | -47.4% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2008252 | -30.1% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1411496 | -50.8% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3864877 | +15.8% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2206207 | -33.9% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3488477 | +4.5% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2336090 | -30.0% |
| `llimport` | 8440671 | LLGo · no LTO | 10276810 | +21.8% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8739911 | +3.5% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9202259 | +9.0% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8227066 | -2.5% |
| `path-report` | 2428068 | LLGo · no LTO | 1932208 | -20.4% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1145597 | -52.8% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1691864 | -30.3% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1156568 | -52.4% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2986127 | +6.2% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1794279 | -36.2% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2659094 | -5.4% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1796487 | -36.1% |
| `word-count` | 2300998 | LLGo · no LTO | 1763351 | -23.4% |
| `word-count` | 2300998 | LLGo · deadcode drop | 1000506 | -56.5% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1539079 | -33.1% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1010622 | -56.1% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.663x | 10 |
| LLGo · deadcode drop | 6.409x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.143x | 10 |
| LLGo · full LTO + GlobalDCE | 6.221x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1785242 | +936.1% |
| `base64` | 172302 | LLGo · deadcode drop | 1028911 | +497.2% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1496830 | +768.7% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 972815 | +464.6% |
| `checksum` | 169609 | LLGo · no LTO | 1768324 | +942.6% |
| `checksum` | 169609 | LLGo · deadcode drop | 1017288 | +499.8% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1462593 | +762.3% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 941767 | +455.3% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2649788 | +1502.2% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1494501 | +803.6% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2327551 | +1307.4% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1471537 | +789.8% |
| `fibonacci` | 141855 | LLGo · no LTO | 1148977 | +710.0% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 922397 | +550.2% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 904137 | +537.4% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 774107 | +445.7% |
| `glob` | 136553 | LLGo · no LTO | 1796261 | +1215.4% |
| `glob` | 136553 | LLGo · deadcode drop | 1018708 | +646.0% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1571253 | +1050.7% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1034607 | +657.7% |
| `grep` | 155984 | LLGo · no LTO | 2408722 | +1444.2% |
| `grep` | 155984 | LLGo · deadcode drop | 1509170 | +867.5% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2008252 | +1187.5% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1411496 | +804.9% |
| `json-wasi` | 525666 | LLGo · no LTO | 3864877 | +635.2% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2206207 | +319.7% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3488477 | +563.6% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2336090 | +344.4% |
| `llimport` | — | LLGo · no LTO | 10276810 | — |
| `llimport` | — | LLGo · deadcode drop | 8739911 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9202259 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8227066 | — |
| `path-report` | 194133 | LLGo · no LTO | 1932208 | +895.3% |
| `path-report` | 194133 | LLGo · deadcode drop | 1145597 | +490.1% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1691864 | +771.5% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1156568 | +495.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2986127 | +748.4% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1794279 | +409.8% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2659094 | +655.5% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1796487 | +410.4% |
| `word-count` | 164053 | LLGo · no LTO | 1763351 | +974.9% |
| `word-count` | 164053 | LLGo · deadcode drop | 1000506 | +509.9% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1539079 | +838.2% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1010622 | +516.0% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.275x | 11 |
| LLGo · deadcode drop | 0.275x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.407x | 11 |
| LLGo · full LTO + GlobalDCE | 0.300x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 485448 | -78.7% |
| `base64` | 2275731 | LLGo · deadcode drop | 485448 | -78.7% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 722606 | -68.2% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 511167 | -77.5% |
| `checksum` | 2264417 | LLGo · no LTO | 474866 | -79.0% |
| `checksum` | 2264417 | LLGo · deadcode drop | 474866 | -79.0% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 708745 | -68.7% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 494929 | -78.1% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 795219 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 795219 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1375009 | -47.3% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 887482 | -66.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 410603 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 410603 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 419347 | -81.2% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 379138 | -83.0% |
| `glob` | 2257634 | LLGo · no LTO | 462869 | -79.5% |
| `glob` | 2257634 | LLGo · deadcode drop | 462869 | -79.5% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 817794 | -63.8% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 577559 | -74.4% |
| `grep` | 2848917 | LLGo · no LTO | 797309 | -72.0% |
| `grep` | 2848917 | LLGo · deadcode drop | 797309 | -72.0% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1121656 | -60.6% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 822071 | -71.1% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1314439 | -60.3% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1314439 | -60.3% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2213672 | -33.2% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1504178 | -54.6% |
| `llimport` | 8423078 | LLGo · no LTO | 5987024 | -28.9% |
| `llimport` | 8423078 | LLGo · deadcode drop | 5987024 | -28.9% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6016475 | -28.6% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5763969 | -31.6% |
| `path-report` | 2381190 | LLGo · no LTO | 568888 | -76.1% |
| `path-report` | 2381190 | LLGo · deadcode drop | 568888 | -76.1% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 917117 | -61.5% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 676870 | -71.6% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 953650 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 953650 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1558894 | -43.9% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1054940 | -62.1% |
| `word-count` | 2253620 | LLGo · no LTO | 460614 | -79.6% |
| `word-count` | 2253620 | LLGo · deadcode drop | 460614 | -79.6% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 791015 | -64.9% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 567264 | -74.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.265x | 10 |
| LLGo · deadcode drop | 4.265x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.561x | 10 |
| LLGo · full LTO + GlobalDCE | 4.710x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 485448 | +401.7% |
| `base64` | 96760 | LLGo · deadcode drop | 485448 | +401.7% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 722606 | +646.8% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 511167 | +428.3% |
| `checksum` | 92685 | LLGo · no LTO | 474866 | +412.3% |
| `checksum` | 92685 | LLGo · deadcode drop | 474866 | +412.3% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 708745 | +664.7% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 494929 | +434.0% |
| `conv-wasi` | 201149 | LLGo · no LTO | 795219 | +295.3% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 795219 | +295.3% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1375009 | +583.6% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 887482 | +341.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 410603 | +558.2% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 410603 | +558.2% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 419347 | +572.2% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 379138 | +507.7% |
| `glob` | 93153 | LLGo · no LTO | 462869 | +396.9% |
| `glob` | 93153 | LLGo · deadcode drop | 462869 | +396.9% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 817794 | +777.9% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 577559 | +520.0% |
| `grep` | 303772 | LLGo · no LTO | 797309 | +162.5% |
| `grep` | 303772 | LLGo · deadcode drop | 797309 | +162.5% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1121656 | +269.2% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 822071 | +170.6% |
| `json-wasi` | 493590 | LLGo · no LTO | 1314439 | +166.3% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1314439 | +166.3% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2213672 | +348.5% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1504178 | +204.7% |
| `llimport` | — | LLGo · no LTO | 5987024 | — |
| `llimport` | — | LLGo · deadcode drop | 5987024 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6016475 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5763969 | — |
| `path-report` | 116889 | LLGo · no LTO | 568888 | +386.7% |
| `path-report` | 116889 | LLGo · deadcode drop | 568888 | +386.7% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 917117 | +684.6% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 676870 | +479.1% |
| `sha-wasi` | 287449 | LLGo · no LTO | 953650 | +231.8% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 953650 | +231.8% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1558894 | +442.3% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1054940 | +267.0% |
| `word-count` | 86834 | LLGo · no LTO | 460614 | +430.5% |
| `word-count` | 86834 | LLGo · deadcode drop | 460614 | +430.5% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 791015 | +811.0% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 567264 | +553.3% |
