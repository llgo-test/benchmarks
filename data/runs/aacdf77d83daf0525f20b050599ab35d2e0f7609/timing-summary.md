## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 694014.6 ms | 667676.9 ms | 26337.7 ms | 442539.0 ms |
| IXGo | LLGoFullLTOGlobalDCE | 689806.2 ms | 663931.5 ms | 25874.7 ms | 437396.0 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 676220.2 ms | 650373.2 ms | 25847.0 ms | 432388.2 ms |
| IXGo | LLGoDeadcodeDrop | 427094.7 ms | 401212.7 ms | 25882.0 ms | 142518.3 ms |
| IXGo | LLGoNoLTO | 418753.7 ms | 396937.7 ms | 21816.0 ms | 130185.2 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 357071.7 ms | 345508.3 ms | 11563.4 ms | 249712.9 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 353263.1 ms | 341652.9 ms | 11610.2 ms | 249809.5 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 351780.4 ms | 340562.7 ms | 11217.7 ms | 245702.7 ms |
| XGo | LLGoFullLTONoGlobalDCE | 261351.8 ms | 253395.7 ms | 7956.1 ms | 196980.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 235952.3 ms | 227872.9 ms | 8079.4 ms | 169530.1 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 235863.7 ms | 229509.0 ms | 6354.7 ms | 159627.4 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 234698.2 ms | 226846.9 ms | 7851.3 ms | 169273.2 ms |
| Etcdctl | LLGoDeadcodeDrop | 217597.6 ms | 207385.9 ms | 10211.6 ms | 73835.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 215006.5 ms | 208647.1 ms | 6359.4 ms | 137378.4 ms |
| Etcdctl | LLGoNoLTO | 213589.8 ms | 204016.4 ms | 9573.4 ms | 71565.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 212535.2 ms | 206458.2 ms | 6077.1 ms | 135709.8 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 196190.1 ms | 190760.3 ms | 5429.8 ms | 137367.9 ms |
| Aws_restjson | LLGoDeadcodeDrop | 193612.5 ms | 187716.8 ms | 5895.7 ms | 63465.9 ms |
| Aws_restjson | LLGoNoLTO | 191492.2 ms | 185758.5 ms | 5733.6 ms | 61265.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 189826.0 ms | 184643.3 ms | 5182.6 ms | 133041.1 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 189480.3 ms | 184305.0 ms | 5175.3 ms | 133208.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 182240.7 ms | 176847.6 ms | 5393.1 ms | 122220.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 178349.9 ms | 172947.9 ms | 5401.9 ms | 118317.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 165357.4 ms | 160250.3 ms | 5107.1 ms | 108350.1 ms |
| Uber_zap | LLGoDeadcodeDrop | 159261.9 ms | 154258.5 ms | 5003.5 ms | 53491.1 ms |
| Uber_zap | LLGoNoLTO | 158677.8 ms | 153969.8 ms | 4708.0 ms | 51777.9 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 152580.6 ms | 147465.9 ms | 5114.7 ms | 51870.0 ms |
| K8s_workqueue | LLGoNoLTO | 151075.6 ms | 146537.9 ms | 4537.7 ms | 49310.4 ms |
| XGo | LLGoNoLTO | 133747.6 ms | 127228.2 ms | 6519.4 ms | 47026.3 ms |
| XGo | LLGoDeadcodeDrop | 133384.5 ms | 126256.3 ms | 7128.3 ms | 47178.4 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 115214.2 ms | 111564.6 ms | 3649.6 ms | 79462.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 114347.9 ms | 110811.1 ms | 3536.8 ms | 78064.2 ms |
| Toml | LLGoFullLTONoGlobalDCE | 104532.8 ms | 101233.3 ms | 3299.6 ms | 71178.9 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 96880.0 ms | 93458.5 ms | 3421.4 ms | 60720.1 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 92783.0 ms | 89290.3 ms | 3492.7 ms | 58662.5 ms |
| Toml | LLGoFullLTOGlobalDCE | 92410.8 ms | 89252.2 ms | 3158.7 ms | 58352.9 ms |
| Gorm_schema | LLGoDeadcodeDrop | 88586.1 ms | 85276.1 ms | 3310.0 ms | 31949.9 ms |
| Gorm_schema | LLGoNoLTO | 87110.6 ms | 84056.9 ms | 3053.7 ms | 30752.2 ms |
| Toml | LLGoDeadcodeDrop | 81728.3 ms | 78919.0 ms | 2809.3 ms | 29084.6 ms |
| Toml | LLGoNoLTO | 80457.1 ms | 77616.6 ms | 2840.5 ms | 28482.5 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 75064.1 ms | 72550.8 ms | 2513.3 ms | 53542.7 ms |
| IXGo | Go | 74744.2 ms | 61636.6 ms | 13107.7 ms | 21355.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 61310.7 ms | 58842.3 ms | 2468.4 ms | 39646.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 61295.9 ms | 59053.6 ms | 2242.3 ms | 39446.9 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 57046.0 ms | 54997.1 ms | 2049.0 ms | 22007.5 ms |
| Dustin_humanize | LLGoNoLTO | 56518.0 ms | 54443.3 ms | 2074.8 ms | 21605.0 ms |
| Etcdctl | Go | 28732.0 ms | 24166.9 ms | 4565.1 ms | 8761.4 ms |
| XGo | Go | 16322.8 ms | 13671.1 ms | 2651.7 ms | 4867.6 ms |
| Aws_restjson | Go | 7046.0 ms | 5691.6 ms | 1354.4 ms | 3446.4 ms |
| Gorm_schema | Go | 4978.7 ms | 4159.7 ms | 819.1 ms | 2004.7 ms |
| Uber_zap | Go | 4568.8 ms | 3790.8 ms | 778.0 ms | 2248.5 ms |
| K8s_workqueue | Go | 4033.2 ms | 3270.0 ms | 763.2 ms | 1488.2 ms |
| Toml | Go | 1751.0 ms | 1387.9 ms | 363.1 ms | 859.3 ms |
| Dustin_humanize | Go | 686.0 ms | 510.0 ms | 176.0 ms | 345.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2207180.4 ms | 1513565.8 ms | 9 |
| LLGoFullLTOGlobalDCE | 2132681.4 ms | 1421332.5 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2092985.8 ms | 1382731.6 ms | 9 |
| LLGoDeadcodeDrop | 1510892.2 ms | 515401.0 ms | 9 |
| LLGoNoLTO | 1491422.4 ms | 491969.5 ms | 9 |
| Go | 142862.8 ms | 45377.3 ms | 9 |

Dependency download details are in `download-timings.log`.
