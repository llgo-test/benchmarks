## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 506961.5 ms | 485106.1 ms | 21855.3 ms | 378988.0 ms |
| XGo | LLGoFullLTO | 394612.2 ms | 376483.3 ms | 18128.9 ms | 296888.4 ms |
| Aws_restjson | LLGoFullLTO | 366113.8 ms | 355404.7 ms | 10709.0 ms | 293813.3 ms |
| K8s_workqueue | LLGoFullLTO | 285383.2 ms | 272843.6 ms | 12539.5 ms | 216422.8 ms |
| Etcdctl | LLGoNoLTO | 259050.9 ms | 238050.6 ms | 21000.3 ms | 67907.9 ms |
| Uber_zap | LLGoFullLTO | 231845.1 ms | 221323.2 ms | 10521.9 ms | 172344.1 ms |
| XGo | LLGoNoLTO | 207049.4 ms | 188981.5 ms | 18067.8 ms | 54208.0 ms |
| Gorm_schema | LLGoFullLTO | 187344.9 ms | 178894.4 ms | 8450.5 ms | 142625.7 ms |
| Aws_restjson | LLGoNoLTO | 163556.9 ms | 151789.8 ms | 11767.2 ms | 44708.0 ms |
| K8s_workqueue | LLGoNoLTO | 150693.1 ms | 138484.0 ms | 12209.1 ms | 39397.2 ms |
| Uber_zap | LLGoNoLTO | 128548.8 ms | 117835.2 ms | 10713.6 ms | 34193.5 ms |
| Toml | LLGoFullLTO | 122231.7 ms | 116337.5 ms | 5894.2 ms | 90548.7 ms |
| IXGo | Go | 109433.6 ms | 95850.8 ms | 13582.8 ms | 29264.8 ms |
| Gorm_schema | LLGoNoLTO | 99510.1 ms | 90858.8 ms | 8651.3 ms | 26159.2 ms |
| Dustin_humanize | LLGoFullLTO | 73124.1 ms | 69076.0 ms | 4048.1 ms | 51447.1 ms |
| Toml | LLGoNoLTO | 68385.7 ms | 62017.0 ms | 6368.7 ms | 18035.2 ms |
| Etcdctl | Go | 55484.6 ms | 49149.8 ms | 6334.7 ms | 15938.6 ms |
| XGo | Go | 50475.6 ms | 44936.0 ms | 5539.6 ms | 14274.5 ms |
| Dustin_humanize | LLGoNoLTO | 45844.6 ms | 41355.5 ms | 4489.0 ms | 12198.6 ms |
| Aws_restjson | Go | 39318.7 ms | 34788.8 ms | 4529.9 ms | 11819.1 ms |
| Uber_zap | Go | 36062.4 ms | 31984.4 ms | 4078.0 ms | 11103.3 ms |
| K8s_workqueue | Go | 35689.5 ms | 31509.6 ms | 4179.9 ms | 10860.1 ms |
| Gorm_schema | Go | 24078.3 ms | 21384.0 ms | 2694.4 ms | 7277.2 ms |
| Toml | Go | 22145.2 ms | 19566.4 ms | 2578.8 ms | 6667.5 ms |
| Dustin_humanize | Go | 18247.3 ms | 16205.9 ms | 2041.4 ms | 5423.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2167616.3 ms | 1643078.2 ms | 8 |
| LLGoNoLTO | 1122639.6 ms | 296807.6 ms | 8 |
| Go | 390935.1 ms | 112628.6 ms | 9 |

Dependency download details are in `download-timings.log`.
