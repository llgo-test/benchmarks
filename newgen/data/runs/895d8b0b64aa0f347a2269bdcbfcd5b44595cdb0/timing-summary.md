## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 637365.4 ms | 607882.5 ms | 29483.0 ms | 462458.4 ms |
| XGo | LLGoFullLTO | 491313.6 ms | 467896.4 ms | 23417.2 ms | 357417.8 ms |
| Aws_restjson | LLGoFullLTO | 450319.0 ms | 434892.9 ms | 15426.1 ms | 348225.1 ms |
| Etcdctl | LLGoNoLTO | 373793.2 ms | 344390.7 ms | 29402.5 ms | 98196.2 ms |
| K8s_workqueue | LLGoFullLTO | 364395.7 ms | 347049.4 ms | 17346.3 ms | 267225.7 ms |
| XGo | LLGoNoLTO | 296227.2 ms | 272414.4 ms | 23812.8 ms | 77684.8 ms |
| Uber_zap | LLGoFullLTO | 294535.6 ms | 280264.1 ms | 14271.4 ms | 212511.5 ms |
| Gorm_schema | LLGoFullLTO | 236668.1 ms | 225702.7 ms | 10965.4 ms | 174593.4 ms |
| Aws_restjson | LLGoNoLTO | 226240.6 ms | 210102.1 ms | 16138.5 ms | 61090.8 ms |
| K8s_workqueue | LLGoNoLTO | 215043.9 ms | 197524.2 ms | 17519.7 ms | 56474.4 ms |
| Uber_zap | LLGoNoLTO | 180748.1 ms | 165743.7 ms | 15004.3 ms | 47970.3 ms |
| IXGo | Go | 155452.8 ms | 135755.0 ms | 19697.7 ms | 41619.7 ms |
| Toml | LLGoFullLTO | 152904.5 ms | 144958.2 ms | 7946.3 ms | 108997.6 ms |
| Gorm_schema | LLGoNoLTO | 142160.8 ms | 130747.2 ms | 11413.6 ms | 37473.9 ms |
| Toml | LLGoNoLTO | 95122.8 ms | 86927.3 ms | 8195.5 ms | 25264.7 ms |
| Dustin_humanize | LLGoFullLTO | 92783.3 ms | 87261.8 ms | 5521.5 ms | 62967.3 ms |
| Etcdctl | Go | 79064.3 ms | 70023.4 ms | 9040.9 ms | 22377.7 ms |
| XGo | Go | 71149.3 ms | 62921.1 ms | 8228.3 ms | 20196.9 ms |
| Dustin_humanize | LLGoNoLTO | 63240.7 ms | 57365.4 ms | 5875.3 ms | 17026.7 ms |
| Aws_restjson | Go | 54924.0 ms | 48433.6 ms | 6490.4 ms | 16380.0 ms |
| Uber_zap | Go | 50431.7 ms | 44535.4 ms | 5896.3 ms | 15492.5 ms |
| K8s_workqueue | Go | 50296.7 ms | 44338.6 ms | 5958.1 ms | 15311.1 ms |
| Gorm_schema | Go | 34015.8 ms | 30176.6 ms | 3839.1 ms | 10256.3 ms |
| Toml | Go | 31599.5 ms | 27895.6 ms | 3703.9 ms | 9562.6 ms |
| Dustin_humanize | Go | 25915.1 ms | 23023.3 ms | 2891.8 ms | 7677.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2720285.2 ms | 1994396.7 ms | 8 |
| LLGoNoLTO | 1592577.2 ms | 421181.8 ms | 8 |
| Go | 552849.2 ms | 158874.4 ms | 9 |

Dependency download details are in `download-timings.log`.
