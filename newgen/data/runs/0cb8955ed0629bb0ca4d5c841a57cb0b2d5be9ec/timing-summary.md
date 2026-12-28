## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 415986.2 ms | 391810.0 ms | 24176.2 ms | 296817.4 ms |
| XGo | LLGoFullLTO | 308028.5 ms | 289083.5 ms | 18945.0 ms | 220464.3 ms |
| Etcdctl | LLGoNoLTO | 239193.2 ms | 214858.8 ms | 24334.4 ms | 64045.0 ms |
| K8s_workqueue | LLGoFullLTO | 229184.2 ms | 214942.9 ms | 14241.3 ms | 165624.4 ms |
| Aws_restjson | LLGoFullLTO | 207251.0 ms | 194787.6 ms | 12463.4 ms | 147148.6 ms |
| Uber_zap | LLGoFullLTO | 190235.8 ms | 178483.3 ms | 11752.6 ms | 135627.2 ms |
| XGo | LLGoNoLTO | 188063.2 ms | 167833.9 ms | 20229.3 ms | 50118.4 ms |
| Gorm_schema | LLGoFullLTO | 152180.2 ms | 142977.0 ms | 9203.2 ms | 110588.9 ms |
| Aws_restjson | LLGoNoLTO | 140944.8 ms | 127288.5 ms | 13656.2 ms | 41067.2 ms |
| K8s_workqueue | LLGoNoLTO | 134545.4 ms | 120203.6 ms | 14341.8 ms | 35995.0 ms |
| IXGo | Go | 131906.1 ms | 109580.7 ms | 22325.4 ms | 35548.8 ms |
| Uber_zap | LLGoNoLTO | 119157.4 ms | 106725.0 ms | 12432.5 ms | 32099.0 ms |
| Toml | LLGoFullLTO | 100999.6 ms | 93942.3 ms | 7057.3 ms | 70808.4 ms |
| Gorm_schema | LLGoNoLTO | 89485.7 ms | 79597.8 ms | 9887.9 ms | 23946.9 ms |
| Etcdctl | Go | 65235.0 ms | 55128.0 ms | 10107.0 ms | 18578.6 ms |
| Toml | LLGoNoLTO | 63209.8 ms | 55719.8 ms | 7490.0 ms | 16966.3 ms |
| Dustin_humanize | LLGoFullLTO | 62560.0 ms | 57417.0 ms | 5143.0 ms | 41417.6 ms |
| XGo | Go | 58753.2 ms | 49527.9 ms | 9225.4 ms | 17131.6 ms |
| Aws_restjson | Go | 45960.3 ms | 38559.6 ms | 7400.7 ms | 13905.9 ms |
| Dustin_humanize | LLGoNoLTO | 43032.6 ms | 37375.5 ms | 5657.1 ms | 11700.8 ms |
| Uber_zap | Go | 41972.6 ms | 35368.2 ms | 6604.4 ms | 13257.8 ms |
| K8s_workqueue | Go | 41010.2 ms | 34210.2 ms | 6800.0 ms | 12591.0 ms |
| Gorm_schema | Go | 27845.4 ms | 23448.9 ms | 4396.5 ms | 8504.9 ms |
| Toml | Go | 25880.9 ms | 21500.2 ms | 4380.7 ms | 7936.1 ms |
| Dustin_humanize | Go | 21649.8 ms | 18275.3 ms | 3374.5 ms | 6546.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1666425.5 ms | 1188496.8 ms | 8 |
| LLGoNoLTO | 1017632.1 ms | 275938.6 ms | 8 |
| Go | 460213.6 ms | 134001.0 ms | 9 |

Dependency download details are in `download-timings.log`.
