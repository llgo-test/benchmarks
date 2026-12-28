## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 395671.0 ms | 377719.0 ms | 17952.0 ms | 288449.6 ms |
| XGo | LLGoFullLTO | 285251.8 ms | 272421.3 ms | 12830.5 ms | 208355.2 ms |
| K8s_workqueue | LLGoFullLTO | 221267.5 ms | 211158.3 ms | 10109.2 ms | 164988.7 ms |
| Etcdctl | LLGoNoLTO | 212721.2 ms | 194847.8 ms | 17873.4 ms | 56132.7 ms |
| Aws_restjson | LLGoFullLTO | 193529.7 ms | 184999.0 ms | 8530.7 ms | 140108.9 ms |
| Uber_zap | LLGoFullLTO | 174853.2 ms | 166278.9 ms | 8574.3 ms | 128005.5 ms |
| XGo | LLGoNoLTO | 162274.1 ms | 149348.1 ms | 12926.0 ms | 42828.1 ms |
| Gorm_schema | LLGoFullLTO | 143762.6 ms | 136922.3 ms | 6840.4 ms | 106640.0 ms |
| Aws_restjson | LLGoNoLTO | 121323.1 ms | 112261.3 ms | 9061.8 ms | 35566.6 ms |
| K8s_workqueue | LLGoNoLTO | 121126.0 ms | 110981.0 ms | 10145.0 ms | 32020.9 ms |
| IXGo | Go | 108122.4 ms | 94860.7 ms | 13261.7 ms | 28916.3 ms |
| Uber_zap | LLGoNoLTO | 100029.3 ms | 91731.8 ms | 8297.5 ms | 26710.2 ms |
| Toml | LLGoFullLTO | 93690.4 ms | 88705.5 ms | 4984.9 ms | 66947.1 ms |
| Gorm_schema | LLGoNoLTO | 78720.5 ms | 72024.3 ms | 6696.2 ms | 21072.6 ms |
| Dustin_humanize | LLGoFullLTO | 56483.8 ms | 53068.0 ms | 3415.9 ms | 38747.5 ms |
| Toml | LLGoNoLTO | 55818.1 ms | 50551.9 ms | 5266.2 ms | 14909.2 ms |
| Etcdctl | Go | 54918.2 ms | 48621.9 ms | 6296.3 ms | 15503.8 ms |
| XGo | Go | 50422.7 ms | 44819.1 ms | 5603.6 ms | 14249.5 ms |
| Aws_restjson | Go | 38506.5 ms | 34175.6 ms | 4330.9 ms | 11514.9 ms |
| Dustin_humanize | LLGoNoLTO | 37923.5 ms | 34238.2 ms | 3685.2 ms | 10235.6 ms |
| K8s_workqueue | Go | 35554.7 ms | 31408.9 ms | 4145.8 ms | 10835.7 ms |
| Uber_zap | Go | 35492.9 ms | 31332.7 ms | 4160.2 ms | 10935.5 ms |
| Gorm_schema | Go | 23991.4 ms | 21178.8 ms | 2812.6 ms | 7164.6 ms |
| Toml | Go | 22164.5 ms | 19565.5 ms | 2599.0 ms | 6711.7 ms |
| Dustin_humanize | Go | 18431.4 ms | 16324.6 ms | 2106.8 ms | 5492.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1564510.1 ms | 1142242.4 ms | 8 |
| LLGoNoLTO | 889935.8 ms | 239475.8 ms | 8 |
| Go | 387604.7 ms | 111324.0 ms | 9 |

Dependency download details are in `download-timings.log`.
