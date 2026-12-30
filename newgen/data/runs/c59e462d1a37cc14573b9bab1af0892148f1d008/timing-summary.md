## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 351862.7 ms | 339449.1 ms | 12413.6 ms | 206644.0 ms |
| Etcdctl | LLGoNoLTO | 342610.1 ms | 330759.0 ms | 11851.1 ms | 88968.1 ms |
| XGo | LLGoFullLTO | 281108.4 ms | 271054.4 ms | 10054.0 ms | 157789.1 ms |
| XGo | LLGoNoLTO | 271745.5 ms | 261899.9 ms | 9845.6 ms | 70412.0 ms |
| K8s_workqueue | LLGoFullLTO | 201321.7 ms | 194005.5 ms | 7316.2 ms | 115566.0 ms |
| K8s_workqueue | LLGoNoLTO | 199998.8 ms | 192769.8 ms | 7229.0 ms | 51916.4 ms |
| Uber_zap | LLGoFullLTO | 180827.8 ms | 173934.6 ms | 6893.1 ms | 100556.3 ms |
| Uber_zap | LLGoNoLTO | 179987.0 ms | 173201.2 ms | 6785.8 ms | 46818.4 ms |
| Aws_restjson | LLGoNoLTO | 179202.5 ms | 172027.8 ms | 7174.7 ms | 46729.6 ms |
| Aws_restjson | LLGoFullLTO | 178942.3 ms | 171463.4 ms | 7478.9 ms | 98083.1 ms |
| IXGo | Go | 129971.4 ms | 107818.8 ms | 22152.6 ms | 34979.9 ms |
| Gorm_schema | LLGoNoLTO | 129331.3 ms | 124352.3 ms | 4979.1 ms | 33621.9 ms |
| Gorm_schema | LLGoFullLTO | 129054.0 ms | 124102.9 ms | 4951.1 ms | 74262.5 ms |
| Toml | LLGoNoLTO | 96237.2 ms | 92040.4 ms | 4196.8 ms | 25142.9 ms |
| Toml | LLGoFullLTO | 94129.4 ms | 89905.4 ms | 4223.9 ms | 51445.0 ms |
| Etcdctl | Go | 65073.1 ms | 54735.8 ms | 10337.3 ms | 18681.8 ms |
| Dustin_humanize | LLGoNoLTO | 64749.9 ms | 61566.9 ms | 3183.0 ms | 17057.9 ms |
| Dustin_humanize | LLGoFullLTO | 62104.2 ms | 58963.5 ms | 3140.7 ms | 32285.9 ms |
| XGo | Go | 60060.9 ms | 50844.3 ms | 9216.5 ms | 17258.5 ms |
| Aws_restjson | Go | 46403.3 ms | 38826.5 ms | 7576.8 ms | 14076.4 ms |
| Uber_zap | Go | 42476.6 ms | 35880.0 ms | 6596.6 ms | 13425.4 ms |
| K8s_workqueue | Go | 41780.1 ms | 35127.2 ms | 6652.8 ms | 12933.6 ms |
| Gorm_schema | Go | 28267.4 ms | 23855.3 ms | 4412.1 ms | 8689.2 ms |
| Toml | Go | 26006.2 ms | 21699.1 ms | 4307.1 ms | 7977.8 ms |
| Dustin_humanize | Go | 21715.6 ms | 18256.3 ms | 3459.3 ms | 6467.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1479350.4 ms | 836631.9 ms | 8 |
| LLGoNoLTO | 1463862.3 ms | 380667.2 ms | 8 |
| Go | 461754.6 ms | 134490.2 ms | 9 |

Dependency download details are in `download-timings.log`.
