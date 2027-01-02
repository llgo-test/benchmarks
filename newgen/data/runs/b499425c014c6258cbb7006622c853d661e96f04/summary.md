# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16932448 | 15591864 |
| Dustin_humanize | 5309734 | 5760928 | 5062504 |
| Etcdctl | 26891251 | 35138296 | 32830728 |
| Gorm_schema | 10369168 | 12955136 | 12002984 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 18168472 | 16848976 |
| Toml | 8195301 | 9379160 | 8553384 |
| Uber_zap | 11005831 | 15187136 | 13969304 |
| XGo | 19565378 | 24464024 | 22585888 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12589832 | 11671800 |
| Dustin_humanize | 3869776 | 3927064 | 3471256 |
| Etcdctl | 20635408 | 26466968 | 24906944 |
| Gorm_schema | 7727992 | 9493600 | 8809560 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13329624 | 12356984 |
| Toml | 6092544 | 6823552 | 6256976 |
| Uber_zap | 8182480 | 11102728 | 10216832 |
| XGo | 14344784 | 17942424 | 16653328 |

4 paired size measurements are missing; excluded from DWARF comparisons.
