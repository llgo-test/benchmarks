## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 337725.1 ms | 323678.9 ms | 14046.2 ms | 88136.0 ms |
| Etcdctl | LLGoFullLTO | 312646.9 ms | 298861.7 ms | 13785.1 ms | 178809.7 ms |
| XGo | LLGoFullLTO | 233598.7 ms | 222829.9 ms | 10768.8 ms | 132490.5 ms |
| XGo | LLGoNoLTO | 229207.2 ms | 218293.4 ms | 10913.8 ms | 61926.1 ms |
| K8s_workqueue | LLGoNoLTO | 192401.9 ms | 183838.8 ms | 8563.1 ms | 50029.7 ms |
| K8s_workqueue | LLGoFullLTO | 180614.4 ms | 172288.6 ms | 8325.8 ms | 102268.6 ms |
| Uber_zap | LLGoNoLTO | 168357.7 ms | 160049.2 ms | 8308.5 ms | 44232.5 ms |
| Aws_restjson | LLGoNoLTO | 166269.9 ms | 157607.0 ms | 8662.9 ms | 43483.8 ms |
| Uber_zap | LLGoFullLTO | 166142.3 ms | 158011.9 ms | 8130.3 ms | 91992.1 ms |
| Aws_restjson | LLGoFullLTO | 157586.8 ms | 149510.7 ms | 8076.0 ms | 86447.7 ms |
| Gorm_schema | LLGoFullLTO | 127824.3 ms | 122081.1 ms | 5743.2 ms | 72365.9 ms |
| Gorm_schema | LLGoNoLTO | 124190.2 ms | 118537.7 ms | 5652.5 ms | 32422.6 ms |
| IXGo | Go | 109843.2 ms | 91998.5 ms | 17844.8 ms | 29648.6 ms |
| Toml | LLGoNoLTO | 82377.7 ms | 77949.5 ms | 4428.2 ms | 21574.1 ms |
| Toml | LLGoFullLTO | 78514.1 ms | 74217.1 ms | 4297.0 ms | 42617.0 ms |
| Dustin_humanize | LLGoNoLTO | 58521.3 ms | 55082.8 ms | 3438.6 ms | 15457.8 ms |
| Dustin_humanize | LLGoFullLTO | 57828.9 ms | 54076.6 ms | 3752.3 ms | 29886.9 ms |
| Etcdctl | Go | 53946.0 ms | 45916.4 ms | 8029.5 ms | 15395.3 ms |
| XGo | Go | 49767.5 ms | 42301.3 ms | 7466.2 ms | 14381.6 ms |
| Aws_restjson | Go | 38151.1 ms | 32173.6 ms | 5977.5 ms | 11508.1 ms |
| K8s_workqueue | Go | 35743.9 ms | 30172.4 ms | 5571.4 ms | 11162.2 ms |
| Uber_zap | Go | 35738.5 ms | 30192.4 ms | 5546.1 ms | 11255.2 ms |
| Gorm_schema | Go | 23656.3 ms | 20137.0 ms | 3519.3 ms | 7213.3 ms |
| Toml | Go | 22750.8 ms | 19044.1 ms | 3706.7 ms | 6985.4 ms |
| Dustin_humanize | Go | 18180.2 ms | 15526.2 ms | 2654.1 ms | 5661.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1359051.0 ms | 357262.6 ms | 8 |
| LLGoFullLTO | 1314756.3 ms | 736878.3 ms | 8 |
| Go | 387777.6 ms | 113211.6 ms | 9 |

Dependency download details are in `download-timings.log`.
