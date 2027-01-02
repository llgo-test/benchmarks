# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 16359624 | 15064488 |
| Dustin_humanize | 5309734 | 5528656 | 4857488 |
| Etcdctl | 26891251 | 34052608 | 31808040 |
| Gorm_schema | 10369168 | 12559744 | 11642824 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 17468712 | 16211208 |
| Toml | 8195301 | 9043960 | 8256944 |
| Uber_zap | 11005831 | 14596200 | 13425536 |
| XGo | 19565378 | 23328040 | 21553504 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 12758168 | 11838656 |
| Dustin_humanize | 3869776 | 3982696 | 3527032 |
| Etcdctl | 20635408 | 26819952 | 25215936 |
| Gorm_schema | 7727992 | 9631144 | 8943384 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 13444952 | 12472248 |
| Toml | 6092544 | 6905736 | 6338528 |
| Uber_zap | 8182480 | 11221456 | 10334744 |
| XGo | 14344784 | 18061200 | 16779720 |

4 paired size measurements are missing; excluded from DWARF comparisons.
