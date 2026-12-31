## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 349498.5 ms | 337450.3 ms | 12048.3 ms | 209270.3 ms |
| Etcdctl | LLGoNoLTO | 338251.7 ms | 326566.0 ms | 11685.7 ms | 88026.9 ms |
| XGo | LLGoFullLTO | 266292.9 ms | 256807.6 ms | 9485.3 ms | 149345.2 ms |
| XGo | LLGoNoLTO | 266292.4 ms | 257087.9 ms | 9204.5 ms | 68907.1 ms |
| K8s_workqueue | LLGoFullLTO | 197576.0 ms | 190575.8 ms | 7000.1 ms | 114650.6 ms |
| K8s_workqueue | LLGoNoLTO | 193838.9 ms | 186883.3 ms | 6955.6 ms | 50222.8 ms |
| Aws_restjson | LLGoFullLTO | 178050.6 ms | 170823.2 ms | 7227.4 ms | 97648.6 ms |
| Uber_zap | LLGoFullLTO | 177594.9 ms | 171059.4 ms | 6535.5 ms | 99747.6 ms |
| Uber_zap | LLGoNoLTO | 175914.6 ms | 169111.2 ms | 6803.5 ms | 45704.2 ms |
| Aws_restjson | LLGoNoLTO | 175272.5 ms | 167952.2 ms | 7320.3 ms | 45476.7 ms |
| IXGo | Go | 132561.8 ms | 110028.5 ms | 22533.3 ms | 35975.3 ms |
| Gorm_schema | LLGoFullLTO | 126255.5 ms | 121236.2 ms | 5019.3 ms | 72245.8 ms |
| Gorm_schema | LLGoNoLTO | 125386.8 ms | 120596.9 ms | 4789.9 ms | 32611.2 ms |
| Toml | LLGoNoLTO | 93920.7 ms | 89964.2 ms | 3956.5 ms | 24483.4 ms |
| Toml | LLGoFullLTO | 90221.1 ms | 86220.0 ms | 4001.1 ms | 49325.8 ms |
| Dustin_humanize | LLGoNoLTO | 63437.9 ms | 60210.1 ms | 3227.8 ms | 16693.5 ms |
| Etcdctl | Go | 63258.0 ms | 53407.6 ms | 9850.4 ms | 17947.3 ms |
| Dustin_humanize | LLGoFullLTO | 59579.0 ms | 56543.9 ms | 3035.1 ms | 31037.6 ms |
| XGo | Go | 58697.6 ms | 49604.1 ms | 9093.4 ms | 16819.2 ms |
| Aws_restjson | Go | 45487.4 ms | 38008.6 ms | 7478.8 ms | 13847.5 ms |
| Uber_zap | Go | 41949.9 ms | 35355.6 ms | 6594.3 ms | 13249.4 ms |
| K8s_workqueue | Go | 41209.6 ms | 34526.6 ms | 6682.9 ms | 12674.8 ms |
| Gorm_schema | Go | 27062.5 ms | 22944.1 ms | 4118.4 ms | 8267.6 ms |
| Toml | Go | 25321.2 ms | 21173.7 ms | 4147.5 ms | 7816.1 ms |
| Dustin_humanize | Go | 21221.6 ms | 17869.2 ms | 3352.4 ms | 6463.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1445068.5 ms | 823271.5 ms | 8 |
| LLGoNoLTO | 1432315.5 ms | 372125.9 ms | 8 |
| Go | 456769.6 ms | 133060.4 ms | 9 |

Dependency download details are in `download-timings.log`.
