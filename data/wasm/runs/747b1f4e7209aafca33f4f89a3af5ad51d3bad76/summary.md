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
| LLGo · no LTO | 0.915x | 11 |
| LLGo · deadcode drop | 0.563x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.814x | 11 |
| LLGo · full LTO + GlobalDCE | 0.568x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1918354 | -17.4% |
| `base64` | 2322402 | LLGo · deadcode drop | 1088122 | -53.1% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1671717 | -28.0% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 1080691 | -53.5% |
| `checksum` | 2311672 | LLGo · no LTO | 1899920 | -17.8% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1074179 | -53.5% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1637021 | -29.2% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 1048145 | -54.7% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2825347 | +7.1% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1597954 | -39.4% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2547592 | -3.4% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1630762 | -38.2% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1199963 | -47.2% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 965752 | -57.5% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 995047 | -56.2% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 864121 | -62.0% |
| `grep` | 2871426 | LLGo · no LTO | 2579532 | -10.2% |
| `grep` | 2871426 | LLGo · deadcode drop | 1594886 | -44.5% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2234750 | -22.2% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1563690 | -45.5% |
| `glob` | 2305059 | LLGo · no LTO | 1949766 | -15.4% |
| `glob` | 2305059 | LLGo · deadcode drop | 1093130 | -52.6% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1761393 | -23.6% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1153559 | -50.0% |
| `json-wasi` | 3338360 | LLGo · no LTO | 4118596 | +23.4% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2330448 | -30.2% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3799171 | +13.8% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2546428 | -23.7% |
| `llimport` | 8440671 | LLGo · no LTO | 10958902 | +29.8% |
| `llimport` | 8440671 | LLGo · deadcode drop | 9319155 | +10.4% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 10053736 | +19.1% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 9013052 | +6.8% |
| `path-report` | 2428068 | LLGo · no LTO | 2093263 | -13.8% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1224420 | -49.6% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1890114 | -22.2% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1283021 | -47.2% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 3175177 | +12.9% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1903548 | -32.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2895496 | +3.0% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1973085 | -29.8% |
| `word-count` | 2300998 | LLGo · no LTO | 1910306 | -17.0% |
| `word-count` | 2300998 | LLGo · deadcode drop | 1070803 | -53.5% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1719741 | -25.3% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1122165 | -51.2% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 11.421x | 10 |
| LLGo · deadcode drop | 6.804x | 10 |
| LLGo · full LTO (GlobalDCE off) | 10.127x | 10 |
| LLGo · full LTO + GlobalDCE | 6.893x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1918354 | +1013.4% |
| `base64` | 172302 | LLGo · deadcode drop | 1088122 | +531.5% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1671717 | +870.2% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 1080691 | +527.2% |
| `checksum` | 169609 | LLGo · no LTO | 1899920 | +1020.2% |
| `checksum` | 169609 | LLGo · deadcode drop | 1074179 | +533.3% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1637021 | +865.2% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 1048145 | +518.0% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2825347 | +1608.3% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1597954 | +866.2% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2547592 | +1440.4% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1630762 | +886.0% |
| `fibonacci` | 141855 | LLGo · no LTO | 1199963 | +745.9% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 965752 | +580.8% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 995047 | +601.5% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 864121 | +509.2% |
| `grep` | 155984 | LLGo · no LTO | 2579532 | +1553.7% |
| `grep` | 155984 | LLGo · deadcode drop | 1594886 | +922.5% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2234750 | +1332.7% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1563690 | +902.5% |
| `glob` | 136553 | LLGo · no LTO | 1949766 | +1327.8% |
| `glob` | 136553 | LLGo · deadcode drop | 1093130 | +700.5% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1761393 | +1189.9% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1153559 | +744.8% |
| `json-wasi` | 525666 | LLGo · no LTO | 4118596 | +683.5% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2330448 | +343.3% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3799171 | +622.7% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2546428 | +384.4% |
| `llimport` | — | LLGo · no LTO | 10958902 | — |
| `llimport` | — | LLGo · deadcode drop | 9319155 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 10053736 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 9013052 | — |
| `path-report` | 194133 | LLGo · no LTO | 2093263 | +978.3% |
| `path-report` | 194133 | LLGo · deadcode drop | 1224420 | +530.7% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1890114 | +873.6% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1283021 | +560.9% |
| `sha-wasi` | 351971 | LLGo · no LTO | 3175177 | +802.1% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1903548 | +440.8% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2895496 | +722.7% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1973085 | +460.6% |
| `word-count` | 164053 | LLGo · no LTO | 1910306 | +1064.4% |
| `word-count` | 164053 | LLGo · deadcode drop | 1070803 | +552.7% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1719741 | +948.3% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1122165 | +584.0% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.312x | 11 |
| LLGo · deadcode drop | 0.312x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.469x | 11 |
| LLGo · full LTO + GlobalDCE | 0.341x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 549980 | -75.8% |
| `base64` | 2275731 | LLGo · deadcode drop | 549980 | -75.8% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 843764 | -62.9% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 582741 | -74.4% |
| `checksum` | 2264417 | LLGo · no LTO | 537009 | -76.3% |
| `checksum` | 2264417 | LLGo · deadcode drop | 537009 | -76.3% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 828584 | -63.4% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 564420 | -75.1% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 911987 | -65.0% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 911987 | -65.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1566282 | -39.9% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 1008616 | -61.3% |
| `fibonacci` | 2230899 | LLGo · no LTO | 456902 | -79.5% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 456902 | -79.5% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 475125 | -78.7% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 428779 | -80.8% |
| `grep` | 2848917 | LLGo · no LTO | 889888 | -68.8% |
| `grep` | 2848917 | LLGo · deadcode drop | 889888 | -68.8% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1306371 | -54.1% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 935574 | -67.2% |
| `glob` | 2257634 | LLGo · no LTO | 542391 | -76.0% |
| `glob` | 2257634 | LLGo · deadcode drop | 542391 | -76.0% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 958743 | -57.5% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 656670 | -70.9% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1464581 | -55.8% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1464581 | -55.8% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2504249 | -24.4% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1694399 | -48.9% |
| `llimport` | 8423078 | LLGo · no LTO | 6753032 | -19.8% |
| `llimport` | 8423078 | LLGo · deadcode drop | 6753032 | -19.8% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6886785 | -18.2% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 6637672 | -21.2% |
| `path-report` | 2381190 | LLGo · no LTO | 653362 | -72.6% |
| `path-report` | 2381190 | LLGo · deadcode drop | 653362 | -72.6% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 1065974 | -55.2% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 763453 | -67.9% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 1079825 | -61.2% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 1079825 | -61.2% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1747628 | -37.2% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1190721 | -57.2% |
| `word-count` | 2253620 | LLGo · no LTO | 536752 | -76.2% |
| `word-count` | 2253620 | LLGo · deadcode drop | 536752 | -76.2% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 917421 | -59.3% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 641932 | -71.5% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.849x | 10 |
| LLGo · deadcode drop | 4.849x | 10 |
| LLGo · full LTO (GlobalDCE off) | 7.558x | 10 |
| LLGo · full LTO + GlobalDCE | 5.340x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 549980 | +468.4% |
| `base64` | 96760 | LLGo · deadcode drop | 549980 | +468.4% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 843764 | +772.0% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 582741 | +502.3% |
| `checksum` | 92685 | LLGo · no LTO | 537009 | +479.4% |
| `checksum` | 92685 | LLGo · deadcode drop | 537009 | +479.4% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 828584 | +794.0% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 564420 | +509.0% |
| `conv-wasi` | 201149 | LLGo · no LTO | 911987 | +353.4% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 911987 | +353.4% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1566282 | +678.7% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 1008616 | +401.4% |
| `fibonacci` | 62386 | LLGo · no LTO | 456902 | +632.4% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 456902 | +632.4% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 475125 | +661.6% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 428779 | +587.3% |
| `grep` | 303772 | LLGo · no LTO | 889888 | +192.9% |
| `grep` | 303772 | LLGo · deadcode drop | 889888 | +192.9% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1306371 | +330.0% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 935574 | +208.0% |
| `glob` | 93153 | LLGo · no LTO | 542391 | +482.3% |
| `glob` | 93153 | LLGo · deadcode drop | 542391 | +482.3% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 958743 | +929.2% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 656670 | +604.9% |
| `json-wasi` | 493590 | LLGo · no LTO | 1464581 | +196.7% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1464581 | +196.7% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2504249 | +407.4% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1694399 | +243.3% |
| `llimport` | — | LLGo · no LTO | 6753032 | — |
| `llimport` | — | LLGo · deadcode drop | 6753032 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6886785 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 6637672 | — |
| `path-report` | 116889 | LLGo · no LTO | 653362 | +459.0% |
| `path-report` | 116889 | LLGo · deadcode drop | 653362 | +459.0% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 1065974 | +812.0% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 763453 | +553.1% |
| `sha-wasi` | 287449 | LLGo · no LTO | 1079825 | +275.7% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 1079825 | +275.7% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1747628 | +508.0% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1190721 | +314.2% |
| `word-count` | 86834 | LLGo · no LTO | 536752 | +518.1% |
| `word-count` | 86834 | LLGo · deadcode drop | 536752 | +518.1% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 917421 | +956.5% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 641932 | +639.3% |
