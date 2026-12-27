## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 461134.4 ms | 433459.8 ms | 27674.6 ms | 325893.7 ms |
| XGo | LLGoFullLTO | 366370.5 ms | 344619.6 ms | 21750.9 ms | 262741.5 ms |
| Aws_restjson | LLGoFullLTO | 325236.8 ms | 311360.0 ms | 13876.7 ms | 248424.9 ms |
| K8s_workqueue | LLGoFullLTO | 257087.8 ms | 241416.2 ms | 15671.6 ms | 185725.3 ms |
| Etcdctl | LLGoNoLTO | 248686.9 ms | 222333.0 ms | 26353.9 ms | 66221.8 ms |
| Uber_zap | LLGoFullLTO | 207984.7 ms | 194950.0 ms | 13034.6 ms | 149032.4 ms |
| XGo | LLGoNoLTO | 206256.4 ms | 184003.7 ms | 22252.7 ms | 54499.7 ms |
| Gorm_schema | LLGoFullLTO | 171377.9 ms | 161256.6 ms | 10121.3 ms | 126470.5 ms |
| Aws_restjson | LLGoNoLTO | 166651.4 ms | 151876.7 ms | 14774.7 ms | 46371.6 ms |
| K8s_workqueue | LLGoNoLTO | 158814.9 ms | 142619.3 ms | 16195.6 ms | 42017.4 ms |
| Uber_zap | LLGoNoLTO | 125280.1 ms | 111160.1 ms | 14120.0 ms | 33568.2 ms |
| IXGo | Go | 112495.6 ms | 94208.2 ms | 18287.4 ms | 30511.2 ms |
| Toml | LLGoFullLTO | 106349.9 ms | 99021.8 ms | 7328.1 ms | 74923.4 ms |
| Gorm_schema | LLGoNoLTO | 102515.5 ms | 91372.4 ms | 11143.0 ms | 27277.0 ms |
| Dustin_humanize | LLGoFullLTO | 69141.4 ms | 64107.3 ms | 5034.1 ms | 46490.4 ms |
| Toml | LLGoNoLTO | 68163.3 ms | 60250.2 ms | 7913.1 ms | 18704.9 ms |
| Etcdctl | Go | 53776.4 ms | 45482.3 ms | 8294.1 ms | 15416.2 ms |
| XGo | Go | 50255.0 ms | 42711.9 ms | 7543.1 ms | 14492.5 ms |
| Dustin_humanize | LLGoNoLTO | 45438.1 ms | 39877.1 ms | 5561.0 ms | 12213.8 ms |
| Aws_restjson | Go | 40917.7 ms | 34756.1 ms | 6161.6 ms | 12666.2 ms |
| K8s_workqueue | Go | 35373.8 ms | 29822.9 ms | 5551.0 ms | 11015.8 ms |
| Uber_zap | Go | 34555.6 ms | 29182.1 ms | 5373.6 ms | 10885.1 ms |
| Gorm_schema | Go | 24019.7 ms | 20473.9 ms | 3545.9 ms | 7453.6 ms |
| Toml | Go | 23068.3 ms | 19520.2 ms | 3548.1 ms | 7218.6 ms |
| Dustin_humanize | Go | 17652.3 ms | 15063.8 ms | 2588.5 ms | 5304.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1964683.2 ms | 1419702.0 ms | 8 |
| LLGoNoLTO | 1121806.5 ms | 300874.4 ms | 8 |
| Go | 392114.5 ms | 114963.6 ms | 9 |

Dependency download details are in `download-timings.log`.
