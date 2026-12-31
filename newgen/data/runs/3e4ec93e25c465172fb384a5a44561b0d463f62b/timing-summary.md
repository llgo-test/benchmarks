## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 331283.0 ms | 322578.0 ms | 8705.0 ms | 202736.3 ms |
| Etcdctl | LLGoNoLTO | 301035.3 ms | 293031.8 ms | 8003.5 ms | 77872.3 ms |
| XGo | LLGoFullLTO | 251161.6 ms | 244661.4 ms | 6500.2 ms | 146277.8 ms |
| XGo | LLGoNoLTO | 243793.4 ms | 237214.6 ms | 6578.8 ms | 62961.0 ms |
| K8s_workqueue | LLGoFullLTO | 189765.3 ms | 184620.8 ms | 5144.5 ms | 113200.5 ms |
| K8s_workqueue | LLGoNoLTO | 172882.1 ms | 168208.5 ms | 4673.5 ms | 44599.0 ms |
| Aws_restjson | LLGoFullLTO | 164573.9 ms | 159567.0 ms | 5006.9 ms | 93018.5 ms |
| Aws_restjson | LLGoNoLTO | 162653.1 ms | 157570.5 ms | 5082.7 ms | 42206.3 ms |
| Uber_zap | LLGoFullLTO | 161159.8 ms | 156820.4 ms | 4339.4 ms | 92505.7 ms |
| Uber_zap | LLGoNoLTO | 158677.4 ms | 154053.2 ms | 4624.2 ms | 41069.9 ms |
| Gorm_schema | LLGoFullLTO | 116182.6 ms | 112846.1 ms | 3336.5 ms | 69153.6 ms |
| Gorm_schema | LLGoNoLTO | 114620.1 ms | 111179.5 ms | 3440.5 ms | 29653.1 ms |
| IXGo | Go | 107742.4 ms | 94770.1 ms | 12972.3 ms | 28817.3 ms |
| Toml | LLGoNoLTO | 84903.2 ms | 82167.9 ms | 2735.3 ms | 22126.2 ms |
| Toml | LLGoFullLTO | 81924.8 ms | 79206.3 ms | 2718.5 ms | 46045.7 ms |
| Dustin_humanize | LLGoNoLTO | 55991.5 ms | 53914.6 ms | 2076.9 ms | 14721.5 ms |
| Dustin_humanize | LLGoFullLTO | 55002.6 ms | 53004.3 ms | 1998.3 ms | 29516.0 ms |
| Etcdctl | Go | 54114.2 ms | 48125.2 ms | 5988.9 ms | 15231.2 ms |
| XGo | Go | 51170.5 ms | 45370.3 ms | 5800.2 ms | 14533.0 ms |
| Aws_restjson | Go | 37697.8 ms | 33431.6 ms | 4266.2 ms | 11230.0 ms |
| K8s_workqueue | Go | 34506.6 ms | 30601.8 ms | 3904.8 ms | 10469.1 ms |
| Uber_zap | Go | 34189.5 ms | 30527.1 ms | 3662.4 ms | 10514.5 ms |
| Gorm_schema | Go | 23442.4 ms | 20872.7 ms | 2569.7 ms | 7016.5 ms |
| Toml | Go | 21686.6 ms | 19185.4 ms | 2501.2 ms | 6573.3 ms |
| Dustin_humanize | Go | 17728.5 ms | 15844.6 ms | 1884.0 ms | 5201.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1351053.6 ms | 792454.3 ms | 8 |
| LLGoNoLTO | 1294556.0 ms | 335209.3 ms | 8 |
| Go | 382278.4 ms | 109586.3 ms | 9 |

Dependency download details are in `download-timings.log`.
