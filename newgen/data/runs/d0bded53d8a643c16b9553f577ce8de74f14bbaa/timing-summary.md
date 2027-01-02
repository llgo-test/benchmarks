## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 292927.9 ms | 282393.7 ms | 10534.2 ms | 178318.9 ms |
| Etcdctl | LLGoNoLTO | 290806.8 ms | 277611.8 ms | 13194.9 ms | 75782.8 ms |
| XGo | LLGoFullLTO | 230517.3 ms | 221893.1 ms | 8624.2 ms | 132043.9 ms |
| XGo | LLGoNoLTO | 226653.1 ms | 216423.6 ms | 10229.5 ms | 59099.4 ms |
| K8s_workqueue | LLGoFullLTO | 156988.9 ms | 150741.8 ms | 6247.1 ms | 91618.6 ms |
| K8s_workqueue | LLGoNoLTO | 155219.2 ms | 147602.0 ms | 7617.3 ms | 40000.9 ms |
| Aws_restjson | LLGoNoLTO | 151063.2 ms | 143180.0 ms | 7883.2 ms | 39259.3 ms |
| Aws_restjson | LLGoFullLTO | 144757.1 ms | 138098.5 ms | 6658.6 ms | 80593.5 ms |
| Uber_zap | LLGoNoLTO | 142878.0 ms | 135648.5 ms | 7229.5 ms | 36946.0 ms |
| Uber_zap | LLGoFullLTO | 142047.0 ms | 135961.8 ms | 6085.2 ms | 78064.1 ms |
| IXGo | Go | 121451.7 ms | 102529.9 ms | 18921.8 ms | 32840.1 ms |
| Gorm_schema | LLGoFullLTO | 109510.3 ms | 104849.9 ms | 4660.4 ms | 64933.8 ms |
| Gorm_schema | LLGoNoLTO | 106389.1 ms | 101032.6 ms | 5356.5 ms | 27609.5 ms |
| Toml | LLGoNoLTO | 83852.3 ms | 79249.2 ms | 4603.1 ms | 21887.6 ms |
| Toml | LLGoFullLTO | 74583.2 ms | 70944.3 ms | 3638.9 ms | 41267.9 ms |
| Etcdctl | Go | 58340.5 ms | 49561.6 ms | 8778.9 ms | 16894.4 ms |
| Dustin_humanize | LLGoFullLTO | 56733.5 ms | 53619.8 ms | 3113.7 ms | 29984.8 ms |
| XGo | Go | 55569.3 ms | 47639.0 ms | 7930.3 ms | 16054.4 ms |
| Dustin_humanize | LLGoNoLTO | 52724.1 ms | 49400.0 ms | 3324.1 ms | 13725.3 ms |
| Aws_restjson | Go | 43507.3 ms | 36981.3 ms | 6526.0 ms | 13401.7 ms |
| Uber_zap | Go | 37009.4 ms | 31410.0 ms | 5599.4 ms | 11721.2 ms |
| K8s_workqueue | Go | 36832.8 ms | 31200.3 ms | 5632.5 ms | 11606.4 ms |
| Gorm_schema | Go | 25381.0 ms | 21621.7 ms | 3759.3 ms | 7868.8 ms |
| Toml | Go | 22386.1 ms | 18860.2 ms | 3525.8 ms | 6945.1 ms |
| Dustin_humanize | Go | 18471.2 ms | 15635.6 ms | 2835.6 ms | 5621.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1209585.8 ms | 314311.0 ms | 8 |
| LLGoFullLTO | 1208065.0 ms | 696825.4 ms | 8 |
| Go | 418949.3 ms | 122953.9 ms | 9 |

Dependency download details are in `download-timings.log`.
