# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18067696 | 14854632 | 16521816 | 13211440 | 12929488 |
| Dustin_humanize | 4999050 | 6826192 | 5114976 | 6025784 | 4008608 | 3934640 |
| Etcdctl | 25896967 | 29720288 | 27161744 | 27896776 | 26909640 | 26495408 |
| Gorm_schema | 9421675 | 9855320 | 9052600 | 8936136 | 8568616 | 6173256 |
| IXGo | 47923381 | 47273336 | 46402952 | 45374112 | 44892616 | 44778056 |
| K8s_workqueue | 10681827 | 15911568 | 14106208 | 14621456 | 14379600 | 10786432 |
| Toml | 7324966 | 8622984 | 7161424 | 7726312 | 6130168 | 6028328 |
| Uber_zap | 10025000 | 16335544 | 13017864 | 14969600 | 12631672 | 11917304 |
| XGo | 18662581 | 24367416 | 20405784 | 22798312 | 18703536 | 18336640 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12327392 | 9223496 | 11403728 | 9085776 | 8867576 |
| Dustin_humanize | 3711728 | 4530960 | 2884512 | 4098832 | 2740568 | 2682800 |
| Etcdctl | 20251432 | 20900792 | 18412808 | 19711848 | 19028776 | 18632592 |
| Gorm_schema | 7186360 | 6756296 | 5980040 | 6269368 | 6006392 | 4357800 |
| IXGo | 38006968 | 30173752 | 29348504 | 28374816 | 28058104 | 27955952 |
| K8s_workqueue | 8105040 | 10909272 | 9151856 | 10125552 | 9971824 | 7402488 |
| Toml | 5573864 | 5896728 | 4494024 | 5373136 | 4308944 | 4224848 |
| Uber_zap | 7635104 | 11163296 | 7940888 | 10376648 | 8728240 | 8188664 |
| XGo | 14015312 | 16887664 | 13077696 | 15851784 | 12887104 | 12592752 |
