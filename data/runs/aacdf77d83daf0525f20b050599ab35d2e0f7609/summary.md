# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18288704 | 15073192 | 16504480 | 13199224 | 12915272 |
| Dustin_humanize | 4999050 | 6968264 | 5254240 | 6021648 | 4007592 | 3933248 |
| Etcdctl | 25896967 | 30102800 | 27536360 | 27860792 | 26872408 | 26459072 |
| Gorm_schema | 9421675 | 10040728 | 9234712 | 8928344 | 8561536 | 6168256 |
| IXGo | 47923381 | 48285288 | 47406144 | 45362296 | 44884504 | 44761600 |
| K8s_workqueue | 10681827 | 16129544 | 14323872 | 14610520 | 14372416 | 10780336 |
| Toml | 7324966 | 8772032 | 7312256 | 7727616 | 6125760 | 6023960 |
| Uber_zap | 10025000 | 16553096 | 13234640 | 14957336 | 12623392 | 11910032 |
| XGo | 18662581 | 24658816 | 20700896 | 22804160 | 18714168 | 18347008 |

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
