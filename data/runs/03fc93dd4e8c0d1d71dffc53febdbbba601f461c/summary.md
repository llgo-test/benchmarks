# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18277888 | 15062776 | 16508912 | 13200592 | 12920008 |
| Dustin_humanize | 4999050 | 6944096 | 5232440 | 6017464 | 4001536 | 3928056 |
| Etcdctl | 25896967 | 30050512 | 27492056 | 27869464 | 26882184 | 26468000 |
| Gorm_schema | 9421675 | 10009680 | 9206584 | 8926000 | 8559776 | 6165536 |
| IXGo | 47923381 | 47631744 | 46763048 | 45346760 | 44872896 | 44762624 |
| K8s_workqueue | 10681827 | 16113896 | 14307768 | 14610768 | 14369056 | 10778040 |
| Toml | 7324966 | 8747224 | 7290088 | 7725032 | 6125624 | 6024360 |
| Uber_zap | 10025000 | 16537080 | 13216808 | 14955592 | 12619088 | 11906168 |
| XGo | 18662581 | 24622248 | 20661976 | 22786352 | 18692464 | 18326544 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12279104 | 9177960 | 11402528 | 9085480 | 8867600 |
| Dustin_humanize | 3711728 | 4513808 | 2871128 | 4094184 | 2737184 | 2679512 |
| Etcdctl | 20251432 | 20807784 | 18326736 | 19695328 | 19011848 | 18615264 |
| Gorm_schema | 7186360 | 6738064 | 5965728 | 6263712 | 6000648 | 4353664 |
| IXGo | 38006968 | 30108904 | 29284088 | 28370160 | 28053280 | 27951184 |
| K8s_workqueue | 8105040 | 10860208 | 9104552 | 10124968 | 9970912 | 7403648 |
| Toml | 5573864 | 5876160 | 4481064 | 5375544 | 4306440 | 4222472 |
| Uber_zap | 7635104 | 11112016 | 7892880 | 10374488 | 8726560 | 8187752 |
| XGo | 14015312 | 16837680 | 13032472 | 15851088 | 12886720 | 12593280 |
