## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 592202.8 ms | 568816.5 ms | 23386.3 ms | 153395.3 ms |
| Etcdctl | LLGoFullLTO | 590985.2 ms | 567606.4 ms | 23378.8 ms | 328334.3 ms |
| XGo | LLGoNoLTO | 463604.9 ms | 445133.6 ms | 18471.2 ms | 119930.4 ms |
| XGo | LLGoFullLTO | 455035.4 ms | 436005.3 ms | 19030.1 ms | 246318.4 ms |
| K8s_workqueue | LLGoNoLTO | 338439.5 ms | 324872.4 ms | 13567.1 ms | 87484.8 ms |
| K8s_workqueue | LLGoFullLTO | 334013.6 ms | 320533.5 ms | 13480.1 ms | 184175.4 ms |
| Aws_restjson | LLGoNoLTO | 320781.7 ms | 307698.2 ms | 13083.5 ms | 82955.4 ms |
| Aws_restjson | LLGoFullLTO | 311941.0 ms | 299423.8 ms | 12517.3 ms | 164712.6 ms |
| Uber_zap | LLGoNoLTO | 291849.6 ms | 280492.5 ms | 11357.1 ms | 75930.6 ms |
| Uber_zap | LLGoFullLTO | 280590.6 ms | 268970.8 ms | 11619.8 ms | 151432.9 ms |
| Gorm_schema | LLGoNoLTO | 227620.3 ms | 218419.0 ms | 9201.3 ms | 58854.9 ms |
| Gorm_schema | LLGoFullLTO | 220738.7 ms | 211509.8 ms | 9228.9 ms | 121597.9 ms |
| Toml | LLGoNoLTO | 155901.0 ms | 149541.8 ms | 6359.2 ms | 40364.8 ms |
| Toml | LLGoFullLTO | 148985.9 ms | 142044.2 ms | 6941.6 ms | 78861.3 ms |
| IXGo | Go | 148453.0 ms | 129642.8 ms | 18810.1 ms | 39623.1 ms |
| Dustin_humanize | LLGoNoLTO | 102483.9 ms | 97515.1 ms | 4968.8 ms | 26800.2 ms |
| Dustin_humanize | LLGoFullLTO | 94677.9 ms | 89427.1 ms | 5250.8 ms | 47796.7 ms |
| Etcdctl | Go | 75571.3 ms | 66737.4 ms | 8833.9 ms | 21283.1 ms |
| XGo | Go | 68633.6 ms | 60742.5 ms | 7891.1 ms | 19330.4 ms |
| Aws_restjson | Go | 52585.0 ms | 46346.4 ms | 6238.6 ms | 15695.7 ms |
| Uber_zap | Go | 48243.7 ms | 42747.9 ms | 5495.8 ms | 14725.4 ms |
| K8s_workqueue | Go | 47785.9 ms | 42122.5 ms | 5663.5 ms | 14363.8 ms |
| Gorm_schema | Go | 32232.9 ms | 28636.3 ms | 3596.6 ms | 9618.4 ms |
| Toml | Go | 30229.9 ms | 26521.4 ms | 3708.5 ms | 9126.7 ms |
| Dustin_humanize | Go | 24690.4 ms | 21880.3 ms | 2810.1 ms | 7255.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2492883.6 ms | 645716.3 ms | 8 |
| LLGoFullLTO | 2436968.4 ms | 1323229.4 ms | 8 |
| Go | 528425.8 ms | 151022.3 ms | 9 |

Dependency download details are in `download-timings.log`.
