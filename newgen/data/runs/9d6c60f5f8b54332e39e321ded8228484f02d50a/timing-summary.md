## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 502694.1 ms | 483540.0 ms | 19154.0 ms | 130560.5 ms |
| Etcdctl | LLGoFullLTO | 483327.2 ms | 463933.4 ms | 19393.8 ms | 267562.1 ms |
| XGo | LLGoNoLTO | 369742.0 ms | 354616.7 ms | 15125.3 ms | 99468.3 ms |
| XGo | LLGoFullLTO | 360032.7 ms | 344337.5 ms | 15695.2 ms | 197971.2 ms |
| K8s_workqueue | LLGoNoLTO | 294261.4 ms | 282521.0 ms | 11740.4 ms | 76158.2 ms |
| K8s_workqueue | LLGoFullLTO | 285189.4 ms | 273319.1 ms | 11870.2 ms | 156909.5 ms |
| Aws_restjson | LLGoNoLTO | 251511.6 ms | 239951.9 ms | 11559.8 ms | 65482.2 ms |
| Uber_zap | LLGoNoLTO | 249154.0 ms | 238260.8 ms | 10893.2 ms | 65054.6 ms |
| Uber_zap | LLGoFullLTO | 241059.0 ms | 230333.7 ms | 10725.3 ms | 129629.9 ms |
| Aws_restjson | LLGoFullLTO | 239856.8 ms | 228775.1 ms | 11081.7 ms | 126775.0 ms |
| Gorm_schema | LLGoNoLTO | 196132.3 ms | 188239.0 ms | 7893.3 ms | 50927.2 ms |
| Gorm_schema | LLGoFullLTO | 184270.8 ms | 176299.8 ms | 7971.0 ms | 101134.4 ms |
| IXGo | Go | 169022.0 ms | 143854.3 ms | 25167.7 ms | 45536.1 ms |
| Toml | LLGoNoLTO | 132399.2 ms | 126326.8 ms | 6072.4 ms | 34470.5 ms |
| Toml | LLGoFullLTO | 124111.3 ms | 117951.0 ms | 6160.3 ms | 65790.6 ms |
| Dustin_humanize | LLGoNoLTO | 91382.9 ms | 86531.4 ms | 4851.4 ms | 24198.1 ms |
| Dustin_humanize | LLGoFullLTO | 84287.7 ms | 79699.6 ms | 4588.1 ms | 42673.0 ms |
| Etcdctl | Go | 83911.2 ms | 71985.4 ms | 11925.7 ms | 23755.8 ms |
| XGo | Go | 76723.3 ms | 66033.7 ms | 10689.6 ms | 21748.1 ms |
| Aws_restjson | Go | 58833.4 ms | 50460.2 ms | 8373.1 ms | 17686.9 ms |
| Uber_zap | Go | 53761.2 ms | 45992.4 ms | 7768.7 ms | 16684.7 ms |
| K8s_workqueue | Go | 53471.0 ms | 45770.2 ms | 7700.8 ms | 16315.6 ms |
| Gorm_schema | Go | 36072.0 ms | 31099.3 ms | 4972.7 ms | 10853.7 ms |
| Toml | Go | 33790.4 ms | 28726.3 ms | 5064.1 ms | 10258.0 ms |
| Dustin_humanize | Go | 27641.4 ms | 23807.5 ms | 3833.9 ms | 8204.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2087277.4 ms | 546319.7 ms | 8 |
| LLGoFullLTO | 2002134.8 ms | 1088445.8 ms | 8 |
| Go | 593225.8 ms | 171043.9 ms | 9 |

Dependency download details are in `download-timings.log`.
