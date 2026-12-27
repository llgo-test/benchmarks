## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 477734.9 ms | 455000.0 ms | 22734.9 ms | 363509.8 ms |
| Aws_restjson | LLGoFullLTO | 332726.0 ms | 320886.3 ms | 11839.7 ms | 258194.8 ms |
| K8s_workqueue | LLGoFullLTO | 274822.7 ms | 260937.4 ms | 13885.4 ms | 209814.7 ms |
| Etcdctl | LLGoNoLTO | 268814.3 ms | 245039.6 ms | 23774.7 ms | 71546.3 ms |
| Uber_zap | LLGoFullLTO | 226043.7 ms | 214207.2 ms | 11836.5 ms | 169677.0 ms |
| Gorm_schema | LLGoFullLTO | 182128.2 ms | 172498.9 ms | 9629.3 ms | 137931.4 ms |
| Aws_restjson | LLGoNoLTO | 170334.0 ms | 157578.0 ms | 12756.0 ms | 47409.8 ms |
| K8s_workqueue | LLGoNoLTO | 156911.9 ms | 142545.4 ms | 14366.5 ms | 41515.7 ms |
| Uber_zap | LLGoNoLTO | 134391.4 ms | 121447.0 ms | 12944.4 ms | 35990.5 ms |
| IXGo | Go | 129810.8 ms | 107825.0 ms | 21985.8 ms | 35042.3 ms |
| Toml | LLGoFullLTO | 119232.2 ms | 112403.8 ms | 6828.4 ms | 88179.8 ms |
| Gorm_schema | LLGoNoLTO | 107119.0 ms | 96971.6 ms | 10147.4 ms | 28378.6 ms |
| Toml | LLGoNoLTO | 72272.5 ms | 65130.6 ms | 7141.9 ms | 19144.2 ms |
| Dustin_humanize | LLGoFullLTO | 71501.0 ms | 66710.5 ms | 4790.5 ms | 50248.6 ms |
| Etcdctl | Go | 64052.3 ms | 53740.2 ms | 10312.0 ms | 18233.6 ms |
| XGo | Go | 58493.7 ms | 49440.5 ms | 9053.2 ms | 16734.0 ms |
| Dustin_humanize | LLGoNoLTO | 47674.6 ms | 42497.4 ms | 5177.2 ms | 13354.0 ms |
| Aws_restjson | Go | 44928.8 ms | 37620.8 ms | 7308.0 ms | 13665.5 ms |
| K8s_workqueue | Go | 40740.6 ms | 33893.7 ms | 6846.9 ms | 12614.5 ms |
| Uber_zap | Go | 40711.4 ms | 34332.7 ms | 6378.7 ms | 12758.7 ms |
| Gorm_schema | Go | 27678.5 ms | 23349.0 ms | 4329.5 ms | 8484.6 ms |
| Toml | Go | 25753.2 ms | 21408.6 ms | 4344.6 ms | 7931.8 ms |
| Dustin_humanize | Go | 21126.6 ms | 17800.8 ms | 3325.8 ms | 6462.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1684188.6 ms | 1277556.0 ms | 7 |
| LLGoNoLTO | 957517.7 ms | 257339.1 ms | 7 |
| Go | 453296.0 ms | 131927.7 ms | 9 |

Dependency download details are in `download-timings.log`.
