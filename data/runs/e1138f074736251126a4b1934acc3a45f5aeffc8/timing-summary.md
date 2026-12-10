## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 709767.3 ms | 692249.3 ms | 17517.9 ms | 456032.4 ms |
| IXGo | LLGoFullLTOGlobalDCE | 692946.3 ms | 675153.9 ms | 17792.3 ms | 440909.3 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 680619.5 ms | 663327.3 ms | 17292.2 ms | 440992.6 ms |
| IXGo | LLGoDeadcodeDrop | 449415.8 ms | 430663.6 ms | 18752.2 ms | 142286.2 ms |
| IXGo | LLGoNoLTO | 437036.3 ms | 421256.0 ms | 15780.3 ms | 133734.4 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 366888.5 ms | 359004.2 ms | 7884.3 ms | 261177.0 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 366626.5 ms | 358709.1 ms | 7917.4 ms | 260891.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 360543.8 ms | 352656.6 ms | 7887.3 ms | 258192.1 ms |
| XGo | LLGoFullLTONoGlobalDCE | 260835.0 ms | 255365.3 ms | 5469.8 ms | 201043.5 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 242548.5 ms | 238230.0 ms | 4318.5 ms | 165186.2 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 236574.0 ms | 231305.3 ms | 5268.7 ms | 173401.3 ms |
| XGo | LLGoFullLTOGlobalDCE | 232406.3 ms | 227252.2 ms | 5154.1 ms | 169196.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 215754.9 ms | 211499.4 ms | 4255.4 ms | 137714.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 214913.6 ms | 210585.4 ms | 4328.2 ms | 137887.5 ms |
| Etcdctl | LLGoNoLTO | 210147.5 ms | 203869.0 ms | 6278.5 ms | 69211.3 ms |
| Etcdctl | LLGoDeadcodeDrop | 207557.5 ms | 200844.9 ms | 6712.6 ms | 69664.5 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 203328.7 ms | 199719.4 ms | 3609.2 ms | 145015.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 195518.8 ms | 191662.9 ms | 3855.9 ms | 138212.5 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 192253.5 ms | 188379.2 ms | 3874.4 ms | 137138.4 ms |
| Aws_restjson | LLGoDeadcodeDrop | 189218.2 ms | 185207.1 ms | 4011.1 ms | 60932.0 ms |
| Aws_restjson | LLGoNoLTO | 187496.5 ms | 183755.0 ms | 3741.5 ms | 58979.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 178741.6 ms | 175152.5 ms | 3589.1 ms | 121583.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 178203.0 ms | 174665.0 ms | 3538.1 ms | 119640.2 ms |
| Uber_zap | LLGoDeadcodeDrop | 164825.4 ms | 161331.9 ms | 3493.4 ms | 54500.2 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 161553.2 ms | 158257.2 ms | 3296.0 ms | 107076.5 ms |
| Uber_zap | LLGoNoLTO | 157095.9 ms | 153865.6 ms | 3230.3 ms | 50731.6 ms |
| K8s_workqueue | LLGoNoLTO | 148245.3 ms | 145033.1 ms | 3212.2 ms | 47969.6 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 145885.8 ms | 142567.8 ms | 3317.9 ms | 48812.4 ms |
| XGo | LLGoNoLTO | 132890.0 ms | 128372.9 ms | 4517.1 ms | 46135.7 ms |
| XGo | LLGoDeadcodeDrop | 131267.1 ms | 126468.8 ms | 4798.3 ms | 45535.1 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 117902.3 ms | 115432.9 ms | 2469.4 ms | 82485.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 116097.0 ms | 113546.1 ms | 2550.9 ms | 80884.6 ms |
| Toml | LLGoFullLTONoGlobalDCE | 105769.6 ms | 103367.6 ms | 2402.0 ms | 74099.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 101489.4 ms | 99113.9 ms | 2375.5 ms | 64792.4 ms |
| Toml | LLGoFullLTOGlobalDCE | 96344.0 ms | 93905.9 ms | 2438.0 ms | 62930.5 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 91447.6 ms | 89199.9 ms | 2247.7 ms | 59699.1 ms |
| Gorm_schema | LLGoDeadcodeDrop | 87601.5 ms | 85116.7 ms | 2484.8 ms | 31168.7 ms |
| Gorm_schema | LLGoNoLTO | 86933.2 ms | 84708.2 ms | 2225.0 ms | 30216.8 ms |
| Toml | LLGoDeadcodeDrop | 80760.2 ms | 78668.1 ms | 2092.1 ms | 28544.5 ms |
| Toml | LLGoNoLTO | 79537.9 ms | 77608.0 ms | 1929.8 ms | 27944.7 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 77537.8 ms | 75893.9 ms | 1643.9 ms | 56355.8 ms |
| IXGo | Go | 64331.7 ms | 56178.3 ms | 8153.3 ms | 17744.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 61452.1 ms | 59897.6 ms | 1554.5 ms | 40321.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 60243.8 ms | 58681.7 ms | 1562.2 ms | 39410.0 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 56053.4 ms | 54537.5 ms | 1515.9 ms | 21555.8 ms |
| Dustin_humanize | LLGoNoLTO | 55085.7 ms | 53698.1 ms | 1387.7 ms | 21013.2 ms |
| Etcdctl | Go | 25202.2 ms | 22271.2 ms | 2931.0 ms | 7596.4 ms |
| XGo | Go | 14696.0 ms | 13030.0 ms | 1666.0 ms | 4360.4 ms |
| Aws_restjson | Go | 6279.5 ms | 5426.0 ms | 853.5 ms | 2521.1 ms |
| Gorm_schema | Go | 4430.2 ms | 3899.3 ms | 530.9 ms | 1695.1 ms |
| Uber_zap | Go | 4172.3 ms | 3644.2 ms | 528.1 ms | 1654.8 ms |
| K8s_workqueue | Go | 3620.8 ms | 3138.0 ms | 482.8 ms | 1294.0 ms |
| Toml | Go | 1597.8 ms | 1374.9 ms | 222.9 ms | 753.3 ms |
| Dustin_humanize | Go | 619.4 ms | 519.9 ms | 99.4 ms | 310.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2247683.5 ms | 1563493.0 ms | 9 |
| LLGoFullLTOGlobalDCE | 2148963.4 ms | 1450118.3 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2121659.7 ms | 1418658.6 ms | 9 |
| LLGoDeadcodeDrop | 1512584.9 ms | 502999.6 ms | 9 |
| LLGoNoLTO | 1494468.3 ms | 485936.3 ms | 9 |
| Go | 124949.9 ms | 37930.3 ms | 9 |

Dependency download details are in `download-timings.log`.
