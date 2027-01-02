## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 463747.7 ms | 452098.8 ms | 11648.9 ms | 284548.6 ms |
| Etcdctl | LLGoNoLTO | 432848.4 ms | 421753.7 ms | 11094.7 ms | 111793.2 ms |
| XGo | LLGoFullLTO | 334925.1 ms | 325781.4 ms | 9143.6 ms | 196432.1 ms |
| XGo | LLGoNoLTO | 321657.4 ms | 312806.7 ms | 8850.6 ms | 82731.1 ms |
| K8s_workqueue | LLGoFullLTO | 245645.1 ms | 238929.4 ms | 6715.7 ms | 145201.5 ms |
| K8s_workqueue | LLGoNoLTO | 234069.0 ms | 227266.7 ms | 6802.3 ms | 59930.2 ms |
| Aws_restjson | LLGoFullLTO | 220874.6 ms | 213984.0 ms | 6890.7 ms | 126610.8 ms |
| Aws_restjson | LLGoNoLTO | 214681.6 ms | 207766.1 ms | 6915.5 ms | 55113.7 ms |
| Uber_zap | LLGoFullLTO | 206557.9 ms | 200167.9 ms | 6390.0 ms | 118086.5 ms |
| Uber_zap | LLGoNoLTO | 197659.8 ms | 191409.4 ms | 6250.4 ms | 50593.0 ms |
| Gorm_schema | LLGoFullLTO | 165063.0 ms | 160203.2 ms | 4859.8 ms | 99007.2 ms |
| Gorm_schema | LLGoNoLTO | 159126.8 ms | 154410.8 ms | 4716.0 ms | 40825.8 ms |
| IXGo | Go | 156801.0 ms | 136915.0 ms | 19886.0 ms | 41988.5 ms |
| Toml | LLGoNoLTO | 115291.4 ms | 111356.5 ms | 3934.9 ms | 29621.2 ms |
| Toml | LLGoFullLTO | 114982.0 ms | 111073.2 ms | 3908.7 ms | 65550.2 ms |
| Etcdctl | Go | 79538.8 ms | 70344.2 ms | 9194.6 ms | 22552.7 ms |
| Dustin_humanize | LLGoNoLTO | 78598.6 ms | 75369.6 ms | 3228.9 ms | 20320.1 ms |
| Dustin_humanize | LLGoFullLTO | 76249.0 ms | 73220.1 ms | 3028.9 ms | 41423.9 ms |
| XGo | Go | 72820.3 ms | 64491.3 ms | 8329.0 ms | 20668.6 ms |
| Aws_restjson | Go | 56615.4 ms | 49852.6 ms | 6762.8 ms | 17001.4 ms |
| Uber_zap | Go | 50967.5 ms | 45093.9 ms | 5873.6 ms | 15904.7 ms |
| K8s_workqueue | Go | 50922.8 ms | 45007.7 ms | 5915.2 ms | 15414.5 ms |
| Gorm_schema | Go | 34573.3 ms | 30624.0 ms | 3949.4 ms | 10415.9 ms |
| Toml | Go | 32582.2 ms | 28592.5 ms | 3989.7 ms | 9916.8 ms |
| Dustin_humanize | Go | 25755.5 ms | 22775.7 ms | 2979.8 ms | 7651.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1828044.4 ms | 1076860.8 ms | 8 |
| LLGoNoLTO | 1753933.0 ms | 450928.2 ms | 8 |
| Go | 560576.8 ms | 161514.6 ms | 9 |

Dependency download details are in `download-timings.log`.
