# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18826000 | 16690816 |
| Dustin_humanize | 5309734 | 5884752 | 4939272 |
| Etcdctl | 26891251 | 37762472 | 33842328 |
| Gorm_schema | 10369168 | 13578896 | 12113552 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20314288 | 18182776 |
| Toml | 8195301 | 9772672 | 8531904 |
| Uber_zap | 11005831 | 17716864 | 15647568 |
| XGo | 19565378 | 26721240 | 23668096 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14996376 | 13452968 |
| Dustin_humanize | 3869776 | 4315800 | 3663184 |
| Etcdctl | 20635408 | 30119464 | 27008208 |
| Gorm_schema | 7727992 | 10614392 | 9471536 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15932952 | 14196168 |
| Toml | 6092544 | 7554216 | 6663104 |
| Uber_zap | 8182480 | 13816504 | 12261968 |
| XGo | 14344784 | 20952560 | 18738440 |

4 paired size measurements are missing; excluded from DWARF comparisons.
