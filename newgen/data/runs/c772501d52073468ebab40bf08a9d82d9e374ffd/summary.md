# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 17312656 | 16236928 |
| Dustin_humanize | 5309734 | 5713640 | 5105032 |
| Etcdctl | 26891251 | 36556584 | 34744080 |
| Gorm_schema | 10369168 | 13435192 | 12654720 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18708528 | 17681320 |
| Toml | 8195301 | 9476472 | 8800616 |
| Uber_zap | 11005831 | 15428744 | 14480872 |
| XGo | 19565378 | 25021040 | 23601624 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 13600312 | 12802008 |
| Dustin_humanize | 3869776 | 4128408 | 3708872 |
| Etcdctl | 20635408 | 29043312 | 27615576 |
| Gorm_schema | 7727992 | 10410712 | 9776160 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 14540856 | 13678624 |
| Toml | 6092544 | 7262408 | 6753640 |
| Uber_zap | 8182480 | 11918808 | 11158312 |
| XGo | 14344784 | 19527224 | 18433984 |

4 paired size measurements are missing; excluded from DWARF comparisons.
