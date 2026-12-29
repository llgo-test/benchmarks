## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 389615.3 ms | 373623.7 ms | 15991.7 ms | 221172.9 ms |
| Etcdctl | LLGoNoLTO | 388306.1 ms | 372156.2 ms | 16149.9 ms | 101401.2 ms |
| XGo | LLGoNoLTO | 300104.3 ms | 287006.4 ms | 13097.9 ms | 80961.2 ms |
| XGo | LLGoFullLTO | 293645.9 ms | 280623.5 ms | 13022.4 ms | 164019.4 ms |
| K8s_workqueue | LLGoFullLTO | 229832.5 ms | 219831.1 ms | 10001.4 ms | 129908.0 ms |
| K8s_workqueue | LLGoNoLTO | 225323.7 ms | 215873.8 ms | 9449.9 ms | 58579.2 ms |
| Uber_zap | LLGoNoLTO | 199565.7 ms | 190434.5 ms | 9131.1 ms | 52312.2 ms |
| Aws_restjson | LLGoNoLTO | 197155.3 ms | 187647.2 ms | 9508.1 ms | 51582.5 ms |
| Uber_zap | LLGoFullLTO | 192425.5 ms | 183170.0 ms | 9255.4 ms | 106884.2 ms |
| Aws_restjson | LLGoFullLTO | 187952.8 ms | 178791.7 ms | 9161.2 ms | 102293.4 ms |
| Gorm_schema | LLGoNoLTO | 150980.6 ms | 144584.0 ms | 6396.6 ms | 39399.3 ms |
| Gorm_schema | LLGoFullLTO | 146484.1 ms | 140117.9 ms | 6366.3 ms | 82408.4 ms |
| IXGo | Go | 135771.9 ms | 113102.6 ms | 22669.3 ms | 36557.6 ms |
| Toml | LLGoNoLTO | 103936.8 ms | 98472.4 ms | 5464.4 ms | 27401.5 ms |
| Toml | LLGoFullLTO | 98843.7 ms | 93902.6 ms | 4941.1 ms | 53567.7 ms |
| Dustin_humanize | LLGoNoLTO | 69845.9 ms | 65831.9 ms | 4014.0 ms | 18381.2 ms |
| Etcdctl | Go | 67697.0 ms | 57121.5 ms | 10575.5 ms | 19529.9 ms |
| Dustin_humanize | LLGoFullLTO | 66744.6 ms | 62954.7 ms | 3789.8 ms | 35016.2 ms |
| XGo | Go | 61109.4 ms | 51711.4 ms | 9398.0 ms | 17625.5 ms |
| Aws_restjson | Go | 48166.7 ms | 40497.9 ms | 7668.8 ms | 14914.9 ms |
| K8s_workqueue | Go | 43551.3 ms | 36643.1 ms | 6908.2 ms | 13607.5 ms |
| Uber_zap | Go | 43029.8 ms | 36234.7 ms | 6795.0 ms | 13597.4 ms |
| Gorm_schema | Go | 28786.5 ms | 24331.6 ms | 4454.9 ms | 8867.9 ms |
| Toml | Go | 27599.0 ms | 23114.2 ms | 4484.8 ms | 8579.0 ms |
| Dustin_humanize | Go | 22371.9 ms | 19055.5 ms | 3316.4 ms | 6755.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1635218.4 ms | 430018.3 ms | 8 |
| LLGoFullLTO | 1605544.4 ms | 895270.3 ms | 8 |
| Go | 478083.4 ms | 140035.6 ms | 9 |

Dependency download details are in `download-timings.log`.
