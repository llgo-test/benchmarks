## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 274914.3 ms | 265043.8 ms | 9870.4 ms | 167732.6 ms |
| Etcdctl | LLGoNoLTO | 257140.6 ms | 247545.1 ms | 9595.5 ms | 66628.6 ms |
| XGo | LLGoNoLTO | 208047.3 ms | 199756.8 ms | 8290.5 ms | 53690.5 ms |
| XGo | LLGoFullLTO | 202121.6 ms | 194369.6 ms | 7751.9 ms | 119333.8 ms |
| K8s_workqueue | LLGoFullLTO | 152924.3 ms | 146802.9 ms | 6121.5 ms | 88608.0 ms |
| K8s_workqueue | LLGoNoLTO | 141434.3 ms | 135659.9 ms | 5774.4 ms | 36324.0 ms |
| Aws_restjson | LLGoFullLTO | 133972.2 ms | 128056.9 ms | 5915.3 ms | 76422.5 ms |
| Aws_restjson | LLGoNoLTO | 131339.4 ms | 125346.0 ms | 5993.4 ms | 33864.3 ms |
| Uber_zap | LLGoNoLTO | 128992.0 ms | 123171.5 ms | 5820.5 ms | 33266.4 ms |
| Uber_zap | LLGoFullLTO | 122925.2 ms | 117477.7 ms | 5447.5 ms | 70106.2 ms |
| IXGo | Go | 100775.2 ms | 84306.1 ms | 16469.1 ms | 27176.2 ms |
| Gorm_schema | LLGoFullLTO | 100556.9 ms | 96307.6 ms | 4249.3 ms | 59896.1 ms |
| Gorm_schema | LLGoNoLTO | 98492.1 ms | 94151.6 ms | 4340.5 ms | 25334.5 ms |
| Toml | LLGoNoLTO | 73971.5 ms | 70334.8 ms | 3636.6 ms | 19063.9 ms |
| Toml | LLGoFullLTO | 70175.1 ms | 66907.7 ms | 3267.5 ms | 39696.0 ms |
| Etcdctl | Go | 51672.9 ms | 43923.2 ms | 7749.7 ms | 14918.4 ms |
| Dustin_humanize | LLGoNoLTO | 49444.7 ms | 46644.5 ms | 2800.2 ms | 12837.7 ms |
| Dustin_humanize | LLGoFullLTO | 46412.9 ms | 43707.8 ms | 2705.1 ms | 24950.3 ms |
| XGo | Go | 45804.6 ms | 38869.8 ms | 6934.7 ms | 13135.8 ms |
| Aws_restjson | Go | 35931.2 ms | 30356.3 ms | 5574.8 ms | 10873.8 ms |
| Uber_zap | Go | 32728.0 ms | 27677.6 ms | 5050.5 ms | 10344.6 ms |
| K8s_workqueue | Go | 32074.3 ms | 26901.2 ms | 5173.1 ms | 9774.4 ms |
| Gorm_schema | Go | 22894.1 ms | 19517.0 ms | 3377.1 ms | 6959.6 ms |
| Toml | Go | 20673.1 ms | 17250.4 ms | 3422.7 ms | 6353.2 ms |
| Dustin_humanize | Go | 17050.3 ms | 14528.7 ms | 2521.7 ms | 5150.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1104002.6 ms | 646745.4 ms | 8 |
| LLGoNoLTO | 1088861.8 ms | 281009.9 ms | 8 |
| Go | 359603.6 ms | 104686.8 ms | 9 |

Dependency download details are in `download-timings.log`.
