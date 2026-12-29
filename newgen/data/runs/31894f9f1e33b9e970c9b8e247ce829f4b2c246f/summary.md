# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23123600 | 19210232 |
| Dustin_humanize | 5309734 | 7054752 | 5436720 |
| Etcdctl | 26891251 | 48719320 | 40815512 |
| Gorm_schema | 10369168 | 18123888 | 14978584 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27070632 | 22474480 |
| Toml | 8195301 | 12043768 | 9760152 |
| Uber_zap | 11005831 | 21695752 | 17820480 |
| XGo | 19565378 | 33741832 | 28007024 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18215312 | 15372040 |
| Dustin_humanize | 3869776 | 5141032 | 4077944 |
| Etcdctl | 20635408 | 38617360 | 32202072 |
| Gorm_schema | 7727992 | 14095304 | 11725448 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21022552 | 17451320 |
| Toml | 6092544 | 9252416 | 7647952 |
| Uber_zap | 8182480 | 16708088 | 13831704 |
| XGo | 14344784 | 26041640 | 21888080 |

4 paired size measurements are missing; excluded from DWARF comparisons.
