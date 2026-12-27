## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 506690.7 ms | 482301.6 ms | 24389.1 ms | 369728.4 ms |
| XGo | LLGoFullLTO | 402285.3 ms | 382172.3 ms | 20113.0 ms | 296554.4 ms |
| Aws_restjson | LLGoFullLTO | 365932.9 ms | 353454.9 ms | 12478.0 ms | 289374.5 ms |
| K8s_workqueue | LLGoFullLTO | 284253.9 ms | 269996.2 ms | 14257.7 ms | 210479.9 ms |
| Etcdctl | LLGoNoLTO | 279144.0 ms | 254701.4 ms | 24442.7 ms | 73578.4 ms |
| Uber_zap | LLGoFullLTO | 231876.9 ms | 219806.0 ms | 12070.9 ms | 168255.4 ms |
| XGo | LLGoNoLTO | 216660.4 ms | 196380.0 ms | 20280.4 ms | 57141.3 ms |
| Gorm_schema | LLGoFullLTO | 184772.4 ms | 175587.4 ms | 9185.0 ms | 137954.7 ms |
| Aws_restjson | LLGoNoLTO | 167630.4 ms | 154501.4 ms | 13129.0 ms | 45740.2 ms |
| K8s_workqueue | LLGoNoLTO | 154987.5 ms | 140792.1 ms | 14195.4 ms | 40698.5 ms |
| Uber_zap | LLGoNoLTO | 130148.9 ms | 118064.7 ms | 12084.1 ms | 34827.7 ms |
| Toml | LLGoFullLTO | 115593.5 ms | 109091.9 ms | 6501.6 ms | 83408.1 ms |
| IXGo | Go | 115144.4 ms | 99039.5 ms | 16104.9 ms | 30927.2 ms |
| Gorm_schema | LLGoNoLTO | 103975.9 ms | 94414.6 ms | 9561.4 ms | 27478.2 ms |
| Dustin_humanize | LLGoFullLTO | 73715.0 ms | 68978.0 ms | 4736.9 ms | 50074.2 ms |
| Toml | LLGoNoLTO | 72097.6 ms | 65236.8 ms | 6860.8 ms | 19242.2 ms |
| Etcdctl | Go | 59381.4 ms | 51705.7 ms | 7675.7 ms | 16902.7 ms |
| XGo | Go | 53552.9 ms | 46768.6 ms | 6784.3 ms | 15312.2 ms |
| Dustin_humanize | LLGoNoLTO | 49543.1 ms | 44426.2 ms | 5116.9 ms | 13374.9 ms |
| Aws_restjson | Go | 41696.4 ms | 36165.3 ms | 5531.1 ms | 12637.1 ms |
| Uber_zap | Go | 36765.6 ms | 32058.8 ms | 4706.8 ms | 11458.8 ms |
| K8s_workqueue | Go | 35925.6 ms | 31261.1 ms | 4664.5 ms | 10993.6 ms |
| Gorm_schema | Go | 24392.6 ms | 21262.1 ms | 3130.5 ms | 7458.4 ms |
| Toml | Go | 22894.4 ms | 19876.0 ms | 3018.5 ms | 6996.0 ms |
| Dustin_humanize | Go | 19681.5 ms | 17190.8 ms | 2490.7 ms | 5985.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2165120.6 ms | 1605829.7 ms | 8 |
| LLGoNoLTO | 1174187.9 ms | 312081.4 ms | 8 |
| Go | 409434.8 ms | 118671.2 ms | 9 |

Dependency download details are in `download-timings.log`.
