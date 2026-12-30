## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 354844.6 ms | 342895.6 ms | 11949.0 ms | 92311.3 ms |
| Etcdctl | LLGoFullLTO | 354046.6 ms | 341656.3 ms | 12390.2 ms | 206921.9 ms |
| XGo | LLGoNoLTO | 285759.0 ms | 276013.9 ms | 9745.1 ms | 74078.7 ms |
| XGo | LLGoFullLTO | 268858.4 ms | 259212.5 ms | 9645.9 ms | 151633.0 ms |
| K8s_workqueue | LLGoFullLTO | 201769.3 ms | 194464.4 ms | 7305.0 ms | 115882.9 ms |
| K8s_workqueue | LLGoNoLTO | 200058.4 ms | 192793.2 ms | 7265.2 ms | 51745.0 ms |
| Uber_zap | LLGoNoLTO | 187824.8 ms | 180938.0 ms | 6886.9 ms | 48931.3 ms |
| Aws_restjson | LLGoFullLTO | 179213.6 ms | 172066.7 ms | 7146.8 ms | 97745.1 ms |
| Uber_zap | LLGoFullLTO | 177801.4 ms | 171013.9 ms | 6787.5 ms | 99078.6 ms |
| Aws_restjson | LLGoNoLTO | 177092.1 ms | 169909.2 ms | 7182.9 ms | 46023.8 ms |
| IXGo | Go | 129277.3 ms | 107304.5 ms | 21972.8 ms | 34908.8 ms |
| Gorm_schema | LLGoFullLTO | 127320.5 ms | 122201.2 ms | 5119.3 ms | 73095.0 ms |
| Gorm_schema | LLGoNoLTO | 126499.4 ms | 121377.3 ms | 5122.1 ms | 32928.9 ms |
| Toml | LLGoNoLTO | 99880.3 ms | 95661.2 ms | 4219.2 ms | 26102.6 ms |
| Toml | LLGoFullLTO | 92737.5 ms | 88558.5 ms | 4179.0 ms | 50339.6 ms |
| Dustin_humanize | LLGoNoLTO | 67734.2 ms | 64436.7 ms | 3297.5 ms | 17856.6 ms |
| Etcdctl | Go | 66762.8 ms | 56325.7 ms | 10437.1 ms | 19253.1 ms |
| Dustin_humanize | LLGoFullLTO | 62583.3 ms | 59408.5 ms | 3174.8 ms | 32740.8 ms |
| XGo | Go | 58869.6 ms | 49742.7 ms | 9126.8 ms | 16963.7 ms |
| Aws_restjson | Go | 44656.7 ms | 37385.6 ms | 7271.1 ms | 13578.6 ms |
| K8s_workqueue | Go | 40445.6 ms | 33972.3 ms | 6473.4 ms | 12443.6 ms |
| Uber_zap | Go | 40272.6 ms | 33914.4 ms | 6358.1 ms | 12779.3 ms |
| Gorm_schema | Go | 27141.7 ms | 22871.9 ms | 4269.8 ms | 8293.4 ms |
| Toml | Go | 26412.7 ms | 22234.5 ms | 4178.2 ms | 8197.3 ms |
| Dustin_humanize | Go | 21505.3 ms | 18157.4 ms | 3347.9 ms | 6597.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1499692.8 ms | 389978.1 ms | 8 |
| LLGoFullLTO | 1464330.6 ms | 827437.1 ms | 8 |
| Go | 455344.3 ms | 133015.8 ms | 9 |

Dependency download details are in `download-timings.log`.
