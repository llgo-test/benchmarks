## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 379317.3 ms | 362429.5 ms | 16887.8 ms | 278700.4 ms |
| XGo | LLGoFullLTO | 283749.8 ms | 270750.3 ms | 12999.5 ms | 207058.8 ms |
| K8s_workqueue | LLGoFullLTO | 212204.8 ms | 202400.9 ms | 9803.9 ms | 158142.8 ms |
| Etcdctl | LLGoNoLTO | 205439.0 ms | 188886.4 ms | 16552.6 ms | 54276.3 ms |
| Aws_restjson | LLGoFullLTO | 194995.9 ms | 186074.1 ms | 8921.7 ms | 141019.2 ms |
| Uber_zap | LLGoFullLTO | 175224.3 ms | 167035.9 ms | 8188.4 ms | 128948.5 ms |
| XGo | LLGoNoLTO | 158600.4 ms | 145090.2 ms | 13510.2 ms | 41938.6 ms |
| Gorm_schema | LLGoFullLTO | 136729.8 ms | 130773.7 ms | 5956.1 ms | 101362.0 ms |
| Aws_restjson | LLGoNoLTO | 118180.5 ms | 109276.2 ms | 8904.2 ms | 34484.4 ms |
| K8s_workqueue | LLGoNoLTO | 115472.8 ms | 105864.3 ms | 9608.5 ms | 30435.6 ms |
| IXGo | Go | 106903.7 ms | 94208.1 ms | 12695.6 ms | 28532.6 ms |
| Uber_zap | LLGoNoLTO | 101391.3 ms | 92535.4 ms | 8855.9 ms | 27114.3 ms |
| Toml | LLGoFullLTO | 91681.0 ms | 87120.0 ms | 4561.0 ms | 65823.7 ms |
| Gorm_schema | LLGoNoLTO | 77310.2 ms | 70783.9 ms | 6526.3 ms | 20639.3 ms |
| Dustin_humanize | LLGoFullLTO | 55326.5 ms | 52120.3 ms | 3206.2 ms | 37939.2 ms |
| Etcdctl | Go | 54431.6 ms | 48341.4 ms | 6090.2 ms | 15402.2 ms |
| Toml | LLGoNoLTO | 53222.3 ms | 48279.7 ms | 4942.6 ms | 14140.6 ms |
| XGo | Go | 51016.1 ms | 45510.9 ms | 5505.3 ms | 14453.4 ms |
| Aws_restjson | Go | 38049.0 ms | 33651.8 ms | 4397.2 ms | 11376.6 ms |
| Dustin_humanize | LLGoNoLTO | 37413.1 ms | 33764.6 ms | 3648.6 ms | 10099.3 ms |
| K8s_workqueue | Go | 35892.5 ms | 31744.3 ms | 4148.2 ms | 11006.2 ms |
| Uber_zap | Go | 35509.9 ms | 31508.3 ms | 4001.5 ms | 11151.7 ms |
| Gorm_schema | Go | 23567.5 ms | 20939.7 ms | 2627.8 ms | 7085.6 ms |
| Toml | Go | 21526.6 ms | 19056.7 ms | 2470.0 ms | 6441.2 ms |
| Dustin_humanize | Go | 17784.5 ms | 15919.6 ms | 1864.9 ms | 5229.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1529229.4 ms | 1118994.6 ms | 8 |
| LLGoNoLTO | 867029.7 ms | 233128.3 ms | 8 |
| Go | 384681.3 ms | 110678.8 ms | 9 |

Dependency download details are in `download-timings.log`.
