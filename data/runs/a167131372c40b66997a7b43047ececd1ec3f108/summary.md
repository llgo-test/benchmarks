# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18090448 | 14867312 | 16534600 | 13217312 | 12935008 |
| Dustin_humanize | 4999050 | 6839640 | 5119992 | 6038488 | 4013376 | 3939312 |
| Etcdctl | 25896967 | 29745544 | 27182288 | 27911080 | 26923744 | 26510064 |
| Gorm_schema | 9421675 | 9869952 | 9064336 | 8948888 | 8581680 | 6177672 |
| IXGo | 47404128 | — | — | — | — | — |
| K8s_workqueue | 10681827 | 15934512 | 14126352 | 14636312 | 14395680 | 10792616 |
| Toml | 7324966 | 8637912 | 7171304 | 7740848 | 6139936 | 6037928 |
| Uber_zap | 10025000 | 16357008 | 13031184 | 14981776 | 12641568 | 11926912 |
| XGo | 18662581 | 24396424 | 20429256 | 22818688 | 18720048 | 18353408 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12347728 | 9234384 | 11414136 | 9089736 | 8871520 |
| Dustin_humanize | 3711728 | 4543296 | 2888304 | 4110616 | 2744512 | 2686640 |
| Etcdctl | 20251432 | 20922904 | 18430392 | 19722216 | 19040096 | 18643336 |
| Gorm_schema | 7186360 | 6769416 | 5990304 | 6280656 | 6018232 | 4361384 |
| IXGo | 37601624 | — | — | — | — | — |
| K8s_workqueue | 8105040 | 10931008 | 9169824 | 10137584 | 9984936 | 7407248 |
| Toml | 5573864 | 5910416 | 4502936 | 5385912 | 4317960 | 4233576 |
| Uber_zap | 7635104 | 11182856 | 7952432 | 10386520 | 8736064 | 8196024 |
| XGo | 14015312 | 16915864 | 13100232 | 15870544 | 12903176 | 12608656 |

10 paired size measurements are missing; excluded from DWARF comparisons.
