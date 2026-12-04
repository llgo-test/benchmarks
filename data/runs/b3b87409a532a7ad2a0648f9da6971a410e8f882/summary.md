# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18087376 | 14863456 | 16533888 | 13214800 | 12932888 |
| Dustin_humanize | 4999050 | 6836952 | 5116336 | 6037480 | 4011120 | 3936960 |
| Etcdctl | 25896967 | 29742168 | 27177832 | 27910168 | 26923008 | 26508632 |
| Gorm_schema | 9421675 | 9866984 | 9061152 | 8948384 | 8580416 | 6175512 |
| IXGo | 47404128 | — | — | — | — | — |
| K8s_workqueue | 10681827 | 15930832 | 14122984 | 14635208 | 14394496 | 10791048 |
| Toml | 7324966 | 8634592 | 7167616 | 7739384 | 6137888 | 6036088 |
| Uber_zap | 10025000 | 16353376 | 13027064 | 14981008 | 12640192 | 11925104 |
| XGo | 18662581 | 24393480 | 20425992 | 22818000 | 18719560 | 18351624 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12345944 | 9232000 | 11413528 | 9088480 | 8870288 |
| Dustin_humanize | 3711728 | 4541560 | 2885936 | 4109904 | 2743408 | 2685272 |
| Etcdctl | 20251432 | 20921088 | 18428040 | 19721688 | 19039152 | 18642368 |
| Gorm_schema | 7186360 | 6767648 | 5987968 | 6279952 | 6017176 | 4360104 |
| IXGo | 37601624 | — | — | — | — | — |
| K8s_workqueue | 8105040 | 10929224 | 9167712 | 10136896 | 9983840 | 7406248 |
| Toml | 5573864 | 5908632 | 4500568 | 5385224 | 4316616 | 4232520 |
| Uber_zap | 7635104 | 11181088 | 7950080 | 10385848 | 8734976 | 8194936 |
| XGo | 14015312 | 16914064 | 13097880 | 15869856 | 12902072 | 12607496 |

10 paired size measurements are missing; excluded from DWARF comparisons.
