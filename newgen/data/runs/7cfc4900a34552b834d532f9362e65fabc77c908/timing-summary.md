## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 299496.2 ms | 289197.2 ms | 10299.0 ms | 175432.0 ms |
| Etcdctl | LLGoNoLTO | 275948.2 ms | 266034.7 ms | 9913.5 ms | 71766.5 ms |
| XGo | LLGoNoLTO | 230254.0 ms | 222314.4 ms | 7939.6 ms | 59717.4 ms |
| XGo | LLGoFullLTO | 223636.7 ms | 215348.4 ms | 8288.2 ms | 126558.4 ms |
| K8s_workqueue | LLGoFullLTO | 169160.6 ms | 162956.5 ms | 6204.1 ms | 97659.7 ms |
| K8s_workqueue | LLGoNoLTO | 162898.6 ms | 156840.5 ms | 6058.1 ms | 42273.1 ms |
| Aws_restjson | LLGoNoLTO | 155480.6 ms | 149151.9 ms | 6328.7 ms | 40523.7 ms |
| Uber_zap | LLGoFullLTO | 151278.2 ms | 145392.2 ms | 5885.9 ms | 83642.2 ms |
| Uber_zap | LLGoNoLTO | 143244.6 ms | 137469.6 ms | 5775.0 ms | 37405.3 ms |
| Aws_restjson | LLGoFullLTO | 140436.0 ms | 134312.7 ms | 6123.3 ms | 77446.2 ms |
| IXGo | Go | 109176.7 ms | 91580.9 ms | 17595.8 ms | 29485.8 ms |
| Gorm_schema | LLGoFullLTO | 105177.9 ms | 100897.6 ms | 4280.2 ms | 61970.2 ms |
| Gorm_schema | LLGoNoLTO | 104728.9 ms | 100528.1 ms | 4200.8 ms | 27248.4 ms |
| Toml | LLGoNoLTO | 82680.6 ms | 79150.0 ms | 3530.7 ms | 21673.1 ms |
| Toml | LLGoFullLTO | 76006.8 ms | 72545.2 ms | 3461.6 ms | 42010.8 ms |
| Etcdctl | Go | 55157.8 ms | 46974.8 ms | 8182.9 ms | 15828.6 ms |
| Dustin_humanize | LLGoNoLTO | 54973.2 ms | 52126.5 ms | 2846.7 ms | 14502.9 ms |
| Dustin_humanize | LLGoFullLTO | 53949.8 ms | 51097.4 ms | 2852.4 ms | 28276.1 ms |
| XGo | Go | 47410.2 ms | 40381.8 ms | 7028.4 ms | 13679.2 ms |
| Aws_restjson | Go | 38000.6 ms | 32104.7 ms | 5895.9 ms | 11545.2 ms |
| K8s_workqueue | Go | 33564.8 ms | 28332.4 ms | 5232.4 ms | 10322.1 ms |
| Uber_zap | Go | 33213.5 ms | 28157.2 ms | 5056.3 ms | 10390.8 ms |
| Gorm_schema | Go | 23819.2 ms | 20336.3 ms | 3482.8 ms | 7302.6 ms |
| Toml | Go | 22283.7 ms | 18644.8 ms | 3638.9 ms | 7059.6 ms |
| Dustin_humanize | Go | 16985.8 ms | 14479.6 ms | 2506.2 ms | 5076.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1219142.1 ms | 692995.6 ms | 8 |
| LLGoNoLTO | 1210208.7 ms | 315110.3 ms | 8 |
| Go | 379612.2 ms | 110690.5 ms | 9 |

Dependency download details are in `download-timings.log`.
