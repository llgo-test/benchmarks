## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 360420.5 ms | 350909.4 ms | 9511.1 ms | 219669.2 ms |
| Etcdctl | LLGoNoLTO | 354176.1 ms | 344266.1 ms | 9909.9 ms | 91022.2 ms |
| XGo | LLGoNoLTO | 272628.5 ms | 264981.5 ms | 7647.0 ms | 70123.8 ms |
| XGo | LLGoFullLTO | 261705.2 ms | 254338.4 ms | 7366.8 ms | 150355.2 ms |
| K8s_workqueue | LLGoFullLTO | 214305.2 ms | 208281.4 ms | 6023.9 ms | 125820.8 ms |
| K8s_workqueue | LLGoNoLTO | 195220.1 ms | 189737.5 ms | 5482.6 ms | 49825.0 ms |
| Aws_restjson | LLGoNoLTO | 189472.5 ms | 183154.4 ms | 6318.2 ms | 48600.3 ms |
| Uber_zap | LLGoFullLTO | 187673.6 ms | 182113.5 ms | 5560.1 ms | 104938.9 ms |
| Aws_restjson | LLGoFullLTO | 175457.0 ms | 169677.7 ms | 5779.3 ms | 97523.2 ms |
| Uber_zap | LLGoNoLTO | 175301.1 ms | 169906.1 ms | 5395.1 ms | 44837.2 ms |
| Gorm_schema | LLGoFullLTO | 129731.6 ms | 125623.8 ms | 4107.7 ms | 75407.7 ms |
| IXGo | Go | 123646.9 ms | 107033.8 ms | 16613.1 ms | 33162.4 ms |
| Gorm_schema | LLGoNoLTO | 120916.6 ms | 117014.5 ms | 3902.1 ms | 30940.5 ms |
| Toml | LLGoNoLTO | 97087.0 ms | 93784.5 ms | 3302.4 ms | 24956.2 ms |
| Toml | LLGoFullLTO | 90975.4 ms | 87757.4 ms | 3217.9 ms | 50270.4 ms |
| Dustin_humanize | LLGoNoLTO | 65764.6 ms | 63061.7 ms | 2702.9 ms | 16957.1 ms |
| Dustin_humanize | LLGoFullLTO | 61939.3 ms | 59290.7 ms | 2648.7 ms | 31944.4 ms |
| Etcdctl | Go | 60623.1 ms | 53301.3 ms | 7321.7 ms | 17163.5 ms |
| XGo | Go | 54299.2 ms | 47477.9 ms | 6821.3 ms | 15696.4 ms |
| Aws_restjson | Go | 43935.2 ms | 38275.8 ms | 5659.4 ms | 13259.8 ms |
| Uber_zap | Go | 36000.8 ms | 31372.8 ms | 4628.0 ms | 11142.1 ms |
| K8s_workqueue | Go | 35428.9 ms | 30900.6 ms | 4528.3 ms | 10806.2 ms |
| Gorm_schema | Go | 25852.7 ms | 22729.7 ms | 3123.1 ms | 7759.6 ms |
| Toml | Go | 23030.3 ms | 20097.3 ms | 2933.0 ms | 6988.0 ms |
| Dustin_humanize | Go | 18487.5 ms | 16145.9 ms | 2341.6 ms | 5528.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1482207.7 ms | 855929.7 ms | 8 |
| LLGoNoLTO | 1470566.6 ms | 377262.2 ms | 8 |
| Go | 421304.6 ms | 121506.9 ms | 9 |

Dependency download details are in `download-timings.log`.
