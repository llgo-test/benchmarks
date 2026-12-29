## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 399510.3 ms | 378930.6 ms | 20579.7 ms | 218906.8 ms |
| Etcdctl | LLGoNoLTO | 379898.7 ms | 359399.2 ms | 20499.5 ms | 99320.9 ms |
| XGo | LLGoNoLTO | 319599.9 ms | 301883.3 ms | 17716.6 ms | 83258.2 ms |
| XGo | LLGoFullLTO | 294006.8 ms | 277390.6 ms | 16616.1 ms | 157051.6 ms |
| K8s_workqueue | LLGoNoLTO | 239937.4 ms | 227197.6 ms | 12739.8 ms | 62401.3 ms |
| K8s_workqueue | LLGoFullLTO | 239766.4 ms | 227046.2 ms | 12720.2 ms | 127970.1 ms |
| Aws_restjson | LLGoNoLTO | 200588.8 ms | 189130.4 ms | 11458.4 ms | 52363.5 ms |
| Uber_zap | LLGoNoLTO | 194085.5 ms | 182764.3 ms | 11321.2 ms | 50755.8 ms |
| Uber_zap | LLGoFullLTO | 193036.9 ms | 182160.8 ms | 10876.1 ms | 104085.6 ms |
| Aws_restjson | LLGoFullLTO | 190406.5 ms | 179298.3 ms | 11108.2 ms | 99066.0 ms |
| Gorm_schema | LLGoNoLTO | 149548.6 ms | 141158.1 ms | 8390.5 ms | 38903.0 ms |
| Gorm_schema | LLGoFullLTO | 144496.9 ms | 136031.9 ms | 8465.0 ms | 77827.0 ms |
| IXGo | Go | 117986.6 ms | 99167.8 ms | 18818.7 ms | 31878.2 ms |
| Toml | LLGoNoLTO | 106431.3 ms | 100156.1 ms | 6275.2 ms | 27769.1 ms |
| Toml | LLGoFullLTO | 104480.6 ms | 97974.6 ms | 6506.0 ms | 54767.2 ms |
| Dustin_humanize | LLGoNoLTO | 71839.7 ms | 67111.9 ms | 4727.8 ms | 18980.2 ms |
| Dustin_humanize | LLGoFullLTO | 61891.0 ms | 57414.6 ms | 4476.4 ms | 30833.6 ms |
| Etcdctl | Go | 59131.2 ms | 50289.2 ms | 8842.0 ms | 17110.9 ms |
| XGo | Go | 50015.9 ms | 42586.4 ms | 7429.4 ms | 14555.4 ms |
| Aws_restjson | Go | 39484.9 ms | 33476.6 ms | 6008.3 ms | 12062.2 ms |
| Uber_zap | Go | 37304.0 ms | 31659.4 ms | 5644.6 ms | 11881.7 ms |
| K8s_workqueue | Go | 37080.9 ms | 31489.8 ms | 5591.0 ms | 11741.1 ms |
| Gorm_schema | Go | 25128.4 ms | 21434.7 ms | 3693.7 ms | 7807.4 ms |
| Toml | Go | 21966.4 ms | 18367.6 ms | 3598.8 ms | 6723.0 ms |
| Dustin_humanize | Go | 18662.9 ms | 15930.0 ms | 2732.8 ms | 5672.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1661929.9 ms | 433751.9 ms | 8 |
| LLGoFullLTO | 1627595.4 ms | 870507.9 ms | 8 |
| Go | 406761.1 ms | 119432.1 ms | 9 |

Dependency download details are in `download-timings.log`.
