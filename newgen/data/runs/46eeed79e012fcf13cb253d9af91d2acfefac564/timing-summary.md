## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 424788.6 ms | 407875.8 ms | 16912.8 ms | 244042.2 ms |
| Etcdctl | LLGoNoLTO | 406367.5 ms | 389636.3 ms | 16731.2 ms | 105430.1 ms |
| XGo | LLGoFullLTO | 334106.3 ms | 319874.2 ms | 14232.1 ms | 184395.9 ms |
| XGo | LLGoNoLTO | 327395.1 ms | 313058.8 ms | 14336.3 ms | 84666.8 ms |
| K8s_workqueue | LLGoFullLTO | 246476.8 ms | 236377.6 ms | 10099.2 ms | 139315.7 ms |
| K8s_workqueue | LLGoNoLTO | 243712.4 ms | 233201.5 ms | 10511.0 ms | 62972.0 ms |
| Uber_zap | LLGoNoLTO | 209577.9 ms | 200147.3 ms | 9430.5 ms | 54587.2 ms |
| Aws_restjson | LLGoNoLTO | 208680.1 ms | 198765.1 ms | 9914.9 ms | 54134.2 ms |
| Aws_restjson | LLGoFullLTO | 206353.4 ms | 197301.6 ms | 9051.8 ms | 110882.7 ms |
| Uber_zap | LLGoFullLTO | 206019.4 ms | 196635.8 ms | 9383.5 ms | 113164.0 ms |
| Gorm_schema | LLGoNoLTO | 161502.5 ms | 154445.7 ms | 7056.9 ms | 41781.4 ms |
| Gorm_schema | LLGoFullLTO | 161239.9 ms | 154318.1 ms | 6921.8 ms | 89650.1 ms |
| IXGo | Go | 112975.6 ms | 98546.0 ms | 14429.6 ms | 30248.4 ms |
| Toml | LLGoNoLTO | 112944.9 ms | 107845.0 ms | 5099.9 ms | 29270.5 ms |
| Toml | LLGoFullLTO | 107874.4 ms | 102786.8 ms | 5087.6 ms | 57939.2 ms |
| Dustin_humanize | LLGoNoLTO | 73601.8 ms | 69931.1 ms | 3670.7 ms | 19271.3 ms |
| Dustin_humanize | LLGoFullLTO | 71111.0 ms | 67423.9 ms | 3687.1 ms | 36272.6 ms |
| Etcdctl | Go | 56554.5 ms | 49986.0 ms | 6568.5 ms | 16112.7 ms |
| XGo | Go | 52056.7 ms | 46211.5 ms | 5845.1 ms | 14808.1 ms |
| Aws_restjson | Go | 40118.0 ms | 35389.6 ms | 4728.4 ms | 12101.8 ms |
| Uber_zap | Go | 37549.9 ms | 33161.7 ms | 4388.2 ms | 11740.7 ms |
| K8s_workqueue | Go | 36812.0 ms | 32415.9 ms | 4396.1 ms | 11256.6 ms |
| Gorm_schema | Go | 24554.0 ms | 21733.8 ms | 2820.2 ms | 7464.9 ms |
| Toml | Go | 23681.8 ms | 20816.1 ms | 2865.7 ms | 7261.5 ms |
| Dustin_humanize | Go | 18822.3 ms | 16691.9 ms | 2130.4 ms | 5607.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1757969.7 ms | 975662.4 ms | 8 |
| LLGoNoLTO | 1743782.2 ms | 452113.7 ms | 8 |
| Go | 403124.7 ms | 116602.1 ms | 9 |

Dependency download details are in `download-timings.log`.
