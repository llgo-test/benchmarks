## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 452796.4 ms | 429617.7 ms | 23178.7 ms | 118536.9 ms |
| Etcdctl | LLGoFullLTO | 412857.0 ms | 391667.9 ms | 21189.2 ms | 227602.7 ms |
| XGo | LLGoNoLTO | 331269.0 ms | 313537.0 ms | 17732.0 ms | 86330.8 ms |
| XGo | LLGoFullLTO | 310272.6 ms | 294044.2 ms | 16228.4 ms | 167650.7 ms |
| K8s_workqueue | LLGoFullLTO | 232064.8 ms | 219439.6 ms | 12625.2 ms | 126064.3 ms |
| K8s_workqueue | LLGoNoLTO | 231186.2 ms | 219089.0 ms | 12097.2 ms | 60527.1 ms |
| Aws_restjson | LLGoFullLTO | 215957.4 ms | 204346.5 ms | 11610.9 ms | 110477.2 ms |
| Aws_restjson | LLGoNoLTO | 213571.6 ms | 201861.3 ms | 11710.4 ms | 55575.7 ms |
| Uber_zap | LLGoNoLTO | 205612.5 ms | 194250.5 ms | 11362.1 ms | 53765.7 ms |
| Uber_zap | LLGoFullLTO | 190654.2 ms | 179841.9 ms | 10812.3 ms | 101583.3 ms |
| Gorm_schema | LLGoFullLTO | 167468.3 ms | 158608.9 ms | 8859.4 ms | 91892.2 ms |
| Gorm_schema | LLGoNoLTO | 160789.5 ms | 151820.8 ms | 8968.7 ms | 41876.3 ms |
| Toml | LLGoNoLTO | 116184.0 ms | 109500.8 ms | 6683.2 ms | 30327.9 ms |
| IXGo | Go | 107433.2 ms | 89976.8 ms | 17456.3 ms | 28996.1 ms |
| Toml | LLGoFullLTO | 105739.9 ms | 99345.1 ms | 6394.8 ms | 55769.4 ms |
| Dustin_humanize | LLGoNoLTO | 79594.6 ms | 74499.3 ms | 5095.3 ms | 20980.5 ms |
| Dustin_humanize | LLGoFullLTO | 65247.9 ms | 60616.7 ms | 4631.2 ms | 32388.2 ms |
| Etcdctl | Go | 52822.4 ms | 44697.9 ms | 8124.5 ms | 15270.9 ms |
| XGo | Go | 52478.1 ms | 44647.5 ms | 7830.6 ms | 15174.0 ms |
| Aws_restjson | Go | 37384.2 ms | 31549.4 ms | 5834.8 ms | 11457.9 ms |
| K8s_workqueue | Go | 34107.8 ms | 28765.0 ms | 5342.9 ms | 10573.1 ms |
| Uber_zap | Go | 32702.0 ms | 27665.4 ms | 5036.6 ms | 10212.1 ms |
| Gorm_schema | Go | 24925.6 ms | 21308.3 ms | 3617.3 ms | 7666.7 ms |
| Toml | Go | 21776.3 ms | 18374.9 ms | 3401.4 ms | 6761.5 ms |
| Dustin_humanize | Go | 18967.2 ms | 16265.0 ms | 2702.3 ms | 5726.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1791003.9 ms | 467920.9 ms | 8 |
| LLGoFullLTO | 1700262.2 ms | 913428.0 ms | 8 |
| Go | 382596.7 ms | 111839.0 ms | 9 |

Dependency download details are in `download-timings.log`.
