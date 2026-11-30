## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 347339.0 ms | 336661.8 ms | 10677.2 ms | 252926.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 346462.4 ms | 335997.8 ms | 10464.5 ms | 250926.0 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 339292.3 ms | 328731.1 ms | 10561.2 ms | 246205.1 ms |
| XGo | LLGoFullLTONoGlobalDCE | 252297.0 ms | 244786.3 ms | 7510.8 ms | 200739.6 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 249485.3 ms | 243395.2 ms | 6090.0 ms | 164933.3 ms |
| XGo | LLGoFullLTOGlobalDCE | 222447.2 ms | 215106.4 ms | 7340.7 ms | 169153.6 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 222411.5 ms | 215206.2 ms | 7205.3 ms | 169154.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 221732.2 ms | 215798.4 ms | 5933.8 ms | 142100.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 217446.5 ms | 211509.8 ms | 5936.7 ms | 139065.6 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 202390.2 ms | 197236.4 ms | 5153.8 ms | 142241.9 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 202338.3 ms | 196924.3 ms | 5414.0 ms | 141456.8 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 197513.1 ms | 192415.6 ms | 5097.5 ms | 138816.6 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 197348.7 ms | 192391.6 ms | 4957.1 ms | 132285.4 ms |
| Aws_restjson | LLGoNoLTO | 194383.5 ms | 189139.3 ms | 5244.2 ms | 62068.7 ms |
| Aws_restjson | LLGoDeadcodeDrop | 191374.5 ms | 185563.9 ms | 5810.6 ms | 62454.9 ms |
| Etcdctl | LLGoNoLTO | 190585.3 ms | 181754.3 ms | 8831.0 ms | 66053.9 ms |
| Etcdctl | LLGoDeadcodeDrop | 187500.7 ms | 178092.5 ms | 9408.1 ms | 66364.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 183733.6 ms | 178640.3 ms | 5093.3 ms | 121418.3 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 167665.5 ms | 162832.5 ms | 4833.0 ms | 109251.4 ms |
| Uber_zap | LLGoNoLTO | 164594.0 ms | 160144.5 ms | 4449.6 ms | 53432.2 ms |
| K8s_workqueue | LLGoNoLTO | 161434.1 ms | 156994.3 ms | 4439.8 ms | 52186.8 ms |
| Uber_zap | LLGoDeadcodeDrop | 161078.6 ms | 156220.5 ms | 4858.1 ms | 53317.2 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 159674.8 ms | 154739.0 ms | 4935.7 ms | 53822.9 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 122512.0 ms | 118759.9 ms | 3752.1 ms | 84932.5 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 117186.8 ms | 113796.3 ms | 3390.4 ms | 80457.3 ms |
| Toml | LLGoFullLTONoGlobalDCE | 116368.7 ms | 112984.8 ms | 3383.9 ms | 79926.4 ms |
| XGo | LLGoNoLTO | 107244.7 ms | 101560.1 ms | 5684.6 ms | 39832.6 ms |
| XGo | LLGoDeadcodeDrop | 106630.8 ms | 100164.8 ms | 6466.0 ms | 39445.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 106169.2 ms | 102682.3 ms | 3486.9 ms | 66844.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 101245.5 ms | 97796.6 ms | 3448.9 ms | 64426.1 ms |
| Toml | LLGoFullLTOGlobalDCE | 96787.8 ms | 93487.3 ms | 3300.5 ms | 61857.4 ms |
| Gorm_schema | LLGoDeadcodeDrop | 91755.4 ms | 88344.7 ms | 3410.7 ms | 32998.8 ms |
| Gorm_schema | LLGoNoLTO | 89465.6 ms | 86378.3 ms | 3087.2 ms | 31649.2 ms |
| Toml | LLGoNoLTO | 86112.0 ms | 83240.5 ms | 2871.5 ms | 30147.8 ms |
| Toml | LLGoDeadcodeDrop | 84514.7 ms | 81537.8 ms | 2977.0 ms | 29898.7 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 77966.3 ms | 75649.2 ms | 2317.2 ms | 55892.4 ms |
| IXGo | Go | 74238.5 ms | 61405.5 ms | 12833.0 ms | 20375.5 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 66825.6 ms | 64667.9 ms | 2157.7 ms | 43570.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 62825.7 ms | 60629.3 ms | 2196.3 ms | 40556.2 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 58016.6 ms | 55923.7 ms | 2092.8 ms | 22554.3 ms |
| Dustin_humanize | LLGoNoLTO | 57357.6 ms | 55447.3 ms | 1910.3 ms | 21856.7 ms |
| Etcdctl | Go | 29904.5 ms | 25192.3 ms | 4712.2 ms | 9154.7 ms |
| XGo | Go | 17015.7 ms | 14292.7 ms | 2723.0 ms | 5100.7 ms |
| Aws_restjson | Go | 7070.3 ms | 5754.0 ms | 1316.3 ms | 2976.1 ms |
| Gorm_schema | Go | 4951.9 ms | 4151.7 ms | 800.3 ms | 2024.6 ms |
| Uber_zap | Go | 4572.8 ms | 3834.9 ms | 737.8 ms | 1868.5 ms |
| K8s_workqueue | Go | 4070.7 ms | 3323.0 ms | 747.7 ms | 1489.1 ms |
| Toml | Go | 1758.0 ms | 1414.8 ms | 343.2 ms | 908.9 ms |
| Dustin_humanize | Go | 699.9 ms | 513.7 ms | 186.1 ms | 708.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1569820.2 ms | 1121048.9 ms | 8 |
| LLGoFullLTOGlobalDCE | 1454847.9 ms | 1011411.2 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1413122.3 ms | 966677.6 ms | 8 |
| LLGoNoLTO | 1051176.7 ms | 357228.0 ms | 8 |
| LLGoDeadcodeDrop | 1040546.0 ms | 360856.7 ms | 8 |
| Go | 144282.3 ms | 44606.0 ms | 9 |

Dependency download details are in `download-timings.log`.
