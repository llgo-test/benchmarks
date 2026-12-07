# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18067984 | 14854792 | 16521856 | 13211680 | 12929328 |
| Dustin_humanize | 4999050 | 6826200 | 5114976 | 6025776 | 4008600 | 3934640 |
| Etcdctl | 25896967 | 29720432 | 27161928 | 27896816 | 26909536 | 26495608 |
| Gorm_schema | 9421675 | 9855320 | 9052600 | 8936136 | 8568616 | 6173256 |
| IXGo | 47923381 | 47271856 | 46401224 | 45375624 | 44890488 | 44779400 |
| K8s_workqueue | 10681827 | 15911368 | 14106464 | 14621696 | 14379896 | 10786560 |
| Toml | 7324966 | 8623208 | 7161664 | 7726320 | 6130072 | 6028288 |
| Uber_zap | 10025000 | 16335768 | 13018224 | 14969504 | 12631624 | 11917152 |
| XGo | 18662581 | 24367288 | 20405624 | 22798064 | 18703704 | 18336896 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12327392 | 9223496 | 11403728 | 9085776 | 8867576 |
| Dustin_humanize | 3711728 | 4530960 | 2884512 | 4098832 | 2740568 | 2682800 |
| Etcdctl | 20251432 | 20900792 | 18412808 | 19711848 | 19028776 | 18632592 |
| Gorm_schema | 7186360 | 6756296 | 5980040 | 6269368 | 6006392 | 4357800 |
| IXGo | 38006968 | 30173752 | 29348504 | 28374816 | 28058104 | 27955952 |
| K8s_workqueue | 8105040 | 10909272 | 9151856 | 10125424 | 9971960 | 7402488 |
| Toml | 5573864 | 5896728 | 4494024 | 5373136 | 4308944 | 4224848 |
| Uber_zap | 7635104 | 11163296 | 7940888 | 10376648 | 8728240 | 8188600 |
| XGo | 14015312 | 16887664 | 13077696 | 15851784 | 12887104 | 12592752 |
