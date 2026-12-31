## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 340729.9 ms | 332058.8 ms | 8671.1 ms | 208932.9 ms |
| Etcdctl | LLGoNoLTO | 310344.7 ms | 302049.9 ms | 8294.8 ms | 80301.8 ms |
| XGo | LLGoFullLTO | 261515.8 ms | 254266.4 ms | 7249.4 ms | 151685.4 ms |
| XGo | LLGoNoLTO | 251645.9 ms | 244750.2 ms | 6895.7 ms | 64941.2 ms |
| K8s_workqueue | LLGoFullLTO | 191150.5 ms | 185948.2 ms | 5202.3 ms | 114153.3 ms |
| K8s_workqueue | LLGoNoLTO | 178750.6 ms | 173692.8 ms | 5057.8 ms | 46119.6 ms |
| Uber_zap | LLGoFullLTO | 166508.4 ms | 161726.4 ms | 4782.0 ms | 96275.9 ms |
| Aws_restjson | LLGoNoLTO | 165821.8 ms | 160358.7 ms | 5463.0 ms | 42984.2 ms |
| Aws_restjson | LLGoFullLTO | 165360.4 ms | 160180.6 ms | 5179.8 ms | 93380.9 ms |
| Uber_zap | LLGoNoLTO | 163833.8 ms | 158948.9 ms | 4884.9 ms | 42510.2 ms |
| Gorm_schema | LLGoFullLTO | 122199.4 ms | 118483.3 ms | 3716.0 ms | 72459.3 ms |
| Gorm_schema | LLGoNoLTO | 116841.1 ms | 113453.9 ms | 3387.2 ms | 30359.2 ms |
| IXGo | Go | 109320.4 ms | 95697.2 ms | 13623.2 ms | 29232.8 ms |
| Toml | LLGoNoLTO | 86581.8 ms | 83670.2 ms | 2911.6 ms | 22593.6 ms |
| Toml | LLGoFullLTO | 85956.8 ms | 83193.1 ms | 2763.7 ms | 48494.8 ms |
| Dustin_humanize | LLGoNoLTO | 58991.3 ms | 56696.3 ms | 2295.1 ms | 15555.4 ms |
| Dustin_humanize | LLGoFullLTO | 57956.7 ms | 55742.0 ms | 2214.7 ms | 31040.2 ms |
| Etcdctl | Go | 56053.5 ms | 49558.2 ms | 6495.3 ms | 15886.7 ms |
| XGo | Go | 51651.4 ms | 45812.6 ms | 5838.8 ms | 14621.0 ms |
| Aws_restjson | Go | 40386.5 ms | 35577.8 ms | 4808.8 ms | 12426.5 ms |
| K8s_workqueue | Go | 36096.0 ms | 31935.0 ms | 4161.0 ms | 11023.4 ms |
| Uber_zap | Go | 35984.0 ms | 31934.9 ms | 4049.1 ms | 11173.2 ms |
| Gorm_schema | Go | 24220.9 ms | 21548.2 ms | 2672.7 ms | 7300.8 ms |
| Toml | Go | 22888.7 ms | 20244.3 ms | 2644.5 ms | 6951.2 ms |
| Dustin_humanize | Go | 18261.0 ms | 16217.9 ms | 2043.1 ms | 5349.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1391377.8 ms | 816422.8 ms | 8 |
| LLGoNoLTO | 1332811.0 ms | 345365.3 ms | 8 |
| Go | 394862.5 ms | 113965.5 ms | 9 |

Dependency download details are in `download-timings.log`.
