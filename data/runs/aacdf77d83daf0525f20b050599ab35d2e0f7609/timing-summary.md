## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 875106.5 ms | 844556.9 ms | 30549.5 ms | 540060.3 ms |
| IXGo | LLGoFullLTOGlobalDCE | 867820.8 ms | 837671.6 ms | 30149.1 ms | 536635.2 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 848052.7 ms | 817841.3 ms | 30211.5 ms | 529052.1 ms |
| IXGo | LLGoDeadcodeDrop | 567728.3 ms | 536774.3 ms | 30954.0 ms | 181138.8 ms |
| IXGo | LLGoNoLTO | 557246.7 ms | 531458.2 ms | 25788.5 ms | 172089.5 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 460904.5 ms | 447198.5 ms | 13706.0 ms | 313296.5 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 452239.7 ms | 438501.1 ms | 13738.6 ms | 307731.5 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 446974.9 ms | 433803.7 ms | 13171.2 ms | 308756.1 ms |
| XGo | LLGoFullLTONoGlobalDCE | 338924.6 ms | 329101.8 ms | 9822.9 ms | 251451.5 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 301736.3 ms | 294439.0 ms | 7297.3 ms | 199647.0 ms |
| XGo | LLGoFullLTOGlobalDCE | 299185.9 ms | 289945.4 ms | 9240.5 ms | 210660.0 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 296202.0 ms | 287112.7 ms | 9089.3 ms | 207483.2 ms |
| Etcdctl | LLGoDeadcodeDrop | 290389.4 ms | 278175.7 ms | 12213.7 ms | 96778.6 ms |
| Etcdctl | LLGoNoLTO | 283447.9 ms | 272355.3 ms | 11092.7 ms | 94276.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 277763.5 ms | 270671.4 ms | 7092.1 ms | 172239.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 268388.4 ms | 261197.7 ms | 7190.7 ms | 167828.6 ms |
| Aws_restjson | LLGoNoLTO | 266838.5 ms | 259995.7 ms | 6842.8 ms | 83812.6 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 258345.3 ms | 252013.9 ms | 6331.4 ms | 176669.2 ms |
| Aws_restjson | LLGoDeadcodeDrop | 254584.0 ms | 247460.6 ms | 7123.4 ms | 81775.9 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 246251.3 ms | 239944.0 ms | 6307.3 ms | 169116.7 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 243896.2 ms | 237675.5 ms | 6220.7 ms | 166199.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 235160.4 ms | 229217.5 ms | 5942.9 ms | 151878.9 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 235094.9 ms | 228786.7 ms | 6308.3 ms | 152960.6 ms |
| Uber_zap | LLGoDeadcodeDrop | 215499.9 ms | 209417.2 ms | 6082.7 ms | 70794.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 215149.6 ms | 209255.3 ms | 5894.4 ms | 136929.8 ms |
| Uber_zap | LLGoNoLTO | 214141.4 ms | 208491.2 ms | 5650.2 ms | 68732.7 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 207154.3 ms | 201442.5 ms | 5711.8 ms | 68683.1 ms |
| K8s_workqueue | LLGoNoLTO | 203811.4 ms | 198430.3 ms | 5381.1 ms | 65225.6 ms |
| XGo | LLGoNoLTO | 177497.2 ms | 169916.0 ms | 7581.2 ms | 61336.8 ms |
| XGo | LLGoDeadcodeDrop | 176038.9 ms | 167756.1 ms | 8282.8 ms | 59708.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 150642.2 ms | 146236.8 ms | 4405.5 ms | 100677.6 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 149527.0 ms | 145336.9 ms | 4190.1 ms | 100673.9 ms |
| Toml | LLGoFullLTONoGlobalDCE | 135283.2 ms | 131443.4 ms | 3839.8 ms | 89142.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 125601.3 ms | 121580.4 ms | 4020.9 ms | 76361.6 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 123687.1 ms | 119896.6 ms | 3790.5 ms | 76373.4 ms |
| Toml | LLGoFullLTOGlobalDCE | 119403.3 ms | 115802.7 ms | 3600.6 ms | 73596.2 ms |
| Gorm_schema | LLGoDeadcodeDrop | 118343.3 ms | 114220.9 ms | 4122.4 ms | 41638.5 ms |
| Gorm_schema | LLGoNoLTO | 116926.5 ms | 113167.2 ms | 3759.3 ms | 40585.4 ms |
| Toml | LLGoDeadcodeDrop | 110870.7 ms | 107223.4 ms | 3647.2 ms | 38670.3 ms |
| Toml | LLGoNoLTO | 109800.7 ms | 106492.6 ms | 3308.2 ms | 37962.8 ms |
| IXGo | Go | 99716.7 ms | 84145.4 ms | 15571.3 ms | 27734.0 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 96840.7 ms | 94124.3 ms | 2716.4 ms | 67400.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 81780.4 ms | 79099.5 ms | 2680.9 ms | 51286.1 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 80806.8 ms | 78211.6 ms | 2595.3 ms | 50786.9 ms |
| Dustin_humanize | LLGoNoLTO | 77916.9 ms | 75402.8 ms | 2514.0 ms | 29244.2 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 75800.1 ms | 73264.8 ms | 2535.3 ms | 28589.4 ms |
| Etcdctl | Go | 38128.7 ms | 32674.5 ms | 5454.2 ms | 11532.0 ms |
| XGo | Go | 21843.5 ms | 18757.8 ms | 3085.7 ms | 6521.8 ms |
| Aws_restjson | Go | 9165.4 ms | 7627.8 ms | 1537.6 ms | 3760.5 ms |
| Gorm_schema | Go | 6516.7 ms | 5508.2 ms | 1008.5 ms | 2519.2 ms |
| Uber_zap | Go | 6156.1 ms | 5204.4 ms | 951.7 ms | 2580.4 ms |
| K8s_workqueue | Go | 5425.3 ms | 4510.7 ms | 914.6 ms | 1941.1 ms |
| Toml | Go | 2267.7 ms | 1862.6 ms | 405.2 ms | 1077.2 ms |
| Dustin_humanize | Go | 907.4 ms | 692.2 ms | 215.2 ms | 450.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2821936.2 ms | 1891909.8 ms | 9 |
| LLGoFullLTOGlobalDCE | 2726853.5 ms | 1771487.0 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2681980.0 ms | 1721498.5 ms | 9 |
| LLGoDeadcodeDrop | 2016408.9 ms | 667776.9 ms | 9 |
| LLGoNoLTO | 2007627.1 ms | 653266.1 ms | 9 |
| Go | 190127.6 ms | 58116.6 ms | 9 |

Dependency download details are in `download-timings.log`.
