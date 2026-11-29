## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTONoGlobalDCE | 732611.3 ms | 708607.8 ms | 24003.5 ms | 473740.0 ms |
| IXGo | LLGoFullLTOGlobalDCE | 711509.9 ms | 687592.2 ms | 23917.6 ms | 465228.6 ms |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 707224.2 ms | 683239.7 ms | 23984.5 ms | 457231.2 ms |
| IXGo | LLGoDeadcodeDrop | 420992.8 ms | 396796.7 ms | 24196.1 ms | 136349.7 ms |
| IXGo | LLGoNoLTO | 373631.5 ms | 353648.0 ms | 19983.5 ms | 117428.0 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 371454.6 ms | 360372.0 ms | 11082.5 ms | 273780.1 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 351344.5 ms | 340409.5 ms | 10935.0 ms | 258980.1 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 351226.7 ms | 340313.9 ms | 10912.8 ms | 259433.2 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 271013.0 ms | 264459.4 ms | 6553.5 ms | 181808.0 ms |
| XGo | LLGoFullLTONoGlobalDCE | 260666.1 ms | 252974.3 ms | 7691.8 ms | 210750.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 255346.1 ms | 247744.0 ms | 7602.1 ms | 197733.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 253666.2 ms | 247484.3 ms | 6181.9 ms | 163739.8 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 241719.0 ms | 234462.3 ms | 7256.6 ms | 187784.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 222751.2 ms | 216817.3 ms | 5933.9 ms | 142329.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 211515.2 ms | 205962.1 ms | 5553.2 ms | 149715.9 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 206099.0 ms | 200633.7 ms | 5465.3 ms | 145021.9 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 203843.5 ms | 198490.9 ms | 5352.6 ms | 145148.8 ms |
| Aws_restjson | LLGoDeadcodeDrop | 199047.0 ms | 193197.3 ms | 5849.6 ms | 64381.3 ms |
| Aws_restjson | LLGoNoLTO | 197792.2 ms | 192248.4 ms | 5543.8 ms | 62724.9 ms |
| Etcdctl | LLGoDeadcodeDrop | 193013.6 ms | 183560.6 ms | 9453.0 ms | 67902.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 191341.2 ms | 186293.9 ms | 5047.4 ms | 127800.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 190315.2 ms | 185144.5 ms | 5170.7 ms | 128783.6 ms |
| Etcdctl | LLGoNoLTO | 187701.7 ms | 178840.0 ms | 8861.7 ms | 65781.8 ms |
| Uber_zap | LLGoNoLTO | 175711.6 ms | 170985.8 ms | 4725.8 ms | 57042.3 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 170060.2 ms | 165142.6 ms | 4917.6 ms | 111584.5 ms |
| Uber_zap | LLGoDeadcodeDrop | 163724.3 ms | 158806.5 ms | 4917.8 ms | 54118.3 ms |
| K8s_workqueue | LLGoNoLTO | 154641.0 ms | 150061.4 ms | 4579.6 ms | 50178.6 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 152903.1 ms | 148270.0 ms | 4633.0 ms | 51323.0 ms |
| Toml | LLGoFullLTONoGlobalDCE | 123188.0 ms | 119569.4 ms | 3618.6 ms | 86089.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 121398.6 ms | 117759.2 ms | 3639.4 ms | 84686.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 121096.4 ms | 117522.5 ms | 3573.8 ms | 84078.3 ms |
| XGo | LLGoDeadcodeDrop | 111313.9 ms | 104593.7 ms | 6720.1 ms | 41568.5 ms |
| XGo | LLGoNoLTO | 109445.1 ms | 103638.9 ms | 5806.2 ms | 40750.5 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 102470.7 ms | 99029.0 ms | 3441.7 ms | 64525.1 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 98306.3 ms | 95022.0 ms | 3284.2 ms | 62818.8 ms |
| Toml | LLGoFullLTOGlobalDCE | 97646.0 ms | 94507.4 ms | 3138.6 ms | 62815.4 ms |
| Gorm_schema | LLGoDeadcodeDrop | 92947.7 ms | 89547.6 ms | 3400.1 ms | 33478.7 ms |
| Gorm_schema | LLGoNoLTO | 91676.9 ms | 88648.1 ms | 3028.8 ms | 32248.0 ms |
| Toml | LLGoDeadcodeDrop | 84277.3 ms | 81360.3 ms | 2917.1 ms | 29646.5 ms |
| Toml | LLGoNoLTO | 84238.5 ms | 81467.2 ms | 2771.3 ms | 29390.1 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 78030.1 ms | 75633.9 ms | 2396.2 ms | 56281.3 ms |
| IXGo | Go | 72784.4 ms | 59886.7 ms | 12897.7 ms | 20562.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 65114.4 ms | 62862.8 ms | 2251.7 ms | 42254.4 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 64792.6 ms | 62541.7 ms | 2250.9 ms | 42203.4 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 58450.2 ms | 56353.9 ms | 2096.2 ms | 22465.1 ms |
| Dustin_humanize | LLGoNoLTO | 57979.4 ms | 56009.1 ms | 1970.3 ms | 22267.4 ms |
| Etcdctl | Go | 29103.5 ms | 24476.6 ms | 4626.9 ms | 9117.5 ms |
| XGo | Go | 17021.2 ms | 14223.2 ms | 2798.0 ms | 5292.7 ms |
| Aws_restjson | Go | 6908.9 ms | 5612.0 ms | 1296.9 ms | 2883.2 ms |
| Gorm_schema | Go | 5298.5 ms | 4402.1 ms | 896.3 ms | 2171.2 ms |
| Uber_zap | Go | 4587.5 ms | 3815.4 ms | 772.0 ms | 1875.6 ms |
| K8s_workqueue | Go | 3974.4 ms | 3195.6 ms | 778.8 ms | 1455.9 ms |
| Toml | Go | 1756.6 ms | 1391.1 ms | 365.5 ms | 866.1 ms |
| Dustin_humanize | Go | 708.0 ms | 509.0 ms | 199.0 ms | 360.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2348194.2 ms | 1642506.0 ms | 9 |
| LLGoFullLTOGlobalDCE | 2257114.3 ms | 1553731.2 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2170441.7 ms | 1470108.8 ms | 9 |
| LLGoDeadcodeDrop | 1476669.8 ms | 501233.9 ms | 9 |
| LLGoNoLTO | 1432817.8 ms | 477811.5 ms | 9 |
| Go | 142143.0 ms | 44585.7 ms | 9 |

Dependency download details are in `download-timings.log`.
