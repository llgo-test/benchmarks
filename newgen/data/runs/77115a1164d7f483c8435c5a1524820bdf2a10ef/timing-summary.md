## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 437106.0 ms | 422934.3 ms | 14171.7 ms | 254566.0 ms |
| Etcdctl | LLGoNoLTO | 428342.1 ms | 414336.3 ms | 14005.8 ms | 110833.1 ms |
| XGo | LLGoNoLTO | 327490.7 ms | 316145.5 ms | 11345.1 ms | 84237.6 ms |
| XGo | LLGoFullLTO | 324303.5 ms | 313048.4 ms | 11255.1 ms | 180325.1 ms |
| K8s_workqueue | LLGoNoLTO | 238315.0 ms | 229799.7 ms | 8515.3 ms | 61204.8 ms |
| K8s_workqueue | LLGoFullLTO | 234039.1 ms | 225586.3 ms | 8452.7 ms | 131391.0 ms |
| Aws_restjson | LLGoFullLTO | 219308.6 ms | 210773.8 ms | 8534.8 ms | 120108.6 ms |
| Aws_restjson | LLGoNoLTO | 218030.2 ms | 209370.3 ms | 8659.9 ms | 56116.2 ms |
| Uber_zap | LLGoNoLTO | 204732.9 ms | 196860.6 ms | 7872.3 ms | 52544.9 ms |
| Uber_zap | LLGoFullLTO | 203079.3 ms | 195088.3 ms | 7991.0 ms | 110965.1 ms |
| IXGo | Go | 170860.2 ms | 145464.4 ms | 25395.8 ms | 45680.3 ms |
| Gorm_schema | LLGoFullLTO | 159901.4 ms | 153839.5 ms | 6061.9 ms | 91467.3 ms |
| Gorm_schema | LLGoNoLTO | 158287.0 ms | 152221.1 ms | 6065.8 ms | 40688.8 ms |
| Toml | LLGoNoLTO | 117174.1 ms | 112306.3 ms | 4867.7 ms | 30165.8 ms |
| Toml | LLGoFullLTO | 112763.2 ms | 107834.3 ms | 4928.9 ms | 61425.6 ms |
| Etcdctl | Go | 85447.7 ms | 73498.2 ms | 11949.5 ms | 24342.8 ms |
| Dustin_humanize | LLGoNoLTO | 82297.9 ms | 78088.7 ms | 4209.2 ms | 21588.0 ms |
| XGo | Go | 76770.9 ms | 66088.0 ms | 10682.9 ms | 21877.2 ms |
| Dustin_humanize | LLGoFullLTO | 74701.5 ms | 70974.7 ms | 3726.8 ms | 38801.1 ms |
| Aws_restjson | Go | 58505.7 ms | 50049.8 ms | 8455.9 ms | 17520.1 ms |
| K8s_workqueue | Go | 54840.0 ms | 46934.9 ms | 7905.1 ms | 16772.0 ms |
| Uber_zap | Go | 53896.9 ms | 46251.4 ms | 7645.6 ms | 16783.9 ms |
| Gorm_schema | Go | 36358.2 ms | 31312.4 ms | 5045.7 ms | 10964.1 ms |
| Toml | Go | 34139.1 ms | 29138.9 ms | 5000.2 ms | 10413.4 ms |
| Dustin_humanize | Go | 27285.7 ms | 23487.5 ms | 3798.3 ms | 8057.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1774669.7 ms | 457379.3 ms | 8 |
| LLGoFullLTO | 1765202.6 ms | 989049.9 ms | 8 |
| Go | 598104.4 ms | 172411.0 ms | 9 |

Dependency download details are in `download-timings.log`.
