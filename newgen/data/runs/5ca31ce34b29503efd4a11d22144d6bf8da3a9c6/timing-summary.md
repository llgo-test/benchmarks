## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 597115.2 ms | 573862.2 ms | 23253.1 ms | 330845.7 ms |
| Etcdctl | LLGoNoLTO | 594434.7 ms | 571270.9 ms | 23163.8 ms | 153854.5 ms |
| XGo | LLGoNoLTO | 469480.8 ms | 449780.8 ms | 19700.0 ms | 121261.5 ms |
| XGo | LLGoFullLTO | 457872.6 ms | 439603.9 ms | 18268.6 ms | 248700.8 ms |
| K8s_workqueue | LLGoNoLTO | 337712.8 ms | 324245.1 ms | 13467.7 ms | 87169.0 ms |
| K8s_workqueue | LLGoFullLTO | 331696.1 ms | 319234.9 ms | 12461.2 ms | 183273.5 ms |
| Aws_restjson | LLGoNoLTO | 322981.2 ms | 309906.4 ms | 13074.9 ms | 83607.1 ms |
| Aws_restjson | LLGoFullLTO | 308879.3 ms | 296645.6 ms | 12233.7 ms | 162919.3 ms |
| Uber_zap | LLGoNoLTO | 289636.7 ms | 277724.6 ms | 11912.0 ms | 75337.6 ms |
| Uber_zap | LLGoFullLTO | 283672.3 ms | 271971.9 ms | 11700.4 ms | 153051.4 ms |
| Gorm_schema | LLGoNoLTO | 228553.2 ms | 219645.1 ms | 8908.1 ms | 59125.0 ms |
| Gorm_schema | LLGoFullLTO | 219071.3 ms | 210189.5 ms | 8881.9 ms | 120291.0 ms |
| Toml | LLGoNoLTO | 155636.2 ms | 148863.2 ms | 6773.0 ms | 40355.7 ms |
| Toml | LLGoFullLTO | 149841.6 ms | 142624.3 ms | 7217.3 ms | 78790.4 ms |
| IXGo | Go | 147588.2 ms | 129064.3 ms | 18523.9 ms | 39412.7 ms |
| Dustin_humanize | LLGoNoLTO | 103337.2 ms | 98045.9 ms | 5291.2 ms | 26993.5 ms |
| Dustin_humanize | LLGoFullLTO | 94615.6 ms | 89676.2 ms | 4939.4 ms | 47643.9 ms |
| Etcdctl | Go | 76190.4 ms | 67256.5 ms | 8933.9 ms | 21501.7 ms |
| XGo | Go | 68671.2 ms | 60795.9 ms | 7875.3 ms | 19407.8 ms |
| Aws_restjson | Go | 53124.6 ms | 46839.5 ms | 6285.1 ms | 15730.1 ms |
| Uber_zap | Go | 48025.4 ms | 42480.3 ms | 5545.1 ms | 14641.5 ms |
| K8s_workqueue | Go | 47618.4 ms | 41961.8 ms | 5656.6 ms | 14292.2 ms |
| Gorm_schema | Go | 32436.2 ms | 28744.7 ms | 3691.5 ms | 9683.4 ms |
| Toml | Go | 30341.9 ms | 26743.0 ms | 3598.9 ms | 9119.0 ms |
| Dustin_humanize | Go | 24989.7 ms | 22111.7 ms | 2878.0 ms | 7342.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2501772.8 ms | 647703.9 ms | 8 |
| LLGoFullLTO | 2442764.0 ms | 1325516.0 ms | 8 |
| Go | 528986.0 ms | 151130.6 ms | 9 |

Dependency download details are in `download-timings.log`.
