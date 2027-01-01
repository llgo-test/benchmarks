# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18825120 | 16665864 |
| Dustin_humanize | 5309734 | 5887288 | 4925800 |
| Etcdctl | 26891251 | 37777144 | 33834240 |
| Gorm_schema | 10369168 | 13585456 | 12112800 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20324848 | 18188856 |
| Toml | 8195301 | 9775968 | 8522560 |
| Uber_zap | 11005831 | 17715632 | 15628384 |
| XGo | 19565378 | 26742888 | 23658664 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14977328 | 13430120 |
| Dustin_humanize | 3869776 | 4308000 | 3645608 |
| Etcdctl | 20635408 | 30112408 | 26996984 |
| Gorm_schema | 7727992 | 10607496 | 9463160 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15924544 | 14193936 |
| Toml | 6092544 | 7545272 | 6647640 |
| Uber_zap | 8182480 | 13796456 | 12241528 |
| XGo | 14344784 | 20950112 | 18726240 |

4 paired size measurements are missing; excluded from DWARF comparisons.
