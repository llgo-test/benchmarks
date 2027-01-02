## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 328299.9 ms | 320089.7 ms | 8210.1 ms | 205060.5 ms |
| Etcdctl | LLGoNoLTO | 300471.9 ms | 292013.2 ms | 8458.7 ms | 77614.8 ms |
| XGo | LLGoFullLTO | 230150.7 ms | 223834.1 ms | 6316.6 ms | 138119.8 ms |
| XGo | LLGoNoLTO | 217758.6 ms | 211340.5 ms | 6418.1 ms | 55996.0 ms |
| K8s_workqueue | LLGoFullLTO | 172022.3 ms | 167246.1 ms | 4776.3 ms | 103789.5 ms |
| K8s_workqueue | LLGoNoLTO | 161456.6 ms | 156504.1 ms | 4952.5 ms | 41356.9 ms |
| Aws_restjson | LLGoFullLTO | 156881.1 ms | 151802.0 ms | 5079.1 ms | 91428.6 ms |
| Aws_restjson | LLGoNoLTO | 149485.7 ms | 144269.3 ms | 5216.4 ms | 38403.1 ms |
| Uber_zap | LLGoFullLTO | 144197.6 ms | 139724.3 ms | 4473.3 ms | 84099.5 ms |
| Uber_zap | LLGoNoLTO | 138413.5 ms | 133661.9 ms | 4751.5 ms | 35438.5 ms |
| Gorm_schema | LLGoFullLTO | 115659.2 ms | 112371.0 ms | 3288.2 ms | 71152.5 ms |
| IXGo | Go | 110240.0 ms | 96665.6 ms | 13574.4 ms | 29540.3 ms |
| Gorm_schema | LLGoNoLTO | 107865.9 ms | 104513.3 ms | 3352.6 ms | 27641.0 ms |
| Toml | LLGoFullLTO | 79703.2 ms | 76989.4 ms | 2713.8 ms | 46479.8 ms |
| Toml | LLGoNoLTO | 77874.6 ms | 75136.8 ms | 2737.9 ms | 20008.5 ms |
| Etcdctl | Go | 54804.8 ms | 48673.5 ms | 6131.4 ms | 15462.4 ms |
| Dustin_humanize | LLGoNoLTO | 53683.3 ms | 51457.4 ms | 2225.9 ms | 13884.6 ms |
| Dustin_humanize | LLGoFullLTO | 52060.2 ms | 49978.7 ms | 2081.5 ms | 28766.3 ms |
| XGo | Go | 49971.9 ms | 44529.4 ms | 5442.4 ms | 14162.3 ms |
| Aws_restjson | Go | 39319.3 ms | 34714.7 ms | 4604.6 ms | 11804.9 ms |
| K8s_workqueue | Go | 36382.0 ms | 31963.9 ms | 4418.1 ms | 11143.3 ms |
| Uber_zap | Go | 35431.2 ms | 31478.0 ms | 3953.2 ms | 10940.6 ms |
| Gorm_schema | Go | 24647.5 ms | 21838.5 ms | 2809.0 ms | 7415.9 ms |
| Toml | Go | 22938.8 ms | 20214.5 ms | 2724.3 ms | 6945.4 ms |
| Dustin_humanize | Go | 18436.6 ms | 16418.9 ms | 2017.7 ms | 5476.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1278974.1 ms | 768896.4 ms | 8 |
| LLGoNoLTO | 1207010.2 ms | 310343.5 ms | 8 |
| Go | 392172.1 ms | 112891.5 ms | 9 |

Dependency download details are in `download-timings.log`.
