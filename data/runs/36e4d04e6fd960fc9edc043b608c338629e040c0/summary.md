# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18088384 | 14864088 | 16534080 | 13215464 | 12933272 |
| Dustin_humanize | 4999050 | 6837528 | 5117608 | 6037856 | 4011560 | 3937840 |
| Etcdctl | 25896967 | 29743208 | 27178768 | 27910592 | 26924040 | 26508888 |
| Gorm_schema | 9421675 | 9867424 | 9061680 | 8948536 | 8580968 | 6175824 |
| IXGo | 47404128 | — | — | — | — | — |
| K8s_workqueue | 10681827 | 15932784 | 14124248 | 14635496 | 14395112 | 10791648 |
| Toml | 7324966 | 8635712 | 7168880 | 7739816 | 6138144 | 6036744 |
| Uber_zap | 10025000 | 16354240 | 13028544 | 14981320 | 12641240 | 11925688 |
| XGo | 18662581 | 24393736 | 20426728 | 22818016 | 18719312 | 18352384 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12346352 | 9232704 | 11413432 | 9088704 | 8870496 |
| Dustin_humanize | 3711728 | 4541920 | 2886912 | 4109816 | 2743440 | 2685544 |
| Etcdctl | 20251432 | 20921496 | 18428744 | 19721600 | 19039360 | 18642592 |
| Gorm_schema | 7186360 | 6768024 | 5988672 | 6279864 | 6017448 | 4360328 |
| IXGo | 37601624 | — | — | — | — | — |
| K8s_workqueue | 8105040 | 10929600 | 9168400 | 10136960 | 9984184 | 7406216 |
| Toml | 5573864 | 5909016 | 4501272 | 5385144 | 4316840 | 4232744 |
| Uber_zap | 7635104 | 11181472 | 7950784 | 10385768 | 8735184 | 8195144 |
| XGo | 14015312 | 16914456 | 13098584 | 15869776 | 12902296 | 12607784 |

10 paired size measurements are missing; excluded from DWARF comparisons.
