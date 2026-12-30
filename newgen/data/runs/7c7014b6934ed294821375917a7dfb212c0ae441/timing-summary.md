## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 367022.7 ms | 354646.0 ms | 12376.7 ms | 219379.3 ms |
| Etcdctl | LLGoNoLTO | 349217.5 ms | 337502.3 ms | 11715.2 ms | 90946.7 ms |
| XGo | LLGoNoLTO | 291623.4 ms | 281721.5 ms | 9901.9 ms | 75435.8 ms |
| XGo | LLGoFullLTO | 290998.3 ms | 280864.9 ms | 10133.4 ms | 163144.1 ms |
| K8s_workqueue | LLGoFullLTO | 208791.7 ms | 201463.7 ms | 7328.0 ms | 121365.5 ms |
| K8s_workqueue | LLGoNoLTO | 204060.4 ms | 196719.2 ms | 7341.2 ms | 52957.0 ms |
| Uber_zap | LLGoFullLTO | 197188.6 ms | 189960.9 ms | 7227.8 ms | 111916.7 ms |
| Aws_restjson | LLGoFullLTO | 181878.9 ms | 174538.7 ms | 7340.3 ms | 99975.0 ms |
| Uber_zap | LLGoNoLTO | 181141.3 ms | 174201.2 ms | 6940.2 ms | 47069.0 ms |
| Aws_restjson | LLGoNoLTO | 180071.5 ms | 172627.7 ms | 7443.8 ms | 46762.8 ms |
| IXGo | Go | 138063.5 ms | 114755.1 ms | 23308.4 ms | 38117.8 ms |
| Gorm_schema | LLGoFullLTO | 130792.8 ms | 125741.8 ms | 5051.0 ms | 74983.7 ms |
| Gorm_schema | LLGoNoLTO | 128050.7 ms | 123137.5 ms | 4913.2 ms | 33380.1 ms |
| Toml | LLGoNoLTO | 97558.9 ms | 93270.1 ms | 4288.8 ms | 25553.8 ms |
| Toml | LLGoFullLTO | 93992.5 ms | 89881.7 ms | 4110.7 ms | 51557.4 ms |
| Etcdctl | Go | 66545.4 ms | 56175.6 ms | 10369.8 ms | 19118.9 ms |
| Dustin_humanize | LLGoNoLTO | 64773.5 ms | 61573.8 ms | 3199.7 ms | 17102.3 ms |
| Dustin_humanize | LLGoFullLTO | 62260.9 ms | 59132.3 ms | 3128.6 ms | 32598.0 ms |
| XGo | Go | 60198.5 ms | 50987.6 ms | 9211.0 ms | 17295.7 ms |
| Aws_restjson | Go | 47421.1 ms | 39838.5 ms | 7582.6 ms | 14526.2 ms |
| Uber_zap | Go | 44125.1 ms | 37207.9 ms | 6917.3 ms | 14223.6 ms |
| K8s_workqueue | Go | 42080.7 ms | 35313.3 ms | 6767.3 ms | 13405.4 ms |
| Gorm_schema | Go | 28765.8 ms | 24350.4 ms | 4415.4 ms | 8867.8 ms |
| Toml | Go | 27124.6 ms | 22670.1 ms | 4454.5 ms | 8550.9 ms |
| Dustin_humanize | Go | 21745.9 ms | 18387.4 ms | 3358.5 ms | 6585.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1532926.5 ms | 874919.8 ms | 8 |
| LLGoNoLTO | 1496497.2 ms | 389207.5 ms | 8 |
| Go | 476070.7 ms | 140691.4 ms | 9 |

Dependency download details are in `download-timings.log`.
