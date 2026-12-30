## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 383694.2 ms | 373192.1 ms | 10502.1 ms | 232828.2 ms |
| Etcdctl | LLGoNoLTO | 347772.0 ms | 338187.6 ms | 9584.4 ms | 90362.0 ms |
| XGo | LLGoFullLTO | 292055.8 ms | 283763.3 ms | 8292.5 ms | 168249.0 ms |
| XGo | LLGoNoLTO | 277702.4 ms | 270127.3 ms | 7575.1 ms | 71786.8 ms |
| K8s_workqueue | LLGoFullLTO | 214111.0 ms | 208033.8 ms | 6077.2 ms | 126630.3 ms |
| K8s_workqueue | LLGoNoLTO | 198536.3 ms | 192570.3 ms | 5966.0 ms | 51417.3 ms |
| Uber_zap | LLGoFullLTO | 190535.8 ms | 184911.2 ms | 5624.6 ms | 108603.0 ms |
| Aws_restjson | LLGoFullLTO | 185417.0 ms | 179590.0 ms | 5827.0 ms | 104378.9 ms |
| Uber_zap | LLGoNoLTO | 184860.0 ms | 179343.6 ms | 5516.4 ms | 48162.5 ms |
| Aws_restjson | LLGoNoLTO | 184572.2 ms | 178511.7 ms | 6060.5 ms | 47913.0 ms |
| Gorm_schema | LLGoFullLTO | 137661.6 ms | 133498.9 ms | 4162.7 ms | 81295.2 ms |
| Gorm_schema | LLGoNoLTO | 133089.2 ms | 128740.4 ms | 4348.8 ms | 34562.3 ms |
| IXGo | Go | 126808.4 ms | 109305.7 ms | 17502.7 ms | 34001.5 ms |
| Toml | LLGoNoLTO | 98676.7 ms | 95376.4 ms | 3300.3 ms | 25812.9 ms |
| Toml | LLGoFullLTO | 97198.7 ms | 93856.3 ms | 3342.4 ms | 54111.9 ms |
| Dustin_humanize | LLGoNoLTO | 67349.9 ms | 64642.0 ms | 2708.0 ms | 17779.7 ms |
| Dustin_humanize | LLGoFullLTO | 66157.5 ms | 63480.1 ms | 2677.4 ms | 35041.4 ms |
| Etcdctl | Go | 63474.5 ms | 55516.5 ms | 7958.0 ms | 18039.9 ms |
| XGo | Go | 58991.5 ms | 51876.6 ms | 7114.9 ms | 16769.1 ms |
| Aws_restjson | Go | 46296.6 ms | 40241.3 ms | 6055.3 ms | 14132.4 ms |
| Uber_zap | Go | 41541.5 ms | 36244.7 ms | 5296.8 ms | 13190.5 ms |
| K8s_workqueue | Go | 41084.0 ms | 35779.2 ms | 5304.9 ms | 12550.9 ms |
| Gorm_schema | Go | 27549.4 ms | 24156.9 ms | 3392.5 ms | 8405.5 ms |
| Toml | Go | 26384.4 ms | 22986.2 ms | 3398.1 ms | 8272.6 ms |
| Dustin_humanize | Go | 21699.4 ms | 18985.7 ms | 2713.7 ms | 6541.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1566831.5 ms | 911137.9 ms | 8 |
| LLGoNoLTO | 1492558.6 ms | 387796.5 ms | 8 |
| Go | 453829.7 ms | 131904.2 ms | 9 |

Dependency download details are in `download-timings.log`.
