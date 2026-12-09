## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCE | 651544.4 ms | 630681.1 ms | 20863.3 ms | 412580.6 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 637803.6 ms | 617336.8 ms | 20466.8 ms | 407319.8 ms |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 635324.4 ms | 615685.1 ms | 19639.3 ms | 406798.6 ms |
| IXGo | LLGoDeadcodeDrop | 354624.4 ms | 334124.4 ms | 20500.1 ms | 116660.3 ms |
| IXGo | LLGoNoLTO | 341640.3 ms | 324376.0 ms | 17264.3 ms | 107399.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 325604.3 ms | 315947.0 ms | 9657.4 ms | 234404.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 321562.1 ms | 312036.3 ms | 9525.8 ms | 232479.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 296162.9 ms | 287439.6 ms | 8723.3 ms | 214933.3 ms |
| XGo | LLGoFullLTONoGlobalDCE | 224761.4 ms | 218431.0 ms | 6330.4 ms | 179359.1 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 210121.7 ms | 204765.0 ms | 5356.8 ms | 143482.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 208564.6 ms | 203162.2 ms | 5402.4 ms | 131030.9 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 201011.6 ms | 194916.3 ms | 6095.3 ms | 156266.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 189313.2 ms | 184362.1 ms | 4951.1 ms | 120914.9 ms |
| XGo | LLGoFullLTOGlobalDCE | 180668.8 ms | 175107.0 ms | 5561.8 ms | 138674.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 176690.4 ms | 172241.0 ms | 4449.4 ms | 125896.3 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 175634.8 ms | 170973.0 ms | 4661.7 ms | 123754.7 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 163339.6 ms | 159141.4 ms | 4198.2 ms | 115356.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 162785.1 ms | 158469.8 ms | 4315.3 ms | 110352.7 ms |
| Etcdctl | LLGoNoLTO | 162627.6 ms | 155451.6 ms | 7176.0 ms | 56214.5 ms |
| Etcdctl | LLGoDeadcodeDrop | 161700.6 ms | 154189.2 ms | 7511.3 ms | 56969.8 ms |
| Aws_restjson | LLGoNoLTO | 161672.5 ms | 157395.1 ms | 4277.4 ms | 51544.9 ms |
| Aws_restjson | LLGoDeadcodeDrop | 161350.8 ms | 156732.5 ms | 4618.2 ms | 52639.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 161238.0 ms | 156813.7 ms | 4424.3 ms | 107383.9 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 152540.1 ms | 148191.5 ms | 4348.6 ms | 100941.6 ms |
| Uber_zap | LLGoDeadcodeDrop | 143001.5 ms | 138794.6 ms | 4206.9 ms | 47700.1 ms |
| Uber_zap | LLGoNoLTO | 140355.8 ms | 136510.3 ms | 3845.5 ms | 45722.5 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 132206.4 ms | 127925.0 ms | 4281.4 ms | 44752.6 ms |
| K8s_workqueue | LLGoNoLTO | 131585.5 ms | 127509.6 ms | 4075.8 ms | 42945.9 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 107319.0 ms | 104240.5 ms | 3078.5 ms | 73243.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 100294.5 ms | 97435.2 ms | 2859.3 ms | 70565.2 ms |
| XGo | LLGoDeadcodeDrop | 91416.8 ms | 85934.0 ms | 5482.8 ms | 34375.6 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 91034.8 ms | 88015.7 ms | 3019.1 ms | 57564.5 ms |
| XGo | LLGoNoLTO | 90498.4 ms | 85805.9 ms | 4692.5 ms | 33835.0 ms |
| Toml | LLGoFullLTONoGlobalDCE | 90372.0 ms | 87544.1 ms | 2827.8 ms | 62193.8 ms |
| Gorm_schema | LLGoNoLTO | 87915.8 ms | 85062.9 ms | 2852.9 ms | 31123.6 ms |
| Toml | LLGoFullLTOGlobalDCE | 83765.5 ms | 80865.5 ms | 2900.0 ms | 54174.3 ms |
| Gorm_schema | LLGoDeadcodeDrop | 80832.2 ms | 77835.4 ms | 2996.8 ms | 29149.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 79623.6 ms | 76895.4 ms | 2728.2 ms | 51560.2 ms |
| Toml | LLGoNoLTO | 73220.8 ms | 70748.5 ms | 2472.3 ms | 26177.5 ms |
| Toml | LLGoDeadcodeDrop | 71975.1 ms | 69382.4 ms | 2592.7 ms | 25675.1 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 62835.2 ms | 61011.5 ms | 1823.7 ms | 45340.7 ms |
| IXGo | Go | 60803.0 ms | 50557.6 ms | 10245.5 ms | 16959.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 55341.2 ms | 53403.1 ms | 1938.1 ms | 36593.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 54535.8 ms | 52566.6 ms | 1969.2 ms | 35630.0 ms |
| Dustin_humanize | LLGoNoLTO | 49101.2 ms | 47363.6 ms | 1737.6 ms | 18799.4 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 48946.9 ms | 47218.2 ms | 1728.7 ms | 18942.7 ms |
| Etcdctl | Go | 24457.0 ms | 20693.3 ms | 3763.8 ms | 7783.0 ms |
| XGo | Go | 14411.3 ms | 12229.7 ms | 2181.6 ms | 4342.0 ms |
| Aws_restjson | Go | 6084.8 ms | 4937.8 ms | 1147.0 ms | 2732.5 ms |
| Gorm_schema | Go | 4273.9 ms | 3528.8 ms | 745.1 ms | 1725.6 ms |
| Uber_zap | Go | 3935.9 ms | 3267.9 ms | 668.0 ms | 1681.0 ms |
| K8s_workqueue | Go | 3530.1 ms | 2866.1 ms | 664.0 ms | 1301.1 ms |
| Toml | Go | 1544.2 ms | 1241.6 ms | 302.6 ms | 754.3 ms |
| Dustin_humanize | Go | 613.7 ms | 441.5 ms | 172.2 ms | 320.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1986724.8 ms | 1379851.5 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 1909477.1 ms | 1281580.6 ms | 9 |
| LLGoFullLTOGlobalDCE | 1903590.5 ms | 1287363.8 ms | 9 |
| LLGoDeadcodeDrop | 1246054.7 ms | 426864.3 ms | 9 |
| LLGoNoLTO | 1238617.9 ms | 413763.2 ms | 9 |
| Go | 119654.0 ms | 37599.9 ms | 9 |

Dependency download details are in `download-timings.log`.
