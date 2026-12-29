## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 419006.3 ms | 402740.4 ms | 16265.9 ms | 239450.5 ms |
| Etcdctl | LLGoNoLTO | 409242.3 ms | 392459.4 ms | 16782.9 ms | 105726.6 ms |
| XGo | LLGoFullLTO | 325890.6 ms | 313496.8 ms | 12393.8 ms | 178342.2 ms |
| XGo | LLGoNoLTO | 321935.4 ms | 308879.3 ms | 13056.1 ms | 83223.1 ms |
| K8s_workqueue | LLGoFullLTO | 244593.9 ms | 235291.5 ms | 9302.5 ms | 137237.3 ms |
| K8s_workqueue | LLGoNoLTO | 240625.5 ms | 231401.2 ms | 9224.3 ms | 62091.3 ms |
| Aws_restjson | LLGoNoLTO | 205027.2 ms | 196803.8 ms | 8223.4 ms | 53037.6 ms |
| Uber_zap | LLGoNoLTO | 203882.8 ms | 195134.9 ms | 8748.0 ms | 52923.6 ms |
| Aws_restjson | LLGoFullLTO | 200917.7 ms | 192468.7 ms | 8449.0 ms | 108114.5 ms |
| Uber_zap | LLGoFullLTO | 199425.3 ms | 191255.2 ms | 8170.1 ms | 108414.2 ms |
| Gorm_schema | LLGoNoLTO | 158479.2 ms | 152158.3 ms | 6320.9 ms | 41088.3 ms |
| Gorm_schema | LLGoFullLTO | 155126.3 ms | 148827.8 ms | 6298.5 ms | 86512.3 ms |
| Toml | LLGoNoLTO | 108206.6 ms | 103477.7 ms | 4728.9 ms | 27999.0 ms |
| IXGo | Go | 106457.3 ms | 93782.4 ms | 12675.0 ms | 28363.8 ms |
| Toml | LLGoFullLTO | 104291.9 ms | 99542.7 ms | 4749.2 ms | 55877.7 ms |
| Dustin_humanize | LLGoNoLTO | 71348.6 ms | 68052.3 ms | 3296.3 ms | 18651.7 ms |
| Dustin_humanize | LLGoFullLTO | 68194.4 ms | 64673.2 ms | 3521.2 ms | 34651.0 ms |
| Etcdctl | Go | 54947.5 ms | 48764.7 ms | 6182.8 ms | 15629.7 ms |
| XGo | Go | 50300.4 ms | 44830.0 ms | 5470.4 ms | 14246.8 ms |
| Aws_restjson | Go | 38191.8 ms | 33812.1 ms | 4379.8 ms | 11421.5 ms |
| K8s_workqueue | Go | 34808.1 ms | 30753.0 ms | 4055.1 ms | 10557.3 ms |
| Uber_zap | Go | 34727.2 ms | 30910.0 ms | 3817.2 ms | 10674.0 ms |
| Gorm_schema | Go | 23267.7 ms | 20767.1 ms | 2500.5 ms | 6968.0 ms |
| Toml | Go | 22088.5 ms | 19525.0 ms | 2563.5 ms | 6660.3 ms |
| Dustin_humanize | Go | 17856.3 ms | 15856.0 ms | 2000.3 ms | 5261.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1718747.6 ms | 444741.2 ms | 8 |
| LLGoFullLTO | 1717446.6 ms | 948599.7 ms | 8 |
| Go | 382645.0 ms | 109783.3 ms | 9 |

Dependency download details are in `download-timings.log`.
