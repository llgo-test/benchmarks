# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18083416 | 14860080 | 16531008 | 13212048 | 12930920 |
| Dustin_humanize | 4999050 | 6833184 | 5104840 | 6034760 | 4009080 | 3934872 |
| Etcdctl | 25896967 | 29737136 | 27173160 | 27906688 | 26920240 | 26504968 |
| Gorm_schema | 9421675 | 9862192 | 9056376 | 8945200 | 8577576 | 6172592 |
| IXGo | 47404128 | — | — | — | — | — |
| K8s_workqueue | 10681827 | 15927400 | 14118960 | 14632888 | 14391928 | 10789232 |
| Toml | 7324966 | 8631024 | 7163936 | 7736528 | 6135344 | 6033376 |
| Uber_zap | 10025000 | 16350280 | 13023496 | 14977504 | 12637368 | 11922096 |
| XGo | 18662581 | 24388760 | 20421464 | 22815416 | 18716440 | 18349312 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12344056 | 9230440 | 11412960 | 9087992 | 8869792 |
| Dustin_humanize | 3711728 | 4539920 | 2876192 | 4109376 | 2742896 | 2684784 |
| Etcdctl | 20251432 | 20918592 | 18425576 | 19720488 | 19038040 | 18641000 |
| Gorm_schema | 7186360 | 6765320 | 5985976 | 6278808 | 6016112 | 4359216 |
| IXGo | 37601624 | — | — | — | — | — |
| K8s_workqueue | 8105040 | 10927336 | 9165864 | 10136472 | 9983224 | 7405712 |
| Toml | 5573864 | 5906776 | 4498736 | 5384648 | 4316184 | 4231816 |
| Uber_zap | 7635104 | 11179216 | 7948272 | 10385288 | 8734224 | 8194424 |
| XGo | 14015312 | 16912192 | 13096056 | 15869384 | 12901320 | 12607024 |

10 paired size measurements are missing; excluded from DWARF comparisons.
