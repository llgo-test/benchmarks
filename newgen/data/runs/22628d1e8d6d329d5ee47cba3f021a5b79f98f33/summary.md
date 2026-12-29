# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 25109008 | 20996336 |
| Dustin_humanize | 5309734 | 7633904 | 5916984 |
| Etcdctl | 26891251 | 53152248 | 44726584 |
| Gorm_schema | 10369168 | 19612472 | 16305288 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 29018216 | 24230032 |
| Toml | 8195301 | 13021416 | 10619048 |
| Uber_zap | 11005831 | 23562384 | 19507456 |
| XGo | 19565378 | 36965648 | 30893152 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 19160896 | 16335240 |
| Dustin_humanize | 3869776 | 5360952 | 4301440 |
| Etcdctl | 20635408 | 40529432 | 33988328 |
| Gorm_schema | 7727992 | 14715536 | 12333688 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21698296 | 18147224 |
| Toml | 6092544 | 9661432 | 8060600 |
| Uber_zap | 8182480 | 17502488 | 14651688 |
| XGo | 14344784 | 27412464 | 23290912 |

4 paired size measurements are missing; excluded from DWARF comparisons.
