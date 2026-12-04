## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 336083.1 ms | 325306.8 ms | 10776.4 ms | 243671.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 335169.5 ms | 324443.9 ms | 10725.6 ms | 244996.5 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 332538.2 ms | 322171.6 ms | 10366.6 ms | 241332.5 ms |
| XGo | LLGoFullLTONoGlobalDCE | 245879.9 ms | 238475.8 ms | 7404.1 ms | 194385.8 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 233435.8 ms | 227431.9 ms | 6003.9 ms | 158057.7 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 217276.1 ms | 210260.1 ms | 7016.0 ms | 164880.3 ms |
| XGo | LLGoFullLTOGlobalDCE | 216947.4 ms | 209915.8 ms | 7031.6 ms | 164777.7 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 211126.1 ms | 205358.8 ms | 5767.3 ms | 135584.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 210955.1 ms | 205297.7 ms | 5657.4 ms | 134709.7 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 198296.5 ms | 193089.4 ms | 5207.1 ms | 139039.2 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 190359.1 ms | 185254.3 ms | 5104.9 ms | 133042.7 ms |
| Aws_restjson | LLGoNoLTO | 190073.1 ms | 184769.8 ms | 5303.2 ms | 60454.0 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 189685.8 ms | 184719.2 ms | 4966.6 ms | 133021.8 ms |
| Aws_restjson | LLGoDeadcodeDrop | 188958.8 ms | 183235.8 ms | 5723.0 ms | 61470.3 ms |
| Etcdctl | LLGoDeadcodeDrop | 187183.2 ms | 177653.7 ms | 9529.6 ms | 65816.7 ms |
| Etcdctl | LLGoNoLTO | 182939.3 ms | 174648.4 ms | 8290.9 ms | 63633.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 182831.1 ms | 177721.1 ms | 5110.0 ms | 122021.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 179972.8 ms | 174942.4 ms | 5030.4 ms | 119108.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 164864.7 ms | 160072.0 ms | 4792.7 ms | 107762.0 ms |
| Uber_zap | LLGoDeadcodeDrop | 159398.3 ms | 154537.0 ms | 4861.4 ms | 52828.8 ms |
| Uber_zap | LLGoNoLTO | 158452.4 ms | 153876.6 ms | 4575.8 ms | 51567.1 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 151563.5 ms | 146775.3 ms | 4788.2 ms | 50664.5 ms |
| K8s_workqueue | LLGoNoLTO | 151008.6 ms | 146461.5 ms | 4547.0 ms | 48951.8 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 116460.4 ms | 112881.7 ms | 3578.7 ms | 80810.6 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 115630.8 ms | 112111.0 ms | 3519.8 ms | 79401.0 ms |
| Toml | LLGoFullLTONoGlobalDCE | 107409.3 ms | 104191.9 ms | 3217.4 ms | 73228.6 ms |
| XGo | LLGoNoLTO | 104774.1 ms | 99214.2 ms | 5559.9 ms | 38986.2 ms |
| XGo | LLGoDeadcodeDrop | 103577.8 ms | 97210.8 ms | 6367.0 ms | 38994.8 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 97561.4 ms | 94109.8 ms | 3451.6 ms | 61361.4 ms |
| Toml | LLGoFullLTOGlobalDCE | 95232.4 ms | 91929.3 ms | 3303.0 ms | 60597.6 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 95016.7 ms | 91860.4 ms | 3156.3 ms | 60664.1 ms |
| Gorm_schema | LLGoDeadcodeDrop | 88766.5 ms | 85389.4 ms | 3377.1 ms | 31804.8 ms |
| Gorm_schema | LLGoNoLTO | 88092.5 ms | 85090.8 ms | 3001.8 ms | 31010.1 ms |
| Toml | LLGoDeadcodeDrop | 82995.5 ms | 79998.5 ms | 2997.0 ms | 29335.5 ms |
| Toml | LLGoNoLTO | 82153.1 ms | 79318.4 ms | 2834.6 ms | 28738.5 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 75958.5 ms | 73638.0 ms | 2320.5 ms | 54380.1 ms |
| IXGo | Go | 71468.3 ms | 58870.7 ms | 12597.5 ms | 19651.0 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 61654.3 ms | 59512.9 ms | 2141.4 ms | 39687.5 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 61588.9 ms | 59402.7 ms | 2186.3 ms | 39649.2 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 57017.5 ms | 54972.5 ms | 2045.0 ms | 22013.6 ms |
| Dustin_humanize | LLGoNoLTO | 56306.8 ms | 54396.3 ms | 1910.4 ms | 21455.2 ms |
| Etcdctl | Go | 28264.7 ms | 23765.9 ms | 4498.7 ms | 8634.6 ms |
| XGo | Go | 16234.7 ms | 13599.9 ms | 2634.8 ms | 4809.1 ms |
| Aws_restjson | Go | 6805.4 ms | 5459.0 ms | 1346.4 ms | 3159.9 ms |
| Gorm_schema | Go | 4911.9 ms | 4076.0 ms | 836.0 ms | 1929.8 ms |
| Uber_zap | Go | 4448.6 ms | 3712.7 ms | 735.8 ms | 1820.2 ms |
| K8s_workqueue | Go | 3932.0 ms | 3141.7 ms | 790.4 ms | 1484.4 ms |
| Toml | Go | 1709.4 ms | 1360.5 ms | 348.9 ms | 861.9 ms |
| Dustin_humanize | Go | 671.4 ms | 469.3 ms | 202.1 ms | 338.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1502295.8 ms | 1077920.3 ms | 8 |
| LLGoFullLTOGlobalDCE | 1406254.1 ms | 976406.7 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1363384.2 ms | 931845.2 ms | 8 |
| LLGoDeadcodeDrop | 1019461.1 ms | 352929.2 ms | 8 |
| LLGoNoLTO | 1013799.7 ms | 344796.4 ms | 8 |
| Go | 138446.4 ms | 42689.6 ms | 9 |

Dependency download details are in `download-timings.log`.
