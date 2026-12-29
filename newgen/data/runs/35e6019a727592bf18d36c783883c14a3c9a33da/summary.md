# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18884792 | 16749824 |
| Dustin_humanize | 5309734 | 5873296 | 4928224 |
| Etcdctl | 26891251 | — | — |
| Gorm_schema | 10369168 | 13616640 | 12151920 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20387040 | 18252792 |
| Toml | 8195301 | 9793896 | 8550792 |
| Uber_zap | 11005831 | 17770608 | 15700872 |
| XGo | 19565378 | 26778696 | 23735936 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15060040 | 13520888 |
| Dustin_humanize | 3869776 | 4310936 | 3662280 |
| Etcdctl | 20635408 | — | — |
| Gorm_schema | 7727992 | 10654792 | 9514136 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 16003104 | 14266104 |
| Toml | 6092544 | 7580480 | 6691168 |
| Uber_zap | 8182480 | 13875200 | 12324448 |
| XGo | 14344784 | 21022000 | 18816264 |

8 paired size measurements are missing; excluded from DWARF comparisons.
