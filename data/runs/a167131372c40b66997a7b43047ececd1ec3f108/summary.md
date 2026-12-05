# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18090608 | 14867112 | 16534368 | 13217584 | 12935160 |
| Dustin_humanize | 4999050 | 6839648 | 5119992 | 6038496 | 4013376 | 3939312 |
| Etcdctl | 25896967 | 29745720 | 27182432 | 27911096 | 26923728 | 26510136 |
| Gorm_schema | 9421675 | 9869960 | 9064336 | 8948880 | 8581680 | 6177672 |
| IXGo | 47923381 | 47313568 | 46441200 | 45401992 | 44920624 | 44804888 |
| K8s_workqueue | 10681827 | 15934592 | 14126472 | 14636928 | 14395720 | 10792704 |
| Toml | 7324966 | 8637936 | 7171384 | 7740896 | 6140000 | 6038096 |
| Uber_zap | 10025000 | 16356880 | 13031304 | 14981824 | 12641680 | 11926632 |
| XGo | 18662581 | 24396168 | 20429376 | 22818528 | 18720432 | 18353288 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12347728 | 9234384 | 11414136 | 9089736 | 8871520 |
| Dustin_humanize | 3711728 | 4543296 | 2888304 | 4110616 | 2744512 | 2686640 |
| Etcdctl | 20251432 | 20922904 | 18430392 | 19722216 | 19040096 | 18643336 |
| Gorm_schema | 7186360 | 6769416 | 5990304 | 6280656 | 6018232 | 4361384 |
| IXGo | 38006968 | 30209192 | 29383592 | 28398168 | 28081832 | 27979664 |
| K8s_workqueue | 8105040 | 10931008 | 9169824 | 10137720 | 9984936 | 7407248 |
| Toml | 5573864 | 5910416 | 4502936 | 5385912 | 4317960 | 4233576 |
| Uber_zap | 7635104 | 11182856 | 7952432 | 10386520 | 8736064 | 8196024 |
| XGo | 14015312 | 16915864 | 13100232 | 15870544 | 12903176 | 12608656 |
