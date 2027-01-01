## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 372422.1 ms | 359646.0 ms | 12776.0 ms | 213841.1 ms |
| Etcdctl | LLGoNoLTO | 351387.3 ms | 339468.9 ms | 11918.4 ms | 90482.5 ms |
| XGo | LLGoNoLTO | 291663.5 ms | 281542.6 ms | 10120.9 ms | 75547.7 ms |
| XGo | LLGoFullLTO | 287277.7 ms | 277096.4 ms | 10181.3 ms | 161991.2 ms |
| K8s_workqueue | LLGoNoLTO | 207085.1 ms | 199638.3 ms | 7446.8 ms | 53086.8 ms |
| K8s_workqueue | LLGoFullLTO | 205236.7 ms | 197805.4 ms | 7431.3 ms | 116723.4 ms |
| Aws_restjson | LLGoNoLTO | 198285.2 ms | 190458.1 ms | 7827.1 ms | 51027.5 ms |
| Uber_zap | LLGoFullLTO | 188867.3 ms | 181746.5 ms | 7120.8 ms | 102986.4 ms |
| Aws_restjson | LLGoFullLTO | 187984.6 ms | 180504.2 ms | 7480.5 ms | 101993.8 ms |
| Uber_zap | LLGoNoLTO | 186758.0 ms | 179781.0 ms | 6976.9 ms | 47811.3 ms |
| Gorm_schema | LLGoFullLTO | 132063.1 ms | 126736.4 ms | 5326.7 ms | 75202.7 ms |
| Gorm_schema | LLGoNoLTO | 130803.1 ms | 125745.4 ms | 5057.6 ms | 33562.7 ms |
| IXGo | Go | 128938.9 ms | 106996.2 ms | 21942.6 ms | 34851.5 ms |
| Toml | LLGoFullLTO | 99315.1 ms | 94918.8 ms | 4396.3 ms | 53912.2 ms |
| Toml | LLGoNoLTO | 96547.4 ms | 92285.6 ms | 4261.9 ms | 24893.9 ms |
| Dustin_humanize | LLGoNoLTO | 65576.5 ms | 62225.6 ms | 3350.9 ms | 16904.9 ms |
| Etcdctl | Go | 64895.3 ms | 54595.1 ms | 10300.2 ms | 18607.8 ms |
| Dustin_humanize | LLGoFullLTO | 62214.9 ms | 58879.5 ms | 3335.4 ms | 31684.7 ms |
| XGo | Go | 60552.7 ms | 51281.4 ms | 9271.2 ms | 17684.5 ms |
| Aws_restjson | Go | 44775.2 ms | 37676.4 ms | 7098.8 ms | 13570.1 ms |
| Uber_zap | Go | 42969.1 ms | 36143.4 ms | 6825.7 ms | 13792.0 ms |
| K8s_workqueue | Go | 41225.0 ms | 34637.0 ms | 6588.0 ms | 12727.2 ms |
| Gorm_schema | Go | 28763.3 ms | 24408.4 ms | 4354.9 ms | 8839.5 ms |
| Toml | Go | 26062.9 ms | 21720.3 ms | 4342.6 ms | 8018.4 ms |
| Dustin_humanize | Go | 21360.6 ms | 18114.4 ms | 3246.3 ms | 6463.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1535381.5 ms | 858335.5 ms | 8 |
| LLGoNoLTO | 1528106.2 ms | 393317.3 ms | 8 |
| Go | 459543.0 ms | 134554.1 ms | 9 |

Dependency download details are in `download-timings.log`.
