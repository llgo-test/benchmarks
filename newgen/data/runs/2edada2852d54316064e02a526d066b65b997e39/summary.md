# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 42244288 | 23465856 |
| Dustin_humanize | 5309734 | 13585256 | 6616312 |
| Etcdctl | 26891251 | 88634776 | 49399456 |
| Gorm_schema | 10369168 | 34642152 | 18396696 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 50364840 | 27291544 |
| Toml | 8195301 | 22750976 | 12078304 |
| Uber_zap | 11005831 | 41356912 | 21993136 |
| XGo | 19565378 | 66762288 | 34920952 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 35963288 | 17345336 |
| Dustin_humanize | 3869776 | 11110208 | 4606656 |
| Etcdctl | 20635408 | 75748688 | 35499040 |
| Gorm_schema | 7727992 | 29432152 | 13207080 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 42762112 | 19336008 |
| Toml | 6092544 | 19135200 | 8690096 |
| Uber_zap | 8182480 | 35010984 | 15627648 |
| XGo | 14344784 | 56815504 | 24830800 |

4 paired size measurements are missing; excluded from DWARF comparisons.
