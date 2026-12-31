# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18825320 | 16689456 |
| Dustin_humanize | 5309734 | 5883832 | 4938360 |
| Etcdctl | 26891251 | 37777336 | 33825240 |
| Gorm_schema | 10369168 | 13578088 | 12111712 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20313568 | 18181792 |
| Toml | 8195301 | 9771904 | 8530544 |
| Uber_zap | 11005831 | 17716008 | 15646240 |
| XGo | 19565378 | 26720592 | 23666880 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14995608 | 13451824 |
| Dustin_humanize | 3869776 | 4314936 | 3662264 |
| Etcdctl | 20635408 | 30132200 | 26997800 |
| Gorm_schema | 7727992 | 10613624 | 9470200 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15932184 | 14195336 |
| Toml | 6092544 | 7553448 | 6661960 |
| Uber_zap | 8182480 | 13815736 | 12260840 |
| XGo | 14344784 | 20951744 | 18737440 |

4 paired size measurements are missing; excluded from DWARF comparisons.
