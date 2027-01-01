## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 298071.4 ms | 287727.8 ms | 10343.6 ms | 171769.0 ms |
| Etcdctl | LLGoNoLTO | 291491.8 ms | 281195.9 ms | 10295.8 ms | 75255.1 ms |
| XGo | LLGoNoLTO | 217866.4 ms | 209792.5 ms | 8073.8 ms | 56242.6 ms |
| XGo | LLGoFullLTO | 217502.4 ms | 209453.7 ms | 8048.7 ms | 121360.6 ms |
| K8s_workqueue | LLGoNoLTO | 166659.8 ms | 160330.1 ms | 6329.7 ms | 42675.9 ms |
| K8s_workqueue | LLGoFullLTO | 159655.5 ms | 153679.9 ms | 5975.6 ms | 91759.7 ms |
| Aws_restjson | LLGoFullLTO | 152649.6 ms | 146269.8 ms | 6379.8 ms | 81872.9 ms |
| Aws_restjson | LLGoNoLTO | 146425.5 ms | 140081.3 ms | 6344.2 ms | 37727.9 ms |
| Uber_zap | LLGoNoLTO | 144382.8 ms | 138472.2 ms | 5910.5 ms | 37036.5 ms |
| Uber_zap | LLGoFullLTO | 142888.4 ms | 137157.1 ms | 5731.3 ms | 78820.0 ms |
| Gorm_schema | LLGoNoLTO | 105161.9 ms | 100855.6 ms | 4306.2 ms | 26995.3 ms |
| Gorm_schema | LLGoFullLTO | 104367.8 ms | 100251.2 ms | 4116.6 ms | 59942.1 ms |
| IXGo | Go | 98610.6 ms | 82273.2 ms | 16337.4 ms | 26534.9 ms |
| Toml | LLGoFullLTO | 77122.6 ms | 73530.8 ms | 3591.8 ms | 41489.7 ms |
| Toml | LLGoNoLTO | 74931.0 ms | 71613.6 ms | 3317.4 ms | 19369.8 ms |
| Etcdctl | Go | 52019.0 ms | 44034.5 ms | 7984.5 ms | 14830.9 ms |
| Dustin_humanize | LLGoNoLTO | 51958.4 ms | 49242.1 ms | 2716.4 ms | 13398.9 ms |
| Dustin_humanize | LLGoFullLTO | 48714.3 ms | 46031.0 ms | 2683.2 ms | 24811.8 ms |
| XGo | Go | 46830.0 ms | 39768.9 ms | 7061.1 ms | 13363.6 ms |
| Aws_restjson | Go | 37912.7 ms | 32048.3 ms | 5864.3 ms | 11651.4 ms |
| Uber_zap | Go | 33276.9 ms | 28082.1 ms | 5194.8 ms | 10361.6 ms |
| K8s_workqueue | Go | 31439.9 ms | 26531.6 ms | 4908.3 ms | 9574.1 ms |
| Gorm_schema | Go | 21663.0 ms | 18439.0 ms | 3224.0 ms | 6634.7 ms |
| Toml | Go | 19953.3 ms | 16757.7 ms | 3195.6 ms | 6062.8 ms |
| Dustin_humanize | Go | 18008.2 ms | 15337.7 ms | 2670.5 ms | 5710.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1200972.0 ms | 671825.9 ms | 8 |
| LLGoNoLTO | 1198877.5 ms | 308702.0 ms | 8 |
| Go | 359713.6 ms | 104724.5 ms | 9 |

Dependency download details are in `download-timings.log`.
