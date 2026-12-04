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
| LLGo · deadcode drop | 0.529x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.735x | 11 |
| LLGo · full LTO + GlobalDCE | 0.512x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1784340 | -23.2% |
| `base64` | 2322402 | LLGo · deadcode drop | 1026113 | -55.8% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1494274 | -35.7% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 967447 | -58.3% |
| `checksum` | 2311672 | LLGo · no LTO | 1767655 | -23.5% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1014443 | -56.1% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1461239 | -36.8% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 936963 | -59.5% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2650239 | +0.4% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1492556 | -43.4% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2327297 | -11.8% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1467900 | -44.4% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1144827 | -49.7% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 919313 | -59.6% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 899087 | -60.5% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 769045 | -66.2% |
| `grep` | 2871426 | LLGo · no LTO | 2409626 | -16.1% |
| `grep` | 2871426 | LLGo · deadcode drop | 1507948 | -47.5% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2008276 | -30.1% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1407793 | -51.0% |
| `glob` | 2305059 | LLGo · no LTO | 1795361 | -22.1% |
| `glob` | 2305059 | LLGo · deadcode drop | 1015882 | -55.9% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1569652 | -31.9% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1029813 | -55.3% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3868701 | +15.9% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2205228 | -33.9% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3490714 | +4.6% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2332150 | -30.1% |
| `llimport` | 8440671 | LLGo · no LTO | 10305651 | +22.1% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8763290 | +3.8% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9233418 | +9.4% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8255364 | -2.2% |
| `path-report` | 2428068 | LLGo · no LTO | 1931544 | -20.4% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1142942 | -52.9% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1690564 | -30.4% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1152054 | -52.6% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2986772 | +6.2% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1792636 | -36.2% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2658330 | -5.4% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1792608 | -36.2% |
| `word-count` | 2300998 | LLGo · no LTO | 1762521 | -23.4% |
| `word-count` | 2300998 | LLGo · deadcode drop | 997573 | -56.6% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1537463 | -33.2% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1005772 | -56.3% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.659x | 10 |
| LLGo · deadcode drop | 6.396x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.133x | 10 |
| LLGo · full LTO + GlobalDCE | 6.197x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1784340 | +935.6% |
| `base64` | 172302 | LLGo · deadcode drop | 1026113 | +495.5% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1494274 | +767.2% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 967447 | +461.5% |
| `checksum` | 169609 | LLGo · no LTO | 1767655 | +942.2% |
| `checksum` | 169609 | LLGo · deadcode drop | 1014443 | +498.1% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1461239 | +761.5% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 936963 | +452.4% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2650239 | +1502.5% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1492556 | +802.5% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2327297 | +1307.2% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1467900 | +787.6% |
| `fibonacci` | 141855 | LLGo · no LTO | 1144827 | +707.0% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 919313 | +548.1% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 899087 | +533.8% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 769045 | +442.1% |
| `grep` | 155984 | LLGo · no LTO | 2409626 | +1444.8% |
| `grep` | 155984 | LLGo · deadcode drop | 1507948 | +866.7% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2008276 | +1187.5% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1407793 | +802.5% |
| `glob` | 136553 | LLGo · no LTO | 1795361 | +1214.8% |
| `glob` | 136553 | LLGo · deadcode drop | 1015882 | +643.9% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1569652 | +1049.5% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1029813 | +654.1% |
| `json-wasi` | 525666 | LLGo · no LTO | 3868701 | +636.0% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2205228 | +319.5% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3490714 | +564.1% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2332150 | +343.7% |
| `llimport` | — | LLGo · no LTO | 10305651 | — |
| `llimport` | — | LLGo · deadcode drop | 8763290 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9233418 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8255364 | — |
| `path-report` | 194133 | LLGo · no LTO | 1931544 | +895.0% |
| `path-report` | 194133 | LLGo · deadcode drop | 1142942 | +488.7% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1690564 | +770.8% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1152054 | +493.4% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2986772 | +748.6% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1792636 | +409.3% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2658330 | +655.3% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1792608 | +409.3% |
| `word-count` | 164053 | LLGo · no LTO | 1762521 | +974.4% |
| `word-count` | 164053 | LLGo · deadcode drop | 997573 | +508.1% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1537463 | +837.2% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1005772 | +513.1% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.276x | 11 |
| LLGo · deadcode drop | 0.276x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.410x | 11 |
| LLGo · full LTO + GlobalDCE | 0.302x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 486772 | -78.6% |
| `base64` | 2275731 | LLGo · deadcode drop | 486772 | -78.6% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 729436 | -67.9% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 514707 | -77.4% |
| `checksum` | 2264417 | LLGo · no LTO | 476229 | -79.0% |
| `checksum` | 2264417 | LLGo · deadcode drop | 476229 | -79.0% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 715598 | -68.4% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 498502 | -78.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 797906 | -69.4% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 797906 | -69.4% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1382487 | -47.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 892177 | -65.8% |
| `fibonacci` | 2230899 | LLGo · no LTO | 411439 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 411439 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 422217 | -81.1% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 382012 | -82.9% |
| `grep` | 2848917 | LLGo · no LTO | 800240 | -71.9% |
| `grep` | 2848917 | LLGo · deadcode drop | 800240 | -71.9% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1133402 | -60.2% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 828781 | -70.9% |
| `glob` | 2257634 | LLGo · no LTO | 464244 | -79.4% |
| `glob` | 2257634 | LLGo · deadcode drop | 464244 | -79.4% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 825413 | -63.4% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 581129 | -74.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1320154 | -60.2% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1320154 | -60.2% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2229466 | -32.7% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1511358 | -54.4% |
| `llimport` | 8423078 | LLGo · no LTO | 6061650 | -28.0% |
| `llimport` | 8423078 | LLGo · deadcode drop | 6061650 | -28.0% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6085154 | -27.8% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5841804 | -30.6% |
| `path-report` | 2381190 | LLGo · no LTO | 570482 | -76.0% |
| `path-report` | 2381190 | LLGo · deadcode drop | 570482 | -76.0% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 925008 | -61.2% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 680710 | -71.4% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 959686 | -65.5% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 959686 | -65.5% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1569579 | -43.6% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1063070 | -61.8% |
| `word-count` | 2253620 | LLGo · no LTO | 462049 | -79.5% |
| `word-count` | 2253620 | LLGo · deadcode drop | 462049 | -79.5% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 797983 | -64.6% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 570929 | -74.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.279x | 10 |
| LLGo · deadcode drop | 4.279x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.615x | 10 |
| LLGo · full LTO + GlobalDCE | 4.741x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 486772 | +403.1% |
| `base64` | 96760 | LLGo · deadcode drop | 486772 | +403.1% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 729436 | +653.9% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 514707 | +431.9% |
| `checksum` | 92685 | LLGo · no LTO | 476229 | +413.8% |
| `checksum` | 92685 | LLGo · deadcode drop | 476229 | +413.8% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 715598 | +672.1% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 498502 | +437.8% |
| `conv-wasi` | 201149 | LLGo · no LTO | 797906 | +296.7% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 797906 | +296.7% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1382487 | +587.3% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 892177 | +343.5% |
| `fibonacci` | 62386 | LLGo · no LTO | 411439 | +559.5% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 411439 | +559.5% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 422217 | +576.8% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 382012 | +512.3% |
| `grep` | 303772 | LLGo · no LTO | 800240 | +163.4% |
| `grep` | 303772 | LLGo · deadcode drop | 800240 | +163.4% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1133402 | +273.1% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 828781 | +172.8% |
| `glob` | 93153 | LLGo · no LTO | 464244 | +398.4% |
| `glob` | 93153 | LLGo · deadcode drop | 464244 | +398.4% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 825413 | +786.1% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 581129 | +523.8% |
| `json-wasi` | 493590 | LLGo · no LTO | 1320154 | +167.5% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1320154 | +167.5% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2229466 | +351.7% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1511358 | +206.2% |
| `llimport` | — | LLGo · no LTO | 6061650 | — |
| `llimport` | — | LLGo · deadcode drop | 6061650 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6085154 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5841804 | — |
| `path-report` | 116889 | LLGo · no LTO | 570482 | +388.1% |
| `path-report` | 116889 | LLGo · deadcode drop | 570482 | +388.1% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 925008 | +691.4% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 680710 | +482.4% |
| `sha-wasi` | 287449 | LLGo · no LTO | 959686 | +233.9% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 959686 | +233.9% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1569579 | +446.0% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1063070 | +269.8% |
| `word-count` | 86834 | LLGo · no LTO | 462049 | +432.1% |
| `word-count` | 86834 | LLGo · deadcode drop | 462049 | +432.1% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 797983 | +819.0% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 570929 | +557.5% |
