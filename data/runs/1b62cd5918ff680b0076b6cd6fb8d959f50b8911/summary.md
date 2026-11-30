# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18081184 | 14857632 | 16530888 | 13214808 | 12932712 |
| Dustin_humanize | 4999050 | 6831496 | 5102832 | 6034616 | 4011896 | 3938232 |
| Etcdctl | 25896967 | 29735040 | 27170872 | 27905152 | 26918520 | 26503856 |
| Gorm_schema | 9421675 | 9860232 | 9054432 | 8944936 | 8577592 | 6175496 |
| IXGo | 47404128 | — | — | — | — | — |
| K8s_workqueue | 10681827 | 15925520 | 14116424 | 14631408 | 14391656 | 10791784 |
| Toml | 7324966 | 8629560 | 7162240 | 7736544 | 6134864 | 6033000 |
| Uber_zap | 10025000 | 16348016 | 13021152 | 14976736 | 12636328 | 11922064 |
| XGo | 18662581 | 24390120 | 20421448 | 22817992 | 18720080 | 18351904 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12343504 | 9229840 | 11412328 | 9089344 | 8871144 |
| Dustin_humanize | 3711728 | 4539744 | 2875952 | 4109184 | 2744680 | 2686800 |
| Etcdctl | 20251432 | 20918040 | 18424992 | 19719880 | 19037408 | 18640624 |
| Gorm_schema | 7186360 | 6764768 | 5985408 | 6278568 | 6016112 | 4360944 |
| IXGo | 37601624 | — | — | — | — | — |
| K8s_workqueue | 8105040 | 10927056 | 9165296 | 10135872 | 9982848 | 7407424 |
| Toml | 5573864 | 5906840 | 4498496 | 5384440 | 4316008 | 4231592 |
| Uber_zap | 7635104 | 11178664 | 7947672 | 10384664 | 8733848 | 8194200 |
| XGo | 14015312 | 16914216 | 13098032 | 15871528 | 12903792 | 12609232 |

10 paired size measurements are missing; excluded from DWARF comparisons.
