# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18288768 | 15073096 | 16504552 | 13199152 | 12915496 |
| Dustin_humanize | 4999050 | 6968256 | 5254240 | 6021648 | 4007568 | 3933256 |
| Etcdctl | 25896967 | 30103096 | 27536576 | 27860952 | 26872328 | 26459064 |
| Gorm_schema | 9421675 | 10040744 | 9234720 | 8928344 | 8561544 | 6168264 |
| IXGo | 47923381 | 48285328 | 47407112 | 45361920 | 44883552 | 44762432 |
| K8s_workqueue | 10681827 | 16129488 | 14323880 | 14610592 | 14372224 | 10780288 |
| Toml | 7324966 | 8772008 | 7312144 | 7727800 | 6125984 | 6023920 |
| Uber_zap | 10025000 | 16553104 | 13234648 | 14957208 | 12623160 | 11910120 |
| XGo | 18662581 | 24658712 | 20700584 | 22804320 | 18713984 | 18346672 |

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
