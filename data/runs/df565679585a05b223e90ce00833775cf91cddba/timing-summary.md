## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 345620.0 ms | 334747.4 ms | 10872.6 ms | 250500.3 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 343340.3 ms | 332605.8 ms | 10734.5 ms | 251590.9 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 342479.7 ms | 331608.7 ms | 10871.0 ms | 248111.7 ms |
| XGo | LLGoFullLTONoGlobalDCE | 252647.0 ms | 245291.9 ms | 7355.1 ms | 200211.5 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 247534.6 ms | 241368.1 ms | 6166.5 ms | 165343.0 ms |
| XGo | LLGoFullLTOGlobalDCE | 223830.0 ms | 216926.4 ms | 6903.6 ms | 170065.0 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 223452.0 ms | 216486.9 ms | 6965.1 ms | 169873.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 218679.1 ms | 212645.2 ms | 6033.9 ms | 139682.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 217739.5 ms | 211806.2 ms | 5933.2 ms | 138707.1 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 204651.2 ms | 199343.7 ms | 5307.5 ms | 142981.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 196673.0 ms | 191452.0 ms | 5221.0 ms | 137430.1 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 194947.6 ms | 189832.0 ms | 5115.7 ms | 137011.3 ms |
| Aws_restjson | LLGoDeadcodeDrop | 193969.0 ms | 188374.8 ms | 5594.2 ms | 63157.9 ms |
| Aws_restjson | LLGoNoLTO | 193657.3 ms | 188236.0 ms | 5421.2 ms | 61721.4 ms |
| Etcdctl | LLGoDeadcodeDrop | 188765.1 ms | 179115.3 ms | 9649.8 ms | 67001.4 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 188002.2 ms | 183049.2 ms | 4953.1 ms | 125939.5 ms |
| Etcdctl | LLGoNoLTO | 187701.7 ms | 178641.7 ms | 9060.1 ms | 66545.6 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 184310.8 ms | 179127.4 ms | 5183.4 ms | 122074.2 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 169479.3 ms | 164611.3 ms | 4868.0 ms | 111213.0 ms |
| Uber_zap | LLGoDeadcodeDrop | 162568.6 ms | 157692.2 ms | 4876.4 ms | 54070.5 ms |
| Uber_zap | LLGoNoLTO | 161541.0 ms | 156945.7 ms | 4595.2 ms | 52536.2 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 154332.9 ms | 149456.8 ms | 4876.1 ms | 51876.0 ms |
| K8s_workqueue | LLGoNoLTO | 153392.5 ms | 149042.2 ms | 4350.2 ms | 49860.5 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 119596.9 ms | 115916.5 ms | 3680.5 ms | 83162.6 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 118707.7 ms | 115021.6 ms | 3686.1 ms | 81522.6 ms |
| Toml | LLGoFullLTONoGlobalDCE | 110609.6 ms | 107165.9 ms | 3443.8 ms | 75550.3 ms |
| XGo | LLGoNoLTO | 107967.9 ms | 102355.4 ms | 5612.5 ms | 40408.5 ms |
| XGo | LLGoDeadcodeDrop | 106794.0 ms | 100166.4 ms | 6627.6 ms | 40253.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 100300.2 ms | 96909.7 ms | 3390.5 ms | 63382.2 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 98489.1 ms | 95244.2 ms | 3245.0 ms | 62725.7 ms |
| Toml | LLGoFullLTOGlobalDCE | 98349.0 ms | 95038.2 ms | 3310.8 ms | 62770.7 ms |
| Gorm_schema | LLGoDeadcodeDrop | 90942.8 ms | 87526.6 ms | 3416.2 ms | 32656.5 ms |
| Gorm_schema | LLGoNoLTO | 89475.9 ms | 86379.2 ms | 3096.7 ms | 31560.4 ms |
| Toml | LLGoDeadcodeDrop | 85206.0 ms | 82210.4 ms | 2995.6 ms | 29993.5 ms |
| Toml | LLGoNoLTO | 83981.3 ms | 81122.5 ms | 2858.7 ms | 29399.3 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 77902.4 ms | 75492.8 ms | 2409.6 ms | 56044.8 ms |
| IXGo | Go | 72945.9 ms | 60272.3 ms | 12673.7 ms | 20126.7 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 63718.0 ms | 61557.9 ms | 2160.1 ms | 41050.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 63242.9 ms | 61097.3 ms | 2145.6 ms | 40799.5 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 57992.3 ms | 55854.0 ms | 2138.3 ms | 22313.3 ms |
| Dustin_humanize | LLGoNoLTO | 57347.3 ms | 55462.4 ms | 1884.8 ms | 21799.9 ms |
| Etcdctl | Go | 28750.0 ms | 24208.4 ms | 4541.6 ms | 8792.8 ms |
| XGo | Go | 16543.8 ms | 13898.2 ms | 2645.6 ms | 5800.0 ms |
| Aws_restjson | Go | 6920.7 ms | 5596.7 ms | 1324.0 ms | 2919.8 ms |
| Gorm_schema | Go | 4992.8 ms | 4146.4 ms | 846.5 ms | 2143.5 ms |
| Uber_zap | Go | 4552.3 ms | 3773.3 ms | 779.0 ms | 1845.8 ms |
| K8s_workqueue | Go | 4097.3 ms | 3284.1 ms | 813.3 ms | 1488.8 ms |
| Toml | Go | 1793.6 ms | 1429.6 ms | 364.0 ms | 883.1 ms |
| Dustin_humanize | Go | 705.1 ms | 491.1 ms | 214.0 ms | 481.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1551229.5 ms | 1111895.6 ms | 8 |
| LLGoFullLTOGlobalDCE | 1449963.6 ms | 1006321.4 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1403108.8 ms | 959527.1 ms | 8 |
| LLGoDeadcodeDrop | 1040570.7 ms | 361322.5 ms | 8 |
| LLGoNoLTO | 1035064.8 ms | 353831.9 ms | 8 |
| Go | 141301.6 ms | 44481.6 ms | 9 |

Dependency download details are in `download-timings.log`.
