# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18150648 | 16481200 |
| Dustin_humanize | 5309734 | 5640504 | 4859056 |
| Etcdctl | 26891251 | 36777536 | 33738368 |
| Gorm_schema | 10369168 | 13380792 | 12150496 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18620960 | 16974360 |
| Toml | 8195301 | 9469696 | 8478096 |
| Uber_zap | 11005831 | 17105824 | 15497688 |
| XGo | 19565378 | 25705368 | 23292584 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14350424 | 13206600 |
| Dustin_humanize | 3869776 | 4087088 | 3569104 |
| Etcdctl | 20635408 | 29287720 | 27121480 |
| Gorm_schema | 7727992 | 10390512 | 9498480 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 14489240 | 13259888 |
| Toml | 6092544 | 7282536 | 6593904 |
| Uber_zap | 8182480 | 13290448 | 12146424 |
| XGo | 14344784 | 20036904 | 18391648 |

4 paired size measurements are missing; excluded from DWARF comparisons.
