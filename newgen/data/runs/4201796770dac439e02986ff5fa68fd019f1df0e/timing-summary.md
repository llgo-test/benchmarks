## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 361789.1 ms | 349436.0 ms | 12353.1 ms | 210781.4 ms |
| Etcdctl | LLGoNoLTO | 353856.6 ms | 341707.6 ms | 12149.0 ms | 91358.7 ms |
| XGo | LLGoNoLTO | 282589.0 ms | 272394.3 ms | 10194.7 ms | 72927.9 ms |
| XGo | LLGoFullLTO | 275621.9 ms | 265709.9 ms | 9912.0 ms | 152829.6 ms |
| K8s_workqueue | LLGoFullLTO | 204992.3 ms | 197687.1 ms | 7305.2 ms | 115525.9 ms |
| K8s_workqueue | LLGoNoLTO | 196127.1 ms | 188895.1 ms | 7232.1 ms | 50281.0 ms |
| Aws_restjson | LLGoNoLTO | 189233.9 ms | 181241.1 ms | 7992.8 ms | 49096.8 ms |
| Uber_zap | LLGoNoLTO | 186618.9 ms | 179618.8 ms | 7000.1 ms | 47887.5 ms |
| Uber_zap | LLGoFullLTO | 182987.5 ms | 175901.7 ms | 7085.8 ms | 99674.0 ms |
| Aws_restjson | LLGoFullLTO | 176904.5 ms | 169552.1 ms | 7352.5 ms | 96616.1 ms |
| Gorm_schema | LLGoFullLTO | 134684.9 ms | 129517.1 ms | 5167.8 ms | 76213.7 ms |
| Gorm_schema | LLGoNoLTO | 130953.4 ms | 126093.2 ms | 4860.3 ms | 33616.7 ms |
| IXGo | Go | 126875.2 ms | 105657.1 ms | 21218.1 ms | 34081.7 ms |
| Toml | LLGoNoLTO | 97690.0 ms | 93418.6 ms | 4271.4 ms | 25249.3 ms |
| Toml | LLGoFullLTO | 94867.2 ms | 90709.7 ms | 4157.5 ms | 50741.5 ms |
| Dustin_humanize | LLGoNoLTO | 65848.4 ms | 62557.7 ms | 3290.7 ms | 17098.7 ms |
| Etcdctl | Go | 64081.6 ms | 53922.8 ms | 10158.8 ms | 18404.4 ms |
| Dustin_humanize | LLGoFullLTO | 62267.3 ms | 59027.9 ms | 3239.4 ms | 31742.1 ms |
| XGo | Go | 59546.0 ms | 50445.9 ms | 9100.1 ms | 17122.3 ms |
| Aws_restjson | Go | 45245.8 ms | 37963.2 ms | 7282.5 ms | 13708.9 ms |
| K8s_workqueue | Go | 40581.2 ms | 34224.7 ms | 6356.6 ms | 12572.3 ms |
| Uber_zap | Go | 40554.7 ms | 34146.2 ms | 6408.5 ms | 12692.4 ms |
| Gorm_schema | Go | 27679.7 ms | 23478.9 ms | 4200.8 ms | 8503.3 ms |
| Toml | Go | 26673.4 ms | 22446.8 ms | 4226.6 ms | 8205.0 ms |
| Dustin_humanize | Go | 21140.1 ms | 17897.6 ms | 3242.5 ms | 6327.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1502917.4 ms | 387516.4 ms | 8 |
| LLGoFullLTO | 1494114.8 ms | 834124.4 ms | 8 |
| Go | 452377.8 ms | 131617.5 ms | 9 |

Dependency download details are in `download-timings.log`.
