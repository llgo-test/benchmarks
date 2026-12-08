## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCE | 945121.2 ms | 915748.0 ms | 29373.3 ms | 584348.8 ms |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 935646.1 ms | 906025.9 ms | 29620.1 ms | 580932.2 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 908256.7 ms | 879511.2 ms | 28745.6 ms | 565077.4 ms |
| IXGo | LLGoDeadcodeDrop | 576977.8 ms | 545968.5 ms | 31009.2 ms | 185385.5 ms |
| IXGo | LLGoNoLTO | 542423.2 ms | 516545.2 ms | 25878.0 ms | 169076.0 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 458216.4 ms | 445253.2 ms | 12963.2 ms | 325794.5 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 442492.4 ms | 429450.9 ms | 13041.6 ms | 312902.3 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 441839.2 ms | 428880.9 ms | 12958.3 ms | 314126.2 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 334058.1 ms | 326813.5 ms | 7244.7 ms | 218540.8 ms |
| XGo | LLGoFullLTONoGlobalDCE | 324076.4 ms | 315475.3 ms | 8601.1 ms | 251602.6 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 298090.3 ms | 289429.6 ms | 8660.7 ms | 222942.4 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 293853.1 ms | 286801.9 ms | 7051.2 ms | 181837.2 ms |
| XGo | LLGoFullLTOGlobalDCE | 288173.7 ms | 279589.4 ms | 8584.3 ms | 214054.4 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 284165.6 ms | 276949.7 ms | 7215.9 ms | 176075.4 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 272701.2 ms | 266353.1 ms | 6348.1 ms | 185681.9 ms |
| Aws_restjson | LLGoNoLTO | 265605.0 ms | 258923.2 ms | 6681.8 ms | 83710.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 263930.6 ms | 257732.9 ms | 6197.7 ms | 180102.6 ms |
| Aws_restjson | LLGoDeadcodeDrop | 263740.2 ms | 257023.8 ms | 6716.4 ms | 83958.2 ms |
| Etcdctl | LLGoDeadcodeDrop | 258381.4 ms | 246432.4 ms | 11949.1 ms | 89581.0 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 257081.2 ms | 251299.5 ms | 5781.6 ms | 176338.9 ms |
| Etcdctl | LLGoNoLTO | 256259.4 ms | 245492.2 ms | 10767.1 ms | 87772.4 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 253657.3 ms | 247446.6 ms | 6210.6 ms | 165862.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 240308.2 ms | 234469.2 ms | 5839.0 ms | 153873.2 ms |
| Uber_zap | LLGoNoLTO | 223941.6 ms | 218504.3 ms | 5437.3 ms | 71905.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 223511.0 ms | 217770.8 ms | 5740.2 ms | 140639.6 ms |
| Uber_zap | LLGoDeadcodeDrop | 221289.3 ms | 215188.8 ms | 6100.4 ms | 72387.7 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 210744.0 ms | 204813.1 ms | 5930.9 ms | 69292.5 ms |
| K8s_workqueue | LLGoNoLTO | 209750.4 ms | 204253.4 ms | 5497.0 ms | 66979.4 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 158860.3 ms | 154541.0 ms | 4319.3 ms | 107552.0 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 155569.9 ms | 151254.9 ms | 4315.1 ms | 104645.0 ms |
| XGo | LLGoNoLTO | 148172.0 ms | 140919.3 ms | 7252.7 ms | 54246.2 ms |
| XGo | LLGoDeadcodeDrop | 146487.0 ms | 138320.0 ms | 8167.0 ms | 53163.8 ms |
| Toml | LLGoFullLTONoGlobalDCE | 143583.6 ms | 139663.4 ms | 3920.2 ms | 95604.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 133101.9 ms | 129012.3 ms | 4089.6 ms | 81246.7 ms |
| Toml | LLGoFullLTOGlobalDCE | 130831.5 ms | 127006.5 ms | 3825.0 ms | 80871.3 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 130268.2 ms | 126249.4 ms | 4018.8 ms | 80824.8 ms |
| Gorm_schema | LLGoDeadcodeDrop | 125643.6 ms | 121637.3 ms | 4006.3 ms | 44004.6 ms |
| Gorm_schema | LLGoNoLTO | 124933.5 ms | 121194.2 ms | 3739.2 ms | 43005.3 ms |
| Toml | LLGoDeadcodeDrop | 117575.8 ms | 114086.6 ms | 3489.2 ms | 40646.7 ms |
| Toml | LLGoNoLTO | 117346.0 ms | 113958.8 ms | 3387.2 ms | 40226.7 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 102598.1 ms | 99770.4 ms | 2827.7 ms | 71800.8 ms |
| IXGo | Go | 101891.4 ms | 86078.9 ms | 15812.5 ms | 28210.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 88988.2 ms | 86357.5 ms | 2630.7 ms | 56414.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 88601.2 ms | 85872.8 ms | 2728.4 ms | 56109.1 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 80822.9 ms | 78277.4 ms | 2545.5 ms | 30448.1 ms |
| Dustin_humanize | LLGoNoLTO | 80072.9 ms | 77773.2 ms | 2299.7 ms | 30099.3 ms |
| Etcdctl | Go | 39348.5 ms | 33850.2 ms | 5498.3 ms | 11850.9 ms |
| XGo | Go | 22536.1 ms | 19246.5 ms | 3289.6 ms | 6794.8 ms |
| Aws_restjson | Go | 9349.1 ms | 7786.3 ms | 1562.8 ms | 3877.2 ms |
| Gorm_schema | Go | 6700.7 ms | 5716.2 ms | 984.5 ms | 2699.9 ms |
| Uber_zap | Go | 6047.3 ms | 5135.0 ms | 912.3 ms | 2420.8 ms |
| K8s_workqueue | Go | 5392.5 ms | 4478.2 ms | 914.3 ms | 1929.6 ms |
| Toml | Go | 2316.8 ms | 1885.4 ms | 431.4 ms | 1111.9 ms |
| Dustin_humanize | Go | 945.2 ms | 702.2 ms | 243.0 ms | 470.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2943054.8 ms | 1986325.0 ms | 9 |
| LLGoFullLTOGlobalDCE | 2878341.9 ms | 1893931.4 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2776184.9 ms | 1805545.7 ms | 9 |
| LLGoDeadcodeDrop | 2001661.9 ms | 668868.1 ms | 9 |
| LLGoNoLTO | 1968504.0 ms | 647021.3 ms | 9 |
| Go | 194527.6 ms | 59366.3 ms | 9 |

Dependency download details are in `download-timings.log`.
