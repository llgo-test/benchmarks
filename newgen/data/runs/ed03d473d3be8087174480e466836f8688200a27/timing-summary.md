## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 286965.8 ms | 274841.3 ms | 12124.4 ms | 165521.6 ms |
| Etcdctl | LLGoNoLTO | 281725.4 ms | 269603.9 ms | 12121.5 ms | 73138.5 ms |
| XGo | LLGoNoLTO | 227667.5 ms | 217957.0 ms | 9710.5 ms | 61661.5 ms |
| XGo | LLGoFullLTO | 223730.7 ms | 214254.4 ms | 9476.3 ms | 126481.6 ms |
| K8s_workqueue | LLGoFullLTO | 176702.1 ms | 169129.3 ms | 7572.8 ms | 100186.6 ms |
| Aws_restjson | LLGoNoLTO | 160354.2 ms | 152795.6 ms | 7558.6 ms | 41650.5 ms |
| K8s_workqueue | LLGoNoLTO | 160173.0 ms | 153062.6 ms | 7110.4 ms | 41360.7 ms |
| Uber_zap | LLGoFullLTO | 159964.9 ms | 152693.3 ms | 7271.6 ms | 87329.5 ms |
| Uber_zap | LLGoNoLTO | 151325.5 ms | 144446.9 ms | 6878.6 ms | 39299.4 ms |
| Aws_restjson | LLGoFullLTO | 144431.1 ms | 137190.9 ms | 7240.2 ms | 78283.9 ms |
| Gorm_schema | LLGoFullLTO | 116766.7 ms | 111541.8 ms | 5224.9 ms | 66298.2 ms |
| Gorm_schema | LLGoNoLTO | 109656.8 ms | 105010.4 ms | 4646.5 ms | 28512.9 ms |
| IXGo | Go | 105524.6 ms | 88154.6 ms | 17370.1 ms | 28501.1 ms |
| Toml | LLGoFullLTO | 80996.1 ms | 76862.7 ms | 4133.4 ms | 43434.0 ms |
| Toml | LLGoNoLTO | 80742.9 ms | 76673.3 ms | 4069.5 ms | 21087.7 ms |
| Etcdctl | Go | 56340.2 ms | 47789.2 ms | 8551.0 ms | 16264.7 ms |
| Dustin_humanize | LLGoNoLTO | 53452.2 ms | 50420.3 ms | 3031.9 ms | 14049.6 ms |
| Dustin_humanize | LLGoFullLTO | 53227.7 ms | 50072.6 ms | 3155.1 ms | 26913.0 ms |
| XGo | Go | 48300.4 ms | 40866.4 ms | 7434.0 ms | 13945.7 ms |
| Aws_restjson | Go | 38482.7 ms | 32372.4 ms | 6110.3 ms | 11731.2 ms |
| Uber_zap | Go | 33821.0 ms | 28521.6 ms | 5299.4 ms | 10621.2 ms |
| K8s_workqueue | Go | 33768.2 ms | 28500.0 ms | 5268.2 ms | 10459.3 ms |
| Gorm_schema | Go | 24901.7 ms | 21373.5 ms | 3528.2 ms | 7691.3 ms |
| Toml | Go | 21248.2 ms | 17882.6 ms | 3365.7 ms | 6612.3 ms |
| Dustin_humanize | Go | 17573.9 ms | 14891.7 ms | 2682.2 ms | 5223.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1242785.1 ms | 694448.5 ms | 8 |
| LLGoNoLTO | 1225097.5 ms | 320760.9 ms | 8 |
| Go | 379961.0 ms | 111049.9 ms | 9 |

Dependency download details are in `download-timings.log`.
