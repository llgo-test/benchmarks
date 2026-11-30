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
| LLGo · no LTO | 0.861x | 11 |
| LLGo · deadcode drop | 0.536x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.740x | 11 |
| LLGo · full LTO + GlobalDCE | 0.516x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1791994 | -22.8% |
| `base64` | 2322402 | LLGo · deadcode drop | 1033563 | -55.5% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1500204 | -35.4% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 973462 | -58.1% |
| `checksum` | 2311672 | LLGo · no LTO | 1775314 | -23.2% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1021931 | -55.8% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1467114 | -36.5% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 942949 | -59.2% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2674114 | +1.4% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1516277 | -42.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2341671 | -11.2% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1482452 | -43.8% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1153171 | -49.3% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 927298 | -59.2% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 904948 | -60.2% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 774991 | -65.9% |
| `grep` | 2871426 | LLGo · no LTO | 2424633 | -15.6% |
| `grep` | 2871426 | LLGo · deadcode drop | 1522897 | -47.0% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2022923 | -29.5% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1422602 | -50.5% |
| `glob` | 2305059 | LLGo · no LTO | 1819584 | -21.1% |
| `glob` | 2305059 | LLGo · deadcode drop | 1039949 | -54.9% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1584032 | -31.3% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1044303 | -54.7% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3886108 | +16.4% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2222742 | -33.4% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3504891 | +5.0% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2346673 | -29.7% |
| `llimport` | 8440671 | LLGo · no LTO | 10311096 | +22.2% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8769239 | +3.9% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9240733 | +9.5% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8262592 | -2.1% |
| `path-report` | 2428068 | LLGo · no LTO | 1955827 | -19.4% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1167030 | -51.9% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1705000 | -29.8% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1166531 | -52.0% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 3010617 | +7.1% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1816343 | -35.4% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2672825 | -4.9% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1807239 | -35.7% |
| `word-count` | 2300998 | LLGo · no LTO | 1786683 | -22.4% |
| `word-count` | 2300998 | LLGo · deadcode drop | 1021546 | -55.6% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1551895 | -32.6% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1020316 | -55.7% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.748x | 10 |
| LLGo · deadcode drop | 6.485x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.192x | 10 |
| LLGo · full LTO + GlobalDCE | 6.257x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1791994 | +940.0% |
| `base64` | 172302 | LLGo · deadcode drop | 1033563 | +499.9% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1500204 | +770.7% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 973462 | +465.0% |
| `checksum` | 169609 | LLGo · no LTO | 1775314 | +946.7% |
| `checksum` | 169609 | LLGo · deadcode drop | 1021931 | +502.5% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1467114 | +765.0% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 942949 | +456.0% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2674114 | +1516.9% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1516277 | +816.8% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2341671 | +1315.9% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1482452 | +796.4% |
| `fibonacci` | 141855 | LLGo · no LTO | 1153171 | +712.9% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 927298 | +553.7% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 904948 | +537.9% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 774991 | +446.3% |
| `grep` | 155984 | LLGo · no LTO | 2424633 | +1454.4% |
| `grep` | 155984 | LLGo · deadcode drop | 1522897 | +876.3% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2022923 | +1196.9% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1422602 | +812.0% |
| `glob` | 136553 | LLGo · no LTO | 1819584 | +1232.5% |
| `glob` | 136553 | LLGo · deadcode drop | 1039949 | +661.6% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1584032 | +1060.0% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1044303 | +664.8% |
| `json-wasi` | 525666 | LLGo · no LTO | 3886108 | +639.3% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2222742 | +322.8% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3504891 | +566.8% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2346673 | +346.4% |
| `llimport` | — | LLGo · no LTO | 10311096 | — |
| `llimport` | — | LLGo · deadcode drop | 8769239 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9240733 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8262592 | — |
| `path-report` | 194133 | LLGo · no LTO | 1955827 | +907.5% |
| `path-report` | 194133 | LLGo · deadcode drop | 1167030 | +501.1% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1705000 | +778.3% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1166531 | +500.9% |
| `sha-wasi` | 351971 | LLGo · no LTO | 3010617 | +755.4% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1816343 | +416.0% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2672825 | +659.4% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1807239 | +413.5% |
| `word-count` | 164053 | LLGo · no LTO | 1786683 | +989.1% |
| `word-count` | 164053 | LLGo · deadcode drop | 1021546 | +522.7% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1551895 | +846.0% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1020316 | +521.9% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.283x | 11 |
| LLGo · deadcode drop | 0.283x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.414x | 11 |
| LLGo · full LTO + GlobalDCE | 0.306x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 493422 | -78.3% |
| `base64` | 2275731 | LLGo · deadcode drop | 493422 | -78.3% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 733343 | -67.8% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 518594 | -77.2% |
| `checksum` | 2264417 | LLGo · no LTO | 482842 | -78.7% |
| `checksum` | 2264417 | LLGo · deadcode drop | 482842 | -78.7% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 719476 | -68.2% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 502353 | -77.8% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 821300 | -68.5% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 821300 | -68.5% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1395454 | -46.5% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 905526 | -65.3% |
| `fibonacci` | 2230899 | LLGo · no LTO | 416051 | -81.4% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 416051 | -81.4% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 424446 | -81.0% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 384394 | -82.8% |
| `grep` | 2848917 | LLGo · no LTO | 814955 | -71.4% |
| `grep` | 2848917 | LLGo · deadcode drop | 814955 | -71.4% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1147584 | -59.7% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 842213 | -70.4% |
| `glob` | 2257634 | LLGo · no LTO | 487562 | -78.4% |
| `glob` | 2257634 | LLGo · deadcode drop | 487562 | -78.4% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 839825 | -62.8% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 594697 | -73.7% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1337339 | -59.7% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1337339 | -59.7% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2242496 | -32.3% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1524697 | -54.0% |
| `llimport` | 8423078 | LLGo · no LTO | 6071676 | -27.9% |
| `llimport` | 8423078 | LLGo · deadcode drop | 6071676 | -27.9% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6096699 | -27.6% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5851646 | -30.5% |
| `path-report` | 2381190 | LLGo · no LTO | 593815 | -75.1% |
| `path-report` | 2381190 | LLGo · deadcode drop | 593815 | -75.1% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 939409 | -60.5% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 694269 | -70.8% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 983064 | -64.7% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 983064 | -64.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1582553 | -43.1% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1076443 | -61.3% |
| `word-count` | 2253620 | LLGo · no LTO | 485287 | -78.5% |
| `word-count` | 2253620 | LLGo · deadcode drop | 485287 | -78.5% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 811560 | -64.0% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 584468 | -74.1% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.392x | 10 |
| LLGo · deadcode drop | 4.392x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.683x | 10 |
| LLGo · full LTO + GlobalDCE | 4.808x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 493422 | +409.9% |
| `base64` | 96760 | LLGo · deadcode drop | 493422 | +409.9% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 733343 | +657.9% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 518594 | +436.0% |
| `checksum` | 92685 | LLGo · no LTO | 482842 | +420.9% |
| `checksum` | 92685 | LLGo · deadcode drop | 482842 | +420.9% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 719476 | +676.3% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 502353 | +442.0% |
| `conv-wasi` | 201149 | LLGo · no LTO | 821300 | +308.3% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 821300 | +308.3% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1395454 | +593.7% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 905526 | +350.2% |
| `fibonacci` | 62386 | LLGo · no LTO | 416051 | +566.9% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 416051 | +566.9% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 424446 | +580.4% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 384394 | +516.2% |
| `grep` | 303772 | LLGo · no LTO | 814955 | +168.3% |
| `grep` | 303772 | LLGo · deadcode drop | 814955 | +168.3% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1147584 | +277.8% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 842213 | +177.3% |
| `glob` | 93153 | LLGo · no LTO | 487562 | +423.4% |
| `glob` | 93153 | LLGo · deadcode drop | 487562 | +423.4% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 839825 | +801.6% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 594697 | +538.4% |
| `json-wasi` | 493590 | LLGo · no LTO | 1337339 | +170.9% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1337339 | +170.9% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2242496 | +354.3% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1524697 | +208.9% |
| `llimport` | — | LLGo · no LTO | 6071676 | — |
| `llimport` | — | LLGo · deadcode drop | 6071676 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6096699 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5851646 | — |
| `path-report` | 116889 | LLGo · no LTO | 593815 | +408.0% |
| `path-report` | 116889 | LLGo · deadcode drop | 593815 | +408.0% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 939409 | +703.7% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 694269 | +494.0% |
| `sha-wasi` | 287449 | LLGo · no LTO | 983064 | +242.0% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 983064 | +242.0% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1582553 | +450.6% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1076443 | +274.5% |
| `word-count` | 86834 | LLGo · no LTO | 485287 | +458.9% |
| `word-count` | 86834 | LLGo · deadcode drop | 485287 | +458.9% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 811560 | +834.6% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 584468 | +573.1% |
