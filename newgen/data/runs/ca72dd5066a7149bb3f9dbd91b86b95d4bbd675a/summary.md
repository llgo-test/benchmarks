# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 18819624 | 16682752 |
| Dustin_humanize | 5309734 | 5875680 | 4930376 |
| Etcdctl | 26891251 | 37763576 | 33820912 |
| Gorm_schema | 10369168 | 13571064 | 12104952 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 20314224 | 18178848 |
| Toml | 8195301 | 9766840 | 8523800 |
| Uber_zap | 11005831 | 17710448 | 15638696 |
| XGo | 19565378 | 26701096 | 23656232 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 14995376 | 13455048 |
| Dustin_humanize | 3869776 | 4312408 | 3663472 |
| Etcdctl | 20635408 | 30123864 | 27004296 |
| Gorm_schema | 7727992 | 10614088 | 9475024 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 15936560 | 14201112 |
| Toml | 6092544 | 7553880 | 6665016 |
| Uber_zap | 8182480 | 13815880 | 12263848 |
| XGo | 14344784 | 20946080 | 18739608 |

4 paired size measurements are missing; excluded from DWARF comparisons.
