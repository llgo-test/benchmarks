## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 383055.2 ms | 365336.2 ms | 17719.1 ms | 279079.0 ms |
| XGo | LLGoFullLTO | 273688.6 ms | 260971.7 ms | 12716.8 ms | 199581.0 ms |
| Etcdctl | LLGoNoLTO | 206992.9 ms | 190438.8 ms | 16554.1 ms | 55244.3 ms |
| K8s_workqueue | LLGoFullLTO | 201940.6 ms | 192882.3 ms | 9058.3 ms | 149969.3 ms |
| Aws_restjson | LLGoFullLTO | 184785.6 ms | 176612.8 ms | 8172.8 ms | 134029.8 ms |
| Uber_zap | LLGoFullLTO | 178523.6 ms | 169915.3 ms | 8608.3 ms | 130130.2 ms |
| XGo | LLGoNoLTO | 155650.8 ms | 142854.2 ms | 12796.6 ms | 41198.9 ms |
| Gorm_schema | LLGoFullLTO | 135514.4 ms | 129130.6 ms | 6383.8 ms | 99933.9 ms |
| Aws_restjson | LLGoNoLTO | 113020.5 ms | 104425.7 ms | 8594.8 ms | 32777.1 ms |
| K8s_workqueue | LLGoNoLTO | 111805.7 ms | 102680.8 ms | 9124.9 ms | 29538.0 ms |
| IXGo | Go | 107549.0 ms | 94643.8 ms | 12905.3 ms | 28664.9 ms |
| Uber_zap | LLGoNoLTO | 100254.1 ms | 92055.1 ms | 8199.0 ms | 26857.1 ms |
| Toml | LLGoFullLTO | 86335.7 ms | 81824.9 ms | 4510.8 ms | 61981.2 ms |
| Gorm_schema | LLGoNoLTO | 79958.6 ms | 73071.0 ms | 6887.6 ms | 21244.3 ms |
| Dustin_humanize | LLGoFullLTO | 53762.7 ms | 50635.0 ms | 3127.7 ms | 36571.7 ms |
| Etcdctl | Go | 52651.3 ms | 46943.2 ms | 5708.1 ms | 14801.5 ms |
| Toml | LLGoNoLTO | 52236.9 ms | 47503.0 ms | 4733.9 ms | 13937.8 ms |
| XGo | Go | 48251.2 ms | 43170.1 ms | 5081.1 ms | 13625.7 ms |
| Aws_restjson | Go | 36981.2 ms | 33001.9 ms | 3979.3 ms | 11003.1 ms |
| Dustin_humanize | LLGoNoLTO | 36842.5 ms | 33482.8 ms | 3359.7 ms | 9931.4 ms |
| K8s_workqueue | Go | 34778.3 ms | 30810.0 ms | 3968.3 ms | 10572.7 ms |
| Uber_zap | Go | 34069.3 ms | 30305.7 ms | 3763.6 ms | 10481.2 ms |
| Toml | Go | 22851.4 ms | 20139.9 ms | 2711.5 ms | 6894.6 ms |
| Gorm_schema | Go | 22642.2 ms | 20188.7 ms | 2453.5 ms | 6766.7 ms |
| Dustin_humanize | Go | 18161.7 ms | 16219.9 ms | 1941.8 ms | 5588.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1497606.5 ms | 1091276.1 ms | 8 |
| LLGoNoLTO | 856762.0 ms | 230728.8 ms | 8 |
| Go | 377935.6 ms | 108398.9 ms | 9 |

Dependency download details are in `download-timings.log`.
