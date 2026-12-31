# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18833360 | 16693384 |
| Dustin_humanize | 5309734 | 5887280 | 4940112 |
| Etcdctl | 26891251 | 37781616 | 33844344 |
| Gorm_schema | 10369168 | 13590496 | 12123592 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20331872 | 18201096 |
| Toml | 8195301 | 9780560 | 8540352 |
| Uber_zap | 11005831 | 17727224 | 15655952 |
| XGo | 19565378 | 26758904 | 23700160 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14998608 | 13460128 |
| Dustin_humanize | 3869776 | 4316160 | 3662800 |
| Etcdctl | 20635408 | 30133320 | 27021560 |
| Gorm_schema | 7727992 | 10622656 | 9479976 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15945448 | 14216544 |
| Toml | 6092544 | 7559952 | 6670960 |
| Uber_zap | 8182480 | 13821656 | 12274048 |
| XGo | 14344784 | 20982440 | 18773248 |

4 paired size measurements are missing; excluded from DWARF comparisons.
