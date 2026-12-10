# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18297144 | 15080608 | 16515472 | 13205272 | 12925272 |
| Dustin_humanize | 4999050 | 6958312 | 5244880 | 6023280 | 4004976 | 3931672 |
| Etcdctl | 25896967 | 30081472 | 27518936 | 27877616 | 26889648 | 26476568 |
| Gorm_schema | 9421675 | 10029072 | 9223992 | 8932560 | 8565936 | 6170360 |
| IXGo | 47923381 | 48285408 | 47407848 | 45361520 | 44892536 | 44770656 |
| K8s_workqueue | 10681827 | 16136112 | 14330568 | 14617440 | 14375616 | 10784296 |
| Toml | 7324966 | 8763624 | 7302736 | 7731728 | 6128832 | 6027880 |
| Uber_zap | 10025000 | 16557880 | 13237976 | 14962176 | 12624568 | 11911320 |
| XGo | 18662581 | 24642200 | 20685176 | 22794888 | 18697840 | 18332072 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12281528 | 9178584 | 11401904 | 9084336 | 8866672 |
| Dustin_humanize | 3711728 | 4517360 | 2873696 | 4092976 | 2736656 | 2679288 |
| Etcdctl | 20251432 | 20812728 | 18327864 | 19694600 | 19010656 | 18614480 |
| Gorm_schema | 7186360 | 6743120 | 5968712 | 6262680 | 5999712 | 4353920 |
| IXGo | 38006968 | 30413376 | 29582872 | 28369608 | 28052288 | 27950448 |
| K8s_workqueue | 8105040 | 10863184 | 9107448 | 10124112 | 9969904 | 7403856 |
| Toml | 5573864 | 5880600 | 4482680 | 5374448 | 4305168 | 4221408 |
| Uber_zap | 7635104 | 11114552 | 7895016 | 10373848 | 8725520 | 8186816 |
| XGo | 14015312 | 16839568 | 13034504 | 15850176 | 12885112 | 12592120 |
