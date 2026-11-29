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
| LLGo · deadcode drop | 0.562x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.813x | 11 |
| LLGo · full LTO + GlobalDCE | 0.567x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1916856 | -17.5% |
| `base64` | 2322402 | LLGo · deadcode drop | 1086543 | -53.2% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1670244 | -28.1% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 1079230 | -53.5% |
| `checksum` | 2311672 | LLGo · no LTO | 1898480 | -17.9% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1072601 | -53.6% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1635433 | -29.3% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 1046559 | -54.7% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2823312 | +7.0% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1596332 | -39.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2545379 | -3.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1629113 | -38.3% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1198491 | -47.3% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 964067 | -57.6% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 993572 | -56.3% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 862498 | -62.1% |
| `grep` | 2871426 | LLGo · no LTO | 2578077 | -10.2% |
| `grep` | 2871426 | LLGo · deadcode drop | 1593289 | -44.5% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2233219 | -22.2% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1562087 | -45.6% |
| `glob` | 2305059 | LLGo · no LTO | 1948341 | -15.5% |
| `glob` | 2305059 | LLGo · deadcode drop | 1091457 | -52.6% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1759881 | -23.7% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1151979 | -50.0% |
| `json-wasi` | 3338360 | LLGo · no LTO | 4116587 | +23.3% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2328300 | -30.3% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3797158 | +13.7% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2544453 | -23.8% |
| `llimport` | 8440671 | LLGo · no LTO | 10956865 | +29.8% |
| `llimport` | 8440671 | LLGo · deadcode drop | 9317502 | +10.4% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 10051672 | +19.1% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 9011486 | +6.8% |
| `path-report` | 2428068 | LLGo · no LTO | 2091816 | -13.8% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1222765 | -49.6% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1888555 | -22.2% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1281411 | -47.2% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 3173126 | +12.9% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1901892 | -32.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2893394 | +2.9% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1971588 | -29.9% |
| `word-count` | 2300998 | LLGo · no LTO | 1908853 | -17.0% |
| `word-count` | 2300998 | LLGo · deadcode drop | 1069112 | -53.5% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1718165 | -25.3% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1120580 | -51.3% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 11.413x | 10 |
| LLGo · deadcode drop | 6.795x | 10 |
| LLGo · full LTO (GlobalDCE off) | 10.118x | 10 |
| LLGo · full LTO + GlobalDCE | 6.884x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1916856 | +1012.5% |
| `base64` | 172302 | LLGo · deadcode drop | 1086543 | +530.6% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1670244 | +869.4% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 1079230 | +526.4% |
| `checksum` | 169609 | LLGo · no LTO | 1898480 | +1019.3% |
| `checksum` | 169609 | LLGo · deadcode drop | 1072601 | +532.4% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1635433 | +864.2% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 1046559 | +517.0% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2823312 | +1607.1% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1596332 | +865.2% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2545379 | +1439.1% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1629113 | +885.0% |
| `fibonacci` | 141855 | LLGo · no LTO | 1198491 | +744.9% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 964067 | +579.6% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 993572 | +600.4% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 862498 | +508.0% |
| `grep` | 155984 | LLGo · no LTO | 2578077 | +1552.8% |
| `grep` | 155984 | LLGo · deadcode drop | 1593289 | +921.4% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2233219 | +1331.7% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1562087 | +901.4% |
| `glob` | 136553 | LLGo · no LTO | 1948341 | +1326.8% |
| `glob` | 136553 | LLGo · deadcode drop | 1091457 | +699.3% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1759881 | +1188.8% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1151979 | +743.6% |
| `json-wasi` | 525666 | LLGo · no LTO | 4116587 | +683.1% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2328300 | +342.9% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3797158 | +622.4% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2544453 | +384.0% |
| `llimport` | — | LLGo · no LTO | 10956865 | — |
| `llimport` | — | LLGo · deadcode drop | 9317502 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 10051672 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 9011486 | — |
| `path-report` | 194133 | LLGo · no LTO | 2091816 | +977.5% |
| `path-report` | 194133 | LLGo · deadcode drop | 1222765 | +529.9% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1888555 | +872.8% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1281411 | +560.1% |
| `sha-wasi` | 351971 | LLGo · no LTO | 3173126 | +801.5% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1901892 | +440.4% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2893394 | +722.1% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1971588 | +460.2% |
| `word-count` | 164053 | LLGo · no LTO | 1908853 | +1063.6% |
| `word-count` | 164053 | LLGo · deadcode drop | 1069112 | +551.7% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1718165 | +947.3% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1120580 | +583.1% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.312x | 11 |
| LLGo · deadcode drop | 0.312x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.468x | 11 |
| LLGo · full LTO + GlobalDCE | 0.340x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 548210 | -75.9% |
| `base64` | 2275731 | LLGo · deadcode drop | 548210 | -75.9% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 842168 | -63.0% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 581153 | -74.5% |
| `checksum` | 2264417 | LLGo · no LTO | 535239 | -76.4% |
| `checksum` | 2264417 | LLGo · deadcode drop | 535239 | -76.4% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 826987 | -63.5% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 562831 | -75.1% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 910217 | -65.1% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 910217 | -65.1% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1564089 | -40.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 1007019 | -61.4% |
| `fibonacci` | 2230899 | LLGo · no LTO | 455084 | -79.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 455084 | -79.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 473528 | -78.8% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 427194 | -80.9% |
| `grep` | 2848917 | LLGo · no LTO | 888102 | -68.8% |
| `grep` | 2848917 | LLGo · deadcode drop | 888102 | -68.8% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1304774 | -54.2% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 933985 | -67.2% |
| `glob` | 2257634 | LLGo · no LTO | 540573 | -76.1% |
| `glob` | 2257634 | LLGo · deadcode drop | 540573 | -76.1% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 957146 | -57.6% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 655081 | -71.0% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1462442 | -55.9% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1462442 | -55.9% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2502061 | -24.5% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1692488 | -48.9% |
| `llimport` | 8423078 | LLGo · no LTO | 6750556 | -19.9% |
| `llimport` | 8423078 | LLGo · deadcode drop | 6750556 | -19.9% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6883931 | -18.3% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 6635411 | -21.2% |
| `path-report` | 2381190 | LLGo · no LTO | 651544 | -72.6% |
| `path-report` | 2381190 | LLGo · deadcode drop | 651544 | -72.6% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 1064377 | -55.3% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 761864 | -68.0% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 1078055 | -61.2% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 1078055 | -61.2% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1745431 | -37.2% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1189125 | -57.2% |
| `word-count` | 2253620 | LLGo · no LTO | 534934 | -76.3% |
| `word-count` | 2253620 | LLGo · deadcode drop | 534934 | -76.3% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 915824 | -59.4% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 640343 | -71.6% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.836x | 10 |
| LLGo · deadcode drop | 4.836x | 10 |
| LLGo · full LTO (GlobalDCE off) | 7.545x | 10 |
| LLGo · full LTO + GlobalDCE | 5.328x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 548210 | +466.6% |
| `base64` | 96760 | LLGo · deadcode drop | 548210 | +466.6% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 842168 | +770.4% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 581153 | +500.6% |
| `checksum` | 92685 | LLGo · no LTO | 535239 | +477.5% |
| `checksum` | 92685 | LLGo · deadcode drop | 535239 | +477.5% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 826987 | +792.3% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 562831 | +507.3% |
| `conv-wasi` | 201149 | LLGo · no LTO | 910217 | +352.5% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 910217 | +352.5% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1564089 | +677.6% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 1007019 | +400.6% |
| `fibonacci` | 62386 | LLGo · no LTO | 455084 | +629.5% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 455084 | +629.5% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 473528 | +659.0% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 427194 | +584.8% |
| `grep` | 303772 | LLGo · no LTO | 888102 | +192.4% |
| `grep` | 303772 | LLGo · deadcode drop | 888102 | +192.4% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1304774 | +329.5% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 933985 | +207.5% |
| `glob` | 93153 | LLGo · no LTO | 540573 | +480.3% |
| `glob` | 93153 | LLGo · deadcode drop | 540573 | +480.3% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 957146 | +927.5% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 655081 | +603.2% |
| `json-wasi` | 493590 | LLGo · no LTO | 1462442 | +196.3% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1462442 | +196.3% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2502061 | +406.9% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1692488 | +242.9% |
| `llimport` | — | LLGo · no LTO | 6750556 | — |
| `llimport` | — | LLGo · deadcode drop | 6750556 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6883931 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 6635411 | — |
| `path-report` | 116889 | LLGo · no LTO | 651544 | +457.4% |
| `path-report` | 116889 | LLGo · deadcode drop | 651544 | +457.4% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 1064377 | +810.6% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 761864 | +551.8% |
| `sha-wasi` | 287449 | LLGo · no LTO | 1078055 | +275.0% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 1078055 | +275.0% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1745431 | +507.2% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1189125 | +313.7% |
| `word-count` | 86834 | LLGo · no LTO | 534934 | +516.0% |
| `word-count` | 86834 | LLGo · deadcode drop | 534934 | +516.0% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 915824 | +954.7% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 640343 | +637.4% |
