## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 297784.5 ms | 287355.5 ms | 10429.0 ms | 174278.0 ms |
| Etcdctl | LLGoNoLTO | 274978.1 ms | 264816.8 ms | 10161.3 ms | 71118.4 ms |
| XGo | LLGoFullLTO | 231534.8 ms | 222957.9 ms | 8576.9 ms | 131643.8 ms |
| XGo | LLGoNoLTO | 231148.6 ms | 222621.9 ms | 8526.7 ms | 59981.8 ms |
| K8s_workqueue | LLGoFullLTO | 158025.2 ms | 151846.8 ms | 6178.4 ms | 91284.1 ms |
| Uber_zap | LLGoNoLTO | 156164.3 ms | 149962.2 ms | 6202.1 ms | 40146.1 ms |
| Uber_zap | LLGoFullLTO | 155674.3 ms | 149502.6 ms | 6171.7 ms | 86711.9 ms |
| Aws_restjson | LLGoNoLTO | 151471.6 ms | 144831.6 ms | 6640.0 ms | 39160.1 ms |
| Aws_restjson | LLGoFullLTO | 149410.8 ms | 142872.4 ms | 6538.4 ms | 79511.4 ms |
| K8s_workqueue | LLGoNoLTO | 149121.6 ms | 143109.7 ms | 6012.0 ms | 38293.8 ms |
| IXGo | Go | 106982.9 ms | 89180.8 ms | 17802.1 ms | 28931.8 ms |
| Gorm_schema | LLGoFullLTO | 100554.5 ms | 96342.1 ms | 4212.4 ms | 58711.3 ms |
| Gorm_schema | LLGoNoLTO | 99593.1 ms | 95393.7 ms | 4199.4 ms | 25639.8 ms |
| Toml | LLGoNoLTO | 81824.8 ms | 78081.9 ms | 3742.8 ms | 21185.4 ms |
| Toml | LLGoFullLTO | 71430.6 ms | 68004.0 ms | 3426.6 ms | 38789.6 ms |
| Dustin_humanize | LLGoNoLTO | 53289.1 ms | 50475.1 ms | 2814.0 ms | 13796.2 ms |
| Dustin_humanize | LLGoFullLTO | 52836.4 ms | 49957.0 ms | 2879.4 ms | 27562.4 ms |
| Etcdctl | Go | 51589.6 ms | 43648.6 ms | 7941.0 ms | 14804.6 ms |
| XGo | Go | 50645.4 ms | 43243.6 ms | 7401.7 ms | 14639.1 ms |
| Aws_restjson | Go | 39819.1 ms | 33753.4 ms | 6065.8 ms | 12238.3 ms |
| K8s_workqueue | Go | 35011.7 ms | 29670.5 ms | 5341.2 ms | 10804.3 ms |
| Uber_zap | Go | 33040.8 ms | 27953.0 ms | 5087.8 ms | 10335.1 ms |
| Gorm_schema | Go | 24705.1 ms | 21030.0 ms | 3675.1 ms | 7582.5 ms |
| Toml | Go | 21309.5 ms | 17810.4 ms | 3499.1 ms | 6507.1 ms |
| Dustin_humanize | Go | 17284.7 ms | 14722.3 ms | 2562.4 ms | 5241.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1217251.2 ms | 688492.4 ms | 8 |
| LLGoNoLTO | 1197591.2 ms | 309321.4 ms | 8 |
| Go | 380388.9 ms | 111084.4 ms | 9 |

Dependency download details are in `download-timings.log`.
