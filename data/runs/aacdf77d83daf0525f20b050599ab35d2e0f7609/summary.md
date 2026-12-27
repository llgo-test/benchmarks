# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18288392 | 15073104 | 16504896 | 13199080 | 12915520 |
| Dustin_humanize | 4999050 | 6968264 | 5254248 | 6021648 | 4007592 | 3933256 |
| Etcdctl | 25896967 | 30102880 | 27536696 | 27861120 | 26872592 | 26459168 |
| Gorm_schema | 9421675 | 10040728 | 9234720 | 8928344 | 8561536 | 6168264 |
| IXGo | 47923381 | 48283440 | 47407760 | 45365240 | 44883816 | 44761080 |
| K8s_workqueue | 10681827 | 16129344 | 14324056 | 14610432 | 14372192 | 10780400 |
| Toml | 7324966 | 8771992 | 7312096 | 7727624 | 6125680 | 6023856 |
| Uber_zap | 10025000 | 16553000 | 13234728 | 14957360 | 12623168 | 11909992 |
| XGo | 18662581 | 24658824 | 20700920 | 22804240 | 18713968 | 18346944 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12286384 | 9182752 | 11397160 | 9079320 | 8861608 |
| Dustin_humanize | 3711728 | 4522656 | 2877912 | 4092728 | 2736712 | 2678672 |
| Etcdctl | 20251432 | 20825752 | 18338760 | 19690720 | 19008096 | 18611760 |
| Gorm_schema | 7186360 | 6748368 | 5972624 | 6262024 | 5999136 | 4352808 |
| IXGo | 38006968 | 30433784 | 29601432 | 28375088 | 28059232 | 27957872 |
| K8s_workqueue | 8105040 | 10867264 | 9110896 | 10119640 | 9965864 | 7399400 |
| Toml | 5573864 | 5884520 | 4486584 | 5372656 | 4303552 | 4219560 |
| Uber_zap | 7635104 | 11119776 | 7900384 | 10371384 | 8722872 | 8183952 |
| XGo | 14015312 | 16847144 | 13041832 | 15852464 | 12887952 | 12595272 |
