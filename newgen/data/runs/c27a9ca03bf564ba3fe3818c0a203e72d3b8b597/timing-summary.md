## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 441664.6 ms | 422409.5 ms | 19255.1 ms | 114363.4 ms |
| Etcdctl | LLGoFullLTO | 427138.2 ms | 408613.9 ms | 18524.3 ms | 241761.7 ms |
| XGo | LLGoFullLTO | 348381.6 ms | 332286.3 ms | 16095.3 ms | 189128.8 ms |
| XGo | LLGoNoLTO | 335827.4 ms | 320296.7 ms | 15530.7 ms | 86962.2 ms |
| K8s_workqueue | LLGoNoLTO | 253903.8 ms | 242639.6 ms | 11264.1 ms | 65680.1 ms |
| K8s_workqueue | LLGoFullLTO | 252497.3 ms | 241681.5 ms | 10815.8 ms | 141121.5 ms |
| Aws_restjson | LLGoFullLTO | 214952.5 ms | 204609.9 ms | 10342.5 ms | 113095.1 ms |
| Aws_restjson | LLGoNoLTO | 214580.9 ms | 203817.1 ms | 10763.8 ms | 55733.8 ms |
| Uber_zap | LLGoNoLTO | 212206.8 ms | 202177.5 ms | 10029.3 ms | 55512.7 ms |
| Uber_zap | LLGoFullLTO | 211102.7 ms | 201716.9 ms | 9385.8 ms | 114539.3 ms |
| Gorm_schema | LLGoNoLTO | 163501.2 ms | 155334.0 ms | 8167.3 ms | 42476.7 ms |
| Gorm_schema | LLGoFullLTO | 163180.3 ms | 155076.2 ms | 8104.1 ms | 91195.0 ms |
| IXGo | Go | 114336.1 ms | 98519.9 ms | 15816.2 ms | 30659.5 ms |
| Toml | LLGoNoLTO | 112787.0 ms | 107108.5 ms | 5678.5 ms | 29375.8 ms |
| Toml | LLGoFullLTO | 107551.8 ms | 101926.7 ms | 5625.1 ms | 56940.1 ms |
| Dustin_humanize | LLGoFullLTO | 73297.3 ms | 68885.4 ms | 4411.9 ms | 36547.6 ms |
| Dustin_humanize | LLGoNoLTO | 72333.8 ms | 68236.9 ms | 4096.9 ms | 19069.3 ms |
| Etcdctl | Go | 61670.3 ms | 53894.2 ms | 7776.1 ms | 17426.8 ms |
| XGo | Go | 52934.2 ms | 46297.2 ms | 6637.0 ms | 15103.8 ms |
| Aws_restjson | Go | 40145.9 ms | 34880.6 ms | 5265.3 ms | 12308.8 ms |
| Uber_zap | Go | 39417.9 ms | 34599.9 ms | 4817.9 ms | 12191.6 ms |
| K8s_workqueue | Go | 36855.1 ms | 32252.4 ms | 4602.7 ms | 11199.1 ms |
| Gorm_schema | Go | 24985.9 ms | 21808.9 ms | 3177.0 ms | 7541.5 ms |
| Toml | Go | 23250.4 ms | 20079.7 ms | 3170.7 ms | 7111.6 ms |
| Dustin_humanize | Go | 18682.6 ms | 16339.6 ms | 2343.0 ms | 5570.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1806805.4 ms | 469174.0 ms | 8 |
| LLGoFullLTO | 1798101.7 ms | 984329.1 ms | 8 |
| Go | 412278.4 ms | 119113.0 ms | 9 |

Dependency download details are in `download-timings.log`.
