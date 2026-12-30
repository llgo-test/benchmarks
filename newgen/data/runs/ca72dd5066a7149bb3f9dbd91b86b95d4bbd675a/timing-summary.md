## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 466587.5 ms | 449445.2 ms | 17142.3 ms | 120658.3 ms |
| Etcdctl | LLGoFullLTO | 465370.3 ms | 447784.1 ms | 17586.2 ms | 263134.5 ms |
| XGo | LLGoNoLTO | 367636.4 ms | 354232.6 ms | 13403.7 ms | 98814.6 ms |
| XGo | LLGoFullLTO | 360686.6 ms | 347129.2 ms | 13557.4 ms | 197912.1 ms |
| K8s_workqueue | LLGoNoLTO | 270800.0 ms | 260827.6 ms | 9972.4 ms | 69704.9 ms |
| K8s_workqueue | LLGoFullLTO | 270388.6 ms | 260041.0 ms | 10347.7 ms | 149805.0 ms |
| Uber_zap | LLGoNoLTO | 249849.4 ms | 239995.7 ms | 9853.7 ms | 64695.8 ms |
| Aws_restjson | LLGoNoLTO | 248754.3 ms | 238497.3 ms | 10257.0 ms | 64296.8 ms |
| Uber_zap | LLGoFullLTO | 242927.3 ms | 233534.2 ms | 9393.1 ms | 129946.3 ms |
| Aws_restjson | LLGoFullLTO | 239149.1 ms | 228751.1 ms | 10398.0 ms | 126038.1 ms |
| Gorm_schema | LLGoNoLTO | 176778.8 ms | 169995.6 ms | 6783.2 ms | 45775.3 ms |
| Gorm_schema | LLGoFullLTO | 171995.1 ms | 165098.1 ms | 6897.0 ms | 95136.3 ms |
| IXGo | Go | 169204.1 ms | 143588.7 ms | 25615.4 ms | 45545.0 ms |
| Toml | LLGoNoLTO | 131485.2 ms | 125843.9 ms | 5641.3 ms | 34153.5 ms |
| Toml | LLGoFullLTO | 125049.1 ms | 119104.6 ms | 5944.5 ms | 65751.1 ms |
| Dustin_humanize | LLGoNoLTO | 89750.8 ms | 85174.0 ms | 4576.8 ms | 23542.0 ms |
| Dustin_humanize | LLGoFullLTO | 83975.2 ms | 79700.8 ms | 4274.4 ms | 42037.8 ms |
| Etcdctl | Go | 83825.4 ms | 71901.9 ms | 11923.5 ms | 23794.8 ms |
| XGo | Go | 76709.3 ms | 66036.8 ms | 10672.5 ms | 21906.9 ms |
| Aws_restjson | Go | 59266.7 ms | 50859.5 ms | 8407.2 ms | 17781.2 ms |
| Uber_zap | Go | 53621.8 ms | 45982.8 ms | 7638.9 ms | 16676.1 ms |
| K8s_workqueue | Go | 53340.5 ms | 45684.6 ms | 7655.9 ms | 16225.5 ms |
| Gorm_schema | Go | 36025.6 ms | 31039.2 ms | 4986.5 ms | 10888.2 ms |
| Toml | Go | 33794.8 ms | 28780.9 ms | 5013.9 ms | 10210.5 ms |
| Dustin_humanize | Go | 27635.3 ms | 23797.3 ms | 3838.0 ms | 8196.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2001642.3 ms | 521641.3 ms | 8 |
| LLGoFullLTO | 1959541.4 ms | 1069761.2 ms | 8 |
| Go | 593423.5 ms | 171224.3 ms | 9 |

Dependency download details are in `download-timings.log`.
