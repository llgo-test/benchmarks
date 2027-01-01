## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 432617.1 ms | 421843.6 ms | 10773.5 ms | 258927.7 ms |
| Etcdctl | LLGoNoLTO | 428748.5 ms | 417929.1 ms | 10819.4 ms | 110737.0 ms |
| XGo | LLGoNoLTO | 345385.7 ms | 336898.9 ms | 8486.9 ms | 88970.8 ms |
| XGo | LLGoFullLTO | 334770.7 ms | 326279.8 ms | 8490.9 ms | 189945.3 ms |
| K8s_workqueue | LLGoFullLTO | 252810.4 ms | 246169.7 ms | 6640.7 ms | 146971.9 ms |
| K8s_workqueue | LLGoNoLTO | 239921.6 ms | 233655.5 ms | 6266.1 ms | 61997.3 ms |
| Uber_zap | LLGoFullLTO | 224508.5 ms | 218353.2 ms | 6155.4 ms | 125230.2 ms |
| Uber_zap | LLGoNoLTO | 220360.1 ms | 214354.5 ms | 6005.7 ms | 57028.3 ms |
| Aws_restjson | LLGoNoLTO | 219669.3 ms | 213041.8 ms | 6627.5 ms | 57027.0 ms |
| Aws_restjson | LLGoFullLTO | 216679.5 ms | 210300.9 ms | 6378.5 ms | 119469.8 ms |
| Gorm_schema | LLGoFullLTO | 161919.2 ms | 157348.6 ms | 4570.6 ms | 94194.2 ms |
| Gorm_schema | LLGoNoLTO | 160885.8 ms | 156416.3 ms | 4469.5 ms | 41672.2 ms |
| IXGo | Go | 149881.7 ms | 130889.7 ms | 18992.0 ms | 39991.5 ms |
| Toml | LLGoNoLTO | 116144.3 ms | 112466.2 ms | 3678.1 ms | 30261.8 ms |
| Toml | LLGoFullLTO | 115457.3 ms | 111742.2 ms | 3715.1 ms | 63362.2 ms |
| Dustin_humanize | LLGoNoLTO | 80812.2 ms | 77628.9 ms | 3183.4 ms | 21287.2 ms |
| Etcdctl | Go | 77432.1 ms | 68415.9 ms | 9016.2 ms | 21758.9 ms |
| Dustin_humanize | LLGoFullLTO | 76242.5 ms | 73441.9 ms | 2800.7 ms | 39967.3 ms |
| XGo | Go | 70649.5 ms | 62638.6 ms | 8010.9 ms | 20033.9 ms |
| Aws_restjson | Go | 54645.2 ms | 48004.3 ms | 6640.9 ms | 16336.9 ms |
| Uber_zap | Go | 49158.7 ms | 43456.6 ms | 5702.1 ms | 15076.8 ms |
| K8s_workqueue | Go | 48480.3 ms | 42803.8 ms | 5676.6 ms | 14650.7 ms |
| Gorm_schema | Go | 32424.2 ms | 28622.9 ms | 3801.4 ms | 9766.5 ms |
| Toml | Go | 31461.9 ms | 27638.6 ms | 3823.3 ms | 9449.4 ms |
| Dustin_humanize | Go | 25471.1 ms | 22472.6 ms | 2998.5 ms | 7504.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1815005.3 ms | 1038068.8 ms | 8 |
| LLGoNoLTO | 1811927.7 ms | 468981.7 ms | 8 |
| Go | 539604.7 ms | 154568.6 ms | 9 |

Dependency download details are in `download-timings.log`.
