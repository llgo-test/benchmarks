## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 354767.1 ms | 346098.8 ms | 8668.3 ms | 223327.7 ms |
| Etcdctl | LLGoNoLTO | 315180.0 ms | 306691.8 ms | 8488.2 ms | 81065.1 ms |
| XGo | LLGoFullLTO | 256131.0 ms | 249454.4 ms | 6676.6 ms | 154965.5 ms |
| XGo | LLGoNoLTO | 240464.2 ms | 233926.7 ms | 6537.5 ms | 61600.0 ms |
| K8s_workqueue | LLGoFullLTO | 184070.4 ms | 179274.8 ms | 4795.5 ms | 112198.9 ms |
| Aws_restjson | LLGoFullLTO | 171253.6 ms | 166173.8 ms | 5079.8 ms | 101075.2 ms |
| Uber_zap | LLGoFullLTO | 170582.1 ms | 165793.3 ms | 4788.8 ms | 101778.2 ms |
| K8s_workqueue | LLGoNoLTO | 170304.5 ms | 165267.1 ms | 5037.4 ms | 43707.8 ms |
| Aws_restjson | LLGoNoLTO | 164286.2 ms | 158840.8 ms | 5445.4 ms | 42157.0 ms |
| Uber_zap | LLGoNoLTO | 156776.5 ms | 152065.4 ms | 4711.1 ms | 40083.3 ms |
| Gorm_schema | LLGoFullLTO | 127110.9 ms | 123550.2 ms | 3560.6 ms | 78434.7 ms |
| Gorm_schema | LLGoNoLTO | 119290.7 ms | 115656.2 ms | 3634.6 ms | 30623.3 ms |
| IXGo | Go | 109617.9 ms | 96202.9 ms | 13415.0 ms | 29352.5 ms |
| Toml | LLGoFullLTO | 85343.3 ms | 82515.1 ms | 2828.3 ms | 50132.2 ms |
| Toml | LLGoNoLTO | 83363.8 ms | 80514.8 ms | 2848.9 ms | 21465.7 ms |
| Dustin_humanize | LLGoNoLTO | 55959.6 ms | 53684.9 ms | 2274.7 ms | 14445.7 ms |
| Dustin_humanize | LLGoFullLTO | 55887.8 ms | 53725.4 ms | 2162.4 ms | 31084.5 ms |
| Etcdctl | Go | 55326.5 ms | 49075.0 ms | 6251.5 ms | 15772.9 ms |
| XGo | Go | 51786.2 ms | 46048.6 ms | 5737.7 ms | 14685.5 ms |
| Aws_restjson | Go | 38694.3 ms | 34163.0 ms | 4531.3 ms | 11551.0 ms |
| Uber_zap | Go | 35545.8 ms | 31523.2 ms | 4022.6 ms | 10950.0 ms |
| K8s_workqueue | Go | 35452.9 ms | 31278.5 ms | 4174.4 ms | 10758.8 ms |
| Gorm_schema | Go | 23804.8 ms | 21078.2 ms | 2726.6 ms | 7152.7 ms |
| Toml | Go | 22723.6 ms | 20042.1 ms | 2681.5 ms | 6907.0 ms |
| Dustin_humanize | Go | 18240.5 ms | 16172.6 ms | 2067.9 ms | 5427.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1405146.3 ms | 852997.0 ms | 8 |
| LLGoNoLTO | 1305625.5 ms | 335147.7 ms | 8 |
| Go | 391192.4 ms | 112557.6 ms | 9 |

Dependency download details are in `download-timings.log`.
