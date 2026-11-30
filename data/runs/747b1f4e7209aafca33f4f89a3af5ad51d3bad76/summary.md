# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18540400 | 15260296 | 17164464 | 13731064 | 13440176 |
| Dustin_humanize | 4999050 | 7023512 | 5247616 | 6271344 | 4183488 | 4108992 |
| Etcdctl | 25896967 | 30564376 | 27949448 | 28947328 | 27904240 | 27495696 |
| Gorm_schema | 9421675 | 10124672 | 9308024 | 9281896 | 8898192 | 6439824 |
| IXGo | 47404128 | 47496632 | 46645120 | 45841360 | 45337904 | 45208576 |
| K8s_workqueue | 10681827 | 16348736 | 14502536 | 15194640 | 14919264 | 11212112 |
| Toml | 7324966 | 8871864 | 7356056 | 8048336 | 6369176 | 6267464 |
| Uber_zap | 10025000 | 16757216 | 13347056 | 15526784 | 13085536 | 12351112 |
| XGo | 18662581 | 25048016 | 21007128 | 23665344 | 19443064 | 19070048 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12819640 | 9642968 | 11712800 | 9383696 | 9164032 |
| Dustin_humanize | 3711728 | 4735992 | 3027160 | 4245032 | 2865360 | 2807000 |
| Etcdctl | 20251432 | 21741752 | 19199696 | 20270376 | 19590720 | 19195624 |
| Gorm_schema | 7186360 | 7040064 | 6251776 | 6479704 | 6217904 | 4554712 |
| IXGo | 37601624 | 31294952 | 30481408 | 29195072 | 28916848 | 28811104 |
| K8s_workqueue | 8105040 | 11357016 | 9558760 | 10419016 | 10267512 | 7669112 |
| Toml | 5573864 | 6153800 | 4699368 | 5546888 | 4465864 | 4381376 |
| Uber_zap | 7635104 | 11594248 | 8280432 | 10653192 | 8989744 | 8446824 |
| XGo | 14015312 | 17571296 | 13683808 | 16284888 | 13313144 | 13016456 |
