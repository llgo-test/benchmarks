## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 418461.0 ms | 408361.7 ms | 10099.3 ms | 108227.3 ms |
| Etcdctl | LLGoFullLTO | 417384.4 ms | 407230.8 ms | 10153.6 ms | 250215.4 ms |
| XGo | LLGoNoLTO | 337056.7 ms | 328750.4 ms | 8306.3 ms | 86849.4 ms |
| XGo | LLGoFullLTO | 333667.6 ms | 324965.3 ms | 8702.3 ms | 189153.3 ms |
| K8s_workqueue | LLGoFullLTO | 240176.7 ms | 234002.9 ms | 6173.8 ms | 140007.1 ms |
| K8s_workqueue | LLGoNoLTO | 239936.0 ms | 233704.5 ms | 6231.6 ms | 61990.1 ms |
| Aws_restjson | LLGoNoLTO | 221451.7 ms | 214909.1 ms | 6542.6 ms | 57242.5 ms |
| Uber_zap | LLGoNoLTO | 216416.9 ms | 210666.2 ms | 5750.7 ms | 56013.0 ms |
| Uber_zap | LLGoFullLTO | 214801.6 ms | 209089.4 ms | 5712.2 ms | 121217.8 ms |
| Aws_restjson | LLGoFullLTO | 211067.1 ms | 204968.5 ms | 6098.6 ms | 116822.4 ms |
| Gorm_schema | LLGoFullLTO | 155957.2 ms | 151463.9 ms | 4493.3 ms | 90717.2 ms |
| Gorm_schema | LLGoNoLTO | 154732.0 ms | 150554.9 ms | 4177.1 ms | 40076.2 ms |
| IXGo | Go | 147743.2 ms | 129257.0 ms | 18486.2 ms | 39372.3 ms |
| Toml | LLGoNoLTO | 113476.3 ms | 109949.0 ms | 3527.3 ms | 29486.0 ms |
| Toml | LLGoFullLTO | 110732.6 ms | 107195.7 ms | 3536.9 ms | 61183.7 ms |
| Dustin_humanize | LLGoNoLTO | 78034.1 ms | 75282.4 ms | 2751.8 ms | 20523.1 ms |
| Etcdctl | Go | 76612.2 ms | 67895.1 ms | 8717.0 ms | 21549.7 ms |
| Dustin_humanize | LLGoFullLTO | 75128.9 ms | 72332.6 ms | 2796.3 ms | 39465.1 ms |
| XGo | Go | 68524.5 ms | 60795.4 ms | 7729.1 ms | 19620.8 ms |
| Aws_restjson | Go | 53149.5 ms | 46939.7 ms | 6209.8 ms | 15820.3 ms |
| Uber_zap | Go | 48139.9 ms | 42681.2 ms | 5458.7 ms | 14755.9 ms |
| K8s_workqueue | Go | 46690.5 ms | 41317.1 ms | 5373.3 ms | 14041.5 ms |
| Gorm_schema | Go | 32645.2 ms | 29001.9 ms | 3643.3 ms | 9776.0 ms |
| Toml | Go | 30367.3 ms | 26728.0 ms | 3639.3 ms | 9064.7 ms |
| Dustin_humanize | Go | 24568.2 ms | 21745.7 ms | 2822.5 ms | 7211.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1779564.9 ms | 460407.7 ms | 8 |
| LLGoFullLTO | 1758916.2 ms | 1008782.0 ms | 8 |
| Go | 528440.4 ms | 151212.3 ms | 9 |

Dependency download details are in `download-timings.log`.
