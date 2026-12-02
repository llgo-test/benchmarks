# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18081320 | 14858256 | 16531096 | 13215648 | 12933648 |
| Dustin_humanize | 4999050 | 6831648 | 5103104 | 6034624 | 4011920 | 3938240 |
| Etcdctl | 25896967 | 29736712 | 27172280 | 27906824 | 26919384 | 26505392 |
| Gorm_schema | 9421675 | 9860464 | 9054952 | 8945024 | 8577392 | 6175544 |
| IXGo | 47404128 | — | — | — | — | — |
| K8s_workqueue | 10681827 | 15925328 | 14117520 | 14632816 | 14392424 | 10791768 |
| Toml | 7324966 | 8629440 | 7162408 | 7736488 | 6134848 | 6033080 |
| Uber_zap | 10025000 | 16348816 | 13022400 | 14977944 | 12636944 | 11922144 |
| XGo | 18662581 | 24390488 | 20421872 | 22820400 | 18720696 | 18352808 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12343816 | 9230200 | 11412768 | 9089784 | 8871568 |
| Dustin_humanize | 3711728 | 4539680 | 2875952 | 4109184 | 2744680 | 2686800 |
| Etcdctl | 20251432 | 20918336 | 18425336 | 19720320 | 19037832 | 18641048 |
| Gorm_schema | 7186360 | 6765080 | 5985736 | 6278600 | 6015888 | 4360976 |
| IXGo | 37601624 | — | — | — | — | — |
| K8s_workqueue | 8105040 | 10927096 | 9165624 | 10136296 | 9983032 | 7407456 |
| Toml | 5573864 | 5906792 | 4498496 | 5384440 | 4316008 | 4231592 |
| Uber_zap | 7635104 | 11178976 | 7948032 | 10385152 | 8734288 | 8194232 |
| XGo | 14015312 | 16914528 | 13098408 | 15871952 | 12903976 | 12609656 |

10 paired size measurements are missing; excluded from DWARF comparisons.
