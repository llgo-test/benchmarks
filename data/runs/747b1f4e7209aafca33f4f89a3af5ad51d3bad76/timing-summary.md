## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 849948.5 ms | 829005.9 ms | 20942.6 ms | 540664.9 ms |
| IXGo | LLGoFullLTOGlobalDCE | 820919.7 ms | 800125.9 ms | 20793.8 ms | 522600.8 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 812368.7 ms | 791478.3 ms | 20890.3 ms | 519584.9 ms |
| IXGo | LLGoDeadcodeDrop | 513588.3 ms | 492192.0 ms | 21396.3 ms | 164799.6 ms |
| IXGo | LLGoNoLTO | 486029.8 ms | 468031.5 ms | 17998.3 ms | 152029.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 432936.5 ms | 423581.6 ms | 9354.9 ms | 308748.1 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 430325.9 ms | 420766.5 ms | 9559.4 ms | 309676.5 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 430266.0 ms | 420841.0 ms | 9425.0 ms | 307001.9 ms |
| XGo | LLGoFullLTONoGlobalDCE | 313278.6 ms | 306491.5 ms | 6787.1 ms | 245402.6 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 304321.2 ms | 299055.1 ms | 5266.1 ms | 201582.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 277770.2 ms | 271420.4 ms | 6349.8 ms | 208401.1 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 277045.8 ms | 270726.3 ms | 6319.5 ms | 208048.4 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 276501.0 ms | 271189.4 ms | 5311.5 ms | 172740.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 275601.0 ms | 270387.3 ms | 5213.8 ms | 172097.2 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 256033.7 ms | 251499.2 ms | 4534.4 ms | 174784.9 ms |
| Aws_restjson | LLGoNoLTO | 249542.1 ms | 244812.4 ms | 4729.7 ms | 77798.8 ms |
| Aws_restjson | LLGoDeadcodeDrop | 249480.4 ms | 244533.9 ms | 4946.4 ms | 79303.6 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 246874.7 ms | 242332.2 ms | 4542.5 ms | 169993.4 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 245771.7 ms | 241246.9 ms | 4524.8 ms | 168375.9 ms |
| Etcdctl | LLGoDeadcodeDrop | 242027.6 ms | 233725.6 ms | 8302.0 ms | 83882.2 ms |
| Etcdctl | LLGoNoLTO | 241082.2 ms | 233457.1 ms | 7625.1 ms | 82497.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 236430.8 ms | 231717.6 ms | 4713.2 ms | 155326.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 231622.9 ms | 227281.8 ms | 4341.0 ms | 149751.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 212576.9 ms | 208375.4 ms | 4201.5 ms | 135564.3 ms |
| Uber_zap | LLGoNoLTO | 209398.1 ms | 205474.8 ms | 3923.3 ms | 66515.0 ms |
| Uber_zap | LLGoDeadcodeDrop | 209334.4 ms | 205161.7 ms | 4172.7 ms | 67733.6 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 198669.0 ms | 194725.9 ms | 3943.1 ms | 64742.0 ms |
| K8s_workqueue | LLGoNoLTO | 198648.7 ms | 194935.1 ms | 3713.7 ms | 63243.7 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 150094.7 ms | 146958.6 ms | 3136.1 ms | 102055.0 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 149042.6 ms | 145925.9 ms | 3116.7 ms | 100374.6 ms |
| Toml | LLGoFullLTONoGlobalDCE | 138794.8 ms | 135981.5 ms | 2813.3 ms | 92867.0 ms |
| XGo | LLGoNoLTO | 138449.4 ms | 133333.4 ms | 5116.0 ms | 50786.0 ms |
| XGo | LLGoDeadcodeDrop | 136129.0 ms | 130379.8 ms | 5749.3 ms | 49319.1 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 126324.7 ms | 123464.4 ms | 2860.3 ms | 77358.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 123323.9 ms | 120489.4 ms | 2834.4 ms | 76961.7 ms |
| Toml | LLGoFullLTOGlobalDCE | 122545.5 ms | 119610.1 ms | 2935.4 ms | 76762.1 ms |
| Gorm_schema | LLGoDeadcodeDrop | 116488.5 ms | 113610.8 ms | 2877.7 ms | 40391.6 ms |
| Gorm_schema | LLGoNoLTO | 115300.5 ms | 112753.2 ms | 2547.2 ms | 39276.9 ms |
| Toml | LLGoDeadcodeDrop | 109776.3 ms | 107305.8 ms | 2470.5 ms | 37409.3 ms |
| Toml | LLGoNoLTO | 108627.9 ms | 106308.0 ms | 2319.9 ms | 36958.5 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 97814.8 ms | 95757.7 ms | 2057.0 ms | 68687.6 ms |
| IXGo | Go | 88552.9 ms | 77544.4 ms | 11008.5 ms | 24056.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 79830.5 ms | 77928.2 ms | 1902.3 ms | 49932.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 79648.5 ms | 77827.8 ms | 1820.7 ms | 50129.0 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 73795.5 ms | 72062.9 ms | 1732.6 ms | 27389.1 ms |
| Dustin_humanize | LLGoNoLTO | 73791.7 ms | 72141.3 ms | 1650.5 ms | 27181.7 ms |
| Etcdctl | Go | 35425.7 ms | 31301.3 ms | 4124.5 ms | 10858.6 ms |
| XGo | Go | 20053.2 ms | 17796.0 ms | 2257.2 ms | 5935.3 ms |
| Aws_restjson | Go | 8366.3 ms | 7218.6 ms | 1147.6 ms | 3398.4 ms |
| Gorm_schema | Go | 6140.4 ms | 5404.8 ms | 735.6 ms | 2348.2 ms |
| Uber_zap | Go | 5563.0 ms | 4922.3 ms | 640.6 ms | 2196.2 ms |
| K8s_workqueue | Go | 4929.3 ms | 4266.4 ms | 662.9 ms | 1974.5 ms |
| Toml | Go | 2079.7 ms | 1796.5 ms | 283.2 ms | 958.8 ms |
| Dustin_humanize | Go | 829.2 ms | 672.5 ms | 156.8 ms | 397.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2749906.9 ms | 1884633.8 ms | 9 |
| LLGoFullLTOGlobalDCE | 2638896.0 ms | 1761712.8 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2609210.6 ms | 1719126.8 ms | 9 |
| LLGoDeadcodeDrop | 1849289.0 ms | 614970.2 ms | 9 |
| LLGoNoLTO | 1820870.5 ms | 596286.7 ms | 9 |
| Go | 171939.8 ms | 52123.6 ms | 9 |

Dependency download details are in `download-timings.log`.
