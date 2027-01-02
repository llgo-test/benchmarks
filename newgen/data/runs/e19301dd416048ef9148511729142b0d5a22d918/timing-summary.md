## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 347824.3 ms | 335221.6 ms | 12602.8 ms | 208609.6 ms |
| Etcdctl | LLGoNoLTO | 333542.6 ms | 317780.0 ms | 15762.7 ms | 86425.4 ms |
| XGo | LLGoNoLTO | 262953.5 ms | 250904.7 ms | 12048.7 ms | 68056.4 ms |
| XGo | LLGoFullLTO | 253866.6 ms | 244010.2 ms | 9856.4 ms | 144876.0 ms |
| K8s_workqueue | LLGoFullLTO | 189366.0 ms | 181775.2 ms | 7590.8 ms | 108959.3 ms |
| K8s_workqueue | LLGoNoLTO | 180701.5 ms | 171949.5 ms | 8752.0 ms | 46518.5 ms |
| Aws_restjson | LLGoNoLTO | 178749.8 ms | 169637.9 ms | 9111.9 ms | 46344.8 ms |
| Aws_restjson | LLGoFullLTO | 168901.4 ms | 161318.0 ms | 7583.5 ms | 94072.0 ms |
| Uber_zap | LLGoNoLTO | 157265.2 ms | 149275.5 ms | 7989.8 ms | 40567.3 ms |
| Uber_zap | LLGoFullLTO | 156573.1 ms | 149898.9 ms | 6674.2 ms | 87989.7 ms |
| IXGo | Go | 134677.5 ms | 112251.8 ms | 22425.6 ms | 36297.8 ms |
| Gorm_schema | LLGoFullLTO | 128605.1 ms | 123163.8 ms | 5441.4 ms | 75158.9 ms |
| Gorm_schema | LLGoNoLTO | 125293.2 ms | 118943.8 ms | 6349.4 ms | 32319.2 ms |
| Toml | LLGoNoLTO | 92691.8 ms | 87608.2 ms | 5083.6 ms | 23982.8 ms |
| Toml | LLGoFullLTO | 88443.5 ms | 84197.4 ms | 4246.1 ms | 49239.1 ms |
| Etcdctl | Go | 66564.1 ms | 55993.6 ms | 10570.5 ms | 19083.0 ms |
| Dustin_humanize | LLGoNoLTO | 64360.3 ms | 60257.8 ms | 4102.5 ms | 16917.1 ms |
| XGo | Go | 62141.5 ms | 52675.4 ms | 9466.1 ms | 17956.7 ms |
| Dustin_humanize | LLGoFullLTO | 60797.5 ms | 57385.4 ms | 3412.0 ms | 32654.6 ms |
| Aws_restjson | Go | 46867.8 ms | 39317.8 ms | 7550.0 ms | 14321.8 ms |
| Uber_zap | Go | 43195.9 ms | 36401.6 ms | 6794.4 ms | 13852.5 ms |
| K8s_workqueue | Go | 42021.1 ms | 35228.1 ms | 6793.0 ms | 13057.9 ms |
| Gorm_schema | Go | 27779.5 ms | 23522.3 ms | 4257.1 ms | 8559.5 ms |
| Toml | Go | 26641.7 ms | 22225.8 ms | 4415.9 ms | 8278.7 ms |
| Dustin_humanize | Go | 21314.7 ms | 18071.7 ms | 3243.1 ms | 6488.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1395558.0 ms | 361131.5 ms | 8 |
| LLGoFullLTO | 1394377.6 ms | 801559.1 ms | 8 |
| Go | 471203.7 ms | 137896.2 ms | 9 |

Dependency download details are in `download-timings.log`.
