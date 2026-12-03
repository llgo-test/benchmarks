# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18083048 | 14859800 | 16531192 | 13212192 | 12930984 |
| Dustin_humanize | 4999050 | 6833176 | 5104840 | 6034760 | 4009080 | 3934872 |
| Etcdctl | 25896967 | 29737128 | 27173392 | 27906592 | 26920040 | 26504984 |
| Gorm_schema | 9421675 | 9862192 | 9056368 | 8945200 | 8577576 | 6172600 |
| IXGo | 47404128 | — | — | — | — | — |
| K8s_workqueue | 10681827 | 15927368 | 14118808 | 14632968 | 14391752 | 10789104 |
| Toml | 7324966 | 8631200 | 7164064 | 7736576 | 6135264 | 6033392 |
| Uber_zap | 10025000 | 16349984 | 13023480 | 14977608 | 12637448 | 11922232 |
| XGo | 18662581 | 24389112 | 20421704 | 22815360 | 18716576 | 18349432 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12344056 | 9230440 | 11412960 | 9087992 | 8869792 |
| Dustin_humanize | 3711728 | 4539920 | 2876192 | 4109376 | 2742896 | 2684784 |
| Etcdctl | 20251432 | 20918592 | 18425576 | 19720488 | 19038040 | 18641000 |
| Gorm_schema | 7186360 | 6765320 | 5985976 | 6278808 | 6016112 | 4359216 |
| IXGo | 37601624 | — | — | — | — | — |
| K8s_workqueue | 8105040 | 10927336 | 9165864 | 10136472 | 9983328 | 7405712 |
| Toml | 5573864 | 5906760 | 4498736 | 5384648 | 4316184 | 4231816 |
| Uber_zap | 7635104 | 11179216 | 7948272 | 10385288 | 8734224 | 8194424 |
| XGo | 14015312 | 16912192 | 13096056 | 15869384 | 12901320 | 12607024 |

10 paired size measurements are missing; excluded from DWARF comparisons.
