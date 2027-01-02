# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16415736 | 15183656 |
| Dustin_humanize | 5309734 | 5483928 | 4829128 |
| Etcdctl | 26891251 | 34376984 | 32176232 |
| Gorm_schema | 10369168 | 12592528 | 11717536 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17498560 | 16311400 |
| Toml | 8195301 | 8980176 | 8224088 |
| Uber_zap | 11005831 | 14537832 | 13431448 |
| XGo | 19565378 | 23319704 | 21635760 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12865616 | 11956592 |
| Dustin_humanize | 3869776 | 3935208 | 3483864 |
| Etcdctl | 20635408 | 27239488 | 25567792 |
| Gorm_schema | 7727992 | 9689944 | 9002504 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13521912 | 12557288 |
| Toml | 6092544 | 6850672 | 6290520 |
| Uber_zap | 8182480 | 11192640 | 10325488 |
| XGo | 14344784 | 18123864 | 16859016 |

4 paired size measurements are missing; excluded from DWARF comparisons.
