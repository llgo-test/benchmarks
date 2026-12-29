## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 415476.1 ms | 399251.3 ms | 16224.8 ms | 237205.5 ms |
| Etcdctl | LLGoNoLTO | 401374.9 ms | 385936.7 ms | 15438.2 ms | 103786.4 ms |
| XGo | LLGoNoLTO | 320444.0 ms | 307315.1 ms | 13128.9 ms | 82847.0 ms |
| XGo | LLGoFullLTO | 317814.8 ms | 304889.2 ms | 12925.6 ms | 174993.4 ms |
| K8s_workqueue | LLGoFullLTO | 245926.1 ms | 236839.5 ms | 9086.6 ms | 138561.2 ms |
| K8s_workqueue | LLGoNoLTO | 235068.3 ms | 226080.2 ms | 8988.1 ms | 60558.4 ms |
| Aws_restjson | LLGoNoLTO | 205375.9 ms | 196702.5 ms | 8673.4 ms | 53201.6 ms |
| Uber_zap | LLGoNoLTO | 202152.2 ms | 193475.6 ms | 8676.6 ms | 52473.8 ms |
| Aws_restjson | LLGoFullLTO | 202013.8 ms | 193635.4 ms | 8378.5 ms | 108977.9 ms |
| Uber_zap | LLGoFullLTO | 201949.3 ms | 193387.2 ms | 8562.1 ms | 110452.8 ms |
| Gorm_schema | LLGoNoLTO | 158017.8 ms | 151489.4 ms | 6528.5 ms | 40859.5 ms |
| Gorm_schema | LLGoFullLTO | 154400.5 ms | 147861.2 ms | 6539.3 ms | 86544.1 ms |
| IXGo | Go | 111503.3 ms | 97480.5 ms | 14022.8 ms | 29836.5 ms |
| Toml | LLGoNoLTO | 106876.8 ms | 102397.2 ms | 4479.6 ms | 27700.1 ms |
| Toml | LLGoFullLTO | 105820.8 ms | 100997.2 ms | 4823.6 ms | 56988.6 ms |
| Dustin_humanize | LLGoNoLTO | 71025.1 ms | 67512.7 ms | 3512.3 ms | 18595.2 ms |
| Dustin_humanize | LLGoFullLTO | 67808.3 ms | 64410.4 ms | 3397.9 ms | 34771.0 ms |
| Etcdctl | Go | 56300.1 ms | 49726.9 ms | 6573.3 ms | 16023.0 ms |
| XGo | Go | 49978.1 ms | 44445.3 ms | 5532.8 ms | 14043.9 ms |
| Aws_restjson | Go | 38894.5 ms | 34384.9 ms | 4509.6 ms | 11738.8 ms |
| K8s_workqueue | Go | 35017.3 ms | 30894.9 ms | 4122.4 ms | 10568.8 ms |
| Uber_zap | Go | 34968.0 ms | 31082.3 ms | 3885.7 ms | 10780.7 ms |
| Gorm_schema | Go | 23481.1 ms | 20917.9 ms | 2563.2 ms | 7036.0 ms |
| Toml | Go | 21772.6 ms | 19272.5 ms | 2500.1 ms | 6606.8 ms |
| Dustin_humanize | Go | 18587.7 ms | 16517.6 ms | 2070.1 ms | 5552.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1711209.7 ms | 948494.5 ms | 8 |
| LLGoNoLTO | 1700335.1 ms | 440022.0 ms | 8 |
| Go | 390502.7 ms | 112186.9 ms | 9 |

Dependency download details are in `download-timings.log`.
