# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18297344 | 15080728 | 16521744 | 13210040 | 12927888 |
| Dustin_humanize | 4999050 | 6958992 | 5246528 | 6024648 | 4006688 | 3933520 |
| Etcdctl | 25896967 | 30082432 | 27517920 | 27884920 | 26896224 | 26483600 |
| Gorm_schema | 9421675 | 10029280 | 9224248 | 8933536 | 8566648 | 6171640 |
| IXGo | 47923381 | 48277104 | 47400032 | 45361984 | 44887064 | 44768848 |
| K8s_workqueue | 10681827 | 16135928 | 14330592 | 14622104 | 14379784 | 10788784 |
| Toml | 7324966 | 8764536 | 7304128 | 7733744 | 6130768 | 6029584 |
| Uber_zap | 10025000 | 16558592 | 13239032 | 14966160 | 12628624 | 11914824 |
| XGo | 18662581 | 24642688 | 20685264 | 22799312 | 18703640 | 18336736 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12283840 | 9181432 | 11406160 | 9088048 | 8870096 |
| Dustin_humanize | 3711728 | 4519696 | 2876512 | 4095344 | 2738408 | 2681008 |
| Etcdctl | 20251432 | 20815056 | 18330152 | 19700544 | 19016696 | 18620320 |
| Gorm_schema | 7186360 | 6745384 | 5970736 | 6265024 | 6001400 | 4355688 |
| IXGo | 38006968 | 30415688 | 29584920 | 28373464 | 28055864 | 27953896 |
| K8s_workqueue | 8105040 | 10865504 | 9109792 | 10128136 | 9973616 | 7407448 |
| Toml | 5573864 | 5882912 | 4485520 | 5377040 | 4307272 | 4223632 |
| Uber_zap | 7635104 | 11116800 | 7897904 | 10377496 | 8728520 | 8189784 |
| XGo | 14015312 | 16841888 | 13037328 | 15854376 | 12889176 | 12595960 |
