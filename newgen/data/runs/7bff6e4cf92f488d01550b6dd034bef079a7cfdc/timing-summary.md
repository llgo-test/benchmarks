## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 365374.4 ms | 355744.6 ms | 9629.8 ms | 224037.2 ms |
| Etcdctl | LLGoNoLTO | 346675.0 ms | 336651.8 ms | 10023.2 ms | 89975.0 ms |
| XGo | LLGoFullLTO | 298867.0 ms | 290235.7 ms | 8631.3 ms | 170511.7 ms |
| XGo | LLGoNoLTO | 283394.2 ms | 275196.3 ms | 8197.9 ms | 73579.6 ms |
| K8s_workqueue | LLGoFullLTO | 221304.3 ms | 215035.3 ms | 6269.0 ms | 130357.3 ms |
| K8s_workqueue | LLGoNoLTO | 210049.6 ms | 203804.0 ms | 6245.7 ms | 54465.0 ms |
| Uber_zap | LLGoFullLTO | 190084.3 ms | 184323.4 ms | 5760.9 ms | 107701.1 ms |
| Aws_restjson | LLGoFullLTO | 189234.6 ms | 183047.9 ms | 6186.7 ms | 106028.6 ms |
| Aws_restjson | LLGoNoLTO | 185134.0 ms | 178976.2 ms | 6157.8 ms | 47965.0 ms |
| Uber_zap | LLGoNoLTO | 181581.1 ms | 175976.6 ms | 5604.5 ms | 47251.9 ms |
| Gorm_schema | LLGoFullLTO | 137185.9 ms | 133047.9 ms | 4138.0 ms | 81103.9 ms |
| Gorm_schema | LLGoNoLTO | 131813.9 ms | 127831.6 ms | 3982.3 ms | 34248.6 ms |
| IXGo | Go | 126272.2 ms | 108827.3 ms | 17444.9 ms | 33976.4 ms |
| Toml | LLGoFullLTO | 100847.3 ms | 97249.7 ms | 3597.7 ms | 55512.3 ms |
| Toml | LLGoNoLTO | 99662.7 ms | 96236.2 ms | 3426.5 ms | 26017.1 ms |
| Dustin_humanize | LLGoNoLTO | 66436.2 ms | 63864.9 ms | 2571.3 ms | 17529.3 ms |
| Dustin_humanize | LLGoFullLTO | 65521.1 ms | 62828.6 ms | 2692.5 ms | 34705.4 ms |
| Etcdctl | Go | 63019.9 ms | 54925.6 ms | 8094.3 ms | 17963.7 ms |
| XGo | Go | 59764.9 ms | 52165.2 ms | 7599.7 ms | 17036.4 ms |
| Aws_restjson | Go | 46551.7 ms | 40448.3 ms | 6103.4 ms | 14162.4 ms |
| Uber_zap | Go | 41911.4 ms | 36488.3 ms | 5423.0 ms | 13038.3 ms |
| K8s_workqueue | Go | 41863.4 ms | 36391.0 ms | 5472.4 ms | 12860.9 ms |
| Gorm_schema | Go | 27731.2 ms | 24230.6 ms | 3500.6 ms | 8401.7 ms |
| Toml | Go | 25725.5 ms | 22345.0 ms | 3380.6 ms | 7901.2 ms |
| Dustin_humanize | Go | 21289.5 ms | 18609.1 ms | 2680.4 ms | 6394.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1568418.9 ms | 909957.3 ms | 8 |
| LLGoNoLTO | 1504746.7 ms | 391031.4 ms | 8 |
| Go | 454129.7 ms | 131735.9 ms | 9 |

Dependency download details are in `download-timings.log`.
