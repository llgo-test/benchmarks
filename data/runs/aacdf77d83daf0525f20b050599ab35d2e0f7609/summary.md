# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18288816 | 15072832 | 16504712 | 13199008 | 12915376 |
| Dustin_humanize | 4999050 | 6968256 | 5254248 | 6021648 | 4007592 | 3933256 |
| Etcdctl | 25896967 | 30103112 | 27536536 | 27860640 | 26872144 | 26459088 |
| Gorm_schema | 9421675 | 10040744 | 9234728 | 8928344 | 8561536 | 6168264 |
| IXGo | 47923381 | 48285616 | 47404336 | 45360472 | 44883040 | 44764128 |
| K8s_workqueue | 10681827 | 16129456 | 14323784 | 14610528 | 14372344 | 10780312 |
| Toml | 7324966 | 8772032 | 7312152 | 7727640 | 6125904 | 6023896 |
| Uber_zap | 10025000 | 16553104 | 13234528 | 14957392 | 12623176 | 11910048 |
| XGo | 18662581 | 24658720 | 20700632 | 22804384 | 18714280 | 18346672 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12286384 | 9182752 | 11397160 | 9079320 | 8861608 |
| Dustin_humanize | 3711728 | 4522656 | 2877912 | 4092728 | 2736712 | 2678672 |
| Etcdctl | 20251432 | 20825752 | 18338760 | 19690720 | 19008096 | 18611760 |
| Gorm_schema | 7186360 | 6748368 | 5972624 | 6262024 | 5999136 | 4352808 |
| IXGo | 38006968 | 30433784 | 29601432 | 28375088 | 28059232 | 27957872 |
| K8s_workqueue | 8105040 | 10867264 | 9110896 | 10119760 | 9965864 | 7399400 |
| Toml | 5573864 | 5884520 | 4486584 | 5372656 | 4303552 | 4219560 |
| Uber_zap | 7635104 | 11119776 | 7900384 | 10371384 | 8722872 | 8183952 |
| XGo | 14015312 | 16847144 | 13041832 | 15852464 | 12887952 | 12595272 |
