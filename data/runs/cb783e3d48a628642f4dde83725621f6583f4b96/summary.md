# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18279832 | 15064952 | 16513776 | 13203016 | 12922736 |
| Dustin_humanize | 4999050 | 6945944 | 5234440 | 6021304 | 4003224 | 3930160 |
| Etcdctl | 25896967 | 30052304 | 27493488 | 27874760 | 26887408 | 26474448 |
| Gorm_schema | 9421675 | 10011520 | 9208520 | 8930440 | 8563984 | 6168480 |
| IXGo | 47923381 | 47634056 | 46765192 | 45361712 | 44885800 | 44768024 |
| K8s_workqueue | 10681827 | 16115640 | 14310032 | 14615464 | 14373512 | 10782920 |
| Toml | 7324966 | 8749128 | 7292368 | 7729656 | 6126800 | 6025448 |
| Uber_zap | 10025000 | 16538400 | 13218824 | 14960152 | 12622616 | 11909312 |
| XGo | 18662581 | 24624144 | 20663984 | 22792760 | 18696576 | 18330024 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12279960 | 9178800 | 11400976 | 9083392 | 8865744 |
| Dustin_humanize | 3711728 | 4514592 | 2871952 | 4092128 | 2735920 | 2678552 |
| Etcdctl | 20251432 | 20808664 | 18327568 | 19693672 | 19009728 | 18613552 |
| Gorm_schema | 7186360 | 6738944 | 5966584 | 6262040 | 5998832 | 4353328 |
| IXGo | 38006968 | 30109744 | 29284944 | 28368688 | 28051344 | 27949520 |
| K8s_workqueue | 8105040 | 10861080 | 9105424 | 10123248 | 9969232 | 7403232 |
| Toml | 5573864 | 5876968 | 4481912 | 5373600 | 4304320 | 4220560 |
| Uber_zap | 7635104 | 11112856 | 7893752 | 10372920 | 8724608 | 8185928 |
| XGo | 14015312 | 16838488 | 13033312 | 15849248 | 12884472 | 12591248 |
