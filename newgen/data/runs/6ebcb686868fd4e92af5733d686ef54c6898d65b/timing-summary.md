## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 456895.6 ms | 442656.0 ms | 14239.6 ms | 264420.5 ms |
| Etcdctl | LLGoNoLTO | 455932.7 ms | 441933.5 ms | 13999.2 ms | 118175.9 ms |
| XGo | LLGoFullLTO | 373433.9 ms | 361555.5 ms | 11878.3 ms | 207593.3 ms |
| XGo | LLGoNoLTO | 366474.8 ms | 355111.4 ms | 11363.4 ms | 94591.3 ms |
| K8s_workqueue | LLGoFullLTO | 263853.7 ms | 255348.2 ms | 8505.5 ms | 147963.9 ms |
| K8s_workqueue | LLGoNoLTO | 263709.3 ms | 255160.9 ms | 8548.3 ms | 68263.8 ms |
| Aws_restjson | LLGoNoLTO | 248268.0 ms | 239465.3 ms | 8802.7 ms | 64275.3 ms |
| Uber_zap | LLGoNoLTO | 245857.4 ms | 237716.9 ms | 8140.5 ms | 63795.3 ms |
| Uber_zap | LLGoFullLTO | 243751.6 ms | 235550.4 ms | 8201.3 ms | 133901.0 ms |
| Aws_restjson | LLGoFullLTO | 230379.0 ms | 221915.2 ms | 8463.9 ms | 122977.6 ms |
| Gorm_schema | LLGoNoLTO | 177050.3 ms | 171138.7 ms | 5911.6 ms | 46011.0 ms |
| IXGo | Go | 169412.7 ms | 143801.3 ms | 25611.4 ms | 45278.2 ms |
| Gorm_schema | LLGoFullLTO | 168915.9 ms | 162946.2 ms | 5969.7 ms | 95230.9 ms |
| Toml | LLGoNoLTO | 135804.1 ms | 130696.8 ms | 5107.3 ms | 35438.0 ms |
| Toml | LLGoFullLTO | 121642.1 ms | 116600.8 ms | 5041.3 ms | 64932.7 ms |
| Dustin_humanize | LLGoNoLTO | 88319.6 ms | 84354.3 ms | 3965.3 ms | 23134.0 ms |
| Etcdctl | Go | 86521.6 ms | 74236.4 ms | 12285.3 ms | 24613.6 ms |
| Dustin_humanize | LLGoFullLTO | 79993.8 ms | 76274.9 ms | 3718.9 ms | 40917.6 ms |
| XGo | Go | 76900.6 ms | 66341.0 ms | 10559.6 ms | 21989.1 ms |
| Aws_restjson | Go | 58590.6 ms | 50032.2 ms | 8558.4 ms | 17584.5 ms |
| Uber_zap | Go | 55033.0 ms | 47203.5 ms | 7829.6 ms | 17387.0 ms |
| K8s_workqueue | Go | 54624.2 ms | 46838.6 ms | 7785.6 ms | 16783.2 ms |
| Gorm_schema | Go | 35896.1 ms | 30953.1 ms | 4942.9 ms | 10836.5 ms |
| Toml | Go | 34693.4 ms | 29481.5 ms | 5211.9 ms | 10586.7 ms |
| Dustin_humanize | Go | 27667.0 ms | 23871.2 ms | 3795.8 ms | 8212.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1981416.1 ms | 513684.5 ms | 8 |
| LLGoFullLTO | 1938865.7 ms | 1077937.5 ms | 8 |
| Go | 599339.2 ms | 173271.2 ms | 9 |

Dependency download details are in `download-timings.log`.
