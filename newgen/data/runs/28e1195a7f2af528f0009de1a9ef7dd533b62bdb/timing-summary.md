## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 475543.9 ms | 461160.0 ms | 14383.9 ms | 122422.5 ms |
| Etcdctl | LLGoFullLTO | 462787.7 ms | 448470.5 ms | 14317.2 ms | 267153.0 ms |
| XGo | LLGoNoLTO | 368719.7 ms | 357117.8 ms | 11601.8 ms | 94939.9 ms |
| XGo | LLGoFullLTO | 357471.6 ms | 345948.4 ms | 11523.2 ms | 197450.8 ms |
| K8s_workqueue | LLGoNoLTO | 272903.9 ms | 263875.5 ms | 9028.4 ms | 69852.0 ms |
| K8s_workqueue | LLGoFullLTO | 265548.8 ms | 256889.3 ms | 8659.5 ms | 148647.8 ms |
| Aws_restjson | LLGoNoLTO | 254346.9 ms | 245235.4 ms | 9111.5 ms | 65173.8 ms |
| Uber_zap | LLGoNoLTO | 249532.8 ms | 240924.6 ms | 8608.2 ms | 63820.8 ms |
| Aws_restjson | LLGoFullLTO | 243804.1 ms | 234814.3 ms | 8989.8 ms | 131077.4 ms |
| Uber_zap | LLGoFullLTO | 240414.0 ms | 231943.9 ms | 8470.2 ms | 130171.8 ms |
| Gorm_schema | LLGoNoLTO | 175005.2 ms | 169101.0 ms | 5904.3 ms | 44812.4 ms |
| Gorm_schema | LLGoFullLTO | 169714.9 ms | 163641.0 ms | 6073.9 ms | 95112.7 ms |
| IXGo | Go | 169550.0 ms | 143915.0 ms | 25635.0 ms | 45376.6 ms |
| Toml | LLGoNoLTO | 128789.5 ms | 123763.2 ms | 5026.3 ms | 33113.4 ms |
| Toml | LLGoFullLTO | 121623.1 ms | 116556.6 ms | 5066.4 ms | 64783.8 ms |
| Dustin_humanize | LLGoNoLTO | 87358.0 ms | 83284.4 ms | 4073.7 ms | 22631.8 ms |
| Etcdctl | Go | 85518.0 ms | 73502.6 ms | 12015.4 ms | 24347.3 ms |
| Dustin_humanize | LLGoFullLTO | 81369.7 ms | 77441.7 ms | 3928.0 ms | 41265.6 ms |
| XGo | Go | 76965.5 ms | 66339.6 ms | 10625.9 ms | 21876.8 ms |
| Aws_restjson | Go | 59394.3 ms | 50912.6 ms | 8481.7 ms | 17800.7 ms |
| Uber_zap | Go | 54247.8 ms | 46551.0 ms | 7696.8 ms | 16872.9 ms |
| K8s_workqueue | Go | 53343.3 ms | 45724.9 ms | 7618.4 ms | 16251.8 ms |
| Gorm_schema | Go | 36297.3 ms | 31257.9 ms | 5039.4 ms | 10970.1 ms |
| Toml | Go | 34625.1 ms | 29385.4 ms | 5239.7 ms | 10598.2 ms |
| Dustin_humanize | Go | 27465.9 ms | 23722.8 ms | 3743.0 ms | 8116.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2012199.9 ms | 516766.7 ms | 8 |
| LLGoFullLTO | 1942733.8 ms | 1075662.9 ms | 8 |
| Go | 597407.2 ms | 172210.7 ms | 9 |

Dependency download details are in `download-timings.log`.
