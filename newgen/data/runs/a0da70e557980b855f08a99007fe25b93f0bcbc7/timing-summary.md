## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 634603.3 ms | 598136.5 ms | 36466.8 ms | 452583.5 ms |
| XGo | LLGoFullLTO | 493166.1 ms | 463897.9 ms | 29268.1 ms | 353477.0 ms |
| Etcdctl | LLGoNoLTO | 405754.5 ms | 368260.4 ms | 37494.1 ms | 107075.2 ms |
| Aws_restjson | LLGoFullLTO | 396518.2 ms | 378570.8 ms | 17947.4 ms | 292431.8 ms |
| K8s_workqueue | LLGoFullLTO | 352919.9 ms | 332868.2 ms | 20051.7 ms | 255618.5 ms |
| XGo | LLGoNoLTO | 316348.2 ms | 286953.3 ms | 29394.9 ms | 83202.2 ms |
| Uber_zap | LLGoFullLTO | 293495.8 ms | 275673.4 ms | 17822.4 ms | 208454.6 ms |
| Aws_restjson | LLGoNoLTO | 245795.7 ms | 225541.0 ms | 20254.7 ms | 66039.6 ms |
| Gorm_schema | LLGoFullLTO | 236005.0 ms | 222277.4 ms | 13727.6 ms | 170575.9 ms |
| K8s_workqueue | LLGoNoLTO | 233009.2 ms | 211306.6 ms | 21702.6 ms | 61202.5 ms |
| Uber_zap | LLGoNoLTO | 195684.7 ms | 177082.5 ms | 18602.2 ms | 51961.4 ms |
| IXGo | Go | 176405.0 ms | 150143.9 ms | 26261.1 ms | 47227.6 ms |
| Gorm_schema | LLGoNoLTO | 154061.8 ms | 139596.2 ms | 14465.6 ms | 40686.8 ms |
| Toml | LLGoFullLTO | 153725.0 ms | 144049.8 ms | 9675.3 ms | 108155.4 ms |
| Toml | LLGoNoLTO | 104574.4 ms | 93850.7 ms | 10723.7 ms | 27664.3 ms |
| Dustin_humanize | LLGoFullLTO | 98150.0 ms | 90918.4 ms | 7231.6 ms | 65201.4 ms |
| Etcdctl | Go | 83922.8 ms | 72024.4 ms | 11898.4 ms | 23806.2 ms |
| XGo | Go | 76925.8 ms | 66218.7 ms | 10707.0 ms | 21898.4 ms |
| Dustin_humanize | LLGoNoLTO | 69857.8 ms | 62163.2 ms | 7694.6 ms | 18522.3 ms |
| Aws_restjson | Go | 58254.1 ms | 49914.5 ms | 8339.5 ms | 17464.4 ms |
| K8s_workqueue | Go | 53321.7 ms | 45680.5 ms | 7641.1 ms | 16254.0 ms |
| Uber_zap | Go | 53311.1 ms | 45670.8 ms | 7640.3 ms | 16560.6 ms |
| Gorm_schema | Go | 35379.9 ms | 30495.6 ms | 4884.4 ms | 10630.1 ms |
| Toml | Go | 33771.0 ms | 28841.0 ms | 4930.0 ms | 10278.3 ms |
| Dustin_humanize | Go | 27205.6 ms | 23353.0 ms | 3852.6 ms | 8108.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2658583.4 ms | 1906498.0 ms | 8 |
| LLGoNoLTO | 1725086.3 ms | 456354.4 ms | 8 |
| Go | 598496.9 ms | 172228.3 ms | 9 |

Dependency download details are in `download-timings.log`.
