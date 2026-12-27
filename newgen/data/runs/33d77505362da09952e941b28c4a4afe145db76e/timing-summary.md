## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 510278.2 ms | 479974.3 ms | 30303.9 ms | 369253.6 ms |
| XGo | LLGoFullLTO | 402694.2 ms | 377742.5 ms | 24951.7 ms | 291260.6 ms |
| Aws_restjson | LLGoFullLTO | 337372.3 ms | 322247.8 ms | 15124.5 ms | 255268.8 ms |
| Etcdctl | LLGoNoLTO | 306188.3 ms | 275748.1 ms | 30440.3 ms | 81169.2 ms |
| K8s_workqueue | LLGoFullLTO | 286787.0 ms | 269620.1 ms | 17166.8 ms | 211010.5 ms |
| XGo | LLGoNoLTO | 244130.9 ms | 217867.9 ms | 26263.0 ms | 64903.9 ms |
| Uber_zap | LLGoFullLTO | 236289.3 ms | 221985.8 ms | 14303.5 ms | 170002.0 ms |
| Aws_restjson | LLGoNoLTO | 188372.9 ms | 171325.8 ms | 17047.0 ms | 51392.7 ms |
| Gorm_schema | LLGoFullLTO | 187258.1 ms | 175518.5 ms | 11739.5 ms | 137377.5 ms |
| K8s_workqueue | LLGoNoLTO | 173443.6 ms | 155319.3 ms | 18124.3 ms | 45961.3 ms |
| Uber_zap | LLGoNoLTO | 150663.7 ms | 134522.1 ms | 16141.6 ms | 40552.3 ms |
| IXGo | Go | 128450.6 ms | 106577.2 ms | 21873.4 ms | 35098.6 ms |
| Toml | LLGoFullLTO | 121809.1 ms | 113700.0 ms | 8109.1 ms | 87043.7 ms |
| Gorm_schema | LLGoNoLTO | 116067.0 ms | 103157.7 ms | 12909.3 ms | 30796.4 ms |
| Toml | LLGoNoLTO | 79870.5 ms | 70857.2 ms | 9013.3 ms | 21224.3 ms |
| Dustin_humanize | LLGoFullLTO | 74611.4 ms | 68538.6 ms | 6072.8 ms | 50342.5 ms |
| Etcdctl | Go | 63699.6 ms | 53581.4 ms | 10118.2 ms | 18169.8 ms |
| XGo | Go | 58373.7 ms | 49323.8 ms | 9049.9 ms | 16748.2 ms |
| Dustin_humanize | LLGoNoLTO | 52808.9 ms | 46523.5 ms | 6285.5 ms | 14568.4 ms |
| Aws_restjson | Go | 45227.0 ms | 37703.4 ms | 7523.7 ms | 13780.4 ms |
| Uber_zap | Go | 41083.1 ms | 34423.8 ms | 6659.2 ms | 12884.2 ms |
| K8s_workqueue | Go | 40776.4 ms | 34131.3 ms | 6645.1 ms | 12934.7 ms |
| Gorm_schema | Go | 27793.9 ms | 23273.6 ms | 4520.3 ms | 8468.5 ms |
| Toml | Go | 25879.6 ms | 21589.2 ms | 4290.3 ms | 7910.2 ms |
| Dustin_humanize | Go | 21135.3 ms | 17823.4 ms | 3311.9 ms | 6417.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2157099.5 ms | 1571559.1 ms | 8 |
| LLGoNoLTO | 1311545.9 ms | 350568.5 ms | 8 |
| Go | 452419.2 ms | 132412.1 ms | 9 |

Dependency download details are in `download-timings.log`.
