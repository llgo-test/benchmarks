## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 278845.2 ms | 268620.4 ms | 10224.8 ms | 169660.3 ms |
| Etcdctl | LLGoNoLTO | 258022.6 ms | 248173.5 ms | 9849.0 ms | 66791.4 ms |
| XGo | LLGoFullLTO | 224422.4 ms | 215948.1 ms | 8474.2 ms | 129967.4 ms |
| XGo | LLGoNoLTO | 213443.2 ms | 205182.6 ms | 8260.5 ms | 55397.9 ms |
| K8s_workqueue | LLGoFullLTO | 147045.4 ms | 140918.3 ms | 6127.1 ms | 85489.2 ms |
| Aws_restjson | LLGoFullLTO | 143621.7 ms | 137407.5 ms | 6214.2 ms | 81435.4 ms |
| Uber_zap | LLGoFullLTO | 140664.5 ms | 134696.7 ms | 5967.8 ms | 80721.3 ms |
| K8s_workqueue | LLGoNoLTO | 139850.1 ms | 134088.2 ms | 5761.9 ms | 35923.6 ms |
| Uber_zap | LLGoNoLTO | 138611.4 ms | 132750.2 ms | 5861.1 ms | 35669.8 ms |
| Aws_restjson | LLGoNoLTO | 138388.7 ms | 131997.0 ms | 6391.7 ms | 35679.9 ms |
| IXGo | Go | 103502.8 ms | 86509.5 ms | 16993.3 ms | 28018.6 ms |
| Gorm_schema | LLGoNoLTO | 101538.2 ms | 97266.4 ms | 4271.8 ms | 26097.4 ms |
| Gorm_schema | LLGoFullLTO | 101363.3 ms | 97070.6 ms | 4292.6 ms | 60014.7 ms |
| Toml | LLGoNoLTO | 78445.3 ms | 74770.5 ms | 3674.8 ms | 20369.5 ms |
| Toml | LLGoFullLTO | 77797.3 ms | 74130.8 ms | 3666.5 ms | 43463.8 ms |
| Etcdctl | Go | 57622.6 ms | 49062.9 ms | 8559.7 ms | 16686.3 ms |
| Dustin_humanize | LLGoFullLTO | 51168.3 ms | 48314.9 ms | 2853.4 ms | 27280.9 ms |
| Dustin_humanize | LLGoNoLTO | 49773.3 ms | 46951.0 ms | 2822.4 ms | 12887.7 ms |
| XGo | Go | 48683.3 ms | 41490.5 ms | 7192.8 ms | 14062.7 ms |
| Uber_zap | Go | 37522.1 ms | 31958.6 ms | 5563.5 ms | 11977.4 ms |
| Aws_restjson | Go | 37403.3 ms | 31639.2 ms | 5764.1 ms | 11454.5 ms |
| K8s_workqueue | Go | 33235.3 ms | 28170.4 ms | 5064.8 ms | 10330.6 ms |
| Toml | Go | 23195.9 ms | 19538.7 ms | 3657.2 ms | 7115.6 ms |
| Gorm_schema | Go | 22742.0 ms | 19428.3 ms | 3313.7 ms | 7078.0 ms |
| Dustin_humanize | Go | 17136.2 ms | 14542.2 ms | 2593.9 ms | 5196.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1164928.0 ms | 678032.9 ms | 8 |
| LLGoNoLTO | 1118072.7 ms | 288817.1 ms | 8 |
| Go | 381043.4 ms | 111920.2 ms | 9 |

Dependency download details are in `download-timings.log`.
