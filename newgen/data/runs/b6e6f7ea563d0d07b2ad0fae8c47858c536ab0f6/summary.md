# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18681960 | 16495760 |
| Dustin_humanize | 5309734 | 5889240 | 4910064 |
| Etcdctl | 26891251 | 38111136 | 34040360 |
| Gorm_schema | 10369168 | 13798976 | 12269856 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20620936 | 18436064 |
| Toml | 8195301 | 9849296 | 8571672 |
| Uber_zap | 11005831 | 17888160 | 15770104 |
| XGo | 19565378 | 26794648 | 23682680 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14731888 | 13171896 |
| Dustin_humanize | 3869776 | 4261184 | 3589376 |
| Etcdctl | 20635408 | 30253648 | 27114320 |
| Gorm_schema | 7727992 | 10720552 | 9556984 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 16108776 | 14351248 |
| Toml | 6092544 | 7560272 | 6647632 |
| Uber_zap | 8182480 | 13870608 | 12296640 |
| XGo | 14344784 | 20888464 | 18649432 |

4 paired size measurements are missing; excluded from DWARF comparisons.
