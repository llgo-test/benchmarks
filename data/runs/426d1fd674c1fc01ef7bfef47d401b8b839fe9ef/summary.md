# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18540216 | 15259864 | 17163912 | 13730344 | 13439736 |
| Dustin_humanize | 4999050 | 7023480 | 5247288 | 6270952 | 4183544 | 4108776 |
| Etcdctl | 25896967 | 30563816 | 27949320 | 28947144 | 27904216 | 27494920 |
| Gorm_schema | 9421675 | 10124624 | 9308096 | 9281496 | 8898360 | 6439568 |
| IXGo | 47404128 | 47495344 | 46646360 | 45846256 | 45334848 | 45204088 |
| K8s_workqueue | 10681827 | 16348912 | 14502456 | 15193800 | 14919392 | 11212032 |
| Toml | 7324966 | 8871592 | 7356216 | 8048368 | 6369248 | 6267400 |
| Uber_zap | 10025000 | 16757112 | 13347032 | 15526584 | 13085656 | 12350944 |
| XGo | 18662581 | 25047824 | 21006856 | 23665920 | 19443320 | 19070312 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12819528 | 9642856 | 11712736 | 9383632 | 9163952 |
| Dustin_humanize | 3711728 | 4735880 | 3027000 | 4244720 | 2865232 | 2806872 |
| Etcdctl | 20251432 | 21741640 | 19199840 | 20270328 | 19590656 | 19195288 |
| Gorm_schema | 7186360 | 7039984 | 6251664 | 6479560 | 6217840 | 4554632 |
| IXGo | 37601624 | 31294872 | 30481312 | 29194752 | 28916768 | 28811024 |
| K8s_workqueue | 8105040 | 11356920 | 9558680 | 10419080 | 10267432 | 7668976 |
| Toml | 5573864 | 6153688 | 4699264 | 5546832 | 4465784 | 4381312 |
| Uber_zap | 7635104 | 11594168 | 8280320 | 10653112 | 8989744 | 8446776 |
| XGo | 14015312 | 17571184 | 13683696 | 16284808 | 13313096 | 13016376 |
