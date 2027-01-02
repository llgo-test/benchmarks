## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 267614.8 ms | 257869.5 ms | 9745.3 ms | 161476.9 ms |
| Etcdctl | LLGoNoLTO | 256298.1 ms | 244546.5 ms | 11751.6 ms | 66541.6 ms |
| XGo | LLGoFullLTO | 194415.8 ms | 186694.0 ms | 7721.8 ms | 111682.1 ms |
| XGo | LLGoNoLTO | 191773.0 ms | 182594.4 ms | 9178.6 ms | 49590.8 ms |
| K8s_workqueue | LLGoFullLTO | 145113.0 ms | 139244.7 ms | 5868.3 ms | 83935.5 ms |
| K8s_workqueue | LLGoNoLTO | 141053.0 ms | 134093.5 ms | 6959.5 ms | 36329.9 ms |
| Aws_restjson | LLGoNoLTO | 130147.7 ms | 123110.4 ms | 7037.3 ms | 33673.9 ms |
| Aws_restjson | LLGoFullLTO | 129573.8 ms | 123644.8 ms | 5929.0 ms | 72496.2 ms |
| Uber_zap | LLGoNoLTO | 122224.1 ms | 115768.8 ms | 6455.3 ms | 31573.4 ms |
| Uber_zap | LLGoFullLTO | 121300.6 ms | 115913.8 ms | 5386.8 ms | 68118.0 ms |
| IXGo | Go | 104149.4 ms | 86989.5 ms | 17159.8 ms | 28476.5 ms |
| Gorm_schema | LLGoFullLTO | 99659.8 ms | 95402.9 ms | 4256.9 ms | 58604.7 ms |
| Gorm_schema | LLGoNoLTO | 98134.1 ms | 92991.4 ms | 5142.7 ms | 25351.9 ms |
| Toml | LLGoNoLTO | 71118.9 ms | 67050.6 ms | 4068.3 ms | 18416.6 ms |
| Toml | LLGoFullLTO | 69432.1 ms | 66024.4 ms | 3407.7 ms | 38441.2 ms |
| Etcdctl | Go | 54101.8 ms | 45747.4 ms | 8354.4 ms | 15699.4 ms |
| Dustin_humanize | LLGoNoLTO | 49817.5 ms | 46529.9 ms | 3287.7 ms | 12988.8 ms |
| XGo | Go | 49505.7 ms | 42024.3 ms | 7481.4 ms | 14326.0 ms |
| Dustin_humanize | LLGoFullLTO | 47017.3 ms | 44194.2 ms | 2823.1 ms | 24752.8 ms |
| Aws_restjson | Go | 36565.6 ms | 30777.1 ms | 5788.5 ms | 11181.9 ms |
| Uber_zap | Go | 34034.6 ms | 28847.9 ms | 5186.7 ms | 10652.1 ms |
| K8s_workqueue | Go | 33926.2 ms | 28583.6 ms | 5342.6 ms | 10441.3 ms |
| Gorm_schema | Go | 23002.9 ms | 19633.1 ms | 3369.8 ms | 7044.3 ms |
| Toml | Go | 21615.5 ms | 18029.0 ms | 3586.5 ms | 6627.7 ms |
| Dustin_humanize | Go | 16933.8 ms | 14411.9 ms | 2521.8 ms | 5174.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1074127.1 ms | 619507.5 ms | 8 |
| LLGoNoLTO | 1060566.5 ms | 274467.0 ms | 8 |
| Go | 373835.4 ms | 109623.7 ms | 9 |

Dependency download details are in `download-timings.log`.
