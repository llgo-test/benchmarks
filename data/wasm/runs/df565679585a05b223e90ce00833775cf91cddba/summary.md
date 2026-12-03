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
| LLGo · no LTO | 0.853x | 11 |
| LLGo · deadcode drop | 0.528x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.735x | 11 |
| LLGo · full LTO + GlobalDCE | 0.511x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1780614 | -23.3% |
| `base64` | 2322402 | LLGo · deadcode drop | 1022899 | -56.0% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1492280 | -35.7% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 965581 | -58.4% |
| `checksum` | 2311672 | LLGo · no LTO | 1763927 | -23.7% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1011255 | -56.3% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1459260 | -36.9% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 935113 | -59.5% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2646448 | +0.3% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1489320 | -43.6% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2325266 | -11.9% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1466060 | -44.4% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1141760 | -49.8% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 916609 | -59.7% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 897111 | -60.6% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 767154 | -66.3% |
| `grep` | 2871426 | LLGo · no LTO | 2405691 | -16.2% |
| `grep` | 2871426 | LLGo · deadcode drop | 1504573 | -47.6% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2006343 | -30.1% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1405940 | -51.0% |
| `glob` | 2305059 | LLGo · no LTO | 1791636 | -22.3% |
| `glob` | 2305059 | LLGo · deadcode drop | 1012677 | -56.1% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1567686 | -32.0% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1027975 | -55.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3864398 | +15.8% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2201761 | -34.0% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3488440 | +4.5% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2330211 | -30.2% |
| `llimport` | 8440671 | LLGo · no LTO | 10300671 | +22.0% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8759186 | +3.8% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9230955 | +9.4% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8253134 | -2.2% |
| `path-report` | 2428068 | LLGo · no LTO | 1927862 | -20.6% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1139758 | -53.1% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1688600 | -30.5% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1150197 | -52.6% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2982964 | +6.1% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1789397 | -36.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2656279 | -5.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1790756 | -36.3% |
| `word-count` | 2300998 | LLGo · no LTO | 1758795 | -23.6% |
| `word-count` | 2300998 | LLGo · deadcode drop | 994373 | -56.8% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1535392 | -33.3% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1003909 | -56.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.639x | 10 |
| LLGo · deadcode drop | 6.379x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.122x | 10 |
| LLGo · full LTO + GlobalDCE | 6.187x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1780614 | +933.4% |
| `base64` | 172302 | LLGo · deadcode drop | 1022899 | +493.7% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1492280 | +766.1% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 965581 | +460.4% |
| `checksum` | 169609 | LLGo · no LTO | 1763927 | +940.0% |
| `checksum` | 169609 | LLGo · deadcode drop | 1011255 | +496.2% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1459260 | +760.4% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 935113 | +451.3% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2646448 | +1500.2% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1489320 | +800.5% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2325266 | +1306.0% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1466060 | +786.5% |
| `fibonacci` | 141855 | LLGo · no LTO | 1141760 | +704.9% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 916609 | +546.2% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 897111 | +532.4% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 767154 | +440.8% |
| `grep` | 155984 | LLGo · no LTO | 2405691 | +1442.3% |
| `grep` | 155984 | LLGo · deadcode drop | 1504573 | +864.6% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2006343 | +1186.2% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1405940 | +801.3% |
| `glob` | 136553 | LLGo · no LTO | 1791636 | +1212.0% |
| `glob` | 136553 | LLGo · deadcode drop | 1012677 | +641.6% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1567686 | +1048.0% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1027975 | +652.8% |
| `json-wasi` | 525666 | LLGo · no LTO | 3864398 | +635.1% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2201761 | +318.9% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3488440 | +563.6% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2330211 | +343.3% |
| `llimport` | — | LLGo · no LTO | 10300671 | — |
| `llimport` | — | LLGo · deadcode drop | 8759186 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9230955 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8253134 | — |
| `path-report` | 194133 | LLGo · no LTO | 1927862 | +893.1% |
| `path-report` | 194133 | LLGo · deadcode drop | 1139758 | +487.1% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1688600 | +769.8% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1150197 | +492.5% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2982964 | +747.5% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1789397 | +408.4% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2656279 | +654.7% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1790756 | +408.8% |
| `word-count` | 164053 | LLGo · no LTO | 1758795 | +972.1% |
| `word-count` | 164053 | LLGo · deadcode drop | 994373 | +506.1% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1535392 | +835.9% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1003909 | +511.9% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.276x | 11 |
| LLGo · deadcode drop | 0.276x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.410x | 11 |
| LLGo · full LTO + GlobalDCE | 0.302x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 485634 | -78.7% |
| `base64` | 2275731 | LLGo · deadcode drop | 485634 | -78.7% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 728531 | -68.0% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 513970 | -77.4% |
| `checksum` | 2264417 | LLGo · no LTO | 475087 | -79.0% |
| `checksum` | 2264417 | LLGo · deadcode drop | 475087 | -79.0% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 714701 | -68.4% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 497765 | -78.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 796800 | -69.4% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 796800 | -69.4% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1381375 | -47.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 891222 | -65.8% |
| `fibonacci` | 2230899 | LLGo · no LTO | 410297 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 410297 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 421312 | -81.1% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 381275 | -82.9% |
| `grep` | 2848917 | LLGo · no LTO | 798493 | -72.0% |
| `grep` | 2848917 | LLGo · deadcode drop | 798493 | -72.0% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1132286 | -60.3% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 827816 | -70.9% |
| `glob` | 2257634 | LLGo · no LTO | 463088 | -79.5% |
| `glob` | 2257634 | LLGo · deadcode drop | 463088 | -79.5% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 824515 | -63.5% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 580392 | -74.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1318819 | -60.2% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1318819 | -60.2% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2228318 | -32.8% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1510379 | -54.4% |
| `llimport` | 8423078 | LLGo · no LTO | 6059390 | -28.1% |
| `llimport` | 8423078 | LLGo · deadcode drop | 6059390 | -28.1% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6083970 | -27.8% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5840797 | -30.7% |
| `path-report` | 2381190 | LLGo · no LTO | 569321 | -76.1% |
| `path-report` | 2381190 | LLGo · deadcode drop | 569321 | -76.1% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 924101 | -61.2% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 679981 | -71.4% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 958579 | -65.5% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 958579 | -65.5% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1568446 | -43.6% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1062132 | -61.8% |
| `word-count` | 2253620 | LLGo · no LTO | 460909 | -79.5% |
| `word-count` | 2253620 | LLGo · deadcode drop | 460909 | -79.5% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 797077 | -64.6% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 570192 | -74.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.271x | 10 |
| LLGo · deadcode drop | 4.271x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.608x | 10 |
| LLGo · full LTO + GlobalDCE | 4.735x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 485634 | +401.9% |
| `base64` | 96760 | LLGo · deadcode drop | 485634 | +401.9% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 728531 | +652.9% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 513970 | +431.2% |
| `checksum` | 92685 | LLGo · no LTO | 475087 | +412.6% |
| `checksum` | 92685 | LLGo · deadcode drop | 475087 | +412.6% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 714701 | +671.1% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 497765 | +437.1% |
| `conv-wasi` | 201149 | LLGo · no LTO | 796800 | +296.1% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 796800 | +296.1% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1381375 | +586.7% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 891222 | +343.1% |
| `fibonacci` | 62386 | LLGo · no LTO | 410297 | +557.7% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 410297 | +557.7% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 421312 | +575.3% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 381275 | +511.2% |
| `grep` | 303772 | LLGo · no LTO | 798493 | +162.9% |
| `grep` | 303772 | LLGo · deadcode drop | 798493 | +162.9% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1132286 | +272.7% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 827816 | +172.5% |
| `glob` | 93153 | LLGo · no LTO | 463088 | +397.1% |
| `glob` | 93153 | LLGo · deadcode drop | 463088 | +397.1% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 824515 | +785.1% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 580392 | +523.1% |
| `json-wasi` | 493590 | LLGo · no LTO | 1318819 | +167.2% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1318819 | +167.2% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2228318 | +351.5% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1510379 | +206.0% |
| `llimport` | — | LLGo · no LTO | 6059390 | — |
| `llimport` | — | LLGo · deadcode drop | 6059390 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6083970 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5840797 | — |
| `path-report` | 116889 | LLGo · no LTO | 569321 | +387.1% |
| `path-report` | 116889 | LLGo · deadcode drop | 569321 | +387.1% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 924101 | +690.6% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 679981 | +481.7% |
| `sha-wasi` | 287449 | LLGo · no LTO | 958579 | +233.5% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 958579 | +233.5% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1568446 | +445.6% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1062132 | +269.5% |
| `word-count` | 86834 | LLGo · no LTO | 460909 | +430.8% |
| `word-count` | 86834 | LLGo · deadcode drop | 460909 | +430.8% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 797077 | +817.9% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 570192 | +556.6% |
