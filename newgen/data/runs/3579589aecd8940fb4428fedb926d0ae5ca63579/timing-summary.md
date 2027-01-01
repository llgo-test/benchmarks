## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 431772.7 ms | 421019.3 ms | 10753.5 ms | 257870.4 ms |
| Etcdctl | LLGoNoLTO | 391732.5 ms | 382269.6 ms | 9462.9 ms | 100490.3 ms |
| XGo | LLGoNoLTO | 326760.4 ms | 318503.8 ms | 8256.6 ms | 83992.8 ms |
| XGo | LLGoFullLTO | 300332.4 ms | 292343.4 ms | 7989.0 ms | 170108.3 ms |
| K8s_workqueue | LLGoFullLTO | 239544.8 ms | 233137.9 ms | 6406.9 ms | 136944.9 ms |
| K8s_workqueue | LLGoNoLTO | 224116.2 ms | 218115.2 ms | 6001.1 ms | 57179.2 ms |
| Aws_restjson | LLGoNoLTO | 215343.6 ms | 208690.7 ms | 6652.9 ms | 55357.3 ms |
| Aws_restjson | LLGoFullLTO | 212665.1 ms | 206155.2 ms | 6509.8 ms | 117193.7 ms |
| Uber_zap | LLGoFullLTO | 202406.6 ms | 196751.2 ms | 5655.4 ms | 112517.9 ms |
| Uber_zap | LLGoNoLTO | 201381.5 ms | 195748.5 ms | 5633.0 ms | 51388.1 ms |
| Gorm_schema | LLGoNoLTO | 154151.9 ms | 149816.6 ms | 4335.2 ms | 39428.7 ms |
| Gorm_schema | LLGoFullLTO | 149663.2 ms | 145234.0 ms | 4429.2 ms | 86572.6 ms |
| IXGo | Go | 133227.2 ms | 116547.1 ms | 16680.2 ms | 35687.5 ms |
| Toml | LLGoNoLTO | 112567.3 ms | 109083.6 ms | 3483.8 ms | 28907.8 ms |
| Toml | LLGoFullLTO | 103254.3 ms | 99923.8 ms | 3330.6 ms | 56241.7 ms |
| Dustin_humanize | LLGoNoLTO | 78059.3 ms | 75071.3 ms | 2988.0 ms | 20119.8 ms |
| Etcdctl | Go | 67847.8 ms | 60083.4 ms | 7764.4 ms | 19106.7 ms |
| Dustin_humanize | LLGoFullLTO | 67775.4 ms | 65204.5 ms | 2570.9 ms | 34881.6 ms |
| XGo | Go | 62747.2 ms | 55626.5 ms | 7120.8 ms | 17612.2 ms |
| Aws_restjson | Go | 47663.7 ms | 41943.7 ms | 5719.9 ms | 14151.4 ms |
| Uber_zap | Go | 45030.5 ms | 40002.3 ms | 5028.2 ms | 13737.2 ms |
| K8s_workqueue | Go | 42555.5 ms | 37628.3 ms | 4927.2 ms | 12786.8 ms |
| Gorm_schema | Go | 30355.3 ms | 27052.1 ms | 3303.2 ms | 9029.2 ms |
| Toml | Go | 27321.6 ms | 24064.7 ms | 3257.0 ms | 8167.2 ms |
| Dustin_humanize | Go | 22706.6 ms | 20106.1 ms | 2600.5 ms | 6679.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1707414.7 ms | 972331.1 ms | 8 |
| LLGoNoLTO | 1704112.6 ms | 436864.1 ms | 8 |
| Go | 479455.4 ms | 136957.8 ms | 9 |

Dependency download details are in `download-timings.log`.
