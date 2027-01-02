## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 322101.0 ms | 313849.0 ms | 8252.0 ms | 200238.1 ms |
| Etcdctl | LLGoNoLTO | 291160.7 ms | 281058.5 ms | 10102.2 ms | 75078.6 ms |
| XGo | LLGoFullLTO | 224862.9 ms | 218688.0 ms | 6174.9 ms | 132255.2 ms |
| XGo | LLGoNoLTO | 218406.7 ms | 210625.3 ms | 7781.4 ms | 56191.0 ms |
| K8s_workqueue | LLGoFullLTO | 167531.3 ms | 162770.9 ms | 4760.4 ms | 99684.6 ms |
| K8s_workqueue | LLGoNoLTO | 155591.1 ms | 149943.0 ms | 5648.0 ms | 39877.4 ms |
| Aws_restjson | LLGoFullLTO | 152395.4 ms | 147433.9 ms | 4961.6 ms | 87416.7 ms |
| Aws_restjson | LLGoNoLTO | 143510.4 ms | 137999.9 ms | 5510.4 ms | 37071.1 ms |
| Uber_zap | LLGoFullLTO | 141656.4 ms | 137093.9 ms | 4562.5 ms | 81489.8 ms |
| Uber_zap | LLGoNoLTO | 137254.9 ms | 132039.9 ms | 5215.0 ms | 35236.3 ms |
| Gorm_schema | LLGoFullLTO | 112708.8 ms | 109295.7 ms | 3413.0 ms | 68250.6 ms |
| IXGo | Go | 110443.3 ms | 96586.2 ms | 13857.0 ms | 29530.0 ms |
| Gorm_schema | LLGoNoLTO | 106632.4 ms | 102647.5 ms | 3984.9 ms | 27394.2 ms |
| Toml | LLGoNoLTO | 78247.5 ms | 74969.7 ms | 3277.8 ms | 20169.1 ms |
| Toml | LLGoFullLTO | 77981.3 ms | 75323.7 ms | 2657.6 ms | 44725.5 ms |
| Etcdctl | Go | 55213.0 ms | 48992.4 ms | 6220.7 ms | 15638.3 ms |
| Dustin_humanize | LLGoNoLTO | 53578.0 ms | 51085.9 ms | 2492.1 ms | 13840.2 ms |
| Dustin_humanize | LLGoFullLTO | 52289.1 ms | 50148.4 ms | 2140.7 ms | 28680.0 ms |
| XGo | Go | 51107.1 ms | 45596.7 ms | 5510.4 ms | 14451.4 ms |
| Aws_restjson | Go | 38870.6 ms | 34394.4 ms | 4476.2 ms | 11692.6 ms |
| K8s_workqueue | Go | 34972.3 ms | 30981.7 ms | 3990.6 ms | 10800.0 ms |
| Uber_zap | Go | 34970.6 ms | 30967.9 ms | 4002.7 ms | 10818.0 ms |
| Gorm_schema | Go | 23968.1 ms | 21359.7 ms | 2608.4 ms | 7193.2 ms |
| Toml | Go | 22711.2 ms | 19995.3 ms | 2715.9 ms | 6881.0 ms |
| Dustin_humanize | Go | 18892.4 ms | 16751.0 ms | 2141.5 ms | 5661.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1251526.2 ms | 742740.4 ms | 8 |
| LLGoNoLTO | 1184381.6 ms | 304858.0 ms | 8 |
| Go | 391148.5 ms | 112665.5 ms | 9 |

Dependency download details are in `download-timings.log`.
