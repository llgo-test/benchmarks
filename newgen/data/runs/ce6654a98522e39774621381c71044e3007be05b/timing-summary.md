## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 300655.1 ms | 290100.8 ms | 10554.3 ms | 176338.9 ms |
| Etcdctl | LLGoNoLTO | 295667.6 ms | 284972.5 ms | 10695.1 ms | 77058.3 ms |
| XGo | LLGoNoLTO | 232407.8 ms | 224216.5 ms | 8191.4 ms | 60232.2 ms |
| XGo | LLGoFullLTO | 231292.3 ms | 222698.9 ms | 8593.4 ms | 129404.5 ms |
| K8s_workqueue | LLGoFullLTO | 170926.7 ms | 164548.0 ms | 6378.7 ms | 100244.4 ms |
| K8s_workqueue | LLGoNoLTO | 163654.4 ms | 157404.6 ms | 6249.7 ms | 42513.9 ms |
| Aws_restjson | LLGoFullLTO | 156644.1 ms | 150099.5 ms | 6544.7 ms | 86547.1 ms |
| Uber_zap | LLGoFullLTO | 153462.8 ms | 147401.9 ms | 6060.9 ms | 85085.5 ms |
| Uber_zap | LLGoNoLTO | 145743.9 ms | 140160.5 ms | 5583.4 ms | 37889.2 ms |
| Aws_restjson | LLGoNoLTO | 141333.0 ms | 135339.2 ms | 5993.8 ms | 36838.5 ms |
| IXGo | Go | 109793.1 ms | 91960.5 ms | 17832.6 ms | 29913.8 ms |
| Gorm_schema | LLGoFullLTO | 108682.4 ms | 104306.8 ms | 4375.7 ms | 63017.0 ms |
| Gorm_schema | LLGoNoLTO | 105101.1 ms | 100734.1 ms | 4367.0 ms | 27335.6 ms |
| Toml | LLGoNoLTO | 80402.9 ms | 76627.6 ms | 3775.4 ms | 21383.1 ms |
| Toml | LLGoFullLTO | 74556.5 ms | 71011.5 ms | 3545.1 ms | 40454.3 ms |
| Dustin_humanize | LLGoNoLTO | 57436.4 ms | 54523.9 ms | 2912.5 ms | 15193.2 ms |
| Dustin_humanize | LLGoFullLTO | 53815.8 ms | 50880.6 ms | 2935.3 ms | 28080.9 ms |
| Etcdctl | Go | 53364.4 ms | 45232.0 ms | 8132.5 ms | 15163.2 ms |
| XGo | Go | 49684.3 ms | 42299.4 ms | 7384.9 ms | 14412.4 ms |
| Aws_restjson | Go | 40878.8 ms | 34664.2 ms | 6214.6 ms | 12628.8 ms |
| Uber_zap | Go | 36053.1 ms | 30637.7 ms | 5415.4 ms | 11431.8 ms |
| K8s_workqueue | Go | 33595.8 ms | 28306.2 ms | 5289.6 ms | 10409.4 ms |
| Gorm_schema | Go | 24667.0 ms | 21025.0 ms | 3642.1 ms | 7588.9 ms |
| Toml | Go | 22598.1 ms | 19041.3 ms | 3556.8 ms | 7053.5 ms |
| Dustin_humanize | Go | 18674.7 ms | 15931.9 ms | 2742.8 ms | 5827.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1250035.8 ms | 709172.6 ms | 8 |
| LLGoNoLTO | 1221747.1 ms | 318444.1 ms | 8 |
| Go | 389309.4 ms | 114429.2 ms | 9 |

Dependency download details are in `download-timings.log`.
