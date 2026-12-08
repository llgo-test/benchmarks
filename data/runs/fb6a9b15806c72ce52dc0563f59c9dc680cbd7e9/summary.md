# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18058384 | 14847888 | 16509032 | 13200376 | 12920000 |
| Dustin_humanize | 4999050 | 6820312 | 5110920 | 6017488 | 4001536 | 3928056 |
| Etcdctl | 25896967 | 29703168 | 27146712 | 27869272 | 26882088 | 26468096 |
| Gorm_schema | 9421675 | 9849256 | 9050288 | 8926000 | 8559776 | 6165528 |
| IXGo | 47923381 | 47259984 | 46384544 | 45347712 | 44872984 | 44758544 |
| K8s_workqueue | 10681827 | 15902304 | 14098168 | 14610936 | 14368992 | 10778120 |
| Toml | 7324966 | 8617840 | 7159192 | 7725128 | 6125704 | 6024088 |
| Uber_zap | 10025000 | 16324880 | 13008792 | 14955496 | 12618960 | 11906256 |
| XGo | 18662581 | 24360440 | 20399224 | 22786408 | 18692232 | 18326832 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12311560 | 9209648 | 11402528 | 9085480 | 8867600 |
| Dustin_humanize | 3711728 | 4521496 | 2877008 | 4094184 | 2737184 | 2679512 |
| Etcdctl | 20251432 | 20868976 | 18384024 | 19695328 | 19011848 | 18615264 |
| Gorm_schema | 7186360 | 6746248 | 5973000 | 6263712 | 6000648 | 4353664 |
| IXGo | 38006968 | 30151352 | 29326376 | 28370160 | 28053280 | 27951184 |
| K8s_workqueue | 8105040 | 10893576 | 9137040 | 10124968 | 9971048 | 7403648 |
| Toml | 5573864 | 5888016 | 4488144 | 5375544 | 4306440 | 4222472 |
| Uber_zap | 7635104 | 11145496 | 7924768 | 10374488 | 8726560 | 8187752 |
| XGo | 14015312 | 16872768 | 13064552 | 15851088 | 12886720 | 12593280 |
