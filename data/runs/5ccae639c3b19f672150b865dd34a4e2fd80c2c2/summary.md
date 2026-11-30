# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18540608 | 15260440 | 17164456 | 13730880 | 13440272 |
| Dustin_humanize | 4999050 | 7023520 | 5247616 | 6271344 | 4183488 | 4108992 |
| Etcdctl | 25896967 | 30564352 | 27949440 | 28947752 | 27904704 | 27495632 |
| Gorm_schema | 9421675 | 10124672 | 9308032 | 9281896 | 8898200 | 6439824 |
| IXGo | 47404128 | 47496224 | 46645304 | 45841920 | 45337056 | 45205576 |
| K8s_workqueue | 10681827 | 16349032 | 14502392 | 15194424 | 14919208 | 11212168 |
| Toml | 7324966 | 8871888 | 7356048 | 8048432 | 6369136 | 6267360 |
| Uber_zap | 10025000 | 16757392 | 13346944 | 15526896 | 13085536 | 12351064 |
| XGo | 18662581 | 25048008 | 21006976 | 23665344 | 19443304 | 19070192 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12819640 | 9642968 | 11712800 | 9383696 | 9164032 |
| Dustin_humanize | 3711728 | 4735992 | 3027160 | 4245032 | 2865360 | 2807000 |
| Etcdctl | 20251432 | 21741752 | 19199696 | 20270376 | 19590720 | 19195624 |
| Gorm_schema | 7186360 | 7040064 | 6251776 | 6479704 | 6217904 | 4554712 |
| IXGo | 37601624 | 31294952 | 30481408 | 29195072 | 28916848 | 28811104 |
| K8s_workqueue | 8105040 | 11357032 | 9558760 | 10419144 | 10267624 | 7669112 |
| Toml | 5573864 | 6153800 | 4699368 | 5546888 | 4465864 | 4381376 |
| Uber_zap | 7635104 | 11594248 | 8280432 | 10653192 | 8989744 | 8446824 |
| XGo | 14015312 | 17571296 | 13683808 | 16284888 | 13313144 | 13016456 |
