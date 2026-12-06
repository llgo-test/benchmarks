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
| LLGo · full LTO (GlobalDCE off) | 0.734x | 11 |
| LLGo · full LTO + GlobalDCE | 0.511x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2322402 | LLGo · no LTO | 1780207 | -23.3% |
| `base64` | 2322402 | LLGo · deadcode drop | 1024945 | -55.9% |
| `base64` | 2322402 | LLGo · full LTO (GlobalDCE off) | 1490168 | -35.8% |
| `base64` | 2322402 | LLGo · full LTO + GlobalDCE | 966298 | -58.4% |
| `checksum` | 2311672 | LLGo · no LTO | 1763522 | -23.7% |
| `checksum` | 2311672 | LLGo · deadcode drop | 1013275 | -56.2% |
| `checksum` | 2311672 | LLGo · full LTO (GlobalDCE off) | 1456795 | -37.0% |
| `checksum` | 2311672 | LLGo · full LTO + GlobalDCE | 935799 | -59.5% |
| `conv-wasi` | 2638493 | LLGo · no LTO | 2645368 | +0.3% |
| `conv-wasi` | 2638493 | LLGo · deadcode drop | 1490883 | -43.5% |
| `conv-wasi` | 2638493 | LLGo · full LTO (GlobalDCE off) | 2322130 | -12.0% |
| `conv-wasi` | 2638493 | LLGo · full LTO + GlobalDCE | 1466245 | -44.4% |
| `fibonacci` | 2274375 | LLGo · no LTO | 1143919 | -49.7% |
| `fibonacci` | 2274375 | LLGo · deadcode drop | 918403 | -59.6% |
| `fibonacci` | 2274375 | LLGo · full LTO (GlobalDCE off) | 898068 | -60.5% |
| `fibonacci` | 2274375 | LLGo · full LTO + GlobalDCE | 768121 | -66.2% |
| `grep` | 2871426 | LLGo · no LTO | 2405152 | -16.2% |
| `grep` | 2871426 | LLGo · deadcode drop | 1506583 | -47.5% |
| `grep` | 2871426 | LLGo · full LTO (GlobalDCE off) | 2003533 | -30.2% |
| `grep` | 2871426 | LLGo · full LTO + GlobalDCE | 1406342 | -51.0% |
| `glob` | 2305059 | LLGo · no LTO | 1791228 | -22.3% |
| `glob` | 2305059 | LLGo · deadcode drop | 1014714 | -56.0% |
| `glob` | 2305059 | LLGo · full LTO (GlobalDCE off) | 1565208 | -32.1% |
| `glob` | 2305059 | LLGo · full LTO + GlobalDCE | 1028649 | -55.4% |
| `json-wasi` | 3338360 | LLGo · no LTO | 3862031 | +15.7% |
| `json-wasi` | 3338360 | LLGo · deadcode drop | 2202867 | -34.0% |
| `json-wasi` | 3338360 | LLGo · full LTO (GlobalDCE off) | 3483983 | +4.4% |
| `json-wasi` | 3338360 | LLGo · full LTO + GlobalDCE | 2329758 | -30.2% |
| `llimport` | 8440671 | LLGo · no LTO | 10279734 | +21.8% |
| `llimport` | 8440671 | LLGo · deadcode drop | 8741916 | +3.6% |
| `llimport` | 8440671 | LLGo · full LTO (GlobalDCE off) | 9208553 | +9.1% |
| `llimport` | 8440671 | LLGo · full LTO + GlobalDCE | 8233822 | -2.5% |
| `path-report` | 2428068 | LLGo · no LTO | 1927301 | -20.6% |
| `path-report` | 2428068 | LLGo · deadcode drop | 1141664 | -53.0% |
| `path-report` | 2428068 | LLGo · full LTO (GlobalDCE off) | 1686010 | -30.6% |
| `path-report` | 2428068 | LLGo · full LTO + GlobalDCE | 1150792 | -52.6% |
| `sha-wasi` | 2811136 | LLGo · no LTO | 2981826 | +6.1% |
| `sha-wasi` | 2811136 | LLGo · deadcode drop | 1790888 | -36.3% |
| `sha-wasi` | 2811136 | LLGo · full LTO (GlobalDCE off) | 2653422 | -5.6% |
| `sha-wasi` | 2811136 | LLGo · full LTO + GlobalDCE | 1790901 | -36.3% |
| `word-count` | 2300998 | LLGo · no LTO | 1758388 | -23.6% |
| `word-count` | 2300998 | LLGo · deadcode drop | 996405 | -56.7% |
| `word-count` | 2300998 | LLGo · full LTO (GlobalDCE off) | 1533019 | -33.4% |
| `word-count` | 2300998 | LLGo · full LTO + GlobalDCE | 1004608 | -56.3% |

## js/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 10.638x | 10 |
| LLGo · deadcode drop | 6.389x | 10 |
| LLGo · full LTO (GlobalDCE off) | 9.111x | 10 |
| LLGo · full LTO + GlobalDCE | 6.190x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 172302 | LLGo · no LTO | 1780207 | +933.2% |
| `base64` | 172302 | LLGo · deadcode drop | 1024945 | +494.9% |
| `base64` | 172302 | LLGo · full LTO (GlobalDCE off) | 1490168 | +764.9% |
| `base64` | 172302 | LLGo · full LTO + GlobalDCE | 966298 | +460.8% |
| `checksum` | 169609 | LLGo · no LTO | 1763522 | +939.8% |
| `checksum` | 169609 | LLGo · deadcode drop | 1013275 | +497.4% |
| `checksum` | 169609 | LLGo · full LTO (GlobalDCE off) | 1456795 | +758.9% |
| `checksum` | 169609 | LLGo · full LTO + GlobalDCE | 935799 | +451.7% |
| `conv-wasi` | 165385 | LLGo · no LTO | 2645368 | +1499.5% |
| `conv-wasi` | 165385 | LLGo · deadcode drop | 1490883 | +801.5% |
| `conv-wasi` | 165385 | LLGo · full LTO (GlobalDCE off) | 2322130 | +1304.1% |
| `conv-wasi` | 165385 | LLGo · full LTO + GlobalDCE | 1466245 | +786.6% |
| `fibonacci` | 141855 | LLGo · no LTO | 1143919 | +706.4% |
| `fibonacci` | 141855 | LLGo · deadcode drop | 918403 | +547.4% |
| `fibonacci` | 141855 | LLGo · full LTO (GlobalDCE off) | 898068 | +533.1% |
| `fibonacci` | 141855 | LLGo · full LTO + GlobalDCE | 768121 | +441.5% |
| `grep` | 155984 | LLGo · no LTO | 2405152 | +1441.9% |
| `grep` | 155984 | LLGo · deadcode drop | 1506583 | +865.9% |
| `grep` | 155984 | LLGo · full LTO (GlobalDCE off) | 2003533 | +1184.4% |
| `grep` | 155984 | LLGo · full LTO + GlobalDCE | 1406342 | +801.6% |
| `glob` | 136553 | LLGo · no LTO | 1791228 | +1211.7% |
| `glob` | 136553 | LLGo · deadcode drop | 1014714 | +643.1% |
| `glob` | 136553 | LLGo · full LTO (GlobalDCE off) | 1565208 | +1046.2% |
| `glob` | 136553 | LLGo · full LTO + GlobalDCE | 1028649 | +653.3% |
| `json-wasi` | 525666 | LLGo · no LTO | 3862031 | +634.7% |
| `json-wasi` | 525666 | LLGo · deadcode drop | 2202867 | +319.1% |
| `json-wasi` | 525666 | LLGo · full LTO (GlobalDCE off) | 3483983 | +562.8% |
| `json-wasi` | 525666 | LLGo · full LTO + GlobalDCE | 2329758 | +343.2% |
| `llimport` | — | LLGo · no LTO | 10279734 | — |
| `llimport` | — | LLGo · deadcode drop | 8741916 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 9208553 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 8233822 | — |
| `path-report` | 194133 | LLGo · no LTO | 1927301 | +892.8% |
| `path-report` | 194133 | LLGo · deadcode drop | 1141664 | +488.1% |
| `path-report` | 194133 | LLGo · full LTO (GlobalDCE off) | 1686010 | +768.5% |
| `path-report` | 194133 | LLGo · full LTO + GlobalDCE | 1150792 | +492.8% |
| `sha-wasi` | 351971 | LLGo · no LTO | 2981826 | +747.2% |
| `sha-wasi` | 351971 | LLGo · deadcode drop | 1790888 | +408.8% |
| `sha-wasi` | 351971 | LLGo · full LTO (GlobalDCE off) | 2653422 | +653.9% |
| `sha-wasi` | 351971 | LLGo · full LTO + GlobalDCE | 1790901 | +408.8% |
| `word-count` | 164053 | LLGo · no LTO | 1758388 | +971.8% |
| `word-count` | 164053 | LLGo · deadcode drop | 996405 | +507.4% |
| `word-count` | 164053 | LLGo · full LTO (GlobalDCE off) | 1533019 | +834.5% |
| `word-count` | 164053 | LLGo · full LTO + GlobalDCE | 1004608 | +512.4% |

## wasip1/wasm binary size (vs. Go)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 0.275x | 11 |
| LLGo · deadcode drop | 0.275x | 11 |
| LLGo · full LTO (GlobalDCE off) | 0.407x | 11 |
| LLGo · full LTO + GlobalDCE | 0.300x | 11 |

| Application | Go bytes | LLGo mode | LLGo bytes | vs. Go |
| --- | ---: | --- | ---: | ---: |
| `base64` | 2275731 | LLGo · no LTO | 484545 | -78.7% |
| `base64` | 2275731 | LLGo · deadcode drop | 484545 | -78.7% |
| `base64` | 2275731 | LLGo · full LTO (GlobalDCE off) | 723799 | -68.2% |
| `base64` | 2275731 | LLGo · full LTO + GlobalDCE | 512300 | -77.5% |
| `checksum` | 2264417 | LLGo · no LTO | 474002 | -79.1% |
| `checksum` | 2264417 | LLGo · deadcode drop | 474002 | -79.1% |
| `checksum` | 2264417 | LLGo · full LTO (GlobalDCE off) | 709960 | -68.6% |
| `checksum` | 2264417 | LLGo · full LTO + GlobalDCE | 496092 | -78.1% |
| `conv-wasi` | 2608089 | LLGo · no LTO | 794760 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · deadcode drop | 794760 | -69.5% |
| `conv-wasi` | 2608089 | LLGo · full LTO (GlobalDCE off) | 1373712 | -47.3% |
| `conv-wasi` | 2608089 | LLGo · full LTO + GlobalDCE | 888875 | -65.9% |
| `fibonacci` | 2230899 | LLGo · no LTO | 409748 | -81.6% |
| `fibonacci` | 2230899 | LLGo · deadcode drop | 409748 | -81.6% |
| `fibonacci` | 2230899 | LLGo · full LTO (GlobalDCE off) | 420307 | -81.2% |
| `fibonacci` | 2230899 | LLGo · full LTO + GlobalDCE | 380116 | -83.0% |
| `grep` | 2848917 | LLGo · no LTO | 797034 | -72.0% |
| `grep` | 2848917 | LLGo · deadcode drop | 797034 | -72.0% |
| `grep` | 2848917 | LLGo · full LTO (GlobalDCE off) | 1123413 | -60.6% |
| `grep` | 2848917 | LLGo · full LTO + GlobalDCE | 823706 | -71.1% |
| `glob` | 2257634 | LLGo · no LTO | 462017 | -79.5% |
| `glob` | 2257634 | LLGo · deadcode drop | 462017 | -79.5% |
| `glob` | 2257634 | LLGo · full LTO (GlobalDCE off) | 819039 | -63.7% |
| `glob` | 2257634 | LLGo · full LTO + GlobalDCE | 578719 | -74.4% |
| `json-wasi` | 3314587 | LLGo · no LTO | 1314167 | -60.4% |
| `json-wasi` | 3314587 | LLGo · deadcode drop | 1314167 | -60.4% |
| `json-wasi` | 3314587 | LLGo · full LTO (GlobalDCE off) | 2212955 | -33.2% |
| `json-wasi` | 3314587 | LLGo · full LTO + GlobalDCE | 1505252 | -54.6% |
| `llimport` | 8423078 | LLGo · no LTO | 5987380 | -28.9% |
| `llimport` | 8423078 | LLGo · deadcode drop | 5987380 | -28.9% |
| `llimport` | 8423078 | LLGo · full LTO (GlobalDCE off) | 6019614 | -28.5% |
| `llimport` | 8423078 | LLGo · full LTO + GlobalDCE | 5767631 | -31.5% |
| `path-report` | 2381190 | LLGo · no LTO | 568035 | -76.1% |
| `path-report` | 2381190 | LLGo · deadcode drop | 568035 | -76.1% |
| `path-report` | 2381190 | LLGo · full LTO (GlobalDCE off) | 918421 | -61.4% |
| `path-report` | 2381190 | LLGo · full LTO + GlobalDCE | 678087 | -71.5% |
| `sha-wasi` | 2780972 | LLGo · no LTO | 953250 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · deadcode drop | 953250 | -65.7% |
| `sha-wasi` | 2780972 | LLGo · full LTO (GlobalDCE off) | 1557516 | -44.0% |
| `sha-wasi` | 2780972 | LLGo · full LTO + GlobalDCE | 1056497 | -62.0% |
| `word-count` | 2253620 | LLGo · no LTO | 459822 | -79.6% |
| `word-count` | 2253620 | LLGo · deadcode drop | 459822 | -79.6% |
| `word-count` | 2253620 | LLGo · full LTO (GlobalDCE off) | 792345 | -64.8% |
| `word-count` | 2253620 | LLGo · full LTO + GlobalDCE | 568519 | -74.8% |

## wasip1/wasm binary size (vs. TinyGo)

| LLGo mode | Geometric mean / baseline | Valid samples |
| --- | ---: | ---: |
| LLGo · no LTO | 4.259x | 10 |
| LLGo · deadcode drop | 4.259x | 10 |
| LLGo · full LTO (GlobalDCE off) | 6.568x | 10 |
| LLGo · full LTO + GlobalDCE | 4.719x | 10 |

| Application | TinyGo bytes | LLGo mode | LLGo bytes | vs. TinyGo |
| --- | ---: | --- | ---: | ---: |
| `base64` | 96760 | LLGo · no LTO | 484545 | +400.8% |
| `base64` | 96760 | LLGo · deadcode drop | 484545 | +400.8% |
| `base64` | 96760 | LLGo · full LTO (GlobalDCE off) | 723799 | +648.0% |
| `base64` | 96760 | LLGo · full LTO + GlobalDCE | 512300 | +429.5% |
| `checksum` | 92685 | LLGo · no LTO | 474002 | +411.4% |
| `checksum` | 92685 | LLGo · deadcode drop | 474002 | +411.4% |
| `checksum` | 92685 | LLGo · full LTO (GlobalDCE off) | 709960 | +666.0% |
| `checksum` | 92685 | LLGo · full LTO + GlobalDCE | 496092 | +435.2% |
| `conv-wasi` | 201149 | LLGo · no LTO | 794760 | +295.1% |
| `conv-wasi` | 201149 | LLGo · deadcode drop | 794760 | +295.1% |
| `conv-wasi` | 201149 | LLGo · full LTO (GlobalDCE off) | 1373712 | +582.9% |
| `conv-wasi` | 201149 | LLGo · full LTO + GlobalDCE | 888875 | +341.9% |
| `fibonacci` | 62386 | LLGo · no LTO | 409748 | +556.8% |
| `fibonacci` | 62386 | LLGo · deadcode drop | 409748 | +556.8% |
| `fibonacci` | 62386 | LLGo · full LTO (GlobalDCE off) | 420307 | +573.7% |
| `fibonacci` | 62386 | LLGo · full LTO + GlobalDCE | 380116 | +509.3% |
| `grep` | 303772 | LLGo · no LTO | 797034 | +162.4% |
| `grep` | 303772 | LLGo · deadcode drop | 797034 | +162.4% |
| `grep` | 303772 | LLGo · full LTO (GlobalDCE off) | 1123413 | +269.8% |
| `grep` | 303772 | LLGo · full LTO + GlobalDCE | 823706 | +171.2% |
| `glob` | 93153 | LLGo · no LTO | 462017 | +396.0% |
| `glob` | 93153 | LLGo · deadcode drop | 462017 | +396.0% |
| `glob` | 93153 | LLGo · full LTO (GlobalDCE off) | 819039 | +779.2% |
| `glob` | 93153 | LLGo · full LTO + GlobalDCE | 578719 | +521.3% |
| `json-wasi` | 493590 | LLGo · no LTO | 1314167 | +166.2% |
| `json-wasi` | 493590 | LLGo · deadcode drop | 1314167 | +166.2% |
| `json-wasi` | 493590 | LLGo · full LTO (GlobalDCE off) | 2212955 | +348.3% |
| `json-wasi` | 493590 | LLGo · full LTO + GlobalDCE | 1505252 | +205.0% |
| `llimport` | — | LLGo · no LTO | 5987380 | — |
| `llimport` | — | LLGo · deadcode drop | 5987380 | — |
| `llimport` | — | LLGo · full LTO (GlobalDCE off) | 6019614 | — |
| `llimport` | — | LLGo · full LTO + GlobalDCE | 5767631 | — |
| `path-report` | 116889 | LLGo · no LTO | 568035 | +386.0% |
| `path-report` | 116889 | LLGo · deadcode drop | 568035 | +386.0% |
| `path-report` | 116889 | LLGo · full LTO (GlobalDCE off) | 918421 | +685.7% |
| `path-report` | 116889 | LLGo · full LTO + GlobalDCE | 678087 | +480.1% |
| `sha-wasi` | 287449 | LLGo · no LTO | 953250 | +231.6% |
| `sha-wasi` | 287449 | LLGo · deadcode drop | 953250 | +231.6% |
| `sha-wasi` | 287449 | LLGo · full LTO (GlobalDCE off) | 1557516 | +441.8% |
| `sha-wasi` | 287449 | LLGo · full LTO + GlobalDCE | 1056497 | +267.5% |
| `word-count` | 86834 | LLGo · no LTO | 459822 | +429.5% |
| `word-count` | 86834 | LLGo · deadcode drop | 459822 | +429.5% |
| `word-count` | 86834 | LLGo · full LTO (GlobalDCE off) | 792345 | +812.5% |
| `word-count` | 86834 | LLGo · full LTO + GlobalDCE | 568519 | +554.7% |
