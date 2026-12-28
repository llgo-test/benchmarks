## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 475390.4 ms | 454360.2 ms | 21030.2 ms | 353102.1 ms |
| XGo | LLGoFullLTO | 378692.4 ms | 360743.7 ms | 17948.7 ms | 280439.1 ms |
| Aws_restjson | LLGoFullLTO | 353343.2 ms | 341910.7 ms | 11432.5 ms | 280588.5 ms |
| K8s_workqueue | LLGoFullLTO | 270359.5 ms | 258371.9 ms | 11987.6 ms | 203117.7 ms |
| Etcdctl | LLGoNoLTO | 266078.1 ms | 243274.9 ms | 22803.2 ms | 69581.0 ms |
| Uber_zap | LLGoFullLTO | 223894.5 ms | 213029.7 ms | 10864.9 ms | 164153.3 ms |
| XGo | LLGoNoLTO | 205864.9 ms | 188613.4 ms | 17251.5 ms | 53933.2 ms |
| Gorm_schema | LLGoFullLTO | 175238.2 ms | 167204.7 ms | 8033.5 ms | 131510.5 ms |
| Aws_restjson | LLGoNoLTO | 159617.9 ms | 148008.3 ms | 11609.6 ms | 42981.2 ms |
| K8s_workqueue | LLGoNoLTO | 151231.8 ms | 138222.2 ms | 13009.5 ms | 39579.8 ms |
| Uber_zap | LLGoNoLTO | 123401.7 ms | 112803.0 ms | 10598.7 ms | 32609.5 ms |
| Toml | LLGoFullLTO | 112680.3 ms | 107253.5 ms | 5426.8 ms | 81716.5 ms |
| IXGo | Go | 107986.5 ms | 94775.9 ms | 13210.5 ms | 28892.1 ms |
| Gorm_schema | LLGoNoLTO | 100108.9 ms | 91364.6 ms | 8744.2 ms | 26330.8 ms |
| Dustin_humanize | LLGoFullLTO | 68788.0 ms | 64726.3 ms | 4061.7 ms | 47723.7 ms |
| Toml | LLGoNoLTO | 67372.2 ms | 61074.1 ms | 6298.1 ms | 17876.9 ms |
| Etcdctl | Go | 55516.6 ms | 49187.9 ms | 6328.8 ms | 15770.9 ms |
| XGo | Go | 50503.4 ms | 44951.7 ms | 5551.7 ms | 14269.0 ms |
| Dustin_humanize | LLGoNoLTO | 44223.0 ms | 40231.1 ms | 3991.9 ms | 11899.4 ms |
| Aws_restjson | Go | 38687.3 ms | 34298.6 ms | 4388.7 ms | 11569.7 ms |
| Uber_zap | Go | 36050.3 ms | 31852.1 ms | 4198.2 ms | 11117.4 ms |
| K8s_workqueue | Go | 35529.6 ms | 31345.8 ms | 4183.8 ms | 10778.4 ms |
| Gorm_schema | Go | 23675.9 ms | 21061.8 ms | 2614.1 ms | 7096.7 ms |
| Toml | Go | 22395.2 ms | 19758.0 ms | 2637.2 ms | 6730.1 ms |
| Dustin_humanize | Go | 18488.3 ms | 16434.0 ms | 2054.3 ms | 5455.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2058386.5 ms | 1542351.4 ms | 8 |
| LLGoNoLTO | 1117898.3 ms | 294791.8 ms | 8 |
| Go | 388833.1 ms | 111680.1 ms | 9 |

Dependency download details are in `download-timings.log`.
