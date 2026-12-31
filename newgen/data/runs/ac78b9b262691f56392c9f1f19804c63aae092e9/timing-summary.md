## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 436426.5 ms | 425575.2 ms | 10851.3 ms | 261737.4 ms |
| Etcdctl | LLGoNoLTO | 406637.6 ms | 396713.5 ms | 9924.2 ms | 105031.7 ms |
| XGo | LLGoNoLTO | 338486.1 ms | 329830.3 ms | 8655.8 ms | 87326.4 ms |
| XGo | LLGoFullLTO | 333696.0 ms | 324829.2 ms | 8866.8 ms | 188344.0 ms |
| K8s_workqueue | LLGoFullLTO | 251877.7 ms | 244986.2 ms | 6891.5 ms | 145949.4 ms |
| K8s_workqueue | LLGoNoLTO | 236074.3 ms | 229891.5 ms | 6182.8 ms | 60937.6 ms |
| Uber_zap | LLGoFullLTO | 221144.0 ms | 214939.9 ms | 6204.1 ms | 123818.0 ms |
| Uber_zap | LLGoNoLTO | 218033.2 ms | 212059.5 ms | 5973.7 ms | 56462.6 ms |
| Aws_restjson | LLGoNoLTO | 216688.6 ms | 210160.7 ms | 6527.9 ms | 56075.8 ms |
| Aws_restjson | LLGoFullLTO | 211586.5 ms | 205173.5 ms | 6413.0 ms | 116539.0 ms |
| Gorm_schema | LLGoFullLTO | 161213.9 ms | 156583.2 ms | 4630.7 ms | 93791.1 ms |
| Gorm_schema | LLGoNoLTO | 158906.0 ms | 154375.9 ms | 4530.1 ms | 41232.8 ms |
| IXGo | Go | 148339.1 ms | 129548.8 ms | 18790.3 ms | 39703.7 ms |
| Toml | LLGoNoLTO | 117466.9 ms | 113820.0 ms | 3646.8 ms | 30611.2 ms |
| Toml | LLGoFullLTO | 113725.6 ms | 110133.3 ms | 3592.3 ms | 62680.8 ms |
| Dustin_humanize | LLGoNoLTO | 80428.3 ms | 77479.7 ms | 2948.6 ms | 21180.6 ms |
| Dustin_humanize | LLGoFullLTO | 75607.5 ms | 72761.5 ms | 2846.0 ms | 39775.1 ms |
| Etcdctl | Go | 73986.4 ms | 65466.5 ms | 8519.9 ms | 20714.5 ms |
| XGo | Go | 68782.1 ms | 60963.9 ms | 7818.2 ms | 19446.6 ms |
| Aws_restjson | Go | 54054.1 ms | 47729.8 ms | 6324.3 ms | 16215.9 ms |
| K8s_workqueue | Go | 49342.9 ms | 43429.6 ms | 5913.3 ms | 15247.2 ms |
| Uber_zap | Go | 48963.2 ms | 43360.6 ms | 5602.6 ms | 15137.3 ms |
| Gorm_schema | Go | 33170.9 ms | 29389.3 ms | 3781.6 ms | 9962.6 ms |
| Toml | Go | 30532.4 ms | 26885.6 ms | 3646.8 ms | 9153.4 ms |
| Dustin_humanize | Go | 25353.9 ms | 22461.7 ms | 2892.2 ms | 7530.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1805277.7 ms | 1032634.8 ms | 8 |
| LLGoNoLTO | 1772721.0 ms | 458858.6 ms | 8 |
| Go | 532525.0 ms | 153111.4 ms | 9 |

Dependency download details are in `download-timings.log`.
