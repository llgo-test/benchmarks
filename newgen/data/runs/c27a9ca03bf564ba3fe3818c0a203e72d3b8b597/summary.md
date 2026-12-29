# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23447248 | 19430488 |
| Dustin_humanize | 5309734 | 7196032 | 5563496 |
| Etcdctl | 26891251 | 49712560 | 41628232 |
| Gorm_schema | 10369168 | 18531240 | 15323552 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27560440 | 22831936 |
| Toml | 8195301 | 12295376 | 9989864 |
| Uber_zap | 11005831 | 22071744 | 18088896 |
| XGo | 19565378 | 34444584 | 28595704 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18532024 | 15685216 |
| Dustin_humanize | 3869776 | 5256160 | 4190048 |
| Etcdctl | 20635408 | 39544608 | 33090024 |
| Gorm_schema | 7727992 | 14450936 | 12056464 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21498864 | 17902416 |
| Toml | 6092544 | 9473248 | 7868176 |
| Uber_zap | 8182480 | 17078328 | 14197656 |
| XGo | 14344784 | 26720672 | 22568800 |

4 paired size measurements are missing; excluded from DWARF comparisons.
