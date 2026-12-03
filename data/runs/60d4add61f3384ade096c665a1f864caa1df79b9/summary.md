# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18083840 | 14860024 | 16531232 | 13212360 | 12931048 |
| Dustin_humanize | 4999050 | 6833664 | 5105440 | 6034888 | 4009208 | 3934920 |
| Etcdctl | 25896967 | 29737904 | 27173920 | 27907016 | 26920264 | 26505696 |
| Gorm_schema | 9421675 | 9862768 | 9056680 | 8945544 | 8577672 | 6172792 |
| IXGo | 47404128 | — | — | — | — | — |
| K8s_workqueue | 10681827 | 15927848 | 14119616 | 14633120 | 14392232 | 10789904 |
| Toml | 7324966 | 8631304 | 7164248 | 7736632 | 6135216 | 6033424 |
| Uber_zap | 10025000 | 16350136 | 13023744 | 14977960 | 12637480 | 11923112 |
| XGo | 18662581 | 24389832 | 20421792 | 22815744 | 18716864 | 18348976 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12344072 | 9230424 | 11413008 | 9088040 | 8869840 |
| Dustin_humanize | 3711728 | 4539904 | 2876208 | 4109360 | 2742912 | 2684768 |
| Etcdctl | 20251432 | 20918592 | 18425576 | 19720536 | 19038088 | 18641048 |
| Gorm_schema | 7186360 | 6765304 | 5985960 | 6278792 | 6016080 | 4359200 |
| IXGo | 37601624 | — | — | — | — | — |
| K8s_workqueue | 8105040 | 10927336 | 9165880 | 10136536 | 9983272 | 7405760 |
| Toml | 5573864 | 5906776 | 4498720 | 5384680 | 4316168 | 4231816 |
| Uber_zap | 7635104 | 11179216 | 7948288 | 10385336 | 8734272 | 8194488 |
| XGo | 14015312 | 16912192 | 13096072 | 15869368 | 12901384 | 12607072 |

10 paired size measurements are missing; excluded from DWARF comparisons.
