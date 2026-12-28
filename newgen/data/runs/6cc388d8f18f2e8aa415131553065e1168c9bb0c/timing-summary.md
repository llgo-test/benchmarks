## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 460572.1 ms | 435048.7 ms | 25523.5 ms | 336385.8 ms |
| XGo | LLGoFullLTO | 324658.3 ms | 304961.9 ms | 19696.4 ms | 233239.5 ms |
| Etcdctl | LLGoNoLTO | 260065.8 ms | 234296.9 ms | 25768.9 ms | 69621.1 ms |
| K8s_workqueue | LLGoFullLTO | 255066.8 ms | 240286.0 ms | 14780.8 ms | 187426.4 ms |
| Aws_restjson | LLGoFullLTO | 224269.3 ms | 211940.0 ms | 12329.3 ms | 162257.2 ms |
| Uber_zap | LLGoFullLTO | 205895.9 ms | 192964.8 ms | 12931.1 ms | 148435.8 ms |
| XGo | LLGoNoLTO | 197517.9 ms | 177345.9 ms | 20172.0 ms | 53047.4 ms |
| Gorm_schema | LLGoFullLTO | 166559.0 ms | 156967.1 ms | 9592.0 ms | 122768.3 ms |
| Aws_restjson | LLGoNoLTO | 149969.4 ms | 136178.5 ms | 13791.0 ms | 45208.8 ms |
| K8s_workqueue | LLGoNoLTO | 149833.3 ms | 134440.0 ms | 15393.3 ms | 40068.3 ms |
| IXGo | Go | 135108.7 ms | 112348.7 ms | 22760.0 ms | 36460.8 ms |
| Uber_zap | LLGoNoLTO | 126228.1 ms | 113063.4 ms | 13164.6 ms | 34274.7 ms |
| Toml | LLGoFullLTO | 108258.4 ms | 101038.1 ms | 7220.3 ms | 77490.8 ms |
| Gorm_schema | LLGoNoLTO | 98071.9 ms | 87598.9 ms | 10473.0 ms | 26268.5 ms |
| Etcdctl | Go | 67390.8 ms | 56771.4 ms | 10619.4 ms | 19418.4 ms |
| Toml | LLGoNoLTO | 66184.5 ms | 58681.8 ms | 7502.7 ms | 17878.7 ms |
| Dustin_humanize | LLGoFullLTO | 65943.9 ms | 60754.8 ms | 5189.1 ms | 44440.1 ms |
| XGo | Go | 61648.8 ms | 52174.3 ms | 9474.5 ms | 18084.6 ms |
| Aws_restjson | Go | 47356.9 ms | 39760.4 ms | 7596.4 ms | 14579.1 ms |
| Dustin_humanize | LLGoNoLTO | 44802.3 ms | 39383.8 ms | 5418.4 ms | 12577.4 ms |
| Uber_zap | Go | 42904.9 ms | 36125.5 ms | 6779.4 ms | 13656.7 ms |
| K8s_workqueue | Go | 42753.3 ms | 35846.4 ms | 6906.9 ms | 13500.8 ms |
| Gorm_schema | Go | 29483.3 ms | 24882.8 ms | 4600.5 ms | 9103.6 ms |
| Toml | Go | 27042.3 ms | 22648.8 ms | 4393.5 ms | 8441.1 ms |
| Dustin_humanize | Go | 22185.3 ms | 18750.8 ms | 3434.5 ms | 6759.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1811223.7 ms | 1312443.8 ms | 8 |
| LLGoNoLTO | 1092673.2 ms | 298944.9 ms | 8 |
| Go | 475874.2 ms | 140004.1 ms | 9 |

Dependency download details are in `download-timings.log`.
