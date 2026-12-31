## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 459583.6 ms | 445628.5 ms | 13955.1 ms | 119288.9 ms |
| Etcdctl | LLGoFullLTO | 449424.8 ms | 435184.8 ms | 14240.0 ms | 258706.1 ms |
| XGo | LLGoNoLTO | 373353.5 ms | 361654.9 ms | 11698.6 ms | 96570.7 ms |
| XGo | LLGoFullLTO | 362851.5 ms | 351188.5 ms | 11663.0 ms | 200139.5 ms |
| K8s_workqueue | LLGoFullLTO | 273381.6 ms | 264684.8 ms | 8696.8 ms | 153979.9 ms |
| K8s_workqueue | LLGoNoLTO | 271886.5 ms | 263016.9 ms | 8869.6 ms | 70476.2 ms |
| Aws_restjson | LLGoNoLTO | 250750.2 ms | 241801.4 ms | 8948.8 ms | 65105.8 ms |
| Uber_zap | LLGoNoLTO | 250376.2 ms | 242078.2 ms | 8298.0 ms | 65034.7 ms |
| Uber_zap | LLGoFullLTO | 242814.3 ms | 234716.5 ms | 8097.8 ms | 133186.1 ms |
| Aws_restjson | LLGoFullLTO | 233131.0 ms | 224586.4 ms | 8544.6 ms | 124698.1 ms |
| Gorm_schema | LLGoFullLTO | 175777.6 ms | 169786.5 ms | 5991.1 ms | 99544.5 ms |
| Gorm_schema | LLGoNoLTO | 174877.5 ms | 169068.2 ms | 5809.3 ms | 45416.4 ms |
| IXGo | Go | 168063.1 ms | 142977.5 ms | 25085.6 ms | 45056.9 ms |
| Toml | LLGoNoLTO | 133371.6 ms | 128362.3 ms | 5009.3 ms | 34834.1 ms |
| Toml | LLGoFullLTO | 122886.3 ms | 118105.9 ms | 4780.4 ms | 65795.4 ms |
| Dustin_humanize | LLGoNoLTO | 91303.3 ms | 87339.9 ms | 3963.5 ms | 24032.0 ms |
| Etcdctl | Go | 84246.6 ms | 72319.9 ms | 11926.7 ms | 23971.0 ms |
| Dustin_humanize | LLGoFullLTO | 82178.0 ms | 78368.8 ms | 3809.2 ms | 42022.1 ms |
| XGo | Go | 78298.7 ms | 67241.5 ms | 11057.2 ms | 22418.9 ms |
| Aws_restjson | Go | 59833.1 ms | 51049.2 ms | 8784.0 ms | 18058.1 ms |
| Uber_zap | Go | 54335.8 ms | 46489.3 ms | 7846.4 ms | 16979.4 ms |
| K8s_workqueue | Go | 53626.4 ms | 45843.5 ms | 7782.8 ms | 16431.4 ms |
| Gorm_schema | Go | 36390.4 ms | 31325.5 ms | 5064.9 ms | 11000.1 ms |
| Toml | Go | 34330.6 ms | 29277.4 ms | 5053.2 ms | 10470.4 ms |
| Dustin_humanize | Go | 28941.0 ms | 25002.3 ms | 3938.7 ms | 8637.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2005502.4 ms | 520758.7 ms | 8 |
| LLGoFullLTO | 1942445.1 ms | 1078071.6 ms | 8 |
| Go | 598065.6 ms | 173023.6 ms | 9 |

Dependency download details are in `download-timings.log`.
