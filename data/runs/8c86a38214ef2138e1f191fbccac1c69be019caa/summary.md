# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18058824 | 14847760 | 16509376 | 13200336 | 12919936 |
| Dustin_humanize | 4999050 | 6820304 | 5110920 | 6017480 | 4001560 | 3928056 |
| Etcdctl | 25896967 | 29703544 | 27147008 | 27869160 | 26882248 | 26467864 |
| Gorm_schema | 9421675 | 9849256 | 9050288 | 8926000 | 8559776 | 6165536 |
| IXGo | 47923381 | 47261464 | 46386904 | 45348776 | 44872568 | 44758944 |
| K8s_workqueue | 10681827 | 15902384 | 14098632 | 14610872 | 14368880 | 10777952 |
| Toml | 7324966 | 8617728 | 7159256 | 7725048 | 6125640 | 6024408 |
| Uber_zap | 10025000 | 16325008 | 13008976 | 14955480 | 12618976 | 11906200 |
| XGo | 18662581 | 24360384 | 20399232 | 22786368 | 18692440 | 18326608 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12311560 | 9209648 | 11402528 | 9085480 | 8867600 |
| Dustin_humanize | 3711728 | 4521496 | 2877008 | 4094184 | 2737184 | 2679512 |
| Etcdctl | 20251432 | 20868976 | 18384024 | 19695328 | 19011848 | 18615264 |
| Gorm_schema | 7186360 | 6746248 | 5973000 | 6263712 | 6000648 | 4353664 |
| IXGo | 38006968 | 30151352 | 29326376 | 28370160 | 28053280 | 27951184 |
| K8s_workqueue | 8105040 | 10893576 | 9137056 | 10124968 | 9970912 | 7403648 |
| Toml | 5573864 | 5888016 | 4488144 | 5375544 | 4306440 | 4222472 |
| Uber_zap | 7635104 | 11145496 | 7924768 | 10374488 | 8726560 | 8187752 |
| XGo | 14015312 | 16872768 | 13064552 | 15851088 | 12886720 | 12593280 |
