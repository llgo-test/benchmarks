## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 659424.2 ms | 622991.5 ms | 36432.6 ms | 473382.5 ms |
| XGo | LLGoFullLTO | 517209.1 ms | 486085.9 ms | 31123.2 ms | 369536.3 ms |
| Aws_restjson | LLGoFullLTO | 433980.2 ms | 414744.3 ms | 19236.0 ms | 324860.6 ms |
| Etcdctl | LLGoNoLTO | 425784.2 ms | 386121.6 ms | 39662.6 ms | 112675.5 ms |
| K8s_workqueue | LLGoFullLTO | 388505.0 ms | 367385.6 ms | 21119.4 ms | 282006.4 ms |
| XGo | LLGoNoLTO | 331755.3 ms | 300558.6 ms | 31196.7 ms | 87367.9 ms |
| Uber_zap | LLGoFullLTO | 316643.2 ms | 297701.3 ms | 18941.8 ms | 225489.5 ms |
| Aws_restjson | LLGoNoLTO | 253472.3 ms | 232921.1 ms | 20551.1 ms | 68524.7 ms |
| Gorm_schema | LLGoFullLTO | 246112.1 ms | 231674.8 ms | 14437.3 ms | 178806.6 ms |
| K8s_workqueue | LLGoNoLTO | 240007.9 ms | 217660.4 ms | 22347.5 ms | 62975.8 ms |
| Uber_zap | LLGoNoLTO | 201299.2 ms | 181669.8 ms | 19629.4 ms | 53355.6 ms |
| IXGo | Go | 168056.1 ms | 142532.3 ms | 25523.8 ms | 44986.0 ms |
| Gorm_schema | LLGoNoLTO | 166478.5 ms | 150885.1 ms | 15593.4 ms | 44601.7 ms |
| Toml | LLGoFullLTO | 163609.0 ms | 153745.6 ms | 9863.4 ms | 115792.2 ms |
| Toml | LLGoNoLTO | 104137.8 ms | 93418.6 ms | 10719.2 ms | 27553.4 ms |
| Dustin_humanize | LLGoFullLTO | 95670.9 ms | 88581.1 ms | 7089.8 ms | 64414.1 ms |
| Etcdctl | Go | 85702.3 ms | 73286.0 ms | 12416.3 ms | 24231.2 ms |
| XGo | Go | 78182.6 ms | 67143.2 ms | 11039.4 ms | 22330.4 ms |
| Dustin_humanize | LLGoNoLTO | 71299.7 ms | 63370.8 ms | 7929.0 ms | 18968.0 ms |
| Aws_restjson | Go | 59981.3 ms | 51154.5 ms | 8826.8 ms | 18088.9 ms |
| Uber_zap | Go | 54561.0 ms | 46776.7 ms | 7784.3 ms | 16991.4 ms |
| K8s_workqueue | Go | 54405.9 ms | 46292.5 ms | 8113.3 ms | 16647.9 ms |
| Gorm_schema | Go | 38165.1 ms | 32899.4 ms | 5265.7 ms | 11749.2 ms |
| Toml | Go | 34623.2 ms | 29389.6 ms | 5233.6 ms | 10538.0 ms |
| Dustin_humanize | Go | 27769.2 ms | 23833.9 ms | 3935.3 ms | 8312.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2821153.6 ms | 2034288.2 ms | 8 |
| LLGoNoLTO | 1794234.9 ms | 476022.7 ms | 8 |
| Go | 601446.7 ms | 173875.5 ms | 9 |

Dependency download details are in `download-timings.log`.
