## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 320269.5 ms | 312611.7 ms | 7657.8 ms | 196999.0 ms |
| Etcdctl | LLGoNoLTO | 307800.4 ms | 299789.5 ms | 8010.9 ms | 79564.9 ms |
| XGo | LLGoFullLTO | 253038.7 ms | 246119.6 ms | 6919.1 ms | 145323.4 ms |
| XGo | LLGoNoLTO | 249427.4 ms | 242801.1 ms | 6626.3 ms | 64349.8 ms |
| K8s_workqueue | LLGoFullLTO | 188882.5 ms | 183735.7 ms | 5146.8 ms | 112337.4 ms |
| K8s_workqueue | LLGoNoLTO | 178571.7 ms | 173353.4 ms | 5218.4 ms | 46114.8 ms |
| Aws_restjson | LLGoFullLTO | 164396.9 ms | 159389.2 ms | 5007.8 ms | 92827.5 ms |
| Uber_zap | LLGoFullLTO | 161695.3 ms | 157321.7 ms | 4373.6 ms | 92921.8 ms |
| Aws_restjson | LLGoNoLTO | 160432.2 ms | 155456.2 ms | 4975.9 ms | 41553.0 ms |
| Uber_zap | LLGoNoLTO | 158020.2 ms | 153754.1 ms | 4266.1 ms | 40903.6 ms |
| Gorm_schema | LLGoFullLTO | 122702.6 ms | 119120.2 ms | 3582.4 ms | 72654.7 ms |
| Gorm_schema | LLGoNoLTO | 113062.8 ms | 109861.1 ms | 3201.6 ms | 29327.3 ms |
| IXGo | Go | 105114.1 ms | 92761.2 ms | 12352.9 ms | 28207.0 ms |
| Toml | LLGoNoLTO | 83959.5 ms | 81384.3 ms | 2575.1 ms | 21844.2 ms |
| Toml | LLGoFullLTO | 81816.9 ms | 79289.4 ms | 2527.5 ms | 45897.8 ms |
| Dustin_humanize | LLGoNoLTO | 58126.4 ms | 55911.5 ms | 2214.9 ms | 15286.9 ms |
| Dustin_humanize | LLGoFullLTO | 56451.9 ms | 54358.0 ms | 2093.8 ms | 30126.5 ms |
| Etcdctl | Go | 55204.3 ms | 48918.5 ms | 6285.7 ms | 15595.5 ms |
| XGo | Go | 48978.1 ms | 43774.8 ms | 5203.3 ms | 13804.8 ms |
| Aws_restjson | Go | 38241.4 ms | 33791.5 ms | 4449.8 ms | 11393.3 ms |
| K8s_workqueue | Go | 34760.9 ms | 30817.8 ms | 3943.1 ms | 10524.7 ms |
| Uber_zap | Go | 33968.9 ms | 30295.7 ms | 3673.2 ms | 10449.3 ms |
| Gorm_schema | Go | 23643.9 ms | 21048.3 ms | 2595.6 ms | 7127.9 ms |
| Toml | Go | 21396.9 ms | 19047.0 ms | 2349.9 ms | 6478.6 ms |
| Dustin_humanize | Go | 17823.6 ms | 15927.6 ms | 1896.0 ms | 5213.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1349254.3 ms | 789088.1 ms | 8 |
| LLGoNoLTO | 1309400.6 ms | 338944.4 ms | 8 |
| Go | 379132.0 ms | 108794.6 ms | 9 |

Dependency download details are in `download-timings.log`.
