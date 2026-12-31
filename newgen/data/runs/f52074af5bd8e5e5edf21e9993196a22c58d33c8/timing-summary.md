## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 450362.6 ms | 438946.9 ms | 11415.7 ms | 269935.6 ms |
| Etcdctl | LLGoNoLTO | 434196.7 ms | 423057.7 ms | 11139.0 ms | 112338.1 ms |
| XGo | LLGoFullLTO | 352412.4 ms | 342922.5 ms | 9490.0 ms | 199491.1 ms |
| XGo | LLGoNoLTO | 347472.2 ms | 338498.4 ms | 8973.8 ms | 89648.6 ms |
| K8s_workqueue | LLGoFullLTO | 258317.5 ms | 251382.6 ms | 6934.9 ms | 150778.1 ms |
| K8s_workqueue | LLGoNoLTO | 250799.1 ms | 244069.0 ms | 6730.1 ms | 64721.3 ms |
| Uber_zap | LLGoFullLTO | 230935.1 ms | 224418.3 ms | 6516.7 ms | 130212.3 ms |
| Uber_zap | LLGoNoLTO | 230735.7 ms | 224099.8 ms | 6635.9 ms | 59755.5 ms |
| Aws_restjson | LLGoNoLTO | 227230.7 ms | 220332.4 ms | 6898.3 ms | 58888.2 ms |
| Aws_restjson | LLGoFullLTO | 226352.3 ms | 219473.5 ms | 6878.8 ms | 125708.6 ms |
| Gorm_schema | LLGoFullLTO | 166725.8 ms | 161902.9 ms | 4822.9 ms | 97126.0 ms |
| Gorm_schema | LLGoNoLTO | 163615.0 ms | 158972.2 ms | 4642.8 ms | 42507.6 ms |
| IXGo | Go | 156821.0 ms | 137102.8 ms | 19718.2 ms | 41971.5 ms |
| Toml | LLGoNoLTO | 120788.7 ms | 116947.1 ms | 3841.7 ms | 31616.5 ms |
| Toml | LLGoFullLTO | 116579.9 ms | 112745.5 ms | 3834.4 ms | 64345.4 ms |
| Dustin_humanize | LLGoNoLTO | 82389.5 ms | 79265.0 ms | 3124.5 ms | 21623.7 ms |
| Dustin_humanize | LLGoFullLTO | 79544.9 ms | 76476.1 ms | 3068.8 ms | 41631.3 ms |
| Etcdctl | Go | 78768.0 ms | 69757.1 ms | 9010.9 ms | 22288.0 ms |
| XGo | Go | 72008.3 ms | 63754.0 ms | 8254.3 ms | 20418.0 ms |
| Aws_restjson | Go | 55929.3 ms | 49124.0 ms | 6805.2 ms | 16789.7 ms |
| Uber_zap | Go | 51356.2 ms | 45393.0 ms | 5963.2 ms | 15830.9 ms |
| K8s_workqueue | Go | 50174.4 ms | 44175.6 ms | 5998.8 ms | 15257.4 ms |
| Gorm_schema | Go | 34438.8 ms | 30462.8 ms | 3976.1 ms | 10303.5 ms |
| Toml | Go | 31733.7 ms | 27945.7 ms | 3788.0 ms | 9564.3 ms |
| Dustin_humanize | Go | 26249.1 ms | 23189.7 ms | 3059.4 ms | 7775.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1881230.6 ms | 1079228.4 ms | 8 |
| LLGoNoLTO | 1857227.5 ms | 481099.5 ms | 8 |
| Go | 557478.9 ms | 160198.8 ms | 9 |

Dependency download details are in `download-timings.log`.
