# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 55967736 | 29936680 |
| Dustin_humanize | 5309734 | 16937680 | 8020640 |
| Etcdctl | 26891251 | 113549304 | 60740176 |
| Gorm_schema | 10369168 | 45608432 | 23206664 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66373584 | 34521944 |
| Toml | 8195301 | 28890216 | 14833000 |
| Uber_zap | 11005831 | 52546664 | 27110968 |
| XGo | 19565378 | 88237280 | 44559520 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47300648 | 22170936 |
| Dustin_humanize | 3869776 | 13756272 | 5606656 |
| Etcdctl | 20635408 | 96088848 | 43347248 |
| Gorm_schema | 7727992 | 38585048 | 16602384 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 56017048 | 24384664 |
| Toml | 6092544 | 24107336 | 10643448 |
| Uber_zap | 8182480 | 44019216 | 19200760 |
| XGo | 14344784 | 74411744 | 31576352 |

4 paired size measurements are missing; excluded from DWARF comparisons.
