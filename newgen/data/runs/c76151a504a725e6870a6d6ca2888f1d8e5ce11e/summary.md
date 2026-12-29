# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 16281507 | 23457992 | 19435176 |
| Dustin_humanize | 5309734 | 7206992 | 5568408 |
| Etcdctl | 26891251 | 49722696 | 41633456 |
| Gorm_schema | 10369168 | 18541944 | 15328792 |
| IXGo | 49206185 | — | — |
| K8s_workqueue | 11780612 | 27571448 | 22837472 |
| Toml | 8195301 | 12306160 | 9994592 |
| Uber_zap | 11005831 | 22083104 | 18094360 |
| XGo | 19565378 | 34455720 | 28600776 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoFullLTO |
| --- | ---: | ---: | ---: |
| Aws_restjson | 12778136 | 18537384 | 15687592 |
| Dustin_humanize | 3869776 | 5261472 | 4192424 |
| Etcdctl | 20635408 | 39549928 | 33092648 |
| Gorm_schema | 7727992 | 14456272 | 12058968 |
| IXGo | 38505864 | — | — |
| K8s_workqueue | 8738328 | 21504200 | 17904920 |
| Toml | 6092544 | 9478592 | 7870520 |
| Uber_zap | 8182480 | 17083632 | 14200016 |
| XGo | 14344784 | 26725992 | 22571248 |

4 paired size measurements are missing; excluded from DWARF comparisons.
