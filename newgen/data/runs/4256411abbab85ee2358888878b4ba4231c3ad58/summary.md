# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 22750280 | 19467240 |
| Dustin_humanize | 5309734 | 6962872 | 5579816 |
| Etcdctl | 26891251 | 47627912 | 41682760 |
| Gorm_schema | 10369168 | 17755688 | 15287400 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 26414072 | 22825008 |
| Toml | 8195301 | 11888864 | 9999144 |
| Uber_zap | 11005831 | 21269088 | 18081320 |
| XGo | 19565378 | 33260944 | 28485640 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 17811504 | 15710224 |
| Dustin_humanize | 3869776 | 4995272 | 4192208 |
| Etcdctl | 20635408 | 37426344 | 33126232 |
| Gorm_schema | 7727992 | 13659624 | 12018960 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 20331872 | 17881312 |
| Toml | 6092544 | 9041344 | 7862040 |
| Uber_zap | 8182480 | 16250264 | 14176112 |
| XGo | 14344784 | 25524880 | 22461752 |

4 paired size measurements are missing; excluded from DWARF comparisons.
