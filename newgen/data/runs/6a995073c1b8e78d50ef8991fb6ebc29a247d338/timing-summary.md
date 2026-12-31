## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 447881.8 ms | 436778.3 ms | 11103.5 ms | 268100.4 ms |
| Etcdctl | LLGoNoLTO | 426963.2 ms | 416322.1 ms | 10641.1 ms | 110489.6 ms |
| XGo | LLGoFullLTO | 345309.4 ms | 336166.8 ms | 9142.6 ms | 195380.6 ms |
| XGo | LLGoNoLTO | 343164.1 ms | 334479.1 ms | 8685.1 ms | 88462.5 ms |
| K8s_workqueue | LLGoFullLTO | 255534.7 ms | 248832.0 ms | 6702.7 ms | 148884.8 ms |
| K8s_workqueue | LLGoNoLTO | 245787.5 ms | 239178.0 ms | 6609.5 ms | 63452.4 ms |
| Uber_zap | LLGoNoLTO | 227318.5 ms | 221012.6 ms | 6305.9 ms | 59020.0 ms |
| Uber_zap | LLGoFullLTO | 227088.7 ms | 220729.1 ms | 6359.6 ms | 127458.0 ms |
| Aws_restjson | LLGoNoLTO | 224561.3 ms | 217819.2 ms | 6742.1 ms | 58126.8 ms |
| Aws_restjson | LLGoFullLTO | 223652.8 ms | 216862.4 ms | 6790.4 ms | 123617.8 ms |
| Gorm_schema | LLGoFullLTO | 163589.4 ms | 158989.7 ms | 4599.7 ms | 94916.4 ms |
| Gorm_schema | LLGoNoLTO | 162507.0 ms | 157849.1 ms | 4657.8 ms | 42217.3 ms |
| IXGo | Go | 155895.7 ms | 136420.0 ms | 19475.7 ms | 41788.1 ms |
| Toml | LLGoNoLTO | 118618.3 ms | 114791.5 ms | 3826.8 ms | 30914.9 ms |
| Toml | LLGoFullLTO | 115533.6 ms | 111934.4 ms | 3599.2 ms | 63911.5 ms |
| Dustin_humanize | LLGoNoLTO | 81285.8 ms | 78276.5 ms | 3009.3 ms | 21339.3 ms |
| Etcdctl | Go | 78138.8 ms | 69054.5 ms | 9084.3 ms | 22113.2 ms |
| Dustin_humanize | LLGoFullLTO | 77193.3 ms | 74294.5 ms | 2898.8 ms | 40590.4 ms |
| XGo | Go | 71784.8 ms | 63623.6 ms | 8161.2 ms | 20275.5 ms |
| Aws_restjson | Go | 55194.3 ms | 48674.1 ms | 6520.3 ms | 16497.8 ms |
| Uber_zap | Go | 50121.1 ms | 44410.1 ms | 5711.0 ms | 15365.7 ms |
| K8s_workqueue | Go | 49553.4 ms | 43729.5 ms | 5823.8 ms | 14951.5 ms |
| Gorm_schema | Go | 34071.1 ms | 30195.3 ms | 3875.8 ms | 10282.1 ms |
| Toml | Go | 31603.8 ms | 27850.6 ms | 3753.2 ms | 9514.6 ms |
| Dustin_humanize | Go | 25999.9 ms | 23078.4 ms | 2921.5 ms | 7659.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1855783.7 ms | 1062859.9 ms | 8 |
| LLGoNoLTO | 1830205.7 ms | 474022.8 ms | 8 |
| Go | 552362.9 ms | 158448.3 ms | 9 |

Dependency download details are in `download-timings.log`.
