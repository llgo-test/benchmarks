## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 385106.9 ms | 368625.2 ms | 16481.7 ms | 283190.6 ms |
| XGo | LLGoFullLTO | 281571.1 ms | 268673.7 ms | 12897.4 ms | 205218.4 ms |
| K8s_workqueue | LLGoFullLTO | 221270.5 ms | 211043.1 ms | 10227.3 ms | 165426.3 ms |
| Etcdctl | LLGoNoLTO | 215715.9 ms | 197851.0 ms | 17865.0 ms | 56879.1 ms |
| Aws_restjson | LLGoFullLTO | 192394.6 ms | 183949.6 ms | 8445.0 ms | 139796.1 ms |
| Uber_zap | LLGoFullLTO | 176740.5 ms | 168360.1 ms | 8380.4 ms | 128544.3 ms |
| XGo | LLGoNoLTO | 159784.4 ms | 146547.4 ms | 13236.9 ms | 42185.2 ms |
| Gorm_schema | LLGoFullLTO | 143831.9 ms | 137417.1 ms | 6414.8 ms | 106547.6 ms |
| K8s_workqueue | LLGoNoLTO | 119407.2 ms | 109242.3 ms | 10165.0 ms | 31559.5 ms |
| Aws_restjson | LLGoNoLTO | 119214.7 ms | 110261.0 ms | 8953.6 ms | 34526.8 ms |
| IXGo | Go | 107503.7 ms | 94502.1 ms | 13001.6 ms | 28664.9 ms |
| Uber_zap | LLGoNoLTO | 101102.7 ms | 92119.1 ms | 8983.7 ms | 26948.0 ms |
| Toml | LLGoFullLTO | 93667.7 ms | 88827.9 ms | 4839.8 ms | 67191.5 ms |
| Gorm_schema | LLGoNoLTO | 80072.2 ms | 73334.6 ms | 6737.6 ms | 21237.0 ms |
| Dustin_humanize | LLGoFullLTO | 57094.6 ms | 53704.0 ms | 3390.6 ms | 39001.9 ms |
| Etcdctl | Go | 55154.7 ms | 48983.9 ms | 6170.8 ms | 15528.4 ms |
| Toml | LLGoNoLTO | 53186.1 ms | 48343.5 ms | 4842.6 ms | 14153.4 ms |
| XGo | Go | 49510.9 ms | 44102.8 ms | 5408.1 ms | 13969.2 ms |
| Aws_restjson | Go | 38942.3 ms | 34441.9 ms | 4500.4 ms | 11859.1 ms |
| Dustin_humanize | LLGoNoLTO | 36788.2 ms | 33180.3 ms | 3607.9 ms | 9943.2 ms |
| Uber_zap | Go | 36065.7 ms | 31989.0 ms | 4076.7 ms | 11147.3 ms |
| K8s_workqueue | Go | 34860.1 ms | 30904.5 ms | 3955.6 ms | 10569.0 ms |
| Gorm_schema | Go | 23512.0 ms | 20905.7 ms | 2606.3 ms | 7034.2 ms |
| Toml | Go | 21651.0 ms | 19069.1 ms | 2581.9 ms | 6499.1 ms |
| Dustin_humanize | Go | 18588.2 ms | 16541.4 ms | 2046.8 ms | 5591.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1551677.7 ms | 1134916.7 ms | 8 |
| LLGoNoLTO | 885271.5 ms | 237432.2 ms | 8 |
| Go | 385788.5 ms | 110862.4 ms | 9 |

Dependency download details are in `download-timings.log`.
