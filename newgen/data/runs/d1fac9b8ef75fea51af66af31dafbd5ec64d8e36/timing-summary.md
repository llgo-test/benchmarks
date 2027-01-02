## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 296397.3 ms | 285648.1 ms | 10749.3 ms | 177712.6 ms |
| Etcdctl | LLGoNoLTO | 270818.5 ms | 258379.6 ms | 12438.9 ms | 70651.9 ms |
| XGo | LLGoFullLTO | 211539.6 ms | 203522.8 ms | 8016.7 ms | 121250.7 ms |
| XGo | LLGoNoLTO | 202101.7 ms | 192546.3 ms | 9555.4 ms | 52358.5 ms |
| K8s_workqueue | LLGoFullLTO | 150378.3 ms | 144231.9 ms | 6146.4 ms | 86777.0 ms |
| K8s_workqueue | LLGoNoLTO | 147671.4 ms | 140454.1 ms | 7217.3 ms | 38098.5 ms |
| Aws_restjson | LLGoFullLTO | 145269.2 ms | 138860.1 ms | 6409.1 ms | 81573.6 ms |
| Aws_restjson | LLGoNoLTO | 137103.8 ms | 129772.5 ms | 7331.3 ms | 35437.2 ms |
| Uber_zap | LLGoNoLTO | 129221.8 ms | 122604.5 ms | 6617.3 ms | 33358.7 ms |
| Uber_zap | LLGoFullLTO | 122934.7 ms | 117504.6 ms | 5430.1 ms | 68557.9 ms |
| IXGo | Go | 110110.4 ms | 91745.4 ms | 18365.0 ms | 29799.3 ms |
| Gorm_schema | LLGoNoLTO | 103577.2 ms | 98199.8 ms | 5377.3 ms | 26861.0 ms |
| Gorm_schema | LLGoFullLTO | 102142.7 ms | 97892.0 ms | 4250.6 ms | 59852.3 ms |
| Toml | LLGoNoLTO | 76919.8 ms | 72780.9 ms | 4139.0 ms | 19924.0 ms |
| Toml | LLGoFullLTO | 74685.7 ms | 70820.7 ms | 3865.0 ms | 41915.1 ms |
| Etcdctl | Go | 53723.4 ms | 45529.1 ms | 8194.2 ms | 15420.9 ms |
| Dustin_humanize | LLGoNoLTO | 52349.5 ms | 49098.1 ms | 3251.4 ms | 13649.4 ms |
| XGo | Go | 50736.0 ms | 43161.7 ms | 7574.3 ms | 14706.5 ms |
| Dustin_humanize | LLGoFullLTO | 49903.9 ms | 47067.1 ms | 2836.8 ms | 26524.3 ms |
| Aws_restjson | Go | 39390.2 ms | 33301.5 ms | 6088.7 ms | 11982.6 ms |
| Uber_zap | Go | 36860.8 ms | 31247.7 ms | 5613.0 ms | 11620.7 ms |
| K8s_workqueue | Go | 35191.0 ms | 29640.0 ms | 5550.9 ms | 10901.9 ms |
| Gorm_schema | Go | 24624.4 ms | 20977.4 ms | 3647.0 ms | 7582.9 ms |
| Toml | Go | 23182.6 ms | 19424.6 ms | 3758.0 ms | 7219.9 ms |
| Dustin_humanize | Go | 18421.5 ms | 15742.1 ms | 2679.5 ms | 5585.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1153251.5 ms | 664163.5 ms | 8 |
| LLGoNoLTO | 1119763.7 ms | 290339.2 ms | 8 |
| Go | 392240.2 ms | 114820.3 ms | 9 |

Dependency download details are in `download-timings.log`.
