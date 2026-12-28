# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 42250384 | 23470160 |
| Dustin_humanize | 5309734 | 13590776 | 6620224 |
| Etcdctl | 26891251 | 88640936 | 49406704 |
| Gorm_schema | 10369168 | 34648264 | 18401408 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 50372072 | 27295728 |
| Toml | 8195301 | 22756360 | 12081704 |
| Uber_zap | 11005831 | 41364008 | 21998160 |
| XGo | 19565378 | 66771864 | 34927256 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 35966616 | 17347552 |
| Dustin_humanize | 3869776 | 11113392 | 4608784 |
| Etcdctl | 20635408 | 75752496 | 35501904 |
| Gorm_schema | 7727992 | 29435320 | 13209352 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 42765336 | 19338280 |
| Toml | 6092544 | 19138360 | 8692232 |
| Uber_zap | 8182480 | 35014200 | 15629784 |
| XGo | 14344784 | 56818728 | 24832928 |

4 paired size measurements are missing; excluded from DWARF comparisons.
