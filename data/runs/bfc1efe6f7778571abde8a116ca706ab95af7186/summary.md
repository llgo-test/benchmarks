# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18277968 | 15062776 | 16508968 | 13200208 | 12920088 |
| Dustin_humanize | 4999050 | 6944096 | 5232432 | 6017464 | 4001536 | 3928048 |
| Etcdctl | 25896967 | 30050376 | 27492520 | 27869656 | 26882208 | 26467768 |
| Gorm_schema | 9421675 | 10009688 | 9206576 | 8926008 | 8559776 | 6165536 |
| IXGo | 47923381 | 47635472 | 46766232 | 45346888 | 44871264 | 44759200 |
| K8s_workqueue | 10681827 | 16113704 | 14308320 | 14610760 | 14368832 | 10778184 |
| Toml | 7324966 | 8747160 | 7290264 | 7725128 | 6125672 | 6024120 |
| Uber_zap | 10025000 | 16537056 | 13216984 | 14955512 | 12618944 | 11906160 |
| XGo | 18662581 | 24622440 | 20662576 | 22786432 | 18692424 | 18326680 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12279104 | 9177960 | 11402528 | 9085480 | 8867600 |
| Dustin_humanize | 3711728 | 4513808 | 2871128 | 4094184 | 2737184 | 2679512 |
| Etcdctl | 20251432 | 20807784 | 18326736 | 19695328 | 19011848 | 18615264 |
| Gorm_schema | 7186360 | 6738064 | 5965728 | 6263712 | 6000648 | 4353664 |
| IXGo | 38006968 | 30108904 | 29284088 | 28370160 | 28053280 | 27951184 |
| K8s_workqueue | 8105040 | 10860192 | 9104552 | 10124968 | 9971048 | 7403648 |
| Toml | 5573864 | 5876160 | 4481064 | 5375544 | 4306440 | 4222472 |
| Uber_zap | 7635104 | 11112016 | 7892896 | 10374488 | 8726560 | 8187752 |
| XGo | 14015312 | 16837680 | 13032472 | 15851088 | 12886720 | 12593280 |
