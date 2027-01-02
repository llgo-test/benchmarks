## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 336849.5 ms | 324700.3 ms | 12149.2 ms | 199772.4 ms |
| Etcdctl | LLGoNoLTO | 324951.6 ms | 310396.1 ms | 14555.6 ms | 84186.0 ms |
| XGo | LLGoFullLTO | 248832.6 ms | 239519.6 ms | 9312.9 ms | 143779.5 ms |
| XGo | LLGoNoLTO | 247033.9 ms | 235697.0 ms | 11336.9 ms | 64000.8 ms |
| K8s_workqueue | LLGoFullLTO | 187749.9 ms | 180536.1 ms | 7213.8 ms | 108469.6 ms |
| K8s_workqueue | LLGoNoLTO | 178869.7 ms | 170289.8 ms | 8579.9 ms | 46132.8 ms |
| Aws_restjson | LLGoFullLTO | 173050.5 ms | 165451.2 ms | 7599.3 ms | 96569.1 ms |
| Aws_restjson | LLGoNoLTO | 164370.7 ms | 155749.6 ms | 8621.0 ms | 42559.6 ms |
| Uber_zap | LLGoNoLTO | 155293.8 ms | 147515.0 ms | 7778.7 ms | 40194.7 ms |
| Uber_zap | LLGoFullLTO | 154288.9 ms | 147354.1 ms | 6934.8 ms | 86004.9 ms |
| IXGo | Go | 135178.7 ms | 112442.3 ms | 22736.4 ms | 36777.2 ms |
| Gorm_schema | LLGoFullLTO | 123851.3 ms | 118838.9 ms | 5012.4 ms | 72705.2 ms |
| Gorm_schema | LLGoNoLTO | 121799.5 ms | 115649.7 ms | 6149.8 ms | 31414.9 ms |
| Toml | LLGoNoLTO | 90104.2 ms | 85188.0 ms | 4916.3 ms | 23340.0 ms |
| Toml | LLGoFullLTO | 86733.4 ms | 82630.6 ms | 4102.9 ms | 48298.1 ms |
| Etcdctl | Go | 65091.3 ms | 54622.9 ms | 10468.4 ms | 18721.3 ms |
| Dustin_humanize | LLGoNoLTO | 61959.3 ms | 58083.1 ms | 3876.2 ms | 16053.8 ms |
| XGo | Go | 60275.7 ms | 50927.5 ms | 9348.2 ms | 17377.9 ms |
| Dustin_humanize | LLGoFullLTO | 58316.3 ms | 55074.4 ms | 3241.9 ms | 31141.2 ms |
| Aws_restjson | Go | 46129.1 ms | 38602.7 ms | 7526.4 ms | 14176.5 ms |
| Uber_zap | Go | 42874.7 ms | 36080.1 ms | 6794.6 ms | 13584.7 ms |
| K8s_workqueue | Go | 42042.4 ms | 35173.0 ms | 6869.4 ms | 13146.1 ms |
| Gorm_schema | Go | 27995.4 ms | 23619.6 ms | 4375.8 ms | 8614.8 ms |
| Toml | Go | 26680.5 ms | 22320.8 ms | 4359.7 ms | 8518.5 ms |
| Dustin_humanize | Go | 21522.2 ms | 18199.1 ms | 3323.1 ms | 6448.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1369672.4 ms | 786739.7 ms | 8 |
| LLGoNoLTO | 1344382.7 ms | 347882.4 ms | 8 |
| Go | 467789.9 ms | 137365.2 ms | 9 |

Dependency download details are in `download-timings.log`.
