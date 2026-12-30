## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 330234.5 ms | 319907.2 ms | 10327.3 ms | 199389.1 ms |
| Etcdctl | LLGoNoLTO | 315471.8 ms | 304843.2 ms | 10628.7 ms | 81643.6 ms |
| XGo | LLGoFullLTO | 259393.5 ms | 250932.7 ms | 8460.8 ms | 148529.6 ms |
| XGo | LLGoNoLTO | 241277.2 ms | 233150.0 ms | 8127.2 ms | 64745.2 ms |
| K8s_workqueue | LLGoFullLTO | 187058.6 ms | 180761.0 ms | 6297.5 ms | 109096.4 ms |
| K8s_workqueue | LLGoNoLTO | 175744.6 ms | 169453.2 ms | 6291.4 ms | 45380.0 ms |
| Uber_zap | LLGoFullLTO | 169978.7 ms | 163528.0 ms | 6450.7 ms | 95295.5 ms |
| Aws_restjson | LLGoNoLTO | 165531.0 ms | 159061.0 ms | 6470.0 ms | 42815.2 ms |
| Aws_restjson | LLGoFullLTO | 163204.6 ms | 157047.8 ms | 6156.7 ms | 90130.5 ms |
| Uber_zap | LLGoNoLTO | 160108.6 ms | 154221.9 ms | 5886.7 ms | 41478.1 ms |
| Gorm_schema | LLGoFullLTO | 118952.0 ms | 114699.1 ms | 4252.9 ms | 69247.6 ms |
| Gorm_schema | LLGoNoLTO | 117514.9 ms | 113012.8 ms | 4502.1 ms | 30458.8 ms |
| IXGo | Go | 106464.5 ms | 92200.5 ms | 14263.9 ms | 28776.0 ms |
| Toml | LLGoNoLTO | 88384.9 ms | 84622.5 ms | 3762.4 ms | 23002.3 ms |
| Toml | LLGoFullLTO | 87412.8 ms | 83587.9 ms | 3824.9 ms | 47984.9 ms |
| Dustin_humanize | LLGoNoLTO | 58498.7 ms | 55817.5 ms | 2681.1 ms | 15383.2 ms |
| Dustin_humanize | LLGoFullLTO | 54616.6 ms | 51940.7 ms | 2675.9 ms | 28265.5 ms |
| Etcdctl | Go | 53702.0 ms | 47012.8 ms | 6689.2 ms | 15238.6 ms |
| XGo | Go | 49144.3 ms | 43167.6 ms | 5976.6 ms | 13883.4 ms |
| Aws_restjson | Go | 38419.5 ms | 33430.9 ms | 4988.6 ms | 11505.1 ms |
| Uber_zap | Go | 36437.4 ms | 31877.2 ms | 4560.3 ms | 11198.3 ms |
| K8s_workqueue | Go | 34934.6 ms | 30282.0 ms | 4652.6 ms | 10661.5 ms |
| Gorm_schema | Go | 23778.9 ms | 20799.0 ms | 2979.8 ms | 7286.3 ms |
| Toml | Go | 22811.4 ms | 19956.7 ms | 2854.6 ms | 6881.2 ms |
| Dustin_humanize | Go | 18125.8 ms | 15840.5 ms | 2285.3 ms | 5334.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1370851.2 ms | 787939.1 ms | 8 |
| LLGoNoLTO | 1322531.8 ms | 344906.3 ms | 8 |
| Go | 383818.3 ms | 110765.2 ms | 9 |

Dependency download details are in `download-timings.log`.
