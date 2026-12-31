## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 336239.8 ms | 327651.0 ms | 8588.7 ms | 206006.0 ms |
| Etcdctl | LLGoNoLTO | 311751.8 ms | 303317.2 ms | 8434.6 ms | 80653.0 ms |
| XGo | LLGoFullLTO | 255208.0 ms | 248409.4 ms | 6798.7 ms | 147645.0 ms |
| XGo | LLGoNoLTO | 246487.4 ms | 239687.4 ms | 6800.0 ms | 63601.9 ms |
| K8s_workqueue | LLGoFullLTO | 185970.7 ms | 181046.8 ms | 4923.9 ms | 110851.5 ms |
| K8s_workqueue | LLGoNoLTO | 176892.7 ms | 171853.6 ms | 5039.0 ms | 45669.5 ms |
| Uber_zap | LLGoFullLTO | 167861.6 ms | 163035.0 ms | 4826.5 ms | 96766.8 ms |
| Aws_restjson | LLGoFullLTO | 165925.4 ms | 160890.8 ms | 5034.6 ms | 94004.3 ms |
| Aws_restjson | LLGoNoLTO | 163784.1 ms | 158454.4 ms | 5329.7 ms | 42376.7 ms |
| Uber_zap | LLGoNoLTO | 161850.8 ms | 157079.8 ms | 4770.9 ms | 41965.0 ms |
| Gorm_schema | LLGoFullLTO | 121325.6 ms | 117845.3 ms | 3480.2 ms | 72312.1 ms |
| Gorm_schema | LLGoNoLTO | 116293.7 ms | 112811.6 ms | 3482.1 ms | 30102.4 ms |
| IXGo | Go | 108277.4 ms | 94997.0 ms | 13280.4 ms | 29236.2 ms |
| Toml | LLGoFullLTO | 86484.0 ms | 83468.4 ms | 3015.6 ms | 48397.2 ms |
| Toml | LLGoNoLTO | 85751.4 ms | 82917.2 ms | 2834.1 ms | 22371.3 ms |
| Dustin_humanize | LLGoNoLTO | 58240.5 ms | 55942.6 ms | 2297.9 ms | 15291.7 ms |
| Dustin_humanize | LLGoFullLTO | 58213.9 ms | 55943.3 ms | 2270.6 ms | 31249.5 ms |
| Etcdctl | Go | 54270.7 ms | 48190.4 ms | 6080.4 ms | 15384.5 ms |
| XGo | Go | 50872.7 ms | 45229.7 ms | 5643.0 ms | 14367.4 ms |
| Aws_restjson | Go | 39063.2 ms | 34462.2 ms | 4601.0 ms | 11719.9 ms |
| K8s_workqueue | Go | 35679.4 ms | 31536.0 ms | 4143.5 ms | 10829.6 ms |
| Uber_zap | Go | 34816.5 ms | 31009.1 ms | 3807.4 ms | 10763.4 ms |
| Gorm_schema | Go | 24049.5 ms | 21342.5 ms | 2707.0 ms | 7265.3 ms |
| Toml | Go | 22308.1 ms | 19700.7 ms | 2607.4 ms | 6649.3 ms |
| Dustin_humanize | Go | 18394.1 ms | 16342.4 ms | 2051.7 ms | 5483.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1377228.9 ms | 807232.4 ms | 8 |
| LLGoNoLTO | 1321052.2 ms | 342031.5 ms | 8 |
| Go | 387731.8 ms | 111699.1 ms | 9 |

Dependency download details are in `download-timings.log`.
