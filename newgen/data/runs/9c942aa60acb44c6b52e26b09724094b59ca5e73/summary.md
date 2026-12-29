# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 25015072 | 20925808 |
| Dustin_humanize | 5309734 | 7558480 | 5864512 |
| Etcdctl | 26891251 | 52977536 | 44591080 |
| Gorm_schema | 10369168 | 19522632 | 16242424 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 28901824 | 24150312 |
| Toml | 8195301 | 12940792 | 10562296 |
| Uber_zap | 11005831 | 23454536 | 19422904 |
| XGo | 19565378 | 36868368 | 30821576 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 19099264 | 16294904 |
| Dustin_humanize | 3869776 | 5315864 | 4273760 |
| Etcdctl | 20635408 | 40400216 | 33903328 |
| Gorm_schema | 7727992 | 14658424 | 12298520 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21620936 | 18099608 |
| Toml | 6092544 | 9611168 | 8028912 |
| Uber_zap | 8182480 | 17430632 | 14600040 |
| XGo | 14344784 | 27347928 | 23247632 |

4 paired size measurements are missing; excluded from DWARF comparisons.
