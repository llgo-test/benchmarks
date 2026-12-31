## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 349140.5 ms | 337361.5 ms | 11779.0 ms | 206604.2 ms |
| Etcdctl | LLGoNoLTO | 335892.1 ms | 324507.3 ms | 11384.8 ms | 87414.1 ms |
| XGo | LLGoFullLTO | 283575.9 ms | 273764.9 ms | 9811.0 ms | 159537.5 ms |
| XGo | LLGoNoLTO | 269675.9 ms | 260351.5 ms | 9324.4 ms | 69802.4 ms |
| K8s_workqueue | LLGoFullLTO | 201431.0 ms | 194360.5 ms | 7070.5 ms | 116834.4 ms |
| K8s_workqueue | LLGoNoLTO | 194210.9 ms | 187190.4 ms | 7020.5 ms | 50490.7 ms |
| Aws_restjson | LLGoNoLTO | 177769.2 ms | 170579.0 ms | 7190.2 ms | 46173.9 ms |
| Uber_zap | LLGoFullLTO | 177329.7 ms | 170408.7 ms | 6921.0 ms | 98203.3 ms |
| Uber_zap | LLGoNoLTO | 176064.6 ms | 169318.2 ms | 6746.4 ms | 45781.5 ms |
| Aws_restjson | LLGoFullLTO | 174089.5 ms | 166879.7 ms | 7209.8 ms | 94928.9 ms |
| Gorm_schema | LLGoFullLTO | 130563.0 ms | 125436.7 ms | 5126.3 ms | 74913.2 ms |
| IXGo | Go | 128458.8 ms | 106811.1 ms | 21647.7 ms | 34526.3 ms |
| Gorm_schema | LLGoNoLTO | 125393.1 ms | 120560.8 ms | 4832.3 ms | 32624.0 ms |
| Toml | LLGoNoLTO | 94962.3 ms | 90859.5 ms | 4102.8 ms | 24782.6 ms |
| Toml | LLGoFullLTO | 93405.0 ms | 89296.9 ms | 4108.1 ms | 50838.5 ms |
| Dustin_humanize | LLGoNoLTO | 63780.3 ms | 60653.2 ms | 3127.1 ms | 16847.3 ms |
| Etcdctl | Go | 63508.0 ms | 53502.1 ms | 10005.9 ms | 18140.9 ms |
| Dustin_humanize | LLGoFullLTO | 62599.5 ms | 59477.9 ms | 3121.6 ms | 32497.2 ms |
| XGo | Go | 58438.0 ms | 49397.8 ms | 9040.2 ms | 16726.6 ms |
| Aws_restjson | Go | 44638.8 ms | 37443.8 ms | 7195.0 ms | 13558.1 ms |
| Uber_zap | Go | 40656.5 ms | 34182.1 ms | 6474.4 ms | 12690.5 ms |
| K8s_workqueue | Go | 40626.3 ms | 34003.9 ms | 6622.4 ms | 12528.1 ms |
| Gorm_schema | Go | 27275.9 ms | 22950.8 ms | 4325.2 ms | 8329.8 ms |
| Toml | Go | 25617.5 ms | 21341.2 ms | 4276.2 ms | 7882.6 ms |
| Dustin_humanize | Go | 21360.6 ms | 18105.8 ms | 3254.8 ms | 6424.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1472134.1 ms | 834357.0 ms | 8 |
| LLGoNoLTO | 1437748.4 ms | 373916.4 ms | 8 |
| Go | 450580.4 ms | 130807.6 ms | 9 |

Dependency download details are in `download-timings.log`.
