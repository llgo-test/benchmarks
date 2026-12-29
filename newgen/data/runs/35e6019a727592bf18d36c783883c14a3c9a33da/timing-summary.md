## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| XGo | LLGoFullLTO | 266205.3 ms | 257709.8 ms | 8495.6 ms | 153830.3 ms |
| XGo | LLGoNoLTO | 247422.0 ms | 239664.3 ms | 7757.7 ms | 66420.1 ms |
| K8s_workqueue | LLGoFullLTO | 191135.3 ms | 185403.2 ms | 5732.1 ms | 112712.7 ms |
| K8s_workqueue | LLGoNoLTO | 183186.1 ms | 177401.4 ms | 5784.7 ms | 47256.6 ms |
| Uber_zap | LLGoFullLTO | 172600.1 ms | 166851.0 ms | 5749.1 ms | 97764.1 ms |
| Aws_restjson | LLGoFullLTO | 169453.6 ms | 163352.7 ms | 6100.9 ms | 93943.9 ms |
| Uber_zap | LLGoNoLTO | 167220.2 ms | 161393.8 ms | 5826.4 ms | 43340.3 ms |
| Aws_restjson | LLGoNoLTO | 165592.5 ms | 159694.9 ms | 5897.6 ms | 42712.9 ms |
| Gorm_schema | LLGoFullLTO | 122862.0 ms | 118998.7 ms | 3863.3 ms | 72824.7 ms |
| Gorm_schema | LLGoNoLTO | 117694.9 ms | 113912.5 ms | 3782.4 ms | 30567.6 ms |
| IXGo | Go | 107234.7 ms | 94098.8 ms | 13135.9 ms | 28651.1 ms |
| Toml | LLGoNoLTO | 89495.4 ms | 86204.8 ms | 3290.6 ms | 23285.1 ms |
| Toml | LLGoFullLTO | 86085.3 ms | 82931.1 ms | 3154.2 ms | 47831.2 ms |
| Dustin_humanize | LLGoNoLTO | 58873.0 ms | 56427.5 ms | 2445.6 ms | 15452.8 ms |
| Dustin_humanize | LLGoFullLTO | 57981.1 ms | 55456.4 ms | 2524.6 ms | 30625.9 ms |
| Etcdctl | Go | 55154.6 ms | 48889.5 ms | 6265.1 ms | 15530.5 ms |
| XGo | Go | 51314.9 ms | 45550.2 ms | 5764.7 ms | 14548.2 ms |
| Aws_restjson | Go | 39853.5 ms | 35157.7 ms | 4695.9 ms | 11969.7 ms |
| Uber_zap | Go | 35584.2 ms | 31577.4 ms | 4006.8 ms | 11053.0 ms |
| K8s_workqueue | Go | 35574.8 ms | 31492.7 ms | 4082.0 ms | 10792.9 ms |
| Gorm_schema | Go | 23869.0 ms | 21173.2 ms | 2695.8 ms | 7142.8 ms |
| Toml | Go | 23003.4 ms | 20275.2 ms | 2728.2 ms | 6986.6 ms |
| Dustin_humanize | Go | 17628.8 ms | 15689.8 ms | 1939.0 ms | 5240.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1066322.7 ms | 609532.7 ms | 7 |
| LLGoNoLTO | 1029484.1 ms | 269035.5 ms | 7 |
| Go | 389218.0 ms | 111915.4 ms | 9 |

Dependency download details are in `download-timings.log`.
