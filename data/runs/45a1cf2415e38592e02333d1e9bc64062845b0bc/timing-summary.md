## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTONoGlobalDCE | 790293.0 ms | 764695.0 ms | 25598.1 ms | 492892.4 ms |
| IXGo | LLGoFullLTOGlobalDCE | 764280.0 ms | 739406.1 ms | 24873.9 ms | 473520.5 ms |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 734218.4 ms | 708830.1 ms | 25388.2 ms | 467000.3 ms |
| IXGo | LLGoDeadcodeDrop | 548958.6 ms | 522958.5 ms | 26000.0 ms | 174709.3 ms |
| IXGo | LLGoNoLTO | 496261.1 ms | 474386.7 ms | 21874.4 ms | 152018.2 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 390256.6 ms | 378663.7 ms | 11592.9 ms | 272902.6 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 377373.3 ms | 365849.1 ms | 11524.2 ms | 264311.5 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 376199.2 ms | 365002.3 ms | 11196.9 ms | 265421.3 ms |
| XGo | LLGoFullLTONoGlobalDCE | 280345.0 ms | 271906.4 ms | 8438.7 ms | 211006.4 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 270484.5 ms | 263885.2 ms | 6599.3 ms | 180171.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 256598.6 ms | 248719.5 ms | 7879.1 ms | 184355.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 249380.9 ms | 242996.0 ms | 6384.9 ms | 158010.1 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 245477.4 ms | 237766.8 ms | 7710.6 ms | 177160.0 ms |
| Etcdctl | LLGoDeadcodeDrop | 235391.7 ms | 224951.9 ms | 10439.7 ms | 81200.8 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 228241.3 ms | 221969.4 ms | 6272.0 ms | 146123.9 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 227362.3 ms | 221564.3 ms | 5797.9 ms | 159519.3 ms |
| Etcdctl | LLGoNoLTO | 225680.4 ms | 215899.7 ms | 9780.7 ms | 75992.1 ms |
| Aws_restjson | LLGoDeadcodeDrop | 223819.7 ms | 217751.6 ms | 6068.1 ms | 71737.8 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 216372.3 ms | 210695.4 ms | 5677.0 ms | 152197.2 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 212756.1 ms | 207087.9 ms | 5668.2 ms | 148835.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 207872.7 ms | 202443.7 ms | 5429.0 ms | 140657.7 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 199174.6 ms | 193995.1 ms | 5179.5 ms | 132041.1 ms |
| Aws_restjson | LLGoNoLTO | 198959.4 ms | 193692.7 ms | 5266.7 ms | 63265.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 181863.6 ms | 176645.9 ms | 5217.7 ms | 119858.5 ms |
| Uber_zap | LLGoDeadcodeDrop | 173061.9 ms | 167869.9 ms | 5192.0 ms | 57597.9 ms |
| Uber_zap | LLGoNoLTO | 171874.6 ms | 167286.5 ms | 4588.1 ms | 56051.5 ms |
| K8s_workqueue | LLGoNoLTO | 159564.3 ms | 154891.2 ms | 4673.1 ms | 52077.2 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 158610.8 ms | 153553.7 ms | 5057.0 ms | 58650.1 ms |
| XGo | LLGoDeadcodeDrop | 147776.4 ms | 140387.7 ms | 7388.7 ms | 52705.4 ms |
| XGo | LLGoNoLTO | 143089.7 ms | 136314.7 ms | 6775.0 ms | 51187.5 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 128894.4 ms | 125061.8 ms | 3832.6 ms | 88701.4 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 124104.6 ms | 120443.8 ms | 3660.7 ms | 86384.7 ms |
| Toml | LLGoFullLTONoGlobalDCE | 116553.0 ms | 113025.6 ms | 3527.3 ms | 80175.0 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 104964.7 ms | 101313.3 ms | 3651.3 ms | 66103.8 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 104654.9 ms | 101170.5 ms | 3484.4 ms | 67602.7 ms |
| Toml | LLGoFullLTOGlobalDCE | 102175.0 ms | 98773.1 ms | 3401.9 ms | 65584.8 ms |
| Gorm_schema | LLGoNoLTO | 96318.7 ms | 93076.4 ms | 3242.3 ms | 34272.3 ms |
| Gorm_schema | LLGoDeadcodeDrop | 95877.4 ms | 92346.7 ms | 3530.7 ms | 34483.5 ms |
| Toml | LLGoNoLTO | 94117.8 ms | 91038.1 ms | 3079.6 ms | 33323.3 ms |
| Toml | LLGoDeadcodeDrop | 91041.4 ms | 87923.3 ms | 3118.1 ms | 32590.5 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 81904.8 ms | 79380.3 ms | 2524.5 ms | 58461.9 ms |
| IXGo | Go | 80666.5 ms | 66779.6 ms | 13886.9 ms | 22469.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 71008.8 ms | 68554.7 ms | 2454.1 ms | 46635.0 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 65657.5 ms | 63301.9 ms | 2355.6 ms | 42807.7 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 62013.0 ms | 59746.1 ms | 2266.9 ms | 23873.5 ms |
| Dustin_humanize | LLGoNoLTO | 61281.5 ms | 59170.3 ms | 2111.2 ms | 23619.5 ms |
| Etcdctl | Go | 30027.7 ms | 25247.5 ms | 4780.2 ms | 9207.6 ms |
| XGo | Go | 16935.3 ms | 14173.1 ms | 2762.2 ms | 5002.4 ms |
| Aws_restjson | Go | 7631.8 ms | 6165.3 ms | 1466.5 ms | 3401.5 ms |
| Gorm_schema | Go | 5083.9 ms | 4216.4 ms | 867.4 ms | 2945.7 ms |
| Uber_zap | Go | 4603.4 ms | 3838.0 ms | 765.4 ms | 1958.3 ms |
| K8s_workqueue | Go | 4380.7 ms | 3515.7 ms | 865.0 ms | 1633.1 ms |
| Toml | Go | 1759.1 ms | 1406.8 ms | 352.3 ms | 866.8 ms |
| Dustin_humanize | Go | 704.5 ms | 505.6 ms | 198.9 ms | 361.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2483618.8 ms | 1686229.5 ms | 9 |
| LLGoFullLTOGlobalDCE | 2343849.0 ms | 1554898.4 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2280999.9 ms | 1507314.1 ms | 9 |
| LLGoDeadcodeDrop | 1736550.7 ms | 587548.8 ms | 9 |
| LLGoNoLTO | 1647147.4 ms | 541807.2 ms | 9 |
| Go | 151792.7 ms | 47846.9 ms | 9 |

Dependency download details are in `download-timings.log`.
