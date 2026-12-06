## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 673326.8 ms | 656786.6 ms | 16540.3 ms | 436531.1 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 648841.3 ms | 633051.5 ms | 15789.8 ms | 425461.1 ms |
| IXGo | LLGoFullLTOGlobalDCE | 643820.2 ms | 627805.8 ms | 16014.4 ms | 416213.2 ms |
| IXGo | LLGoDeadcodeDrop | 387023.8 ms | 370273.5 ms | 16750.3 ms | 125112.9 ms |
| IXGo | LLGoNoLTO | 369772.8 ms | 356184.8 ms | 13588.0 ms | 115096.3 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 324673.8 ms | 317368.3 ms | 7305.5 ms | 241157.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 323685.0 ms | 316804.3 ms | 6880.7 ms | 239047.7 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 312221.3 ms | 305322.1 ms | 6899.1 ms | 229146.6 ms |
| XGo | LLGoFullLTONoGlobalDCE | 233198.7 ms | 228365.9 ms | 4832.8 ms | 186908.0 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 230380.4 ms | 226260.7 ms | 4119.7 ms | 156015.8 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 215468.0 ms | 210553.9 ms | 4914.1 ms | 165640.7 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 209104.6 ms | 205006.2 ms | 4098.4 ms | 133758.0 ms |
| XGo | LLGoFullLTOGlobalDCE | 205994.3 ms | 201178.5 ms | 4815.8 ms | 159538.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 200204.3 ms | 196247.4 ms | 3956.9 ms | 127526.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 183308.4 ms | 179724.4 ms | 3584.0 ms | 129953.6 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 182238.2 ms | 178843.5 ms | 3394.7 ms | 128864.7 ms |
| Aws_restjson | LLGoNoLTO | 178953.3 ms | 175400.7 ms | 3552.6 ms | 56210.6 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 178692.4 ms | 175282.2 ms | 3410.2 ms | 127260.7 ms |
| Aws_restjson | LLGoDeadcodeDrop | 176707.6 ms | 172940.7 ms | 3766.9 ms | 56807.2 ms |
| Etcdctl | LLGoNoLTO | 172252.8 ms | 166468.7 ms | 5784.1 ms | 59497.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 170700.4 ms | 167271.0 ms | 3429.4 ms | 115545.4 ms |
| Etcdctl | LLGoDeadcodeDrop | 169094.0 ms | 163071.9 ms | 6022.1 ms | 59125.3 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 163263.8 ms | 159939.4 ms | 3324.5 ms | 108914.3 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 156546.2 ms | 153272.2 ms | 3274.0 ms | 103548.0 ms |
| Uber_zap | LLGoDeadcodeDrop | 146812.7 ms | 143594.5 ms | 3218.2 ms | 48750.5 ms |
| Uber_zap | LLGoNoLTO | 143706.4 ms | 140785.4 ms | 2921.0 ms | 46515.2 ms |
| K8s_workqueue | LLGoNoLTO | 140634.8 ms | 137647.3 ms | 2987.5 ms | 45475.2 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 136508.2 ms | 133448.3 ms | 3059.9 ms | 45473.0 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 112144.1 ms | 109587.8 ms | 2556.2 ms | 78661.7 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 107768.7 ms | 105381.8 ms | 2386.9 ms | 75555.6 ms |
| Toml | LLGoFullLTONoGlobalDCE | 98420.9 ms | 96198.7 ms | 2222.3 ms | 68381.9 ms |
| XGo | LLGoNoLTO | 95394.0 ms | 91766.5 ms | 3627.6 ms | 35545.7 ms |
| XGo | LLGoDeadcodeDrop | 94218.7 ms | 90249.6 ms | 3969.1 ms | 34881.8 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 91381.2 ms | 89086.0 ms | 2295.2 ms | 57987.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 90205.5 ms | 87934.8 ms | 2270.6 ms | 57971.9 ms |
| Toml | LLGoFullLTOGlobalDCE | 88047.8 ms | 85854.0 ms | 2193.8 ms | 57267.2 ms |
| Gorm_schema | LLGoDeadcodeDrop | 81567.8 ms | 79296.9 ms | 2270.9 ms | 28920.8 ms |
| Gorm_schema | LLGoNoLTO | 81435.3 ms | 79423.0 ms | 2012.3 ms | 28432.1 ms |
| Toml | LLGoDeadcodeDrop | 77107.3 ms | 75110.8 ms | 1996.4 ms | 27284.6 ms |
| Toml | LLGoNoLTO | 76423.2 ms | 74557.3 ms | 1865.9 ms | 26773.6 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 71742.1 ms | 70178.4 ms | 1563.7 ms | 52009.5 ms |
| IXGo | Go | 63035.8 ms | 54968.4 ms | 8067.4 ms | 17772.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 56424.9 ms | 54936.3 ms | 1488.5 ms | 36417.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 56110.6 ms | 54622.0 ms | 1488.6 ms | 36320.6 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 53894.1 ms | 52399.2 ms | 1494.9 ms | 20610.1 ms |
| Dustin_humanize | LLGoNoLTO | 51418.0 ms | 50109.4 ms | 1308.6 ms | 19439.7 ms |
| Etcdctl | Go | 24887.9 ms | 22054.8 ms | 2833.0 ms | 7669.3 ms |
| XGo | Go | 13887.5 ms | 12412.7 ms | 1474.8 ms | 4009.6 ms |
| Aws_restjson | Go | 5777.1 ms | 5036.6 ms | 740.5 ms | 2348.2 ms |
| Gorm_schema | Go | 4249.8 ms | 3765.5 ms | 484.3 ms | 1648.5 ms |
| Uber_zap | Go | 4055.3 ms | 3547.6 ms | 507.7 ms | 1592.8 ms |
| K8s_workqueue | Go | 3531.6 ms | 3052.4 ms | 479.1 ms | 1430.9 ms |
| Toml | Go | 1496.7 ms | 1285.2 ms | 211.5 ms | 692.3 ms |
| Dustin_humanize | Go | 609.9 ms | 495.5 ms | 114.4 ms | 292.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2075956.6 ms | 1461614.5 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 1979406.1 ms | 1339816.5 ms | 9 |
| LLGoFullLTOGlobalDCE | 1972551.2 ms | 1350172.6 ms | 9 |
| LLGoDeadcodeDrop | 1322934.2 ms | 446966.2 ms | 9 |
| LLGoNoLTO | 1309990.7 ms | 432985.5 ms | 9 |
| Go | 121531.5 ms | 37457.0 ms | 9 |

Dependency download details are in `download-timings.log`.
