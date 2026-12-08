# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18067936 | 14854560 | 16521832 | 13211504 | 12929392 |
| Dustin_humanize | 4999050 | 6826200 | 5114984 | 6025768 | 4008600 | 3934640 |
| Etcdctl | 25896967 | 29720272 | 27161872 | 27896576 | 26909544 | 26495752 |
| Gorm_schema | 9421675 | 9855320 | 9052600 | 8936128 | 8568616 | 6173256 |
| IXGo | 47923381 | 47275000 | 46399616 | 45371520 | 44891576 | 44781376 |
| K8s_workqueue | 10681827 | 15911280 | 14106520 | 14621776 | 14379840 | 10786312 |
| Toml | 7324966 | 8622936 | 7161480 | 7726448 | 6130024 | 6028280 |
| Uber_zap | 10025000 | 16335584 | 13017952 | 14969512 | 12631528 | 11917280 |
| XGo | 18662581 | 24367672 | 20405296 | 22798072 | 18703112 | 18336680 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12327392 | 9223496 | 11403728 | 9085776 | 8867576 |
| Dustin_humanize | 3711728 | 4530960 | 2884512 | 4098832 | 2740568 | 2682800 |
| Etcdctl | 20251432 | 20900792 | 18412808 | 19711848 | 19028776 | 18632592 |
| Gorm_schema | 7186360 | 6756296 | 5980040 | 6269368 | 6006392 | 4357800 |
| IXGo | 38006968 | 30173752 | 29348504 | 28374816 | 28058104 | 27955952 |
| K8s_workqueue | 8105040 | 10909272 | 9151872 | 10125424 | 9971960 | 7402488 |
| Toml | 5573864 | 5896728 | 4494024 | 5373136 | 4308944 | 4224848 |
| Uber_zap | 7635104 | 11163296 | 7940888 | 10376648 | 8728240 | 8188600 |
| XGo | 14015312 | 16887664 | 13077696 | 15851784 | 12887104 | 12592752 |
