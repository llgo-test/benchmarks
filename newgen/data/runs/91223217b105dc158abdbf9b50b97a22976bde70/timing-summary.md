## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 312011.3 ms | 301354.7 ms | 10656.6 ms | 183563.2 ms |
| Etcdctl | LLGoNoLTO | 279642.4 ms | 269489.7 ms | 10152.7 ms | 72263.9 ms |
| XGo | LLGoFullLTO | 251312.0 ms | 242031.8 ms | 9280.3 ms | 139633.0 ms |
| XGo | LLGoNoLTO | 244436.5 ms | 235648.8 ms | 8787.7 ms | 63261.0 ms |
| K8s_workqueue | LLGoFullLTO | 181156.8 ms | 174455.8 ms | 6701.0 ms | 103695.9 ms |
| Aws_restjson | LLGoFullLTO | 169152.4 ms | 162306.1 ms | 6846.4 ms | 91139.7 ms |
| K8s_workqueue | LLGoNoLTO | 168988.9 ms | 162744.3 ms | 6244.6 ms | 43507.4 ms |
| Aws_restjson | LLGoNoLTO | 165677.1 ms | 158610.1 ms | 7067.0 ms | 42709.1 ms |
| Uber_zap | LLGoNoLTO | 164368.2 ms | 157971.4 ms | 6396.9 ms | 42219.4 ms |
| Uber_zap | LLGoFullLTO | 155986.1 ms | 149897.7 ms | 6088.4 ms | 86311.6 ms |
| Gorm_schema | LLGoFullLTO | 114301.9 ms | 109745.5 ms | 4556.4 ms | 65389.2 ms |
| Gorm_schema | LLGoNoLTO | 108483.9 ms | 104111.4 ms | 4372.5 ms | 27862.5 ms |
| IXGo | Go | 98742.2 ms | 82236.9 ms | 16505.3 ms | 26646.5 ms |
| Toml | LLGoNoLTO | 84144.8 ms | 80323.2 ms | 3821.5 ms | 21672.9 ms |
| Toml | LLGoFullLTO | 83371.6 ms | 79568.6 ms | 3803.0 ms | 45321.1 ms |
| Dustin_humanize | LLGoFullLTO | 58800.4 ms | 55674.9 ms | 3125.5 ms | 30134.9 ms |
| Dustin_humanize | LLGoNoLTO | 55252.8 ms | 52334.7 ms | 2918.1 ms | 14245.3 ms |
| Etcdctl | Go | 53320.5 ms | 45206.3 ms | 8114.3 ms | 15282.9 ms |
| XGo | Go | 47738.6 ms | 40507.5 ms | 7231.2 ms | 13768.3 ms |
| Aws_restjson | Go | 37041.9 ms | 31292.4 ms | 5749.5 ms | 11434.0 ms |
| Uber_zap | Go | 34710.7 ms | 29349.7 ms | 5360.9 ms | 10920.0 ms |
| K8s_workqueue | Go | 33714.0 ms | 28384.5 ms | 5329.5 ms | 10443.8 ms |
| Gorm_schema | Go | 23571.7 ms | 20082.2 ms | 3489.5 ms | 7261.1 ms |
| Toml | Go | 22260.8 ms | 18737.1 ms | 3523.7 ms | 6967.9 ms |
| Dustin_humanize | Go | 19459.1 ms | 16664.6 ms | 2794.6 ms | 5993.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1326092.7 ms | 745188.6 ms | 8 |
| LLGoNoLTO | 1270994.6 ms | 327741.4 ms | 8 |
| Go | 370559.5 ms | 108718.4 ms | 9 |

Dependency download details are in `download-timings.log`.
