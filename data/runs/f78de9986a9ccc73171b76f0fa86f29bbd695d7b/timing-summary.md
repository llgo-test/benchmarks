## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTONoGlobalDCE | 447167.9 ms | 434014.5 ms | 13153.4 ms | 320368.4 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 439028.8 ms | 426015.5 ms | 13013.2 ms | 307809.5 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 431465.6 ms | 418838.9 ms | 12626.7 ms | 304359.5 ms |
| XGo | LLGoFullLTONoGlobalDCE | 310938.8 ms | 302304.3 ms | 8634.5 ms | 240055.5 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 300085.8 ms | 293008.4 ms | 7077.4 ms | 197747.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 280794.4 ms | 273904.7 ms | 6889.7 ms | 174003.1 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 280006.5 ms | 271537.6 ms | 8469.0 ms | 207804.7 ms |
| XGo | LLGoFullLTOGlobalDCE | 278467.5 ms | 270202.7 ms | 8264.8 ms | 207429.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 276785.2 ms | 270023.8 ms | 6761.4 ms | 170111.3 ms |
| Aws_restjson | LLGoDeadcodeDrop | 263153.0 ms | 256432.7 ms | 6720.3 ms | 83979.4 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 258454.5 ms | 252469.4 ms | 5985.1 ms | 174753.7 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 252923.0 ms | 247036.0 ms | 5886.9 ms | 171823.1 ms |
| Aws_restjson | LLGoNoLTO | 252564.5 ms | 246197.8 ms | 6366.7 ms | 79144.9 ms |
| Etcdctl | LLGoDeadcodeDrop | 252512.3 ms | 240657.4 ms | 11854.8 ms | 87179.1 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 252426.1 ms | 246265.4 ms | 6160.7 ms | 170450.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 245652.6 ms | 239547.1 ms | 6105.6 ms | 159651.7 ms |
| Etcdctl | LLGoNoLTO | 244709.1 ms | 234523.8 ms | 10185.3 ms | 83551.0 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 237109.0 ms | 231209.7 ms | 5899.3 ms | 153025.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 220058.0 ms | 214227.3 ms | 5830.8 ms | 139401.6 ms |
| Uber_zap | LLGoNoLTO | 219332.2 ms | 214029.2 ms | 5303.0 ms | 70087.2 ms |
| Uber_zap | LLGoDeadcodeDrop | 218002.0 ms | 212337.6 ms | 5664.5 ms | 70495.3 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 207151.5 ms | 201426.1 ms | 5725.4 ms | 67487.8 ms |
| K8s_workqueue | LLGoNoLTO | 203144.2 ms | 197721.4 ms | 5422.9 ms | 64964.5 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 155918.3 ms | 151772.6 ms | 4145.7 ms | 105496.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 150284.0 ms | 146110.5 ms | 4173.5 ms | 100314.4 ms |
| XGo | LLGoNoLTO | 141330.0 ms | 134604.7 ms | 6725.2 ms | 51490.1 ms |
| XGo | LLGoDeadcodeDrop | 139435.6 ms | 131585.7 ms | 7849.8 ms | 50380.3 ms |
| Toml | LLGoFullLTONoGlobalDCE | 139359.3 ms | 135502.3 ms | 3857.0 ms | 92781.7 ms |
| Toml | LLGoFullLTOGlobalDCE | 131667.7 ms | 127763.9 ms | 3903.9 ms | 81939.4 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 130399.0 ms | 126465.1 ms | 3934.0 ms | 80790.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 127948.9 ms | 124078.7 ms | 3870.2 ms | 77824.6 ms |
| Gorm_schema | LLGoDeadcodeDrop | 122852.1 ms | 118792.2 ms | 4059.9 ms | 42952.1 ms |
| Gorm_schema | LLGoNoLTO | 121653.7 ms | 118100.9 ms | 3552.8 ms | 41946.6 ms |
| Toml | LLGoNoLTO | 113648.0 ms | 110416.9 ms | 3231.2 ms | 38916.8 ms |
| Toml | LLGoDeadcodeDrop | 112212.9 ms | 108787.0 ms | 3425.9 ms | 38603.7 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 100303.1 ms | 97682.5 ms | 2620.6 ms | 69729.8 ms |
| IXGo | Go | 95798.6 ms | 80884.9 ms | 14913.7 ms | 26066.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 84894.9 ms | 82242.2 ms | 2652.7 ms | 53197.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 81059.8 ms | 78539.6 ms | 2520.2 ms | 50333.8 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 78647.2 ms | 76088.7 ms | 2558.5 ms | 29440.4 ms |
| Dustin_humanize | LLGoNoLTO | 76477.1 ms | 74188.0 ms | 2289.1 ms | 28333.2 ms |
| Etcdctl | Go | 37626.7 ms | 32199.5 ms | 5427.2 ms | 11308.6 ms |
| XGo | Go | 21394.6 ms | 18317.7 ms | 3076.9 ms | 6221.8 ms |
| Aws_restjson | Go | 9107.2 ms | 7559.2 ms | 1548.0 ms | 3694.0 ms |
| Gorm_schema | Go | 6562.2 ms | 5553.9 ms | 1008.3 ms | 2561.4 ms |
| Uber_zap | Go | 5889.1 ms | 5007.1 ms | 882.0 ms | 2359.9 ms |
| K8s_workqueue | Go | 5381.7 ms | 4466.6 ms | 915.1 ms | 1929.7 ms |
| Toml | Go | 2324.9 ms | 1902.2 ms | 422.8 ms | 1105.4 ms |
| Dustin_humanize | Go | 881.8 ms | 673.5 ms | 208.3 ms | 429.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1964654.0 ms | 1371383.9 ms | 8 |
| LLGoFullLTOGlobalDCE | 1856149.8 ms | 1252719.2 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1792395.2 ms | 1187101.1 ms | 8 |
| LLGoDeadcodeDrop | 1393966.6 ms | 470518.1 ms | 8 |
| LLGoNoLTO | 1372858.9 ms | 458434.2 ms | 8 |
| Go | 184966.8 ms | 55676.3 ms | 9 |

Dependency download details are in `download-timings.log`.
