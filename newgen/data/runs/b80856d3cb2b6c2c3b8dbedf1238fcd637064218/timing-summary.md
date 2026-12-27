## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 563482.4 ms | 543365.8 ms | 20116.6 ms | 431748.2 ms |
| XGo | LLGoFullLTO | 443511.3 ms | 427106.5 ms | 16404.8 ms | 337765.6 ms |
| Aws_restjson | LLGoFullLTO | 402176.2 ms | 391613.4 ms | 10562.8 ms | 317662.9 ms |
| K8s_workqueue | LLGoFullLTO | 325293.0 ms | 313099.9 ms | 12193.1 ms | 250798.5 ms |
| Etcdctl | LLGoNoLTO | 309551.0 ms | 288824.4 ms | 20726.6 ms | 81596.2 ms |
| Uber_zap | LLGoFullLTO | 267146.7 ms | 256821.1 ms | 10325.6 ms | 202410.2 ms |
| XGo | LLGoNoLTO | 252602.3 ms | 234507.9 ms | 18094.4 ms | 66175.0 ms |
| Gorm_schema | LLGoFullLTO | 208999.4 ms | 200912.6 ms | 8086.8 ms | 158577.5 ms |
| Aws_restjson | LLGoNoLTO | 189551.2 ms | 178290.4 ms | 11260.7 ms | 49952.9 ms |
| K8s_workqueue | LLGoNoLTO | 178469.2 ms | 166252.6 ms | 12216.6 ms | 46875.1 ms |
| Uber_zap | LLGoNoLTO | 150517.9 ms | 139524.6 ms | 10993.3 ms | 40147.0 ms |
| IXGo | Go | 146971.5 ms | 128437.3 ms | 18534.2 ms | 39247.4 ms |
| Toml | LLGoFullLTO | 137413.3 ms | 131898.1 ms | 5515.3 ms | 102767.8 ms |
| Gorm_schema | LLGoNoLTO | 120560.0 ms | 111833.0 ms | 8726.9 ms | 32175.5 ms |
| Dustin_humanize | LLGoFullLTO | 83625.6 ms | 79485.0 ms | 4140.6 ms | 59382.4 ms |
| Toml | LLGoNoLTO | 83331.0 ms | 77183.6 ms | 6147.4 ms | 22189.8 ms |
| Etcdctl | Go | 75193.1 ms | 66475.3 ms | 8717.7 ms | 21079.9 ms |
| XGo | Go | 67867.6 ms | 60217.1 ms | 7650.5 ms | 19074.6 ms |
| Dustin_humanize | LLGoNoLTO | 54746.7 ms | 50288.7 ms | 4458.0 ms | 15163.6 ms |
| Aws_restjson | Go | 52227.5 ms | 46090.5 ms | 6137.0 ms | 15576.9 ms |
| K8s_workqueue | Go | 47088.3 ms | 41414.2 ms | 5674.1 ms | 14120.9 ms |
| Uber_zap | Go | 46714.9 ms | 41465.3 ms | 5249.6 ms | 14218.7 ms |
| Gorm_schema | Go | 32466.5 ms | 28836.2 ms | 3630.3 ms | 9665.7 ms |
| Toml | Go | 29039.3 ms | 25671.0 ms | 3368.4 ms | 8702.5 ms |
| Dustin_humanize | Go | 24989.1 ms | 22210.3 ms | 2778.8 ms | 7325.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2431647.9 ms | 1861113.0 ms | 8 |
| LLGoNoLTO | 1339329.2 ms | 354275.0 ms | 8 |
| Go | 522557.8 ms | 149011.7 ms | 9 |

Dependency download details are in `download-timings.log`.
