## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 455142.6 ms | 440837.8 ms | 14304.7 ms | 262821.3 ms |
| Etcdctl | LLGoNoLTO | 455047.8 ms | 440841.5 ms | 14206.3 ms | 117962.3 ms |
| XGo | LLGoNoLTO | 372575.0 ms | 360567.0 ms | 12008.0 ms | 96308.4 ms |
| XGo | LLGoFullLTO | 358327.7 ms | 346800.3 ms | 11527.4 ms | 196742.4 ms |
| K8s_workqueue | LLGoNoLTO | 263844.8 ms | 255289.4 ms | 8555.4 ms | 68107.7 ms |
| K8s_workqueue | LLGoFullLTO | 263722.8 ms | 254887.0 ms | 8835.8 ms | 148370.7 ms |
| Aws_restjson | LLGoNoLTO | 242099.5 ms | 233302.1 ms | 8797.5 ms | 62719.0 ms |
| Uber_zap | LLGoNoLTO | 241682.2 ms | 233865.3 ms | 7816.9 ms | 62712.4 ms |
| Uber_zap | LLGoFullLTO | 236539.4 ms | 228333.9 ms | 8205.5 ms | 128616.5 ms |
| Aws_restjson | LLGoFullLTO | 231931.2 ms | 223319.7 ms | 8611.5 ms | 123788.4 ms |
| Gorm_schema | LLGoNoLTO | 172672.2 ms | 166789.3 ms | 5882.8 ms | 44749.7 ms |
| IXGo | Go | 170978.6 ms | 145026.1 ms | 25952.4 ms | 45865.2 ms |
| Gorm_schema | LLGoFullLTO | 170020.4 ms | 164086.6 ms | 5933.8 ms | 96267.8 ms |
| Toml | LLGoNoLTO | 128453.8 ms | 123565.1 ms | 4888.7 ms | 33468.5 ms |
| Toml | LLGoFullLTO | 121083.8 ms | 116243.0 ms | 4840.8 ms | 64738.9 ms |
| Dustin_humanize | LLGoNoLTO | 86466.6 ms | 82736.7 ms | 3730.0 ms | 22730.7 ms |
| Etcdctl | Go | 84420.7 ms | 72482.9 ms | 11937.8 ms | 23803.9 ms |
| Dustin_humanize | LLGoFullLTO | 81989.5 ms | 78149.7 ms | 3839.9 ms | 42180.3 ms |
| XGo | Go | 77294.6 ms | 66490.9 ms | 10803.8 ms | 22480.9 ms |
| Aws_restjson | Go | 59163.2 ms | 50568.3 ms | 8595.0 ms | 17784.6 ms |
| Uber_zap | Go | 53571.0 ms | 45927.7 ms | 7643.3 ms | 16631.8 ms |
| K8s_workqueue | Go | 53536.3 ms | 45752.6 ms | 7783.7 ms | 16401.6 ms |
| Gorm_schema | Go | 35920.9 ms | 30959.1 ms | 4961.7 ms | 10899.7 ms |
| Toml | Go | 34036.4 ms | 29010.8 ms | 5025.6 ms | 10297.1 ms |
| Dustin_humanize | Go | 27690.0 ms | 23825.3 ms | 3864.7 ms | 8286.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1962841.9 ms | 508758.8 ms | 8 |
| LLGoFullLTO | 1918757.5 ms | 1063526.3 ms | 8 |
| Go | 596611.6 ms | 172450.9 ms | 9 |

Dependency download details are in `download-timings.log`.
