# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 17310464 | 16235680 |
| Dustin_humanize | 5309734 | 5710832 | 5103440 |
| Etcdctl | 26891251 | 36555696 | 34743424 |
| Gorm_schema | 10369168 | 13428672 | 12649040 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18706384 | 17681904 |
| Toml | 8195301 | 9472504 | 8797536 |
| Uber_zap | 11005831 | 15426800 | 14479000 |
| XGo | 19565378 | 25010032 | 23589368 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 13599960 | 12801088 |
| Dustin_humanize | 3869776 | 4127216 | 3707512 |
| Etcdctl | 20635408 | 29043680 | 27616920 |
| Gorm_schema | 7727992 | 10406176 | 9772064 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 14540264 | 13678624 |
| Toml | 6092544 | 7260152 | 6751656 |
| Uber_zap | 8182480 | 11918904 | 11157296 |
| XGo | 14344784 | 19519856 | 18425160 |

4 paired size measurements are missing; excluded from DWARF comparisons.
