## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 705316.9 ms | 688146.0 ms | 17170.8 ms | 462623.3 ms |
| IXGo | LLGoFullLTOGlobalDCE | 697928.5 ms | 679938.7 ms | 17989.8 ms | 450997.0 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 683075.2 ms | 666057.2 ms | 17018.0 ms | 446561.7 ms |
| IXGo | LLGoDeadcodeDrop | 401147.7 ms | 383091.2 ms | 18056.5 ms | 130232.9 ms |
| IXGo | LLGoNoLTO | 397936.5 ms | 382360.2 ms | 15576.3 ms | 123571.4 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 347201.4 ms | 339680.3 ms | 7521.0 ms | 256361.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 341066.5 ms | 333639.2 ms | 7427.3 ms | 251348.4 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 337373.4 ms | 329928.1 ms | 7445.4 ms | 251138.3 ms |
| XGo | LLGoFullLTONoGlobalDCE | 248903.9 ms | 243775.2 ms | 5128.8 ms | 199566.6 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 236194.5 ms | 232047.8 ms | 4146.7 ms | 160667.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 219288.1 ms | 215036.0 ms | 4252.1 ms | 139823.1 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 219106.6 ms | 214125.4 ms | 4981.1 ms | 168783.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 217632.3 ms | 213323.2 ms | 4309.0 ms | 139890.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 215759.1 ms | 211186.6 ms | 4572.5 ms | 166717.7 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 199160.8 ms | 195449.5 ms | 3711.3 ms | 141261.7 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 192110.1 ms | 188455.8 ms | 3654.3 ms | 136265.6 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 188977.5 ms | 185336.2 ms | 3641.3 ms | 135224.8 ms |
| Aws_restjson | LLGoDeadcodeDrop | 187382.9 ms | 183273.6 ms | 4109.3 ms | 60275.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 186751.2 ms | 182972.4 ms | 3778.8 ms | 127195.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 183922.4 ms | 180235.9 ms | 3686.5 ms | 123260.1 ms |
| Aws_restjson | LLGoNoLTO | 183342.5 ms | 179754.6 ms | 3587.9 ms | 57591.8 ms |
| Etcdctl | LLGoDeadcodeDrop | 180663.8 ms | 174022.7 ms | 6641.2 ms | 63147.8 ms |
| Etcdctl | LLGoNoLTO | 179360.5 ms | 173156.1 ms | 6204.4 ms | 62101.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 170200.9 ms | 166523.0 ms | 3677.9 ms | 112989.2 ms |
| Uber_zap | LLGoNoLTO | 152187.8 ms | 148997.2 ms | 3190.5 ms | 49078.1 ms |
| Uber_zap | LLGoDeadcodeDrop | 151029.4 ms | 147743.9 ms | 3285.5 ms | 50132.4 ms |
| K8s_workqueue | LLGoNoLTO | 148372.2 ms | 145089.4 ms | 3282.8 ms | 48076.7 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 145194.1 ms | 141846.8 ms | 3347.3 ms | 48837.6 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 117661.0 ms | 115073.9 ms | 2587.1 ms | 82143.6 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 116071.0 ms | 113488.8 ms | 2582.2 ms | 81847.6 ms |
| Toml | LLGoFullLTONoGlobalDCE | 106222.0 ms | 103852.1 ms | 2369.9 ms | 74366.9 ms |
| XGo | LLGoNoLTO | 100293.0 ms | 96305.4 ms | 3987.6 ms | 37446.7 ms |
| XGo | LLGoDeadcodeDrop | 99474.7 ms | 95077.6 ms | 4397.1 ms | 37092.0 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 97642.5 ms | 95211.9 ms | 2430.6 ms | 62086.1 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 94219.7 ms | 91958.2 ms | 2261.5 ms | 61632.7 ms |
| Toml | LLGoFullLTOGlobalDCE | 92228.9 ms | 90039.6 ms | 2189.4 ms | 59965.9 ms |
| Gorm_schema | LLGoNoLTO | 85678.8 ms | 83495.7 ms | 2183.0 ms | 30070.0 ms |
| Gorm_schema | LLGoDeadcodeDrop | 85642.8 ms | 83283.8 ms | 2359.0 ms | 30316.8 ms |
| Toml | LLGoDeadcodeDrop | 79237.0 ms | 77157.4 ms | 2079.6 ms | 28043.2 ms |
| Toml | LLGoNoLTO | 77870.6 ms | 75885.2 ms | 1985.4 ms | 27392.9 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 74047.1 ms | 72395.6 ms | 1651.6 ms | 53792.4 ms |
| IXGo | Go | 63561.6 ms | 55295.4 ms | 8266.2 ms | 17423.5 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 60766.3 ms | 59198.5 ms | 1567.8 ms | 40007.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 59870.9 ms | 58288.9 ms | 1582.0 ms | 38996.6 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 55582.5 ms | 54038.0 ms | 1544.5 ms | 21321.2 ms |
| Dustin_humanize | LLGoNoLTO | 54104.1 ms | 52731.5 ms | 1372.5 ms | 20506.8 ms |
| Etcdctl | Go | 25178.0 ms | 22362.5 ms | 2815.5 ms | 7561.4 ms |
| XGo | Go | 15057.0 ms | 13272.8 ms | 1784.2 ms | 4571.7 ms |
| Aws_restjson | Go | 6132.0 ms | 5270.8 ms | 861.2 ms | 2684.4 ms |
| Gorm_schema | Go | 4532.9 ms | 3978.2 ms | 554.7 ms | 1761.4 ms |
| Uber_zap | Go | 4152.5 ms | 3634.2 ms | 518.3 ms | 1649.6 ms |
| K8s_workqueue | Go | 3570.0 ms | 3086.7 ms | 483.3 ms | 1274.6 ms |
| Toml | Go | 1602.3 ms | 1376.0 ms | 226.3 ms | 749.7 ms |
| Dustin_humanize | Go | 627.5 ms | 488.9 ms | 138.5 ms | 354.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2190025.6 ms | 1544427.4 ms | 9 |
| LLGoFullLTOGlobalDCE | 2121903.9 ms | 1454531.9 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2096769.3 ms | 1426555.6 ms | 9 |
| LLGoDeadcodeDrop | 1385354.9 ms | 469398.9 ms | 9 |
| LLGoNoLTO | 1379145.8 ms | 455835.9 ms | 9 |
| Go | 124413.9 ms | 38031.2 ms | 9 |

Dependency download details are in `download-timings.log`.
