## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 659663.8 ms | 637809.8 ms | 21854.0 ms | 434498.0 ms |
| IXGo | LLGoFullLTOGlobalDCE | 580927.9 ms | 560493.8 ms | 20434.1 ms | 372394.7 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 579129.0 ms | 558578.7 ms | 20550.3 ms | 378839.2 ms |
| IXGo | LLGoDeadcodeDrop | 403102.6 ms | 381843.0 ms | 21259.6 ms | 131134.7 ms |
| IXGo | LLGoNoLTO | 372778.8 ms | 354968.9 ms | 17809.9 ms | 115198.2 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 325388.3 ms | 315585.6 ms | 9802.8 ms | 228363.6 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 316543.0 ms | 307096.1 ms | 9446.9 ms | 222371.4 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 306924.5 ms | 297359.5 ms | 9565.0 ms | 214632.7 ms |
| XGo | LLGoFullLTONoGlobalDCE | 244945.9 ms | 237640.7 ms | 7305.2 ms | 186429.9 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 209527.1 ms | 202872.0 ms | 6655.1 ms | 149048.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 208496.3 ms | 203110.5 ms | 5385.8 ms | 130263.3 ms |
| XGo | LLGoFullLTOGlobalDCE | 195154.3 ms | 188698.9 ms | 6455.4 ms | 141586.0 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 195104.8 ms | 189902.6 ms | 5202.2 ms | 133963.7 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 190294.7 ms | 185122.3 ms | 5172.4 ms | 120276.5 ms |
| Etcdctl | LLGoNoLTO | 188475.2 ms | 181010.1 ms | 7465.1 ms | 63272.9 ms |
| Etcdctl | LLGoDeadcodeDrop | 181485.4 ms | 173466.8 ms | 8018.5 ms | 62132.8 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 161951.8 ms | 157749.6 ms | 4202.2 ms | 114813.8 ms |
| Aws_restjson | LLGoNoLTO | 160954.7 ms | 156575.0 ms | 4379.7 ms | 51388.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 160049.6 ms | 155747.5 ms | 4302.1 ms | 112518.9 ms |
| Aws_restjson | LLGoDeadcodeDrop | 159823.0 ms | 155001.7 ms | 4821.3 ms | 53393.1 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 158741.8 ms | 154474.9 ms | 4266.9 ms | 113358.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 156971.8 ms | 152641.9 ms | 4329.8 ms | 106426.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 154663.5 ms | 150281.7 ms | 4381.7 ms | 104418.5 ms |
| K8s_workqueue | LLGoNoLTO | 139501.3 ms | 135515.6 ms | 3985.7 ms | 45505.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 133136.3 ms | 129145.3 ms | 3991.0 ms | 86987.2 ms |
| Uber_zap | LLGoDeadcodeDrop | 132279.7 ms | 128307.5 ms | 3972.3 ms | 44721.3 ms |
| Uber_zap | LLGoNoLTO | 130994.4 ms | 127238.6 ms | 3755.8 ms | 42733.2 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 127021.4 ms | 123213.1 ms | 3808.3 ms | 43100.3 ms |
| XGo | LLGoNoLTO | 111516.9 ms | 106361.8 ms | 5155.1 ms | 38946.3 ms |
| XGo | LLGoDeadcodeDrop | 109411.5 ms | 103975.6 ms | 5435.9 ms | 38747.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 101299.9 ms | 98202.0 ms | 3097.9 ms | 70326.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 100331.0 ms | 97273.7 ms | 3057.3 ms | 70096.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 83026.2 ms | 80385.6 ms | 2640.6 ms | 53896.3 ms |
| Toml | LLGoFullLTONoGlobalDCE | 80532.1 ms | 77926.2 ms | 2605.9 ms | 55056.1 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 80409.8 ms | 77578.2 ms | 2831.6 ms | 50473.1 ms |
| Toml | LLGoFullLTOGlobalDCE | 74090.1 ms | 71561.5 ms | 2528.6 ms | 47146.9 ms |
| Gorm_schema | LLGoDeadcodeDrop | 73953.9 ms | 71161.9 ms | 2792.0 ms | 26638.5 ms |
| Gorm_schema | LLGoNoLTO | 73153.8 ms | 70674.7 ms | 2479.0 ms | 25842.3 ms |
| Toml | LLGoDeadcodeDrop | 71503.9 ms | 69001.8 ms | 2502.1 ms | 25364.5 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 69467.7 ms | 67473.0 ms | 1994.7 ms | 49816.7 ms |
| Toml | LLGoNoLTO | 66652.2 ms | 64410.5 ms | 2241.7 ms | 23623.1 ms |
| IXGo | Go | 60249.8 ms | 49844.2 ms | 10405.6 ms | 16814.5 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 52971.7 ms | 51090.6 ms | 1881.1 ms | 34523.9 ms |
| Dustin_humanize | LLGoNoLTO | 50602.5 ms | 48873.2 ms | 1729.4 ms | 19404.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 50044.2 ms | 48202.5 ms | 1841.7 ms | 32118.2 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 48037.6 ms | 46282.5 ms | 1755.1 ms | 18497.0 ms |
| Etcdctl | Go | 23674.7 ms | 20007.1 ms | 3667.6 ms | 7212.3 ms |
| XGo | Go | 13292.8 ms | 11248.7 ms | 2044.1 ms | 3959.5 ms |
| Aws_restjson | Go | 5856.2 ms | 4759.3 ms | 1096.9 ms | 2616.6 ms |
| Gorm_schema | Go | 4007.1 ms | 3322.1 ms | 685.0 ms | 1584.7 ms |
| Uber_zap | Go | 3564.9 ms | 2957.8 ms | 607.1 ms | 1468.8 ms |
| K8s_workqueue | Go | 3394.4 ms | 2751.9 ms | 642.5 ms | 1218.9 ms |
| Toml | Go | 1451.7 ms | 1180.0 ms | 271.7 ms | 715.6 ms |
| Dustin_humanize | Go | 579.5 ms | 395.8 ms | 183.7 ms | 461.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTOGlobalDCEPlugin | 1898437.7 ms | 1266480.0 ms | 9 |
| LLGoFullLTONoGlobalDCE | 1897128.7 ms | 1317006.4 ms | 9 |
| LLGoFullLTOGlobalDCE | 1834220.8 ms | 1231157.6 ms | 9 |
| LLGoDeadcodeDrop | 1306619.0 ms | 443729.4 ms | 9 |
| LLGoNoLTO | 1294629.9 ms | 425915.2 ms | 9 |
| Go | 116071.1 ms | 36051.9 ms | 9 |

Dependency download details are in `download-timings.log`.
