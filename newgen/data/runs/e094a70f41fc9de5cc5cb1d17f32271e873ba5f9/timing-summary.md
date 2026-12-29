## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 389930.6 ms | 374260.1 ms | 15670.5 ms | 218769.2 ms |
| Etcdctl | LLGoNoLTO | 388306.2 ms | 373024.3 ms | 15281.9 ms | 100458.8 ms |
| XGo | LLGoFullLTO | 298808.8 ms | 286536.8 ms | 12272.0 ms | 167002.2 ms |
| XGo | LLGoNoLTO | 283913.4 ms | 272436.9 ms | 11476.5 ms | 76815.0 ms |
| K8s_workqueue | LLGoNoLTO | 234829.2 ms | 225429.1 ms | 9400.1 ms | 60701.0 ms |
| K8s_workqueue | LLGoFullLTO | 230603.2 ms | 221181.7 ms | 9421.5 ms | 127098.1 ms |
| Uber_zap | LLGoNoLTO | 207951.4 ms | 199327.0 ms | 8624.4 ms | 54050.8 ms |
| Uber_zap | LLGoFullLTO | 205669.8 ms | 196577.5 ms | 9092.3 ms | 114271.6 ms |
| Aws_restjson | LLGoNoLTO | 203643.0 ms | 194290.1 ms | 9352.9 ms | 52839.8 ms |
| Aws_restjson | LLGoFullLTO | 198157.1 ms | 188932.0 ms | 9225.1 ms | 105190.2 ms |
| Gorm_schema | LLGoNoLTO | 155583.1 ms | 149201.0 ms | 6382.1 ms | 41546.3 ms |
| Gorm_schema | LLGoFullLTO | 150613.6 ms | 144182.7 ms | 6431.0 ms | 84311.0 ms |
| IXGo | Go | 130541.6 ms | 108220.1 ms | 22321.5 ms | 35473.8 ms |
| Toml | LLGoNoLTO | 105503.3 ms | 100282.3 ms | 5221.1 ms | 27561.4 ms |
| Toml | LLGoFullLTO | 99796.5 ms | 94801.4 ms | 4995.0 ms | 53075.6 ms |
| Dustin_humanize | LLGoNoLTO | 74271.3 ms | 70207.0 ms | 4064.4 ms | 19540.0 ms |
| Dustin_humanize | LLGoFullLTO | 71433.4 ms | 67447.6 ms | 3985.8 ms | 36461.5 ms |
| Etcdctl | Go | 66803.5 ms | 56412.3 ms | 10391.2 ms | 19364.0 ms |
| XGo | Go | 60848.2 ms | 51470.3 ms | 9377.8 ms | 17559.3 ms |
| Aws_restjson | Go | 48097.2 ms | 40487.9 ms | 7609.3 ms | 15045.9 ms |
| K8s_workqueue | Go | 42514.8 ms | 35704.4 ms | 6810.4 ms | 13236.9 ms |
| Uber_zap | Go | 41728.7 ms | 35095.8 ms | 6632.9 ms | 13219.4 ms |
| Gorm_schema | Go | 27925.6 ms | 23581.3 ms | 4344.3 ms | 8619.2 ms |
| Toml | Go | 25904.7 ms | 21585.3 ms | 4319.4 ms | 8026.7 ms |
| Dustin_humanize | Go | 21914.6 ms | 18534.1 ms | 3380.6 ms | 6653.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1654001.0 ms | 433513.1 ms | 8 |
| LLGoFullLTO | 1645012.9 ms | 906179.4 ms | 8 |
| Go | 466278.8 ms | 137199.2 ms | 9 |

Dependency download details are in `download-timings.log`.
