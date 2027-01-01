# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18932768 | 16761400 |
| Dustin_humanize | 5309734 | 5913568 | 4945296 |
| Etcdctl | 26891251 | 38041848 | 33979976 |
| Gorm_schema | 10369168 | 13762384 | 12245744 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20547520 | 18381944 |
| Toml | 8195301 | 9846104 | 8581344 |
| Uber_zap | 11005831 | 17827744 | 15724896 |
| XGo | 19565378 | 26746984 | 23645232 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15071296 | 13522976 |
| Dustin_humanize | 3869776 | 4329560 | 3666048 |
| Etcdctl | 20635408 | 30304152 | 27182776 |
| Gorm_schema | 7727992 | 10744152 | 9597456 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 16118208 | 14383288 |
| Toml | 6092544 | 7606568 | 6707048 |
| Uber_zap | 8182480 | 13893768 | 12336232 |
| XGo | 14344784 | 20945792 | 18721968 |

4 paired size measurements are missing; excluded from DWARF comparisons.
