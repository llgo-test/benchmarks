## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 338792.0 ms | 330238.8 ms | 8553.2 ms | 207639.6 ms |
| Etcdctl | LLGoNoLTO | 325121.2 ms | 316295.8 ms | 8825.4 ms | 84311.3 ms |
| XGo | LLGoFullLTO | 264395.4 ms | 257058.9 ms | 7336.4 ms | 151345.4 ms |
| XGo | LLGoNoLTO | 253246.1 ms | 246404.4 ms | 6841.7 ms | 65363.9 ms |
| K8s_workqueue | LLGoFullLTO | 195638.5 ms | 190345.9 ms | 5292.7 ms | 116426.1 ms |
| K8s_workqueue | LLGoNoLTO | 180995.6 ms | 175892.2 ms | 5103.4 ms | 46738.9 ms |
| Uber_zap | LLGoFullLTO | 173479.9 ms | 168389.0 ms | 5090.9 ms | 99671.5 ms |
| Uber_zap | LLGoNoLTO | 168984.9 ms | 163966.9 ms | 5018.0 ms | 44035.0 ms |
| Aws_restjson | LLGoFullLTO | 165511.9 ms | 160360.4 ms | 5151.5 ms | 92712.5 ms |
| Aws_restjson | LLGoNoLTO | 162278.9 ms | 157138.1 ms | 5140.8 ms | 42099.9 ms |
| Gorm_schema | LLGoFullLTO | 122440.6 ms | 118861.2 ms | 3579.3 ms | 72976.0 ms |
| Gorm_schema | LLGoNoLTO | 118771.3 ms | 115107.6 ms | 3663.7 ms | 30871.8 ms |
| IXGo | Go | 115185.6 ms | 100795.3 ms | 14390.3 ms | 30966.5 ms |
| Toml | LLGoFullLTO | 89155.4 ms | 86224.5 ms | 2930.9 ms | 49797.5 ms |
| Toml | LLGoNoLTO | 86368.0 ms | 83644.1 ms | 2723.9 ms | 22524.8 ms |
| Dustin_humanize | LLGoNoLTO | 58307.8 ms | 55992.6 ms | 2315.2 ms | 15344.9 ms |
| Dustin_humanize | LLGoFullLTO | 58149.1 ms | 56004.2 ms | 2144.9 ms | 31198.8 ms |
| Etcdctl | Go | 54658.8 ms | 48485.5 ms | 6173.3 ms | 15460.8 ms |
| XGo | Go | 49915.4 ms | 44386.9 ms | 5528.5 ms | 14065.9 ms |
| Aws_restjson | Go | 38706.1 ms | 34208.4 ms | 4497.8 ms | 11515.7 ms |
| K8s_workqueue | Go | 37234.2 ms | 32848.5 ms | 4385.7 ms | 11395.0 ms |
| Uber_zap | Go | 37194.0 ms | 32857.7 ms | 4336.2 ms | 11597.7 ms |
| Gorm_schema | Go | 24833.8 ms | 21998.7 ms | 2835.1 ms | 7568.2 ms |
| Toml | Go | 22439.3 ms | 19846.5 ms | 2592.8 ms | 6723.5 ms |
| Dustin_humanize | Go | 18081.2 ms | 16016.6 ms | 2064.6 ms | 5344.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1407562.7 ms | 821767.4 ms | 8 |
| LLGoNoLTO | 1354073.8 ms | 351290.4 ms | 8 |
| Go | 398248.4 ms | 114637.4 ms | 9 |

Dependency download details are in `download-timings.log`.
