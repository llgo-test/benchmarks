## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 667760.6 ms | 649432.7 ms | 18327.8 ms | 433989.2 ms |
| IXGo | LLGoFullLTOGlobalDCE | 660992.1 ms | 642353.7 ms | 18638.4 ms | 427974.6 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 656026.2 ms | 637521.7 ms | 18504.5 ms | 430391.4 ms |
| IXGo | LLGoDeadcodeDrop | 413304.7 ms | 394529.2 ms | 18775.5 ms | 132721.1 ms |
| IXGo | LLGoNoLTO | 393289.9 ms | 378194.8 ms | 15095.1 ms | 121615.7 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 349988.2 ms | 341945.5 ms | 8042.8 ms | 246762.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 347858.8 ms | 340039.3 ms | 7819.5 ms | 249442.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 343781.0 ms | 336004.8 ms | 7776.2 ms | 243966.9 ms |
| XGo | LLGoFullLTONoGlobalDCE | 255562.3 ms | 249876.8 ms | 5685.5 ms | 194663.1 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 233968.1 ms | 229500.1 ms | 4467.9 ms | 157826.9 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 230589.2 ms | 225099.1 ms | 5490.2 ms | 167449.0 ms |
| XGo | LLGoFullLTOGlobalDCE | 228297.5 ms | 223062.4 ms | 5235.1 ms | 166741.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 217270.6 ms | 212789.4 ms | 4481.2 ms | 138984.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 212344.3 ms | 207968.5 ms | 4375.8 ms | 136332.4 ms |
| Etcdctl | LLGoDeadcodeDrop | 198484.1 ms | 191866.6 ms | 6617.6 ms | 67159.4 ms |
| Etcdctl | LLGoNoLTO | 198106.1 ms | 192076.1 ms | 6030.0 ms | 65650.5 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 194310.3 ms | 190318.6 ms | 3991.7 ms | 137244.2 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 187198.7 ms | 183339.0 ms | 3859.7 ms | 133255.9 ms |
| Aws_restjson | LLGoDeadcodeDrop | 185788.4 ms | 181678.8 ms | 4109.6 ms | 60132.8 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 185433.6 ms | 181574.4 ms | 3859.1 ms | 132292.6 ms |
| Aws_restjson | LLGoNoLTO | 182549.5 ms | 178631.2 ms | 3918.3 ms | 57850.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 173593.8 ms | 169973.9 ms | 3619.9 ms | 117046.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 173462.9 ms | 169743.8 ms | 3719.1 ms | 118533.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 162715.4 ms | 159188.6 ms | 3526.9 ms | 107824.5 ms |
| Uber_zap | LLGoDeadcodeDrop | 149267.1 ms | 145789.5 ms | 3477.7 ms | 50385.2 ms |
| Uber_zap | LLGoNoLTO | 148375.8 ms | 145280.0 ms | 3095.7 ms | 47825.9 ms |
| K8s_workqueue | LLGoNoLTO | 148262.8 ms | 144829.3 ms | 3433.4 ms | 47800.4 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 145531.1 ms | 141976.4 ms | 3554.7 ms | 49363.2 ms |
| XGo | LLGoDeadcodeDrop | 130503.0 ms | 125741.1 ms | 4761.8 ms | 45194.0 ms |
| XGo | LLGoNoLTO | 122722.1 ms | 118454.6 ms | 4267.5 ms | 42858.7 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 113137.1 ms | 110523.6 ms | 2613.5 ms | 78696.2 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 108087.4 ms | 105561.2 ms | 2526.2 ms | 75505.9 ms |
| Toml | LLGoFullLTONoGlobalDCE | 98662.4 ms | 96353.2 ms | 2309.1 ms | 68336.6 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 95211.2 ms | 92718.4 ms | 2492.8 ms | 60258.9 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 89442.8 ms | 87142.6 ms | 2300.3 ms | 57462.2 ms |
| Toml | LLGoFullLTOGlobalDCE | 84929.5 ms | 82736.2 ms | 2193.3 ms | 54634.8 ms |
| Gorm_schema | LLGoDeadcodeDrop | 83805.4 ms | 81446.4 ms | 2359.0 ms | 30005.3 ms |
| Gorm_schema | LLGoNoLTO | 81677.1 ms | 79615.3 ms | 2061.8 ms | 28739.8 ms |
| Toml | LLGoDeadcodeDrop | 78071.7 ms | 75939.0 ms | 2132.7 ms | 27746.9 ms |
| Toml | LLGoNoLTO | 74076.1 ms | 72158.7 ms | 1917.4 ms | 25929.9 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 71689.1 ms | 70014.5 ms | 1674.7 ms | 51737.5 ms |
| IXGo | Go | 65476.8 ms | 56706.6 ms | 8770.2 ms | 18119.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 58588.8 ms | 57049.6 ms | 1539.1 ms | 38209.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 57570.0 ms | 56106.3 ms | 1463.8 ms | 37394.5 ms |
| Dustin_humanize | LLGoNoLTO | 53875.8 ms | 52420.5 ms | 1455.3 ms | 20307.0 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 53338.6 ms | 51822.9 ms | 1515.8 ms | 20615.2 ms |
| Etcdctl | Go | 26463.6 ms | 23199.2 ms | 3264.4 ms | 8093.2 ms |
| XGo | Go | 14534.8 ms | 12828.4 ms | 1706.4 ms | 4342.2 ms |
| Aws_restjson | Go | 6520.5 ms | 5604.5 ms | 916.0 ms | 2780.8 ms |
| Gorm_schema | Go | 4494.3 ms | 3894.0 ms | 600.3 ms | 1908.1 ms |
| Uber_zap | Go | 4279.9 ms | 3751.6 ms | 528.2 ms | 1717.4 ms |
| K8s_workqueue | Go | 3661.1 ms | 3107.9 ms | 553.3 ms | 1579.3 ms |
| Toml | Go | 1605.8 ms | 1377.6 ms | 228.2 ms | 758.3 ms |
| Dustin_humanize | Go | 662.5 ms | 527.0 ms | 135.5 ms | 403.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2151598.1 ms | 1497440.1 ms | 9 |
| LLGoFullLTOGlobalDCE | 2066639.5 ms | 1400182.8 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2040234.4 ms | 1365334.8 ms | 9 |
| LLGoDeadcodeDrop | 1438094.2 ms | 483323.0 ms | 9 |
| LLGoNoLTO | 1402935.1 ms | 458578.2 ms | 9 |
| Go | 127699.4 ms | 39702.1 ms | 9 |

Dependency download details are in `download-timings.log`.
