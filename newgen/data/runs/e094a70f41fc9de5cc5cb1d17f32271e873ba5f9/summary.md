# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 20236440 | 17797688 |
| Dustin_humanize | 5309734 | 6371448 | 5252040 |
| Etcdctl | 26891251 | 42244760 | 37509472 |
| Gorm_schema | 10369168 | 15690704 | 13832032 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 23214480 | 20529040 |
| Toml | 8195301 | 10538424 | 9107296 |
| Uber_zap | 11005831 | 18975432 | 16641352 |
| XGo | 19565378 | 28596888 | 25200768 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 16175840 | 14489040 |
| Dustin_humanize | 3869776 | 4662832 | 3964472 |
| Etcdctl | 20635408 | 33760256 | 30432040 |
| Gorm_schema | 7727992 | 12301904 | 11026168 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 18275416 | 16356048 |
| Toml | 6092544 | 8180648 | 7221024 |
| Uber_zap | 8182480 | 14914528 | 13232168 |
| XGo | 14344784 | 22558976 | 20195736 |

4 paired size measurements are missing; excluded from DWARF comparisons.
