## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 404594.2 ms | 394333.4 ms | 10260.8 ms | 245557.7 ms |
| Etcdctl | LLGoNoLTO | 388443.8 ms | 378190.9 ms | 10253.0 ms | 100367.8 ms |
| XGo | LLGoFullLTO | 294952.0 ms | 286736.0 ms | 8216.0 ms | 170837.0 ms |
| XGo | LLGoNoLTO | 290355.4 ms | 282054.6 ms | 8300.7 ms | 74543.9 ms |
| K8s_workqueue | LLGoFullLTO | 220215.6 ms | 213894.7 ms | 6320.9 ms | 128450.4 ms |
| K8s_workqueue | LLGoNoLTO | 210624.4 ms | 204422.3 ms | 6202.1 ms | 53964.9 ms |
| Aws_restjson | LLGoFullLTO | 198544.7 ms | 192289.7 ms | 6255.0 ms | 112211.0 ms |
| Aws_restjson | LLGoNoLTO | 197210.4 ms | 190851.7 ms | 6358.6 ms | 50729.5 ms |
| Uber_zap | LLGoFullLTO | 179804.0 ms | 174329.3 ms | 5474.6 ms | 101963.3 ms |
| Uber_zap | LLGoNoLTO | 177573.4 ms | 171853.4 ms | 5720.0 ms | 45571.8 ms |
| IXGo | Go | 151622.8 ms | 132694.5 ms | 18928.3 ms | 40454.5 ms |
| Gorm_schema | LLGoFullLTO | 148303.5 ms | 143907.9 ms | 4395.6 ms | 88447.9 ms |
| Gorm_schema | LLGoNoLTO | 144153.3 ms | 139910.8 ms | 4242.5 ms | 37081.5 ms |
| Toml | LLGoFullLTO | 103916.4 ms | 100323.1 ms | 3593.3 ms | 58418.6 ms |
| Toml | LLGoNoLTO | 103651.2 ms | 100006.9 ms | 3644.4 ms | 26838.4 ms |
| Etcdctl | Go | 75924.5 ms | 67050.4 ms | 8874.1 ms | 21300.4 ms |
| Dustin_humanize | LLGoNoLTO | 73327.0 ms | 70424.2 ms | 2902.8 ms | 18918.6 ms |
| XGo | Go | 68600.4 ms | 60814.8 ms | 7785.6 ms | 19305.4 ms |
| Dustin_humanize | LLGoFullLTO | 67827.3 ms | 65099.8 ms | 2727.4 ms | 36607.3 ms |
| Aws_restjson | Go | 53100.1 ms | 46716.3 ms | 6383.9 ms | 15820.3 ms |
| K8s_workqueue | Go | 48036.2 ms | 42505.7 ms | 5530.6 ms | 14489.6 ms |
| Uber_zap | Go | 47387.8 ms | 41945.1 ms | 5442.7 ms | 14763.9 ms |
| Gorm_schema | Go | 33345.9 ms | 29473.0 ms | 3872.9 ms | 9978.5 ms |
| Toml | Go | 29452.9 ms | 25991.7 ms | 3461.2 ms | 8717.6 ms |
| Dustin_humanize | Go | 24699.5 ms | 21875.0 ms | 2824.6 ms | 7286.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1618157.7 ms | 942493.1 ms | 8 |
| LLGoNoLTO | 1585338.9 ms | 408016.5 ms | 8 |
| Go | 532170.1 ms | 152116.3 ms | 9 |

Dependency download details are in `download-timings.log`.
