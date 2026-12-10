# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18297464 | 15080616 | 16515576 | 13205328 | 12925008 |
| Dustin_humanize | 4999050 | 6958312 | 5244880 | 6023280 | 4004976 | 3931672 |
| Etcdctl | 25896967 | 30081176 | 27519496 | 27877768 | 26889328 | 26476592 |
| Gorm_schema | 9421675 | 10029072 | 9223984 | 8932560 | 8565936 | 6170360 |
| IXGo | 47923381 | 48283680 | 47408208 | 45364112 | 44891640 | 44772280 |
| K8s_workqueue | 10681827 | 16135712 | 14330600 | 14617152 | 14375424 | 10784352 |
| Toml | 7324966 | 8763592 | 7302840 | 7731600 | 6128824 | 6027888 |
| Uber_zap | 10025000 | 16557848 | 13237864 | 14962480 | 12624592 | 11911272 |
| XGo | 18662581 | 24642304 | 20684856 | 22794856 | 18698200 | 18331880 |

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
