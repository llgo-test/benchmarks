## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 329045.6 ms | 316886.0 ms | 12159.7 ms | 195511.0 ms |
| Etcdctl | LLGoNoLTO | 319945.7 ms | 305136.9 ms | 14808.9 ms | 82604.1 ms |
| XGo | LLGoFullLTO | 242967.8 ms | 233514.4 ms | 9453.4 ms | 139271.5 ms |
| XGo | LLGoNoLTO | 241954.5 ms | 230648.5 ms | 11305.9 ms | 62478.1 ms |
| K8s_workqueue | LLGoFullLTO | 178007.8 ms | 170637.4 ms | 7370.3 ms | 102266.1 ms |
| K8s_workqueue | LLGoNoLTO | 175808.5 ms | 167377.3 ms | 8431.2 ms | 45205.1 ms |
| Aws_restjson | LLGoNoLTO | 164105.4 ms | 155488.9 ms | 8616.5 ms | 42389.9 ms |
| Aws_restjson | LLGoFullLTO | 162309.4 ms | 154862.9 ms | 7446.5 ms | 90485.5 ms |
| Uber_zap | LLGoFullLTO | 152522.4 ms | 145818.4 ms | 6704.0 ms | 84940.2 ms |
| Uber_zap | LLGoNoLTO | 150256.8 ms | 142819.9 ms | 7436.8 ms | 38638.6 ms |
| IXGo | Go | 126440.6 ms | 105104.2 ms | 21336.4 ms | 34046.1 ms |
| Gorm_schema | LLGoFullLTO | 120213.3 ms | 115240.9 ms | 4972.4 ms | 70241.1 ms |
| Gorm_schema | LLGoNoLTO | 120077.8 ms | 113969.5 ms | 6108.3 ms | 30956.6 ms |
| Toml | LLGoNoLTO | 88151.9 ms | 83276.3 ms | 4875.6 ms | 22784.5 ms |
| Toml | LLGoFullLTO | 85146.3 ms | 81019.4 ms | 4126.9 ms | 47525.1 ms |
| Etcdctl | Go | 63467.9 ms | 53366.1 ms | 10101.8 ms | 18046.1 ms |
| Dustin_humanize | LLGoNoLTO | 60655.2 ms | 56863.7 ms | 3791.5 ms | 15684.2 ms |
| XGo | Go | 58057.6 ms | 48987.1 ms | 9070.5 ms | 16594.5 ms |
| Dustin_humanize | LLGoFullLTO | 57675.7 ms | 54362.8 ms | 3312.9 ms | 30632.4 ms |
| Aws_restjson | Go | 45337.5 ms | 37991.6 ms | 7345.9 ms | 13802.3 ms |
| K8s_workqueue | Go | 40641.3 ms | 34072.1 ms | 6569.1 ms | 12634.1 ms |
| Uber_zap | Go | 40561.7 ms | 34093.9 ms | 6467.8 ms | 12697.7 ms |
| Gorm_schema | Go | 27272.6 ms | 23093.5 ms | 4179.1 ms | 8345.2 ms |
| Toml | Go | 26019.3 ms | 21659.9 ms | 4359.3 ms | 8040.6 ms |
| Dustin_humanize | Go | 20630.8 ms | 17364.0 ms | 3266.8 ms | 6239.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1327888.2 ms | 760872.9 ms | 8 |
| LLGoNoLTO | 1320955.7 ms | 340741.0 ms | 8 |
| Go | 448429.2 ms | 130446.4 ms | 9 |

Dependency download details are in `download-timings.log`.
