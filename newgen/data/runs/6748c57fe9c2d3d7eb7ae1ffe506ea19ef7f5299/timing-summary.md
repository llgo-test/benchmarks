## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 420019.5 ms | 395536.4 ms | 24483.2 ms | 303152.3 ms |
| XGo | LLGoFullLTO | 321980.5 ms | 302664.6 ms | 19316.0 ms | 231183.7 ms |
| Etcdctl | LLGoNoLTO | 255018.5 ms | 230318.6 ms | 24699.8 ms | 68302.4 ms |
| K8s_workqueue | LLGoFullLTO | 245311.9 ms | 230924.1 ms | 14387.8 ms | 179943.4 ms |
| Aws_restjson | LLGoFullLTO | 226965.0 ms | 214140.8 ms | 12824.2 ms | 162486.6 ms |
| Uber_zap | LLGoFullLTO | 203495.4 ms | 190923.6 ms | 12571.8 ms | 145655.1 ms |
| XGo | LLGoNoLTO | 202819.9 ms | 182177.4 ms | 20642.6 ms | 54153.4 ms |
| Gorm_schema | LLGoFullLTO | 158122.6 ms | 148755.3 ms | 9367.3 ms | 115349.2 ms |
| Aws_restjson | LLGoNoLTO | 150507.8 ms | 136720.6 ms | 13787.2 ms | 44999.6 ms |
| K8s_workqueue | LLGoNoLTO | 142004.1 ms | 127295.3 ms | 14708.8 ms | 37974.9 ms |
| IXGo | Go | 136411.5 ms | 113628.2 ms | 22783.3 ms | 36862.4 ms |
| Uber_zap | LLGoNoLTO | 125579.6 ms | 112458.1 ms | 13121.5 ms | 34054.4 ms |
| Toml | LLGoFullLTO | 106758.8 ms | 99663.4 ms | 7095.4 ms | 75644.6 ms |
| Gorm_schema | LLGoNoLTO | 95346.2 ms | 84902.8 ms | 10443.5 ms | 25670.9 ms |
| Etcdctl | Go | 67669.1 ms | 56944.0 ms | 10725.1 ms | 19564.5 ms |
| Toml | LLGoNoLTO | 65977.8 ms | 58340.6 ms | 7637.2 ms | 17825.7 ms |
| Dustin_humanize | LLGoFullLTO | 65301.4 ms | 60131.1 ms | 5170.3 ms | 43738.8 ms |
| XGo | Go | 61037.2 ms | 51584.5 ms | 9452.7 ms | 17730.9 ms |
| Dustin_humanize | LLGoNoLTO | 48376.6 ms | 42556.7 ms | 5819.9 ms | 13260.1 ms |
| Aws_restjson | Go | 46219.0 ms | 38672.2 ms | 7546.8 ms | 14357.4 ms |
| Uber_zap | Go | 43541.2 ms | 36555.1 ms | 6986.1 ms | 13849.4 ms |
| K8s_workqueue | Go | 42555.8 ms | 35650.2 ms | 6905.6 ms | 13307.8 ms |
| Gorm_schema | Go | 29139.3 ms | 24590.4 ms | 4548.9 ms | 9012.0 ms |
| Toml | Go | 28089.8 ms | 23467.6 ms | 4622.2 ms | 8775.8 ms |
| Dustin_humanize | Go | 22182.1 ms | 18738.3 ms | 3443.8 ms | 6732.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1747955.2 ms | 1257153.7 ms | 8 |
| LLGoNoLTO | 1085630.6 ms | 296241.4 ms | 8 |
| Go | 476845.1 ms | 140192.9 ms | 9 |

Dependency download details are in `download-timings.log`.
