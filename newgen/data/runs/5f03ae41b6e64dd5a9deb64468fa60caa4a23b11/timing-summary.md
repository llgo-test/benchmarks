## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 433039.7 ms | 422089.9 ms | 10949.9 ms | 251813.3 ms |
| Etcdctl | LLGoNoLTO | 430916.1 ms | 420282.0 ms | 10634.1 ms | 111390.4 ms |
| XGo | LLGoNoLTO | 350507.4 ms | 341834.7 ms | 8672.7 ms | 90429.7 ms |
| XGo | LLGoFullLTO | 341109.4 ms | 332201.2 ms | 8908.2 ms | 187517.3 ms |
| K8s_workqueue | LLGoFullLTO | 251880.6 ms | 245102.4 ms | 6778.2 ms | 142751.2 ms |
| K8s_workqueue | LLGoNoLTO | 249135.1 ms | 242613.4 ms | 6521.6 ms | 64316.6 ms |
| Uber_zap | LLGoNoLTO | 229444.5 ms | 223370.4 ms | 6074.1 ms | 59434.1 ms |
| Aws_restjson | LLGoNoLTO | 229317.8 ms | 222795.1 ms | 6522.6 ms | 59382.0 ms |
| Uber_zap | LLGoFullLTO | 225003.3 ms | 218718.1 ms | 6285.2 ms | 123040.2 ms |
| Aws_restjson | LLGoFullLTO | 221552.4 ms | 215076.8 ms | 6475.7 ms | 119143.2 ms |
| Gorm_schema | LLGoNoLTO | 162773.9 ms | 158411.8 ms | 4362.1 ms | 42172.2 ms |
| Gorm_schema | LLGoFullLTO | 161178.7 ms | 156630.5 ms | 4548.2 ms | 91386.6 ms |
| IXGo | Go | 154498.2 ms | 135226.1 ms | 19272.1 ms | 41257.2 ms |
| Toml | LLGoNoLTO | 120259.8 ms | 116532.4 ms | 3727.5 ms | 31365.7 ms |
| Toml | LLGoFullLTO | 114586.9 ms | 110825.0 ms | 3761.9 ms | 61591.6 ms |
| Dustin_humanize | LLGoNoLTO | 81653.2 ms | 78798.2 ms | 2855.0 ms | 21444.0 ms |
| Etcdctl | Go | 77050.8 ms | 68144.4 ms | 8906.4 ms | 21781.3 ms |
| Dustin_humanize | LLGoFullLTO | 76157.2 ms | 73260.9 ms | 2896.3 ms | 39019.5 ms |
| XGo | Go | 70877.4 ms | 62930.4 ms | 7947.0 ms | 20021.5 ms |
| Aws_restjson | Go | 54091.1 ms | 47671.8 ms | 6419.3 ms | 16147.5 ms |
| Uber_zap | Go | 49685.2 ms | 43982.8 ms | 5702.4 ms | 15242.8 ms |
| K8s_workqueue | Go | 49134.2 ms | 43269.9 ms | 5864.4 ms | 14870.0 ms |
| Gorm_schema | Go | 33166.1 ms | 29320.8 ms | 3845.3 ms | 9937.6 ms |
| Toml | Go | 31215.1 ms | 27474.8 ms | 3740.3 ms | 9451.0 ms |
| Dustin_humanize | Go | 25128.4 ms | 22238.5 ms | 2889.9 ms | 7380.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1854007.6 ms | 479934.7 ms | 8 |
| LLGoFullLTO | 1824508.3 ms | 1016262.9 ms | 8 |
| Go | 544846.5 ms | 156088.9 ms | 9 |

Dependency download details are in `download-timings.log`.
