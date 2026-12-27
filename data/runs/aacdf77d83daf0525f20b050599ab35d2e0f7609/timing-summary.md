## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 620846.5 ms | 603970.3 ms | 16876.2 ms | 401937.1 ms |
| IXGo | LLGoFullLTOGlobalDCE | 613365.3 ms | 596169.2 ms | 17196.1 ms | 398567.2 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 600067.9 ms | 583477.1 ms | 16590.7 ms | 392008.6 ms |
| IXGo | LLGoDeadcodeDrop | 379385.0 ms | 362234.5 ms | 17150.5 ms | 123114.9 ms |
| IXGo | LLGoNoLTO | 367023.1 ms | 353108.0 ms | 13915.0 ms | 113922.2 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 321625.6 ms | 314305.7 ms | 7319.9 ms | 227716.7 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 321408.7 ms | 313931.3 ms | 7477.5 ms | 228709.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 319929.3 ms | 312573.0 ms | 7356.3 ms | 226292.8 ms |
| XGo | LLGoFullLTONoGlobalDCE | 235962.7 ms | 230826.3 ms | 5136.4 ms | 179890.3 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 214071.2 ms | 209021.9 ms | 5049.3 ms | 156138.2 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 211497.8 ms | 207360.7 ms | 4137.0 ms | 143010.5 ms |
| XGo | LLGoFullLTOGlobalDCE | 209732.0 ms | 204705.8 ms | 5026.1 ms | 152936.7 ms |
| Etcdctl | LLGoDeadcodeDrop | 196506.0 ms | 189942.0 ms | 6564.0 ms | 66301.6 ms |
| Etcdctl | LLGoNoLTO | 191100.8 ms | 185043.3 ms | 6057.6 ms | 63641.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 190374.7 ms | 186349.3 ms | 4025.4 ms | 121057.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 190216.7 ms | 186222.9 ms | 3993.8 ms | 120560.1 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 175764.6 ms | 172210.2 ms | 3554.3 ms | 124516.6 ms |
| Aws_restjson | LLGoDeadcodeDrop | 171844.2 ms | 168115.3 ms | 3728.9 ms | 55491.3 ms |
| Aws_restjson | LLGoNoLTO | 171647.1 ms | 168001.4 ms | 3645.7 ms | 54195.1 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 168892.2 ms | 165324.3 ms | 3567.9 ms | 120290.3 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 168443.8 ms | 165038.6 ms | 3405.2 ms | 119442.6 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 162798.3 ms | 159375.4 ms | 3422.8 ms | 110573.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 158486.1 ms | 155056.2 ms | 3429.9 ms | 105622.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 146875.2 ms | 143672.5 ms | 3202.7 ms | 97417.7 ms |
| Uber_zap | LLGoDeadcodeDrop | 140028.4 ms | 136860.0 ms | 3168.4 ms | 46765.5 ms |
| Uber_zap | LLGoNoLTO | 139998.7 ms | 136975.1 ms | 3023.6 ms | 45411.8 ms |
| K8s_workqueue | LLGoNoLTO | 134982.9 ms | 131941.1 ms | 3041.8 ms | 43769.2 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 134154.5 ms | 130949.4 ms | 3205.2 ms | 45154.3 ms |
| XGo | LLGoNoLTO | 118358.2 ms | 114299.0 ms | 4059.3 ms | 41171.0 ms |
| XGo | LLGoDeadcodeDrop | 118072.5 ms | 113824.8 ms | 4247.7 ms | 40677.2 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 102553.5 ms | 100139.3 ms | 2414.2 ms | 71459.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 101274.8 ms | 98903.3 ms | 2371.5 ms | 69500.0 ms |
| Toml | LLGoFullLTONoGlobalDCE | 93063.7 ms | 90926.4 ms | 2137.3 ms | 63931.7 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 86970.6 ms | 84697.4 ms | 2273.2 ms | 54732.0 ms |
| Toml | LLGoFullLTOGlobalDCE | 80116.4 ms | 78058.7 ms | 2057.7 ms | 50756.3 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 79665.9 ms | 77591.9 ms | 2074.0 ms | 50751.3 ms |
| Gorm_schema | LLGoNoLTO | 79312.7 ms | 77237.9 ms | 2074.9 ms | 27694.4 ms |
| Gorm_schema | LLGoDeadcodeDrop | 78877.9 ms | 76649.9 ms | 2228.0 ms | 28061.3 ms |
| Toml | LLGoDeadcodeDrop | 72882.1 ms | 70957.5 ms | 1924.6 ms | 25806.0 ms |
| Toml | LLGoNoLTO | 70917.6 ms | 69174.1 ms | 1743.5 ms | 24804.1 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 66327.0 ms | 64774.6 ms | 1552.3 ms | 47248.8 ms |
| IXGo | Go | 61194.0 ms | 53795.6 ms | 7398.4 ms | 17102.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 53422.2 ms | 51948.5 ms | 1473.7 ms | 34267.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 53329.6 ms | 51959.8 ms | 1369.8 ms | 34163.2 ms |
| Dustin_humanize | LLGoNoLTO | 50696.4 ms | 49447.2 ms | 1249.2 ms | 19038.4 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 50283.0 ms | 48954.9 ms | 1328.0 ms | 19235.8 ms |
| Etcdctl | Go | 24626.7 ms | 21859.0 ms | 2767.8 ms | 7560.7 ms |
| XGo | Go | 13861.2 ms | 12346.3 ms | 1514.8 ms | 4082.5 ms |
| Aws_restjson | Go | 5803.6 ms | 5087.0 ms | 716.6 ms | 2370.5 ms |
| Gorm_schema | Go | 4229.8 ms | 3757.2 ms | 472.6 ms | 1641.7 ms |
| Uber_zap | Go | 3929.6 ms | 3471.9 ms | 457.7 ms | 1558.4 ms |
| K8s_workqueue | Go | 3395.2 ms | 2971.8 ms | 423.4 ms | 1202.1 ms |
| Toml | Go | 1500.1 ms | 1290.9 ms | 209.2 ms | 689.8 ms |
| Dustin_humanize | Go | 605.2 ms | 505.5 ms | 99.7 ms | 292.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1975538.0 ms | 1371065.4 ms | 9 |
| LLGoFullLTOGlobalDCE | 1901152.9 ms | 1284818.3 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 1870391.2 ms | 1247614.5 ms | 9 |
| LLGoDeadcodeDrop | 1342033.6 ms | 450607.9 ms | 9 |
| LLGoNoLTO | 1324037.5 ms | 433647.4 ms | 9 |
| Go | 119145.4 ms | 36500.5 ms | 9 |

Dependency download details are in `download-timings.log`.
