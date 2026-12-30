## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 435606.8 ms | 420752.1 ms | 14854.7 ms | 256299.0 ms |
| Etcdctl | LLGoNoLTO | 428919.0 ms | 414332.8 ms | 14586.2 ms | 111755.7 ms |
| XGo | LLGoNoLTO | 345543.2 ms | 333842.9 ms | 11700.4 ms | 89409.4 ms |
| XGo | LLGoFullLTO | 341176.7 ms | 329242.8 ms | 11933.9 ms | 191124.8 ms |
| K8s_workqueue | LLGoFullLTO | 251495.3 ms | 242311.0 ms | 9184.2 ms | 144578.0 ms |
| K8s_workqueue | LLGoNoLTO | 248077.6 ms | 239160.2 ms | 8917.4 ms | 64260.5 ms |
| Aws_restjson | LLGoNoLTO | 226915.8 ms | 217932.7 ms | 8983.1 ms | 58867.3 ms |
| Uber_zap | LLGoNoLTO | 226635.6 ms | 218153.4 ms | 8482.2 ms | 58895.9 ms |
| Uber_zap | LLGoFullLTO | 225242.8 ms | 216800.9 ms | 8441.8 ms | 124807.4 ms |
| Aws_restjson | LLGoFullLTO | 221911.7 ms | 213066.1 ms | 8845.6 ms | 121131.2 ms |
| IXGo | Go | 162802.3 ms | 135361.9 ms | 27440.4 ms | 43980.7 ms |
| Gorm_schema | LLGoNoLTO | 161958.3 ms | 155851.1 ms | 6107.2 ms | 42207.8 ms |
| Gorm_schema | LLGoFullLTO | 161192.5 ms | 155011.1 ms | 6181.4 ms | 92222.2 ms |
| Toml | LLGoNoLTO | 120082.3 ms | 115005.9 ms | 5076.4 ms | 31372.4 ms |
| Toml | LLGoFullLTO | 115574.4 ms | 110556.9 ms | 5017.5 ms | 63037.9 ms |
| Dustin_humanize | LLGoNoLTO | 81448.9 ms | 77372.4 ms | 4076.5 ms | 21484.1 ms |
| Etcdctl | Go | 81054.1 ms | 68180.9 ms | 12873.2 ms | 23078.3 ms |
| Dustin_humanize | LLGoFullLTO | 77531.9 ms | 73499.1 ms | 4032.8 ms | 40268.4 ms |
| XGo | Go | 74386.4 ms | 62810.0 ms | 11576.4 ms | 21223.9 ms |
| Aws_restjson | Go | 57289.2 ms | 48115.6 ms | 9173.6 ms | 17397.9 ms |
| Uber_zap | Go | 51676.5 ms | 43515.8 ms | 8160.7 ms | 16151.0 ms |
| K8s_workqueue | Go | 51640.4 ms | 43280.1 ms | 8360.3 ms | 15835.8 ms |
| Gorm_schema | Go | 35026.2 ms | 29639.0 ms | 5387.2 ms | 10660.7 ms |
| Toml | Go | 32761.1 ms | 27345.5 ms | 5415.6 ms | 10045.5 ms |
| Dustin_humanize | Go | 26530.6 ms | 22469.0 ms | 4061.5 ms | 7946.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1839580.7 ms | 478253.2 ms | 8 |
| LLGoFullLTO | 1829732.0 ms | 1033468.8 ms | 8 |
| Go | 573166.9 ms | 166320.5 ms | 9 |

Dependency download details are in `download-timings.log`.
