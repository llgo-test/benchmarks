# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16415512 | 15183520 |
| Dustin_humanize | 5309734 | 5483568 | 4828968 |
| Etcdctl | 26891251 | 34376408 | 32176616 |
| Gorm_schema | 10369168 | 12591904 | 11717472 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17498296 | 16311504 |
| Toml | 8195301 | 8979808 | 8224160 |
| Uber_zap | 11005831 | 14537408 | 13431488 |
| XGo | 19565378 | 23319696 | 21634480 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12865536 | 11956600 |
| Dustin_humanize | 3869776 | 3935136 | 3483864 |
| Etcdctl | 20635408 | 27239400 | 25567800 |
| Gorm_schema | 7727992 | 9689856 | 9002512 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13521824 | 12557296 |
| Toml | 6092544 | 6850568 | 6290520 |
| Uber_zap | 8182480 | 11192528 | 10325496 |
| XGo | 14344784 | 18123792 | 16859024 |

4 paired size measurements are missing; excluded from DWARF comparisons.
