# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18155080 | 16483616 |
| Dustin_humanize | 5309734 | 5644456 | 4861240 |
| Etcdctl | 26891251 | 36782088 | 33740568 |
| Gorm_schema | 10369168 | 13384520 | 12152008 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18625208 | 16977032 |
| Toml | 8195301 | 9474016 | 8480360 |
| Uber_zap | 11005831 | 17110328 | 15500688 |
| XGo | 19565378 | 25710632 | 23295872 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14352136 | 13206472 |
| Dustin_humanize | 3869776 | 4089096 | 3569168 |
| Etcdctl | 20635408 | 29289200 | 27120896 |
| Gorm_schema | 7727992 | 10392176 | 9498424 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 14490816 | 13259952 |
| Toml | 6092544 | 7284248 | 6594136 |
| Uber_zap | 8182480 | 13292272 | 12146712 |
| XGo | 14344784 | 20038368 | 18391536 |

4 paired size measurements are missing; excluded from DWARF comparisons.
