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
| LLGo · deadcode drop | 0.529x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.733x | 11 |
| LLGo · full LTO + GlobalDCE | 0.510x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1780973 | -23.3% |
| `base64` | 2322402 | LLGo · deadcode drop | 1025794 | -55.8% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1488690 | -35.9% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 964941 | -58.5% |
| `checksum` | 2311672 | LLGo · no LTO | 1764384 | -23.7% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1014100 | -56.1% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1455369 | -37.0% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 934424 | -59.6% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2645804 | +0.3% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1491390 | -43.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2320241 | -12.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1464457 | -44.5% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1144811 | -49.7% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 919247 | -59.6% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 896767 | -60.6% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 766815 | -66.3% |
| `grep` | 2871426 | LLGo · no LTO | 2404862 | -16.2% |
| `grep` | 2871426 | LLGo · deadcode drop | 1506125 | -47.5% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2000915 | -30.3% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1403909 | -51.1% |
| `glob` | 2305059 | LLGo · no LTO | 1791978 | -22.3% |
| `glob` | 2305059 | LLGo · deadcode drop | 1015511 | -55.9% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1563701 | -32.2% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1027282 | -55.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3861041 | +15.7% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2202708 | -34.0% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3480749 | +4.3% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2327491 | -30.3% |
| `llimport` | 8440671 | LLGo · no LTO | 10275388 | +21.7% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8737853 | +3.5% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9201392 | +9.0% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8226490 | -2.5% |
| `path-report` | 2428068 | LLGo · no LTO | 1927989 | -20.6% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1142467 | -52.9% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1684375 | -30.6% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1149214 | -52.7% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2982195 | +6.1% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1791254 | -36.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2651220 | -5.7% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1788772 | -36.4% |
| `word-count` | 2300998 | LLGo · no LTO | 1759063 | -23.6% |
| `word-count` | 2300998 | LLGo · deadcode drop | 997088 | -56.7% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1531473 | -33.4% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1003149 | -56.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.641x | 10 |
| LLGo · deadcode drop | 6.392x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.102x | 10 |
| LLGo · full LTO + GlobalDCE | 6.181x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1780973 | +933.6% |
| `base64` | 172302 | LLGo · deadcode drop | 1025794 | +495.3% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1488690 | +764.0% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 964941 | +460.0% |
| `checksum` | 169609 | LLGo · no LTO | 1764384 | +940.3% |
| `checksum` | 169609 | LLGo · deadcode drop | 1014100 | +497.9% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1455369 | +758.1% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 934424 | +450.9% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2645804 | +1499.8% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1491390 | +801.8% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2320241 | +1302.9% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1464457 | +785.5% |
| `fibonacci` | 141855 | LLGo · no LTO | 1144811 | +707.0% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 919247 | +548.0% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 896767 | +532.2% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 766815 | +440.6% |
| `grep` | 155984 | LLGo · no LTO | 2404862 | +1441.7% |
| `grep` | 155984 | LLGo · deadcode drop | 1506125 | +865.6% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2000915 | +1182.8% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1403909 | +800.0% |
| `glob` | 136553 | LLGo · no LTO | 1791978 | +1212.3% |
| `glob` | 136553 | LLGo · deadcode drop | 1015511 | +643.7% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1563701 | +1045.1% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1027282 | +652.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 3861041 | +634.5% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2202708 | +319.0% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3480749 | +562.2% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2327491 | +342.8% |
| `llimport` | — | LLGo · no LTO | 10275388 | — |
| `llimport` | — | LLGo · deadcode drop | 8737853 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9201392 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8226490 | — |
| `path-report` | 194133 | LLGo · no LTO | 1927989 | +893.1% |
| `path-report` | 194133 | LLGo · deadcode drop | 1142467 | +488.5% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1684375 | +767.6% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1149214 | +492.0% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2982195 | +747.3% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1791254 | +408.9% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2651220 | +653.2% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1788772 | +408.2% |
| `word-count` | 164053 | LLGo · no LTO | 1759063 | +972.3% |
| `word-count` | 164053 | LLGo · deadcode drop | 997088 | +507.8% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1531473 | +833.5% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1003149 | +511.5% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.275x | 11 |
| LLGo · deadcode drop | 0.275x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.406x | 11 |
| LLGo · full LTO + GlobalDCE | 0.300x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 484895 | -78.7% |
| `base64` | 2275731 | LLGo · deadcode drop | 484895 | -78.7% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 721938 | -68.3% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 510455 | -77.6% |
| `checksum` | 2264417 | LLGo · no LTO | 474319 | -79.1% |
| `checksum` | 2264417 | LLGo · deadcode drop | 474319 | -79.1% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 708087 | -68.7% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 494219 | -78.2% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 794827 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 794827 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1371614 | -47.4% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 886787 | -66.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 410081 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 410081 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 418520 | -81.2% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 378329 | -83.0% |
| `grep` | 2848917 | LLGo · no LTO | 796609 | -72.0% |
| `grep` | 2848917 | LLGo · deadcode drop | 796609 | -72.0% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1120804 | -60.7% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 821189 | -71.2% |
| `glob` | 2257634 | LLGo · no LTO | 462325 | -79.5% |
| `glob` | 2257634 | LLGo · deadcode drop | 462325 | -79.5% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 817134 | -63.8% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 576853 | -74.4% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1313883 | -60.4% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1313883 | -60.4% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2209719 | -33.3% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1502878 | -54.7% |
| `llimport` | 8423078 | LLGo · no LTO | 5984037 | -29.0% |
| `llimport` | 8423078 | LLGo · deadcode drop | 5984037 | -29.0% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6013546 | -28.6% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5761001 | -31.6% |
| `path-report` | 2381190 | LLGo · no LTO | 568325 | -76.1% |
| `path-report` | 2381190 | LLGo · deadcode drop | 568325 | -76.1% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 916447 | -61.5% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 676162 | -71.6% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 953247 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 953247 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1555260 | -44.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1054271 | -62.1% |
| `word-count` | 2253620 | LLGo · no LTO | 460049 | -79.6% |
| `word-count` | 2253620 | LLGo · deadcode drop | 460049 | -79.6% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 790357 | -64.9% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 566560 | -74.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.261x | 10 |
| LLGo · deadcode drop | 4.261x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.552x | 10 |
| LLGo · full LTO + GlobalDCE | 4.704x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 484895 | +401.1% |
| `base64` | 96760 | LLGo · deadcode drop | 484895 | +401.1% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 721938 | +646.1% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 510455 | +427.5% |
| `checksum` | 92685 | LLGo · no LTO | 474319 | +411.8% |
| `checksum` | 92685 | LLGo · deadcode drop | 474319 | +411.8% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 708087 | +664.0% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 494219 | +433.2% |
| `conv-wasi` | 201149 | LLGo · no LTO | 794827 | +295.1% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 794827 | +295.1% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1371614 | +581.9% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 886787 | +340.9% |
| `fibonacci` | 62386 | LLGo · no LTO | 410081 | +557.3% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 410081 | +557.3% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 418520 | +570.9% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 378329 | +506.4% |
| `grep` | 303772 | LLGo · no LTO | 796609 | +162.2% |
| `grep` | 303772 | LLGo · deadcode drop | 796609 | +162.2% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1120804 | +269.0% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 821189 | +170.3% |
| `glob` | 93153 | LLGo · no LTO | 462325 | +396.3% |
| `glob` | 93153 | LLGo · deadcode drop | 462325 | +396.3% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 817134 | +777.2% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 576853 | +519.3% |
| `json-wasi` | 493590 | LLGo · no LTO | 1313883 | +166.2% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1313883 | +166.2% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2209719 | +347.7% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1502878 | +204.5% |
| `llimport` | — | LLGo · no LTO | 5984037 | — |
| `llimport` | — | LLGo · deadcode drop | 5984037 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6013546 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5761001 | — |
| `path-report` | 116889 | LLGo · no LTO | 568325 | +386.2% |
| `path-report` | 116889 | LLGo · deadcode drop | 568325 | +386.2% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 916447 | +684.0% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 676162 | +478.5% |
| `sha-wasi` | 287449 | LLGo · no LTO | 953247 | +231.6% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 953247 | +231.6% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1555260 | +441.1% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1054271 | +266.8% |
| `word-count` | 86834 | LLGo · no LTO | 460049 | +429.8% |
| `word-count` | 86834 | LLGo · deadcode drop | 460049 | +429.8% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 790357 | +810.2% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 566560 | +552.5% |
