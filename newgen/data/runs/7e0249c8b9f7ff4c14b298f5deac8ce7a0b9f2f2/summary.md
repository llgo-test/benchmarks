# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18836856 | 16693808 |
| Dustin_humanize | 5309734 | 5892544 | 4941000 |
| Etcdctl | 26891251 | 37794776 | 33851248 |
| Gorm_schema | 10369168 | 13595136 | 12119832 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20330168 | 18190032 |
| Toml | 8195301 | 9782576 | 8534856 |
| Uber_zap | 11005831 | 17727936 | 15651496 |
| XGo | 19565378 | 26730368 | 23668632 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15003160 | 13458088 |
| Dustin_humanize | 3869776 | 4320440 | 3666256 |
| Etcdctl | 20635408 | 30144912 | 27019720 |
| Gorm_schema | 7727992 | 10625472 | 9479112 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15943888 | 14203896 |
| Toml | 6092544 | 7561136 | 6667928 |
| Uber_zap | 8182480 | 13823800 | 12267160 |
| XGo | 14344784 | 20958712 | 18742632 |

4 paired size measurements are missing; excluded from DWARF comparisons.
