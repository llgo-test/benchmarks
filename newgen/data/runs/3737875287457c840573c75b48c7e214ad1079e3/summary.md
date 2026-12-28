# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 42246136 | 23467760 |
| Dustin_humanize | 5309734 | 13586952 | 6618080 |
| Etcdctl | 26891251 | 88636744 | 49401720 |
| Gorm_schema | 10369168 | 34643712 | 18398664 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 50366584 | 27293720 |
| Toml | 8195301 | 22752520 | 12079528 |
| Uber_zap | 11005831 | 41358744 | 21995488 |
| XGo | 19565378 | 66763760 | 34922352 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 35964552 | 17346408 |
| Dustin_humanize | 3869776 | 11111472 | 4607744 |
| Etcdctl | 20635408 | 75749968 | 35500128 |
| Gorm_schema | 7727992 | 29433416 | 13208168 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 42763376 | 19337080 |
| Toml | 6092544 | 19136464 | 8691168 |
| Uber_zap | 8182480 | 35012248 | 15628720 |
| XGo | 14344784 | 56816752 | 24831888 |

4 paired size measurements are missing; excluded from DWARF comparisons.
