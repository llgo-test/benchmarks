## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 458621.3 ms | 443817.7 ms | 14803.6 ms | 269439.7 ms |
| Etcdctl | LLGoNoLTO | 450758.3 ms | 436137.3 ms | 14621.0 ms | 116490.1 ms |
| XGo | LLGoNoLTO | 336716.1 ms | 325502.0 ms | 11214.0 ms | 86708.9 ms |
| XGo | LLGoFullLTO | 335106.9 ms | 323358.9 ms | 11748.0 ms | 190308.8 ms |
| K8s_workqueue | LLGoFullLTO | 250182.7 ms | 241371.1 ms | 8811.6 ms | 142530.6 ms |
| K8s_workqueue | LLGoNoLTO | 246976.4 ms | 238337.4 ms | 8639.0 ms | 63340.7 ms |
| Aws_restjson | LLGoNoLTO | 227582.7 ms | 218519.0 ms | 9063.6 ms | 58771.1 ms |
| Aws_restjson | LLGoFullLTO | 226672.9 ms | 217678.6 ms | 8994.3 ms | 125227.7 ms |
| Uber_zap | LLGoFullLTO | 209562.6 ms | 201687.5 ms | 7875.0 ms | 116192.2 ms |
| Uber_zap | LLGoNoLTO | 209327.7 ms | 201304.1 ms | 8023.6 ms | 53694.4 ms |
| IXGo | Go | 172157.6 ms | 146270.3 ms | 25887.4 ms | 46107.9 ms |
| Gorm_schema | LLGoNoLTO | 168943.5 ms | 162704.6 ms | 6238.9 ms | 43359.9 ms |
| Gorm_schema | LLGoFullLTO | 167336.9 ms | 161226.6 ms | 6110.4 ms | 96772.7 ms |
| Toml | LLGoNoLTO | 121042.4 ms | 115959.9 ms | 5082.5 ms | 31177.7 ms |
| Toml | LLGoFullLTO | 116128.8 ms | 111118.4 ms | 5010.4 ms | 63883.9 ms |
| Etcdctl | Go | 85032.5 ms | 72847.4 ms | 12185.1 ms | 24491.5 ms |
| Dustin_humanize | LLGoNoLTO | 83252.2 ms | 79194.8 ms | 4057.4 ms | 21529.4 ms |
| Dustin_humanize | LLGoFullLTO | 79129.2 ms | 75110.3 ms | 4018.9 ms | 41627.3 ms |
| XGo | Go | 77494.3 ms | 66848.2 ms | 10646.1 ms | 22091.8 ms |
| Aws_restjson | Go | 60453.0 ms | 51576.3 ms | 8876.8 ms | 18188.1 ms |
| Uber_zap | Go | 54287.7 ms | 46519.1 ms | 7768.6 ms | 16894.1 ms |
| K8s_workqueue | Go | 53920.5 ms | 46012.9 ms | 7907.6 ms | 16491.6 ms |
| Gorm_schema | Go | 36525.9 ms | 31425.8 ms | 5100.1 ms | 11078.0 ms |
| Toml | Go | 34682.8 ms | 29572.8 ms | 5110.0 ms | 10558.0 ms |
| Dustin_humanize | Go | 28086.3 ms | 24048.3 ms | 4038.0 ms | 8338.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1844599.3 ms | 475072.3 ms | 8 |
| LLGoFullLTO | 1842741.3 ms | 1045982.8 ms | 8 |
| Go | 602640.8 ms | 174239.4 ms | 9 |

Dependency download details are in `download-timings.log`.
