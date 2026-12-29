# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18884976 | 16750104 |
| Dustin_humanize | 5309734 | 5873352 | 4928096 |
| Etcdctl | 26891251 | — | — |
| Gorm_schema | 10369168 | 13616696 | 12151712 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20387136 | 18252744 |
| Toml | 8195301 | 9793936 | 8550656 |
| Uber_zap | 11005831 | 17770840 | 15701256 |
| XGo | 19565378 | 26778904 | 23736256 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 15060136 | 13521128 |
| Dustin_humanize | 3869776 | 4310936 | 3662232 |
| Etcdctl | 20635408 | — | — |
| Gorm_schema | 7727992 | 10654792 | 9514072 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 16003184 | 14266120 |
| Toml | 6092544 | 7580480 | 6691088 |
| Uber_zap | 8182480 | 13875296 | 12324672 |
| XGo | 14344784 | 21022080 | 18816520 |

8 paired size measurements are missing; excluded from DWARF comparisons.
