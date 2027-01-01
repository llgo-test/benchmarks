## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 336821.0 ms | 328280.4 ms | 8540.6 ms | 204876.9 ms |
| Etcdctl | LLGoNoLTO | 320456.6 ms | 311523.6 ms | 8933.0 ms | 82382.2 ms |
| XGo | LLGoFullLTO | 261131.7 ms | 253971.6 ms | 7160.1 ms | 150697.9 ms |
| XGo | LLGoNoLTO | 253750.2 ms | 246524.4 ms | 7225.9 ms | 65278.5 ms |
| K8s_workqueue | LLGoFullLTO | 191823.0 ms | 186714.9 ms | 5108.1 ms | 112830.0 ms |
| K8s_workqueue | LLGoNoLTO | 184287.6 ms | 178886.2 ms | 5401.4 ms | 47376.8 ms |
| Uber_zap | LLGoFullLTO | 174291.9 ms | 169121.8 ms | 5170.1 ms | 99021.3 ms |
| Aws_restjson | LLGoFullLTO | 167629.9 ms | 162297.3 ms | 5332.7 ms | 93740.5 ms |
| Aws_restjson | LLGoNoLTO | 163957.0 ms | 158717.0 ms | 5240.1 ms | 42191.5 ms |
| Uber_zap | LLGoNoLTO | 163926.9 ms | 159113.1 ms | 4813.8 ms | 41898.0 ms |
| Gorm_schema | LLGoFullLTO | 121622.0 ms | 118068.2 ms | 3553.8 ms | 71705.8 ms |
| Gorm_schema | LLGoNoLTO | 120626.2 ms | 117109.7 ms | 3516.4 ms | 30967.9 ms |
| IXGo | Go | 109212.1 ms | 95720.5 ms | 13491.6 ms | 29150.0 ms |
| Toml | LLGoFullLTO | 89002.2 ms | 86026.9 ms | 2975.3 ms | 49461.5 ms |
| Toml | LLGoNoLTO | 87382.1 ms | 84446.0 ms | 2936.1 ms | 22476.8 ms |
| Dustin_humanize | LLGoNoLTO | 59546.9 ms | 57206.0 ms | 2340.9 ms | 15390.0 ms |
| Etcdctl | Go | 56962.9 ms | 50532.2 ms | 6430.7 ms | 16215.0 ms |
| Dustin_humanize | LLGoFullLTO | 56190.8 ms | 53951.9 ms | 2238.9 ms | 29784.4 ms |
| XGo | Go | 49922.1 ms | 44391.3 ms | 5530.8 ms | 14132.6 ms |
| Aws_restjson | Go | 39479.6 ms | 34875.2 ms | 4604.4 ms | 11868.9 ms |
| Uber_zap | Go | 35988.3 ms | 31875.9 ms | 4112.4 ms | 11100.5 ms |
| K8s_workqueue | Go | 35253.9 ms | 31233.0 ms | 4020.9 ms | 10670.9 ms |
| Gorm_schema | Go | 24254.6 ms | 21595.4 ms | 2659.2 ms | 7297.6 ms |
| Toml | Go | 23109.6 ms | 20293.3 ms | 2816.3 ms | 7045.7 ms |
| Dustin_humanize | Go | 18102.4 ms | 16034.2 ms | 2068.2 ms | 5333.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1398512.6 ms | 812118.4 ms | 8 |
| LLGoNoLTO | 1353933.6 ms | 347961.8 ms | 8 |
| Go | 392285.6 ms | 112814.8 ms | 9 |

Dependency download details are in `download-timings.log`.
