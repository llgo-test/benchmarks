# LLGo binary-size CI

Each configuration is built once with `-ldflags='-s=false -w=false'`. The second size comes from `llvm-strip --strip-debug` on a copy. DWARF presence/absence is checked; ordinary symbol tables are preserved. All values are complete ELF file sizes in bytes.

## With DWARF (verified)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 14635476 | 18536520 | 15256392 | 17161536 | 13728680 | 13437520 |
| Dustin_humanize | 4999050 | 7019896 | 5243664 | 6268232 | 4180888 | 4106360 |
| Etcdctl | 25896967 | 30560248 | 27945528 | 28945136 | 27901424 | 27491936 |
| Gorm_schema | 9421675 | 10120360 | 9303992 | 9279064 | 8895336 | 6436800 |
| IXGo | 47404128 | 47492880 | 46637336 | 45842664 | 45333880 | 45199792 |
| K8s_workqueue | 10681827 | 16344544 | 14498320 | 15191136 | 14916184 | 11208968 |
| Toml | 7324966 | 8867864 | 7352400 | 8045368 | 6366000 | 6264880 |
| Uber_zap | 10025000 | 16752992 | 13342584 | 15523952 | 13081848 | 12347968 |
| XGo | 18662581 | 25044192 | 21003040 | 23663344 | 19440240 | 19066456 |

## Without DWARF (strip --strip-debug)

| Benchmark | Go | LLGoNoLTO | LLGoDeadcodeDrop | LLGoFullLTONoGlobalDCE | LLGoFullLTOGlobalDCE | LLGoFullLTOGlobalDCEPlugin |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Aws_restjson | 11613712 | 12818568 | 9641912 | 11712104 | 9383016 | 9163376 |
| Dustin_humanize | 3711728 | 4735192 | 3026000 | 4244352 | 2864888 | 2806504 |
| Etcdctl | 20251432 | 21740688 | 19198912 | 20269664 | 19590008 | 19194912 |
| Gorm_schema | 7186360 | 7039024 | 6250720 | 6478944 | 6217224 | 4553944 |
| IXGo | 37601624 | 31294144 | 30480600 | 29194432 | 28916112 | 28810432 |
| K8s_workqueue | 8105040 | 11355976 | 9557736 | 10418504 | 10266856 | 7668352 |
| Toml | 5573864 | 6152760 | 4698552 | 5546224 | 4465224 | 4380736 |
| Uber_zap | 7635104 | 11593192 | 8279376 | 10652464 | 8989048 | 8446136 |
| XGo | 14015312 | 17570208 | 13682752 | 16284184 | 13312376 | 13015752 |
