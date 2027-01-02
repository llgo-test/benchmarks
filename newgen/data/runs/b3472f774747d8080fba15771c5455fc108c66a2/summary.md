# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16539456 | 15455040 |
| Dustin_humanize | 5309734 | 5521568 | 4899256 |
| Etcdctl | 26891251 | 34876872 | 33048904 |
| Gorm_schema | 10369168 | 12787912 | 12028992 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17806064 | 16786200 |
| Toml | 8195301 | 9054896 | 8372640 |
| Uber_zap | 11005831 | 14679400 | 13725104 |
| XGo | 19565378 | 23550832 | 22118016 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12951352 | 12113632 |
| Dustin_humanize | 3869776 | 3962616 | 3524824 |
| Etcdctl | 20635408 | 27639512 | 26150960 |
| Gorm_schema | 7727992 | 9848112 | 9212016 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13778192 | 12894448 |
| Toml | 6092544 | 6902032 | 6375456 |
| Uber_zap | 8182480 | 11294576 | 10497896 |
| XGo | 14344784 | 18286016 | 17137544 |

4 paired size measurements are missing; excluded from DWARF comparisons.
