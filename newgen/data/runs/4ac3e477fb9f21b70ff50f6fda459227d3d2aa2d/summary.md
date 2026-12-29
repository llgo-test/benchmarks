# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 20178736 | 17795648 |
| Dustin_humanize | 5309734 | 6376776 | 5267512 |
| Etcdctl | 26891251 | 42144144 | 37579856 |
| Gorm_schema | 10369168 | 15714864 | 13889880 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 23315000 | 20698944 |
| Toml | 8195301 | 10541816 | 9131632 |
| Uber_zap | 11005831 | 18972048 | 16695712 |
| XGo | 19565378 | 28456200 | 25175272 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 16202272 | 14474776 |
| Dustin_humanize | 3869776 | 4694144 | 3984600 |
| Etcdctl | 20635408 | 33881944 | 30470968 |
| Gorm_schema | 7727992 | 12389464 | 11082224 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 18467568 | 16503248 |
| Toml | 6092544 | 8223288 | 7244072 |
| Uber_zap | 8182480 | 14984760 | 13265664 |
| XGo | 14344784 | 22583848 | 20172240 |

4 paired size measurements are missing; excluded from DWARF comparisons.
