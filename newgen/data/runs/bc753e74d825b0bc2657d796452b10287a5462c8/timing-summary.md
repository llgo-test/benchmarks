## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 353397.1 ms | 344370.6 ms | 9026.5 ms | 215081.6 ms |
| Etcdctl | LLGoNoLTO | 324917.0 ms | 316117.4 ms | 8799.6 ms | 83533.0 ms |
| XGo | LLGoFullLTO | 262822.8 ms | 255685.4 ms | 7137.4 ms | 151373.2 ms |
| XGo | LLGoNoLTO | 261459.5 ms | 253858.0 ms | 7601.5 ms | 67357.8 ms |
| K8s_workqueue | LLGoFullLTO | 201304.7 ms | 195683.2 ms | 5621.5 ms | 118531.8 ms |
| K8s_workqueue | LLGoNoLTO | 187263.9 ms | 181889.8 ms | 5374.1 ms | 47832.2 ms |
| Uber_zap | LLGoFullLTO | 175728.8 ms | 170599.5 ms | 5129.3 ms | 99855.3 ms |
| Aws_restjson | LLGoFullLTO | 172567.4 ms | 167137.5 ms | 5429.8 ms | 96815.6 ms |
| Aws_restjson | LLGoNoLTO | 168498.5 ms | 162967.3 ms | 5531.2 ms | 43325.1 ms |
| Uber_zap | LLGoNoLTO | 168098.0 ms | 163157.0 ms | 4941.0 ms | 43011.0 ms |
| Gorm_schema | LLGoFullLTO | 127363.6 ms | 123644.9 ms | 3718.7 ms | 75469.3 ms |
| Gorm_schema | LLGoNoLTO | 121447.1 ms | 117789.2 ms | 3657.9 ms | 31110.4 ms |
| IXGo | Go | 111642.6 ms | 97695.4 ms | 13947.3 ms | 29855.7 ms |
| Toml | LLGoFullLTO | 89978.8 ms | 86951.2 ms | 3027.5 ms | 49858.8 ms |
| Toml | LLGoNoLTO | 88763.3 ms | 85891.8 ms | 2871.5 ms | 22879.0 ms |
| Dustin_humanize | LLGoNoLTO | 59431.4 ms | 57193.4 ms | 2238.0 ms | 15347.1 ms |
| Dustin_humanize | LLGoFullLTO | 59320.9 ms | 56921.5 ms | 2399.4 ms | 31260.4 ms |
| Etcdctl | Go | 56655.7 ms | 50197.6 ms | 6458.2 ms | 15964.6 ms |
| XGo | Go | 50789.1 ms | 45138.3 ms | 5650.8 ms | 14458.2 ms |
| Aws_restjson | Go | 40206.0 ms | 35560.5 ms | 4645.5 ms | 11988.0 ms |
| Uber_zap | Go | 36298.6 ms | 32080.9 ms | 4217.7 ms | 11218.4 ms |
| K8s_workqueue | Go | 36142.0 ms | 31964.2 ms | 4177.7 ms | 10971.9 ms |
| Gorm_schema | Go | 24694.2 ms | 21949.7 ms | 2744.5 ms | 7456.2 ms |
| Toml | Go | 22647.3 ms | 20025.7 ms | 2621.5 ms | 6828.4 ms |
| Dustin_humanize | Go | 18854.9 ms | 16839.9 ms | 2014.9 ms | 5541.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1442484.1 ms | 838246.1 ms | 8 |
| LLGoNoLTO | 1379878.8 ms | 354395.6 ms | 8 |
| Go | 397930.4 ms | 114282.9 ms | 9 |

Dependency download details are in `download-timings.log`.
