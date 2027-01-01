# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18658592 | 16479376 |
| Dustin_humanize | 5309734 | 5875904 | 4899232 |
| Etcdctl | 26891251 | 38078848 | 34019744 |
| Gorm_schema | 10369168 | 13777136 | 12253544 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20596880 | 18419728 |
| Toml | 8195301 | 9833096 | 8560152 |
| Uber_zap | 11005831 | 17864808 | 15753560 |
| XGo | 19565378 | 26761976 | 23659784 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14709616 | 13155232 |
| Dustin_humanize | 3869776 | 4248832 | 3578656 |
| Etcdctl | 20635408 | 30223544 | 27091584 |
| Gorm_schema | 7727992 | 10700000 | 9539936 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 16086256 | 14334024 |
| Toml | 6092544 | 7545504 | 6636024 |
| Uber_zap | 8182480 | 13848664 | 12279816 |
| XGo | 14344784 | 20857640 | 18626560 |

4 paired size measurements are missing; excluded from DWARF comparisons.
