## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 477286.0 ms | 453553.4 ms | 23732.6 ms | 362392.4 ms |
| XGo | LLGoFullLTO | 391756.3 ms | 371126.7 ms | 20629.6 ms | 295847.7 ms |
| Aws_restjson | LLGoFullLTO | 324909.5 ms | 312108.9 ms | 12800.6 ms | 245831.8 ms |
| K8s_workqueue | LLGoFullLTO | 287653.6 ms | 272995.5 ms | 14658.0 ms | 220945.1 ms |
| Etcdctl | LLGoNoLTO | 263411.2 ms | 238001.1 ms | 25410.1 ms | 70420.3 ms |
| Uber_zap | LLGoFullLTO | 261009.2 ms | 246732.3 ms | 14276.9 ms | 192301.8 ms |
| XGo | LLGoNoLTO | 227222.8 ms | 204466.0 ms | 22756.9 ms | 60514.3 ms |
| Gorm_schema | LLGoFullLTO | 179911.3 ms | 170257.8 ms | 9653.5 ms | 136081.3 ms |
| Aws_restjson | LLGoNoLTO | 170748.3 ms | 156612.2 ms | 14136.1 ms | 46930.8 ms |
| K8s_workqueue | LLGoNoLTO | 155183.1 ms | 139271.8 ms | 15911.3 ms | 41206.8 ms |
| IXGo | Go | 145104.0 ms | 121367.8 ms | 23736.3 ms | 39205.3 ms |
| Uber_zap | LLGoNoLTO | 137690.0 ms | 123849.9 ms | 13840.1 ms | 36824.1 ms |
| Toml | LLGoFullLTO | 121673.9 ms | 114189.6 ms | 7484.3 ms | 88364.5 ms |
| Gorm_schema | LLGoNoLTO | 104835.4 ms | 94238.5 ms | 10596.9 ms | 27694.9 ms |
| Dustin_humanize | LLGoFullLTO | 70793.1 ms | 66104.5 ms | 4688.6 ms | 49772.5 ms |
| Toml | LLGoNoLTO | 70566.2 ms | 63155.7 ms | 7410.5 ms | 18688.4 ms |
| Etcdctl | Go | 67236.6 ms | 56917.8 ms | 10318.8 ms | 19373.5 ms |
| XGo | Go | 60213.0 ms | 51246.6 ms | 8966.4 ms | 17379.6 ms |
| Dustin_humanize | LLGoNoLTO | 48870.5 ms | 43209.9 ms | 5660.6 ms | 13116.5 ms |
| Aws_restjson | Go | 45626.6 ms | 38467.8 ms | 7158.8 ms | 13862.5 ms |
| Uber_zap | Go | 42159.4 ms | 35685.0 ms | 6474.3 ms | 13218.4 ms |
| K8s_workqueue | Go | 42014.7 ms | 35366.6 ms | 6648.1 ms | 12956.9 ms |
| Gorm_schema | Go | 27174.6 ms | 23123.8 ms | 4050.9 ms | 8236.5 ms |
| Toml | Go | 27101.1 ms | 22718.1 ms | 4383.0 ms | 8413.5 ms |
| Dustin_humanize | Go | 22260.8 ms | 18922.9 ms | 3337.9 ms | 6620.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2114992.9 ms | 1591537.3 ms | 8 |
| LLGoNoLTO | 1178527.6 ms | 315396.1 ms | 8 |
| Go | 478890.8 ms | 139266.4 ms | 9 |

Dependency download details are in `download-timings.log`.
