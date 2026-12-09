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
| LLGo · full LTO (GlobalDCE off) | 0.732x | 11 |
| LLGo · full LTO + GlobalDCE | 0.510x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1780028 | -23.4% |
| `base64` | 2322402 | LLGo · deadcode drop | 1025004 | -55.9% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1487810 | -35.9% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 964072 | -58.5% |
| `checksum` | 2311672 | LLGo · no LTO | 1763446 | -23.7% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1013308 | -56.2% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1454480 | -37.1% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 933533 | -59.6% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2644864 | +0.2% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1490622 | -43.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2319355 | -12.1% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1463563 | -44.5% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1143863 | -49.7% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 918454 | -59.6% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 895868 | -60.6% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 765930 | -66.3% |
| `grep` | 2871426 | LLGo · no LTO | 2403934 | -16.3% |
| `grep` | 2871426 | LLGo · deadcode drop | 1505350 | -47.6% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2000102 | -30.3% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1403015 | -51.1% |
| `glob` | 2305059 | LLGo · no LTO | 1791049 | -22.3% |
| `glob` | 2305059 | LLGo · deadcode drop | 1014747 | -56.0% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1562798 | -32.2% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1026383 | -55.5% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3860113 | +15.6% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2201940 | -34.0% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3479857 | +4.2% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2326598 | -30.3% |
| `llimport` | 8440671 | LLGo · no LTO | 10274447 | +21.7% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8736927 | +3.5% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9200497 | +9.0% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8225601 | -2.5% |
| `path-report` | 2428068 | LLGo · no LTO | 1927028 | -20.6% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1141683 | -53.0% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1683482 | -30.7% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1148403 | -52.7% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2981264 | +6.1% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1790468 | -36.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2650330 | -5.7% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1787890 | -36.4% |
| `word-count` | 2300998 | LLGo · no LTO | 1758140 | -23.6% |
| `word-count` | 2300998 | LLGo · deadcode drop | 996318 | -56.7% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1530576 | -33.5% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1002266 | -56.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.636x | 10 |
| LLGo · deadcode drop | 6.388x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.097x | 10 |
| LLGo · full LTO + GlobalDCE | 6.177x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1780028 | +933.1% |
| `base64` | 172302 | LLGo · deadcode drop | 1025004 | +494.9% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1487810 | +763.5% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 964072 | +459.5% |
| `checksum` | 169609 | LLGo · no LTO | 1763446 | +939.7% |
| `checksum` | 169609 | LLGo · deadcode drop | 1013308 | +497.4% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1454480 | +757.5% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 933533 | +450.4% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2644864 | +1499.2% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1490622 | +801.3% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2319355 | +1302.4% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1463563 | +784.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 1143863 | +706.4% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 918454 | +547.5% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 895868 | +531.5% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 765930 | +439.9% |
| `grep` | 155984 | LLGo · no LTO | 2403934 | +1441.1% |
| `grep` | 155984 | LLGo · deadcode drop | 1505350 | +865.1% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2000102 | +1182.2% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1403015 | +799.5% |
| `glob` | 136553 | LLGo · no LTO | 1791049 | +1211.6% |
| `glob` | 136553 | LLGo · deadcode drop | 1014747 | +643.1% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1562798 | +1044.5% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1026383 | +651.6% |
| `json-wasi` | 525666 | LLGo · no LTO | 3860113 | +634.3% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2201940 | +318.9% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3479857 | +562.0% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2326598 | +342.6% |
| `llimport` | — | LLGo · no LTO | 10274447 | — |
| `llimport` | — | LLGo · deadcode drop | 8736927 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9200497 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8225601 | — |
| `path-report` | 194133 | LLGo · no LTO | 1927028 | +892.6% |
| `path-report` | 194133 | LLGo · deadcode drop | 1141683 | +488.1% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1683482 | +767.2% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1148403 | +491.6% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2981264 | +747.0% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1790468 | +408.7% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2650330 | +653.0% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1787890 | +408.0% |
| `word-count` | 164053 | LLGo · no LTO | 1758140 | +971.7% |
| `word-count` | 164053 | LLGo · deadcode drop | 996318 | +507.3% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1530576 | +833.0% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1002266 | +510.9% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.275x | 11 |
| LLGo · deadcode drop | 0.275x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.406x | 11 |
| LLGo · full LTO + GlobalDCE | 0.299x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 484573 | -78.7% |
| `base64` | 2275731 | LLGo · deadcode drop | 484573 | -78.7% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 721512 | -68.3% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 510029 | -77.6% |
| `checksum` | 2264417 | LLGo · no LTO | 473997 | -79.1% |
| `checksum` | 2264417 | LLGo · deadcode drop | 473997 | -79.1% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 707653 | -68.7% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 493793 | -78.2% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 794505 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 794505 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1371173 | -47.4% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 886361 | -66.0% |
| `fibonacci` | 2230899 | LLGo · no LTO | 409759 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 409759 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 418094 | -81.3% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 377903 | -83.1% |
| `grep` | 2848917 | LLGo · no LTO | 796296 | -72.0% |
| `grep` | 2848917 | LLGo · deadcode drop | 796296 | -72.0% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1120387 | -60.7% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 820772 | -71.2% |
| `glob` | 2257634 | LLGo · no LTO | 462012 | -79.5% |
| `glob` | 2257634 | LLGo · deadcode drop | 462012 | -79.5% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 816693 | -63.8% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 576420 | -74.5% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1313574 | -60.4% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1313574 | -60.4% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2209286 | -33.3% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1502445 | -54.7% |
| `llimport` | 8423078 | LLGo · no LTO | 5983728 | -29.0% |
| `llimport` | 8423078 | LLGo · deadcode drop | 5983728 | -29.0% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6013113 | -28.6% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5760568 | -31.6% |
| `path-report` | 2381190 | LLGo · no LTO | 568012 | -76.1% |
| `path-report` | 2381190 | LLGo · deadcode drop | 568012 | -76.1% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 916030 | -61.5% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 675737 | -71.6% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 952934 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 952934 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1554819 | -44.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1053838 | -62.1% |
| `word-count` | 2253620 | LLGo · no LTO | 459736 | -79.6% |
| `word-count` | 2253620 | LLGo · deadcode drop | 459736 | -79.6% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 789931 | -64.9% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 566134 | -74.9% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.258x | 10 |
| LLGo · deadcode drop | 4.258x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.549x | 10 |
| LLGo · full LTO + GlobalDCE | 4.701x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 484573 | +400.8% |
| `base64` | 96760 | LLGo · deadcode drop | 484573 | +400.8% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 721512 | +645.7% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 510029 | +427.1% |
| `checksum` | 92685 | LLGo · no LTO | 473997 | +411.4% |
| `checksum` | 92685 | LLGo · deadcode drop | 473997 | +411.4% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 707653 | +663.5% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 493793 | +432.8% |
| `conv-wasi` | 201149 | LLGo · no LTO | 794505 | +295.0% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 794505 | +295.0% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1371173 | +581.7% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 886361 | +340.6% |
| `fibonacci` | 62386 | LLGo · no LTO | 409759 | +556.8% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 409759 | +556.8% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 418094 | +570.2% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 377903 | +505.7% |
| `grep` | 303772 | LLGo · no LTO | 796296 | +162.1% |
| `grep` | 303772 | LLGo · deadcode drop | 796296 | +162.1% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1120387 | +268.8% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 820772 | +170.2% |
| `glob` | 93153 | LLGo · no LTO | 462012 | +396.0% |
| `glob` | 93153 | LLGo · deadcode drop | 462012 | +396.0% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 816693 | +776.7% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 576420 | +518.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1313574 | +166.1% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1313574 | +166.1% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2209286 | +347.6% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1502445 | +204.4% |
| `llimport` | — | LLGo · no LTO | 5983728 | — |
| `llimport` | — | LLGo · deadcode drop | 5983728 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6013113 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5760568 | — |
| `path-report` | 116889 | LLGo · no LTO | 568012 | +385.9% |
| `path-report` | 116889 | LLGo · deadcode drop | 568012 | +385.9% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 916030 | +683.7% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 675737 | +478.1% |
| `sha-wasi` | 287449 | LLGo · no LTO | 952934 | +231.5% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 952934 | +231.5% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1554819 | +440.9% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1053838 | +266.6% |
| `word-count` | 86834 | LLGo · no LTO | 459736 | +429.4% |
| `word-count` | 86834 | LLGo · deadcode drop | 459736 | +429.4% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 789931 | +809.7% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 566134 | +552.0% |
