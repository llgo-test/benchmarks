## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 496586.7 ms | 475600.6 ms | 20986.1 ms | 373166.1 ms |
| XGo | LLGoFullLTO | 412956.4 ms | 393826.6 ms | 19129.7 ms | 309043.6 ms |
| Aws_restjson | LLGoFullLTO | 366691.2 ms | 355697.6 ms | 10993.6 ms | 294019.8 ms |
| K8s_workqueue | LLGoFullLTO | 292284.5 ms | 279222.5 ms | 13062.0 ms | 221586.9 ms |
| Etcdctl | LLGoNoLTO | 264290.8 ms | 241732.4 ms | 22558.4 ms | 69326.3 ms |
| Uber_zap | LLGoFullLTO | 230884.9 ms | 220562.1 ms | 10322.8 ms | 172643.2 ms |
| XGo | LLGoNoLTO | 205728.9 ms | 188443.5 ms | 17285.4 ms | 53913.4 ms |
| Gorm_schema | LLGoFullLTO | 183784.4 ms | 175852.6 ms | 7931.8 ms | 140148.0 ms |
| Aws_restjson | LLGoNoLTO | 158529.4 ms | 147309.6 ms | 11219.8 ms | 43336.4 ms |
| K8s_workqueue | LLGoNoLTO | 151386.8 ms | 138376.3 ms | 13010.5 ms | 39620.8 ms |
| Uber_zap | LLGoNoLTO | 127186.2 ms | 115778.7 ms | 11407.5 ms | 33627.2 ms |
| Toml | LLGoFullLTO | 120766.2 ms | 115293.9 ms | 5472.4 ms | 90122.2 ms |
| IXGo | Go | 106789.1 ms | 93978.0 ms | 12811.1 ms | 28564.1 ms |
| Gorm_schema | LLGoNoLTO | 96596.3 ms | 88577.1 ms | 8019.2 ms | 25369.4 ms |
| Dustin_humanize | LLGoFullLTO | 73676.4 ms | 69484.1 ms | 4192.3 ms | 51870.2 ms |
| Toml | LLGoNoLTO | 68457.0 ms | 62266.6 ms | 6190.4 ms | 18026.3 ms |
| Etcdctl | Go | 55638.3 ms | 49190.0 ms | 6448.3 ms | 15790.3 ms |
| XGo | Go | 50489.6 ms | 44928.5 ms | 5561.1 ms | 14334.7 ms |
| Dustin_humanize | LLGoNoLTO | 44510.5 ms | 40260.2 ms | 4250.3 ms | 11847.3 ms |
| Aws_restjson | Go | 38794.7 ms | 34229.7 ms | 4565.0 ms | 11575.6 ms |
| Uber_zap | Go | 36727.6 ms | 32487.0 ms | 4240.6 ms | 11387.9 ms |
| K8s_workqueue | Go | 34824.0 ms | 30795.1 ms | 4028.9 ms | 10627.1 ms |
| Gorm_schema | Go | 23395.4 ms | 20793.5 ms | 2602.0 ms | 7039.4 ms |
| Toml | Go | 21698.0 ms | 19182.0 ms | 2516.0 ms | 6559.7 ms |
| Dustin_humanize | Go | 18211.9 ms | 16122.7 ms | 2089.2 ms | 5326.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2177630.7 ms | 1652600.0 ms | 8 |
| LLGoNoLTO | 1116685.9 ms | 295067.1 ms | 8 |
| Go | 386568.6 ms | 111205.0 ms | 9 |

Dependency download details are in `download-timings.log`.
