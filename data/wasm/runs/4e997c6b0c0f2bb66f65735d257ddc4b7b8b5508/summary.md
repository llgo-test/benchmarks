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
| LLGo · full LTO + GlobalDCE | 0.512x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1784737 | -23.2% |
| `base64` | 2322402 | LLGo · deadcode drop | 1026756 | -55.8% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1496453 | -35.6% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 969718 | -58.2% |
| `checksum` | 2311672 | LLGo · no LTO | 1768068 | -23.5% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1015093 | -56.1% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1463358 | -36.7% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 939201 | -59.4% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2650593 | +0.5% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1493182 | -43.4% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2329389 | -11.7% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1470159 | -44.3% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1145914 | -49.6% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 920463 | -59.5% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 901186 | -60.4% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 771241 | -66.1% |
| `grep` | 2871426 | LLGo · no LTO | 2409826 | -16.1% |
| `grep` | 2871426 | LLGo · deadcode drop | 1508410 | -47.5% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2010437 | -30.0% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1410065 | -50.9% |
| `glob` | 2305059 | LLGo · no LTO | 1795778 | -22.1% |
| `glob` | 2305059 | LLGo · deadcode drop | 1016524 | -55.9% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1571773 | -31.8% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1032038 | -55.2% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3868570 | +15.9% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2205630 | -33.9% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3492617 | +4.6% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2334411 | -30.1% |
| `llimport` | 8440671 | LLGo · no LTO | 10299164 | +22.0% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8757603 | +3.8% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9229658 | +9.3% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8251778 | -2.2% |
| `path-report` | 2428068 | LLGo · no LTO | 1931958 | -20.4% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1143588 | -52.9% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1692704 | -30.3% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1154279 | -52.5% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2987114 | +6.3% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1793269 | -36.2% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2660537 | -5.4% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1794962 | -36.1% |
| `word-count` | 2300998 | LLGo · no LTO | 1762935 | -23.4% |
| `word-count` | 2300998 | LLGo · deadcode drop | 998210 | -56.6% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1539598 | -33.1% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1008003 | -56.2% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.661x | 10 |
| LLGo · deadcode drop | 6.400x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.144x | 10 |
| LLGo · full LTO + GlobalDCE | 6.209x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1784737 | +935.8% |
| `base64` | 172302 | LLGo · deadcode drop | 1026756 | +495.9% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1496453 | +768.5% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 969718 | +462.8% |
| `checksum` | 169609 | LLGo · no LTO | 1768068 | +942.4% |
| `checksum` | 169609 | LLGo · deadcode drop | 1015093 | +498.5% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1463358 | +762.8% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 939201 | +453.7% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2650593 | +1502.7% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1493182 | +802.9% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2329389 | +1308.5% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1470159 | +788.9% |
| `fibonacci` | 141855 | LLGo · no LTO | 1145914 | +707.8% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 920463 | +548.9% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 901186 | +535.3% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 771241 | +443.7% |
| `grep` | 155984 | LLGo · no LTO | 2409826 | +1444.9% |
| `grep` | 155984 | LLGo · deadcode drop | 1508410 | +867.0% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2010437 | +1188.9% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1410065 | +804.0% |
| `glob` | 136553 | LLGo · no LTO | 1795778 | +1215.1% |
| `glob` | 136553 | LLGo · deadcode drop | 1016524 | +644.4% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1571773 | +1051.0% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1032038 | +655.8% |
| `json-wasi` | 525666 | LLGo · no LTO | 3868570 | +635.9% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2205630 | +319.6% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3492617 | +564.4% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2334411 | +344.1% |
| `llimport` | — | LLGo · no LTO | 10299164 | — |
| `llimport` | — | LLGo · deadcode drop | 8757603 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9229658 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8251778 | — |
| `path-report` | 194133 | LLGo · no LTO | 1931958 | +895.2% |
| `path-report` | 194133 | LLGo · deadcode drop | 1143588 | +489.1% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1692704 | +771.9% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1154279 | +494.6% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2987114 | +748.7% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1793269 | +409.5% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2660537 | +655.9% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1794962 | +410.0% |
| `word-count` | 164053 | LLGo · no LTO | 1762935 | +974.6% |
| `word-count` | 164053 | LLGo · deadcode drop | 998210 | +508.5% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1539598 | +838.5% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1008003 | +514.4% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.276x | 11 |
| LLGo · deadcode drop | 0.276x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.410x | 11 |
| LLGo · full LTO + GlobalDCE | 0.302x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 486631 | -78.6% |
| `base64` | 2275731 | LLGo · deadcode drop | 486631 | -78.6% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 729376 | -67.9% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 514811 | -77.4% |
| `checksum` | 2264417 | LLGo · no LTO | 476084 | -79.0% |
| `checksum` | 2264417 | LLGo · deadcode drop | 476084 | -79.0% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 715547 | -68.4% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 498616 | -78.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 797789 | -69.4% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 797789 | -69.4% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1380990 | -47.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 892073 | -65.8% |
| `fibonacci` | 2230899 | LLGo · no LTO | 411294 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 411294 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 422169 | -81.1% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 382117 | -82.9% |
| `grep` | 2848917 | LLGo · no LTO | 799490 | -71.9% |
| `grep` | 2848917 | LLGo · deadcode drop | 799490 | -71.9% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1133136 | -60.2% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 828669 | -70.9% |
| `glob` | 2257634 | LLGo · no LTO | 464085 | -79.4% |
| `glob` | 2257634 | LLGo · deadcode drop | 464085 | -79.4% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 825361 | -63.4% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 581236 | -74.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1319813 | -60.2% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1319813 | -60.2% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2227990 | -32.8% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1511234 | -54.4% |
| `llimport` | 8423078 | LLGo · no LTO | 6058921 | -28.1% |
| `llimport` | 8423078 | LLGo · deadcode drop | 6058921 | -28.1% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6083401 | -27.8% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5840151 | -30.7% |
| `path-report` | 2381190 | LLGo · no LTO | 570334 | -76.0% |
| `path-report` | 2381190 | LLGo · deadcode drop | 570334 | -76.0% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 924953 | -61.2% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 680832 | -71.4% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 959577 | -65.5% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 959577 | -65.5% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1568027 | -43.6% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1062968 | -61.8% |
| `word-count` | 2253620 | LLGo · no LTO | 461922 | -79.5% |
| `word-count` | 2253620 | LLGo · deadcode drop | 461922 | -79.5% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 797933 | -64.6% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 571033 | -74.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.278x | 10 |
| LLGo · deadcode drop | 4.278x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.613x | 10 |
| LLGo · full LTO + GlobalDCE | 4.741x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 486631 | +402.9% |
| `base64` | 96760 | LLGo · deadcode drop | 486631 | +402.9% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 729376 | +653.8% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 514811 | +432.0% |
| `checksum` | 92685 | LLGo · no LTO | 476084 | +413.7% |
| `checksum` | 92685 | LLGo · deadcode drop | 476084 | +413.7% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 715547 | +672.0% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 498616 | +438.0% |
| `conv-wasi` | 201149 | LLGo · no LTO | 797789 | +296.6% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 797789 | +296.6% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1380990 | +586.6% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 892073 | +343.5% |
| `fibonacci` | 62386 | LLGo · no LTO | 411294 | +559.3% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 411294 | +559.3% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 422169 | +576.7% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 382117 | +512.5% |
| `grep` | 303772 | LLGo · no LTO | 799490 | +163.2% |
| `grep` | 303772 | LLGo · deadcode drop | 799490 | +163.2% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1133136 | +273.0% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 828669 | +172.8% |
| `glob` | 93153 | LLGo · no LTO | 464085 | +398.2% |
| `glob` | 93153 | LLGo · deadcode drop | 464085 | +398.2% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 825361 | +786.0% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 581236 | +524.0% |
| `json-wasi` | 493590 | LLGo · no LTO | 1319813 | +167.4% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1319813 | +167.4% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2227990 | +351.4% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1511234 | +206.2% |
| `llimport` | — | LLGo · no LTO | 6058921 | — |
| `llimport` | — | LLGo · deadcode drop | 6058921 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6083401 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5840151 | — |
| `path-report` | 116889 | LLGo · no LTO | 570334 | +387.9% |
| `path-report` | 116889 | LLGo · deadcode drop | 570334 | +387.9% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 924953 | +691.3% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 680832 | +482.5% |
| `sha-wasi` | 287449 | LLGo · no LTO | 959577 | +233.8% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 959577 | +233.8% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1568027 | +445.5% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1062968 | +269.8% |
| `word-count` | 86834 | LLGo · no LTO | 461922 | +432.0% |
| `word-count` | 86834 | LLGo · deadcode drop | 461922 | +432.0% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 797933 | +818.9% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 571033 | +557.6% |
