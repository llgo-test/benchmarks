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
| LLGo · deadcode drop | 0.529x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.735x | 11 |
| LLGo · full LTO + GlobalDCE | 0.511x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1781816 | -23.3% |
| `base64` | 2322402 | LLGo · deadcode drop | 1024097 | -55.9% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1492274 | -35.7% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 965406 | -58.4% |
| `checksum` | 2311672 | LLGo · no LTO | 1765141 | -23.6% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1012448 | -56.2% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1459240 | -36.9% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 934935 | -59.6% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2647655 | +0.3% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1490504 | -43.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2325182 | -11.9% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1465894 | -44.4% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1142307 | -49.8% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 917317 | -59.7% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 897104 | -60.6% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 766980 | -66.3% |
| `grep` | 2871426 | LLGo · no LTO | 2407087 | -16.2% |
| `grep` | 2871426 | LLGo · deadcode drop | 1505913 | -47.6% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2006332 | -30.1% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1405765 | -51.0% |
| `glob` | 2305059 | LLGo · no LTO | 1792843 | -22.2% |
| `glob` | 2305059 | LLGo · deadcode drop | 1013858 | -56.0% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1567672 | -32.0% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1027794 | -55.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3865832 | +15.8% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2203115 | -34.0% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3488442 | +4.5% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2330041 | -30.2% |
| `llimport` | 8440671 | LLGo · no LTO | 10302635 | +22.1% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8761046 | +3.8% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9231020 | +9.4% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8252952 | -2.2% |
| `path-report` | 2428068 | LLGo · no LTO | 1929061 | -20.6% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1140950 | -53.0% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1688506 | -30.5% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1150032 | -52.6% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2984173 | +6.2% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1790575 | -36.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2656300 | -5.5% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1790583 | -36.3% |
| `word-count` | 2300998 | LLGo · no LTO | 1759999 | -23.5% |
| `word-count` | 2300998 | LLGo · deadcode drop | 995559 | -56.7% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1535466 | -33.3% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1003733 | -56.4% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.645x | 10 |
| LLGo · deadcode drop | 6.385x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.122x | 10 |
| LLGo · full LTO + GlobalDCE | 6.186x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1781816 | +934.1% |
| `base64` | 172302 | LLGo · deadcode drop | 1024097 | +494.4% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1492274 | +766.1% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 965406 | +460.3% |
| `checksum` | 169609 | LLGo · no LTO | 1765141 | +940.7% |
| `checksum` | 169609 | LLGo · deadcode drop | 1012448 | +496.9% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1459240 | +760.4% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 934935 | +451.2% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2647655 | +1500.9% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1490504 | +801.2% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2325182 | +1305.9% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1465894 | +786.4% |
| `fibonacci` | 141855 | LLGo · no LTO | 1142307 | +705.3% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 917317 | +546.7% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 897104 | +532.4% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 766980 | +440.7% |
| `grep` | 155984 | LLGo · no LTO | 2407087 | +1443.2% |
| `grep` | 155984 | LLGo · deadcode drop | 1505913 | +865.4% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2006332 | +1186.2% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1405765 | +801.2% |
| `glob` | 136553 | LLGo · no LTO | 1792843 | +1212.9% |
| `glob` | 136553 | LLGo · deadcode drop | 1013858 | +642.5% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1567672 | +1048.0% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1027794 | +652.7% |
| `json-wasi` | 525666 | LLGo · no LTO | 3865832 | +635.4% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2203115 | +319.1% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3488442 | +563.6% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2330041 | +343.3% |
| `llimport` | — | LLGo · no LTO | 10302635 | — |
| `llimport` | — | LLGo · deadcode drop | 8761046 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9231020 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8252952 | — |
| `path-report` | 194133 | LLGo · no LTO | 1929061 | +893.7% |
| `path-report` | 194133 | LLGo · deadcode drop | 1140950 | +487.7% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1688506 | +769.8% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1150032 | +492.4% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2984173 | +747.8% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1790575 | +408.7% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2656300 | +654.7% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1790583 | +408.7% |
| `word-count` | 164053 | LLGo · no LTO | 1759999 | +972.8% |
| `word-count` | 164053 | LLGo · deadcode drop | 995559 | +506.9% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1535466 | +836.0% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1003733 | +511.8% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.276x | 11 |
| LLGo · deadcode drop | 0.276x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.410x | 11 |
| LLGo · full LTO + GlobalDCE | 0.302x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 485553 | -78.7% |
| `base64` | 2275731 | LLGo · deadcode drop | 485553 | -78.7% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 728388 | -68.0% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 513659 | -77.4% |
| `checksum` | 2264417 | LLGo · no LTO | 475010 | -79.0% |
| `checksum` | 2264417 | LLGo · deadcode drop | 475010 | -79.0% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 714558 | -68.4% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 497454 | -78.0% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 796782 | -69.4% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 796782 | -69.4% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1381232 | -47.0% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 890911 | -65.8% |
| `fibonacci` | 2230899 | LLGo · no LTO | 410220 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 410220 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 421169 | -81.1% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 380964 | -82.9% |
| `grep` | 2848917 | LLGo · no LTO | 799139 | -71.9% |
| `grep` | 2848917 | LLGo · deadcode drop | 799139 | -71.9% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1132143 | -60.3% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 827505 | -71.0% |
| `glob` | 2257634 | LLGo · no LTO | 463011 | -79.5% |
| `glob` | 2257634 | LLGo · deadcode drop | 463011 | -79.5% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 824372 | -63.5% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 580081 | -74.3% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1319047 | -60.2% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1319047 | -60.2% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2228167 | -32.8% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1510068 | -54.4% |
| `llimport` | 8423078 | LLGo · no LTO | 6060431 | -28.0% |
| `llimport` | 8423078 | LLGo · deadcode drop | 6060431 | -28.0% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6083827 | -27.8% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5840478 | -30.7% |
| `path-report` | 2381190 | LLGo · no LTO | 569244 | -76.1% |
| `path-report` | 2381190 | LLGo · deadcode drop | 569244 | -76.1% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 923958 | -61.2% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 679670 | -71.5% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 958547 | -65.5% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 958547 | -65.5% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1568303 | -43.6% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1061821 | -61.8% |
| `word-count` | 2253620 | LLGo · no LTO | 460832 | -79.6% |
| `word-count` | 2253620 | LLGo · deadcode drop | 460832 | -79.6% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 796934 | -64.6% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 569881 | -74.7% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.270x | 10 |
| LLGo · deadcode drop | 4.270x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.607x | 10 |
| LLGo · full LTO + GlobalDCE | 4.733x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 485553 | +401.8% |
| `base64` | 96760 | LLGo · deadcode drop | 485553 | +401.8% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 728388 | +652.8% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 513659 | +430.9% |
| `checksum` | 92685 | LLGo · no LTO | 475010 | +412.5% |
| `checksum` | 92685 | LLGo · deadcode drop | 475010 | +412.5% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 714558 | +671.0% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 497454 | +436.7% |
| `conv-wasi` | 201149 | LLGo · no LTO | 796782 | +296.1% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 796782 | +296.1% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1381232 | +586.7% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 890911 | +342.9% |
| `fibonacci` | 62386 | LLGo · no LTO | 410220 | +557.6% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 410220 | +557.6% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 421169 | +575.1% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 380964 | +510.7% |
| `grep` | 303772 | LLGo · no LTO | 799139 | +163.1% |
| `grep` | 303772 | LLGo · deadcode drop | 799139 | +163.1% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1132143 | +272.7% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 827505 | +172.4% |
| `glob` | 93153 | LLGo · no LTO | 463011 | +397.0% |
| `glob` | 93153 | LLGo · deadcode drop | 463011 | +397.0% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 824372 | +785.0% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 580081 | +522.7% |
| `json-wasi` | 493590 | LLGo · no LTO | 1319047 | +167.2% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1319047 | +167.2% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2228167 | +351.4% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1510068 | +205.9% |
| `llimport` | — | LLGo · no LTO | 6060431 | — |
| `llimport` | — | LLGo · deadcode drop | 6060431 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6083827 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5840478 | — |
| `path-report` | 116889 | LLGo · no LTO | 569244 | +387.0% |
| `path-report` | 116889 | LLGo · deadcode drop | 569244 | +387.0% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 923958 | +690.5% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 679670 | +481.5% |
| `sha-wasi` | 287449 | LLGo · no LTO | 958547 | +233.5% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 958547 | +233.5% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1568303 | +445.6% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1061821 | +269.4% |
| `word-count` | 86834 | LLGo · no LTO | 460832 | +430.7% |
| `word-count` | 86834 | LLGo · deadcode drop | 460832 | +430.7% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 796934 | +817.8% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 569881 | +556.3% |
