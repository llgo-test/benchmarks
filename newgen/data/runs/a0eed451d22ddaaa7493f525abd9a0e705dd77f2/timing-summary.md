## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 317372.3 ms | 309256.0 ms | 8116.3 ms | 196685.3 ms |
| Etcdctl | LLGoNoLTO | 296306.5 ms | 285714.6 ms | 10591.9 ms | 76218.9 ms |
| XGo | LLGoFullLTO | 230323.1 ms | 223729.6 ms | 6593.5 ms | 134777.3 ms |
| XGo | LLGoNoLTO | 218836.9 ms | 210854.4 ms | 7982.5 ms | 56362.2 ms |
| K8s_workqueue | LLGoFullLTO | 169113.5 ms | 164337.3 ms | 4776.2 ms | 100856.4 ms |
| K8s_workqueue | LLGoNoLTO | 164106.9 ms | 157860.0 ms | 6246.9 ms | 42154.1 ms |
| Aws_restjson | LLGoFullLTO | 155765.4 ms | 150744.1 ms | 5021.3 ms | 89643.8 ms |
| Aws_restjson | LLGoNoLTO | 150119.4 ms | 143958.8 ms | 6160.6 ms | 38718.0 ms |
| Uber_zap | LLGoFullLTO | 139769.1 ms | 135556.9 ms | 4212.1 ms | 80664.7 ms |
| Uber_zap | LLGoNoLTO | 139659.4 ms | 134284.3 ms | 5375.1 ms | 35891.7 ms |
| Gorm_schema | LLGoFullLTO | 112436.5 ms | 109128.1 ms | 3308.4 ms | 68465.7 ms |
| IXGo | Go | 112351.3 ms | 98158.0 ms | 14193.3 ms | 30147.8 ms |
| Gorm_schema | LLGoNoLTO | 109059.8 ms | 104907.9 ms | 4151.9 ms | 28031.0 ms |
| Toml | LLGoNoLTO | 80826.3 ms | 77437.0 ms | 3389.3 ms | 20823.0 ms |
| Toml | LLGoFullLTO | 79125.8 ms | 76380.8 ms | 2745.0 ms | 45279.6 ms |
| Etcdctl | Go | 56559.4 ms | 49977.1 ms | 6582.4 ms | 16069.9 ms |
| Dustin_humanize | LLGoFullLTO | 54706.8 ms | 52394.5 ms | 2312.3 ms | 29893.4 ms |
| Dustin_humanize | LLGoNoLTO | 54192.3 ms | 51633.6 ms | 2558.7 ms | 13989.5 ms |
| XGo | Go | 49996.2 ms | 44478.3 ms | 5517.9 ms | 14051.5 ms |
| Aws_restjson | Go | 38990.9 ms | 34516.5 ms | 4474.4 ms | 11920.3 ms |
| K8s_workqueue | Go | 36561.2 ms | 32235.4 ms | 4325.8 ms | 11174.8 ms |
| Uber_zap | Go | 35672.5 ms | 31566.6 ms | 4106.0 ms | 11035.7 ms |
| Gorm_schema | Go | 24089.1 ms | 21464.0 ms | 2625.0 ms | 7252.3 ms |
| Toml | Go | 22105.6 ms | 19561.6 ms | 2544.0 ms | 6688.4 ms |
| Dustin_humanize | Go | 19075.1 ms | 16948.2 ms | 2126.9 ms | 5673.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1258612.4 ms | 746266.2 ms | 8 |
| LLGoNoLTO | 1213107.4 ms | 312188.3 ms | 8 |
| Go | 395401.3 ms | 114014.5 ms | 9 |

Dependency download details are in `download-timings.log`.
