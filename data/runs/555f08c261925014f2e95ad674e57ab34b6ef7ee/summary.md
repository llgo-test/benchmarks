# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18067672 | 14854744 | 16521816 | 13211560 | 12929448 |
| Dustin_humanize | 4999050 | 6826200 | 5114976 | 6025776 | 4008608 | 3934640 |
| Etcdctl | 25896967 | 29720216 | 27161888 | 27896624 | 26909744 | 26495768 |
| Gorm_schema | 9421675 | 9855312 | 9052600 | 8936136 | 8568616 | 6173256 |
| IXGo | 47923381 | 47269912 | 46398832 | 45374536 | 44891920 | 44779312 |
| K8s_workqueue | 10681827 | 15911368 | 14106424 | 14621648 | 14379456 | 10786472 |
| Toml | 7324966 | 8623160 | 7161680 | 7726280 | 6130000 | 6028192 |
| Uber_zap | 10025000 | 16335768 | 13017824 | 14969528 | 12631528 | 11917296 |
| XGo | 18662581 | 24367240 | 20405528 | 22798104 | 18703608 | 18336616 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12327392 | 9223496 | 11403728 | 9085776 | 8867576 |
| Dustin_humanize | 3711728 | 4530960 | 2884512 | 4098832 | 2740568 | 2682800 |
| Etcdctl | 20251432 | 20900792 | 18412808 | 19711848 | 19028776 | 18632592 |
| Gorm_schema | 7186360 | 6756296 | 5980040 | 6269368 | 6006392 | 4357800 |
| IXGo | 38006968 | 30173752 | 29348504 | 28374816 | 28058104 | 27955952 |
| K8s_workqueue | 8105040 | 10909272 | 9151872 | 10125552 | 9971824 | 7402488 |
| Toml | 5573864 | 5896728 | 4494024 | 5373136 | 4308944 | 4224848 |
| Uber_zap | 7635104 | 11163296 | 7940888 | 10376648 | 8728240 | 8188664 |
| XGo | 14015312 | 16887664 | 13077696 | 15851784 | 12887104 | 12592752 |
