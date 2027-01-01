# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18298680 | 16108664 |
| Dustin_humanize | 5309734 | 5835488 | 4851480 |
| Etcdctl | 26891251 | 37338088 | 33261976 |
| Gorm_schema | 10369168 | 13410272 | 11874976 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20172880 | 17978344 |
| Toml | 8195301 | 9606048 | 8318376 |
| Uber_zap | 11005831 | 17474152 | 15333560 |
| XGo | 19565378 | 25966840 | 22852464 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14364552 | 12802320 |
| Dustin_humanize | 3869776 | 4209360 | 3535200 |
| Etcdctl | 20635408 | 29507768 | 26370688 |
| Gorm_schema | 7727992 | 10344168 | 9179976 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15673120 | 13913856 |
| Toml | 6092544 | 7326128 | 6409096 |
| Uber_zap | 8182480 | 13473408 | 11889568 |
| XGo | 14344784 | 20093512 | 17858600 |

4 paired size measurements are missing; excluded from DWARF comparisons.
