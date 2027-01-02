# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16416568 | 15183624 |
| Dustin_humanize | 5309734 | 5444376 | 4794080 |
| Etcdctl | 26891251 | 34337136 | 32140296 |
| Gorm_schema | 10369168 | 12552440 | 11681912 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17458672 | 16276224 |
| Toml | 8195301 | 8940104 | 8189016 |
| Uber_zap | 11005831 | 14498616 | 13396136 |
| XGo | 19565378 | 23320480 | 21634584 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12865640 | 11956736 |
| Dustin_humanize | 3869776 | 3909600 | 3462400 |
| Etcdctl | 20635408 | 27213920 | 25546336 |
| Gorm_schema | 7727992 | 9664376 | 8981008 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13496344 | 12535848 |
| Toml | 6092544 | 6825128 | 6269192 |
| Uber_zap | 8182480 | 11166992 | 10304032 |
| XGo | 14344784 | 18123904 | 16859160 |

4 paired size measurements are missing; excluded from DWARF comparisons.
