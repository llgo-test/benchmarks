## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 431796.3 ms | 421047.0 ms | 10749.3 ms | 252734.0 ms |
| Etcdctl | LLGoNoLTO | 428732.5 ms | 418189.5 ms | 10543.0 ms | 110922.1 ms |
| XGo | LLGoNoLTO | 352105.8 ms | 343258.4 ms | 8847.4 ms | 90913.2 ms |
| XGo | LLGoFullLTO | 338185.3 ms | 329461.0 ms | 8724.3 ms | 186882.6 ms |
| K8s_workqueue | LLGoFullLTO | 254337.6 ms | 247573.9 ms | 6763.7 ms | 144502.9 ms |
| K8s_workqueue | LLGoNoLTO | 248644.1 ms | 242249.9 ms | 6394.2 ms | 64078.4 ms |
| Uber_zap | LLGoNoLTO | 230063.0 ms | 223952.2 ms | 6110.8 ms | 59757.6 ms |
| Aws_restjson | LLGoNoLTO | 229943.3 ms | 223177.3 ms | 6766.0 ms | 59521.9 ms |
| Uber_zap | LLGoFullLTO | 226637.7 ms | 220450.1 ms | 6187.6 ms | 124753.2 ms |
| Aws_restjson | LLGoFullLTO | 222806.3 ms | 216087.5 ms | 6718.8 ms | 120399.5 ms |
| Gorm_schema | LLGoNoLTO | 161462.7 ms | 157014.1 ms | 4448.6 ms | 41868.4 ms |
| Gorm_schema | LLGoFullLTO | 158938.5 ms | 154343.5 ms | 4595.0 ms | 90333.3 ms |
| IXGo | Go | 153510.5 ms | 134618.2 ms | 18892.3 ms | 40927.2 ms |
| Toml | LLGoNoLTO | 121346.4 ms | 117564.8 ms | 3781.5 ms | 31623.1 ms |
| Toml | LLGoFullLTO | 114293.6 ms | 110632.6 ms | 3661.1 ms | 61516.3 ms |
| Dustin_humanize | LLGoNoLTO | 80356.9 ms | 77502.3 ms | 2854.6 ms | 21133.3 ms |
| Dustin_humanize | LLGoFullLTO | 77206.3 ms | 74391.6 ms | 2814.7 ms | 39767.0 ms |
| Etcdctl | Go | 76885.7 ms | 68146.7 ms | 8738.9 ms | 21687.2 ms |
| XGo | Go | 71647.3 ms | 63706.0 ms | 7941.4 ms | 20385.5 ms |
| Aws_restjson | Go | 54537.8 ms | 48071.6 ms | 6466.1 ms | 16302.7 ms |
| K8s_workqueue | Go | 49405.0 ms | 43524.9 ms | 5880.1 ms | 14848.9 ms |
| Uber_zap | Go | 49292.6 ms | 43607.2 ms | 5685.4 ms | 15164.4 ms |
| Gorm_schema | Go | 33140.3 ms | 29369.8 ms | 3770.5 ms | 9920.9 ms |
| Toml | Go | 31519.8 ms | 27736.1 ms | 3783.7 ms | 9479.6 ms |
| Dustin_humanize | Go | 25702.8 ms | 22781.4 ms | 2921.5 ms | 7586.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1852654.7 ms | 479818.0 ms | 8 |
| LLGoFullLTO | 1824201.6 ms | 1020888.7 ms | 8 |
| Go | 545641.9 ms | 156302.9 ms | 9 |

Dependency download details are in `download-timings.log`.
