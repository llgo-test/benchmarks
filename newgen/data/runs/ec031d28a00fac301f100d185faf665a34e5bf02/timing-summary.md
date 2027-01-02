## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 467389.9 ms | 452781.4 ms | 14608.5 ms | 275652.1 ms |
| Etcdctl | LLGoNoLTO | 457480.7 ms | 442822.2 ms | 14658.5 ms | 117941.8 ms |
| XGo | LLGoNoLTO | 349593.5 ms | 337785.0 ms | 11808.5 ms | 89862.4 ms |
| XGo | LLGoFullLTO | 346304.9 ms | 334812.2 ms | 11492.7 ms | 196746.6 ms |
| K8s_workqueue | LLGoFullLTO | 254878.7 ms | 246171.5 ms | 8707.2 ms | 145185.6 ms |
| K8s_workqueue | LLGoNoLTO | 252541.1 ms | 243980.3 ms | 8560.8 ms | 64628.1 ms |
| Aws_restjson | LLGoNoLTO | 234043.6 ms | 225104.1 ms | 8939.5 ms | 59955.0 ms |
| Aws_restjson | LLGoFullLTO | 231907.1 ms | 223249.8 ms | 8657.3 ms | 128515.1 ms |
| Uber_zap | LLGoFullLTO | 215216.9 ms | 207155.7 ms | 8061.3 ms | 119155.4 ms |
| Uber_zap | LLGoNoLTO | 215152.5 ms | 207269.7 ms | 7882.8 ms | 55129.4 ms |
| Gorm_schema | LLGoFullLTO | 173414.1 ms | 167178.5 ms | 6235.5 ms | 100087.0 ms |
| Gorm_schema | LLGoNoLTO | 172332.5 ms | 166226.8 ms | 6105.6 ms | 44202.7 ms |
| IXGo | Go | 168771.4 ms | 143105.2 ms | 25666.2 ms | 45226.7 ms |
| Toml | LLGoNoLTO | 124193.8 ms | 119203.2 ms | 4990.6 ms | 31855.4 ms |
| Toml | LLGoFullLTO | 121184.7 ms | 116281.3 ms | 4903.4 ms | 67300.6 ms |
| Dustin_humanize | LLGoNoLTO | 85728.5 ms | 81492.7 ms | 4235.8 ms | 22338.7 ms |
| Etcdctl | Go | 84038.3 ms | 72314.5 ms | 11723.8 ms | 23715.3 ms |
| Dustin_humanize | LLGoFullLTO | 80623.7 ms | 76679.7 ms | 3943.9 ms | 42378.0 ms |
| XGo | Go | 76225.9 ms | 65738.1 ms | 10487.8 ms | 21593.5 ms |
| Aws_restjson | Go | 58495.1 ms | 50017.1 ms | 8478.0 ms | 17603.1 ms |
| Uber_zap | Go | 53843.6 ms | 46320.9 ms | 7522.7 ms | 16733.9 ms |
| K8s_workqueue | Go | 53108.5 ms | 45349.7 ms | 7758.8 ms | 16103.5 ms |
| Gorm_schema | Go | 36205.2 ms | 31287.9 ms | 4917.3 ms | 10883.3 ms |
| Toml | Go | 33496.0 ms | 28496.9 ms | 4999.1 ms | 10124.4 ms |
| Dustin_humanize | Go | 27383.0 ms | 23575.0 ms | 3808.0 ms | 8217.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1891066.2 ms | 485913.5 ms | 8 |
| LLGoFullLTO | 1890919.9 ms | 1075020.3 ms | 8 |
| Go | 591567.0 ms | 170201.4 ms | 9 |

Dependency download details are in `download-timings.log`.
