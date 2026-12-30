## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 458582.4 ms | 444389.6 ms | 14192.8 ms | 118864.0 ms |
| Etcdctl | LLGoFullLTO | 457493.7 ms | 442761.0 ms | 14732.8 ms | 263402.8 ms |
| XGo | LLGoNoLTO | 377742.0 ms | 366531.5 ms | 11210.5 ms | 97784.0 ms |
| XGo | LLGoFullLTO | 364212.8 ms | 352379.8 ms | 11832.9 ms | 200001.8 ms |
| K8s_workqueue | LLGoFullLTO | 264508.5 ms | 255848.1 ms | 8660.4 ms | 148009.2 ms |
| K8s_workqueue | LLGoNoLTO | 263612.8 ms | 254785.2 ms | 8827.6 ms | 68105.0 ms |
| Uber_zap | LLGoNoLTO | 242781.2 ms | 234683.3 ms | 8097.9 ms | 62998.2 ms |
| Aws_restjson | LLGoNoLTO | 240148.1 ms | 231498.7 ms | 8649.4 ms | 62220.5 ms |
| Uber_zap | LLGoFullLTO | 233267.9 ms | 225172.2 ms | 8095.8 ms | 126566.1 ms |
| Aws_restjson | LLGoFullLTO | 233058.1 ms | 224509.7 ms | 8548.4 ms | 124444.1 ms |
| IXGo | Go | 175798.3 ms | 149361.7 ms | 26436.6 ms | 47024.0 ms |
| Gorm_schema | LLGoFullLTO | 175483.9 ms | 169080.0 ms | 6403.8 ms | 99051.8 ms |
| Gorm_schema | LLGoNoLTO | 173559.8 ms | 167657.3 ms | 5902.4 ms | 44959.4 ms |
| Toml | LLGoNoLTO | 127768.8 ms | 122917.7 ms | 4851.1 ms | 33270.8 ms |
| Toml | LLGoFullLTO | 119939.4 ms | 115092.3 ms | 4847.1 ms | 64188.8 ms |
| Dustin_humanize | LLGoNoLTO | 92067.1 ms | 88129.6 ms | 3937.4 ms | 24195.5 ms |
| Etcdctl | Go | 84036.7 ms | 72090.9 ms | 11945.7 ms | 23721.0 ms |
| Dustin_humanize | LLGoFullLTO | 80349.0 ms | 76614.4 ms | 3734.6 ms | 41120.0 ms |
| XGo | Go | 77131.6 ms | 66503.1 ms | 10628.6 ms | 22340.0 ms |
| Aws_restjson | Go | 59157.6 ms | 50686.9 ms | 8470.7 ms | 17817.5 ms |
| K8s_workqueue | Go | 55691.1 ms | 47645.3 ms | 8045.8 ms | 17100.6 ms |
| Uber_zap | Go | 54076.6 ms | 46533.4 ms | 7543.1 ms | 16779.3 ms |
| Gorm_schema | Go | 36133.7 ms | 31282.8 ms | 4850.8 ms | 10849.8 ms |
| Toml | Go | 33724.3 ms | 28759.1 ms | 4965.2 ms | 10227.3 ms |
| Dustin_humanize | Go | 27804.5 ms | 23851.4 ms | 3953.0 ms | 8282.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1976262.3 ms | 512397.5 ms | 8 |
| LLGoFullLTO | 1928313.4 ms | 1066784.6 ms | 8 |
| Go | 603554.3 ms | 174141.4 ms | 9 |

Dependency download details are in `download-timings.log`.
