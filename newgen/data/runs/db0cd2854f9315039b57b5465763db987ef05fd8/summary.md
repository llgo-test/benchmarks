# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 55847896 | 29851008 |
| Dustin_humanize | 5309734 | 16806448 | 7940992 |
| Etcdctl | 26891251 | 113226312 | 60582760 |
| Gorm_schema | 10369168 | 45107528 | 22962248 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 66011472 | 34335272 |
| Toml | 8195301 | 28769648 | 14755104 |
| Uber_zap | 11005831 | 52420168 | 27017896 |
| XGo | 19565378 | 87977656 | 44430544 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 47226384 | 22123416 |
| Dustin_humanize | 3869776 | 13660248 | 5560168 |
| Etcdctl | 20635408 | 95831624 | 43230608 |
| Gorm_schema | 7727992 | 38150240 | 16411984 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 55715632 | 24243200 |
| Toml | 6092544 | 24026192 | 10592848 |
| Uber_zap | 8182480 | 43929920 | 19142648 |
| XGo | 14344784 | 74214264 | 31477048 |

4 paired size measurements are missing; excluded from DWARF comparisons.
