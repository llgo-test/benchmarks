# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18101432 | 14878384 | 16535424 | 13220528 | 12938600 |
| Dustin_humanize | 4999050 | 6852160 | 5123872 | 6040248 | 4017736 | 3943840 |
| Etcdctl | 25896967 | 29757392 | 27192840 | 27911656 | 26924536 | 26509656 |
| Gorm_schema | 9421675 | 9880920 | 9075112 | 8951216 | 8582992 | 6181392 |
| IXGo | 47404128 | — | — | — | — | — |
| K8s_workqueue | 10681827 | 15945824 | 14137584 | 14637272 | 14396776 | 10798368 |
| Toml | 7324966 | 8650096 | 7183488 | 7741840 | 6140744 | 6038728 |
| Uber_zap | 10025000 | 16368704 | 13042032 | 14982744 | 12642168 | 11928152 |
| XGo | 18662581 | 24410208 | 20442488 | 22825104 | 18725472 | 18358144 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12358656 | 9245184 | 11412832 | 9089832 | 8871632 |
| Dustin_humanize | 3711728 | 4554840 | 2891312 | 4109792 | 2745160 | 2687304 |
| Etcdctl | 20251432 | 20933240 | 18440192 | 19720360 | 19037920 | 18641128 |
| Gorm_schema | 7186360 | 6779872 | 6000520 | 6279328 | 6016616 | 4361632 |
| IXGo | 37601624 | — | — | — | — | — |
| K8s_workqueue | 8105040 | 10942144 | 9180392 | 10136448 | 9983312 | 7407976 |
| Toml | 5573864 | 5921952 | 4514112 | 5385072 | 4316512 | 4232144 |
| Uber_zap | 7635104 | 11193984 | 7962920 | 10385328 | 8734472 | 8194832 |
| XGo | 14015312 | 16929144 | 13112976 | 15872184 | 12904328 | 12609784 |

10 paired size measurements are missing; excluded from DWARF comparisons.
