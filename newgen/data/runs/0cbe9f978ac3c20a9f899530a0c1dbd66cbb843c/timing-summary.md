## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 479715.0 ms | 458309.8 ms | 21405.1 ms | 354431.5 ms |
| XGo | LLGoFullLTO | 377058.8 ms | 358971.8 ms | 18087.0 ms | 277903.4 ms |
| Aws_restjson | LLGoFullLTO | 351950.3 ms | 340891.5 ms | 11058.8 ms | 280033.1 ms |
| K8s_workqueue | LLGoFullLTO | 267707.2 ms | 255908.0 ms | 11799.2 ms | 200470.2 ms |
| Etcdctl | LLGoNoLTO | 260118.7 ms | 239361.7 ms | 20757.0 ms | 68362.8 ms |
| Uber_zap | LLGoFullLTO | 223484.0 ms | 212654.7 ms | 10829.3 ms | 163836.3 ms |
| XGo | LLGoNoLTO | 204667.8 ms | 187387.6 ms | 17280.2 ms | 53717.5 ms |
| Gorm_schema | LLGoFullLTO | 179999.7 ms | 171835.0 ms | 8164.8 ms | 135050.1 ms |
| Aws_restjson | LLGoNoLTO | 159652.6 ms | 147842.5 ms | 11810.1 ms | 43728.9 ms |
| K8s_workqueue | LLGoNoLTO | 154872.2 ms | 141893.1 ms | 12979.1 ms | 40650.5 ms |
| Uber_zap | LLGoNoLTO | 126694.5 ms | 115637.4 ms | 11057.1 ms | 33548.6 ms |
| Toml | LLGoFullLTO | 115393.0 ms | 109558.4 ms | 5834.6 ms | 83834.6 ms |
| IXGo | Go | 106721.2 ms | 93859.4 ms | 12861.8 ms | 28490.8 ms |
| Gorm_schema | LLGoNoLTO | 99394.4 ms | 91025.8 ms | 8368.7 ms | 26212.3 ms |
| Dustin_humanize | LLGoFullLTO | 67796.9 ms | 63895.9 ms | 3901.0 ms | 47064.1 ms |
| Toml | LLGoNoLTO | 67522.0 ms | 61357.9 ms | 6164.0 ms | 17828.8 ms |
| Etcdctl | Go | 54142.4 ms | 48122.1 ms | 6020.3 ms | 15297.9 ms |
| XGo | Go | 50104.6 ms | 44567.1 ms | 5537.5 ms | 14252.1 ms |
| Dustin_humanize | LLGoNoLTO | 44928.6 ms | 40739.8 ms | 4188.8 ms | 12446.4 ms |
| Aws_restjson | Go | 38844.1 ms | 34432.2 ms | 4411.9 ms | 11580.5 ms |
| Uber_zap | Go | 36014.7 ms | 31837.9 ms | 4176.7 ms | 11109.0 ms |
| K8s_workqueue | Go | 35302.5 ms | 31292.0 ms | 4010.5 ms | 10678.2 ms |
| Gorm_schema | Go | 24011.0 ms | 21304.8 ms | 2706.3 ms | 7249.2 ms |
| Toml | Go | 22466.1 ms | 19864.8 ms | 2601.3 ms | 6834.0 ms |
| Dustin_humanize | Go | 18338.8 ms | 16251.8 ms | 2087.0 ms | 5367.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2063104.9 ms | 1542623.2 ms | 8 |
| LLGoNoLTO | 1117850.8 ms | 296495.9 ms | 8 |
| Go | 385945.4 ms | 110859.1 ms | 9 |

Dependency download details are in `download-timings.log`.
