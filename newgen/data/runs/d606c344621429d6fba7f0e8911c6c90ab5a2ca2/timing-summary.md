## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 346877.1 ms | 334986.1 ms | 11891.0 ms | 203910.8 ms |
| Etcdctl | LLGoNoLTO | 339306.0 ms | 327825.0 ms | 11481.0 ms | 88198.3 ms |
| XGo | LLGoNoLTO | 273779.5 ms | 264283.7 ms | 9495.8 ms | 71059.4 ms |
| XGo | LLGoFullLTO | 267969.8 ms | 258380.8 ms | 9589.1 ms | 150069.6 ms |
| K8s_workqueue | LLGoFullLTO | 200061.7 ms | 192870.2 ms | 7191.5 ms | 114430.7 ms |
| K8s_workqueue | LLGoNoLTO | 195673.9 ms | 188540.1 ms | 7133.8 ms | 50734.5 ms |
| Aws_restjson | LLGoNoLTO | 179618.1 ms | 172180.4 ms | 7437.7 ms | 46670.9 ms |
| Uber_zap | LLGoNoLTO | 178522.9 ms | 171806.0 ms | 6716.9 ms | 46363.8 ms |
| Uber_zap | LLGoFullLTO | 177572.6 ms | 170789.9 ms | 6782.7 ms | 98473.4 ms |
| Aws_restjson | LLGoFullLTO | 174994.8 ms | 167775.1 ms | 7219.7 ms | 95143.4 ms |
| IXGo | Go | 127665.6 ms | 105897.3 ms | 21768.3 ms | 34588.3 ms |
| Gorm_schema | LLGoFullLTO | 127070.7 ms | 122140.6 ms | 4930.1 ms | 72900.4 ms |
| Gorm_schema | LLGoNoLTO | 126055.8 ms | 121110.6 ms | 4945.2 ms | 32805.5 ms |
| Toml | LLGoNoLTO | 94239.8 ms | 90003.0 ms | 4236.8 ms | 24690.3 ms |
| Toml | LLGoFullLTO | 91851.1 ms | 87856.6 ms | 3994.5 ms | 50035.9 ms |
| Dustin_humanize | LLGoNoLTO | 64278.6 ms | 61189.8 ms | 3088.9 ms | 16960.9 ms |
| Etcdctl | Go | 64141.8 ms | 54076.1 ms | 10065.7 ms | 18273.6 ms |
| Dustin_humanize | LLGoFullLTO | 61563.4 ms | 58413.9 ms | 3149.5 ms | 31890.0 ms |
| XGo | Go | 58479.9 ms | 49369.8 ms | 9110.1 ms | 16826.9 ms |
| Aws_restjson | Go | 45663.0 ms | 38355.6 ms | 7307.3 ms | 13912.8 ms |
| K8s_workqueue | Go | 41301.8 ms | 34534.6 ms | 6767.2 ms | 12718.9 ms |
| Uber_zap | Go | 40556.2 ms | 34136.7 ms | 6419.5 ms | 12650.1 ms |
| Gorm_schema | Go | 27757.8 ms | 23494.0 ms | 4263.7 ms | 8529.5 ms |
| Toml | Go | 25885.3 ms | 21595.1 ms | 4290.1 ms | 8010.3 ms |
| Dustin_humanize | Go | 20931.3 ms | 17683.1 ms | 3248.2 ms | 6333.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1451474.7 ms | 377483.6 ms | 8 |
| LLGoFullLTO | 1447961.3 ms | 816854.2 ms | 8 |
| Go | 452382.7 ms | 131843.2 ms | 9 |

Dependency download details are in `download-timings.log`.
