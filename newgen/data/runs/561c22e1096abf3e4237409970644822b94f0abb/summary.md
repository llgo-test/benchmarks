# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 19991744 | 17637432 |
| Dustin_humanize | 5309734 | 6343968 | 5236096 |
| Etcdctl | 26891251 | 41066680 | 36814368 |
| Gorm_schema | 10369168 | 15329144 | 13579360 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 22780680 | 20247448 |
| Toml | 8195301 | 10429488 | 9030040 |
| Uber_zap | 11005831 | 18800072 | 16542736 |
| XGo | 19565378 | 28035600 | 24838192 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 16064776 | 14346632 |
| Dustin_humanize | 3869776 | 4665520 | 3959672 |
| Etcdctl | 20635408 | 33210744 | 29860336 |
| Gorm_schema | 7727992 | 12105624 | 10827384 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 18047488 | 16128512 |
| Toml | 6092544 | 8128944 | 7157848 |
| Uber_zap | 8182480 | 14842544 | 13135304 |
| XGo | 14344784 | 22268232 | 19873920 |

4 paired size measurements are missing; excluded from DWARF comparisons.
