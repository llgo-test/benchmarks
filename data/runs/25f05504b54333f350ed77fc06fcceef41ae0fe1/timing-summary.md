## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTOGlobalDCE | 358179.5 ms | 347135.7 ms | 11043.8 ms | 260662.2 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 346856.4 ms | 336231.5 ms | 10624.9 ms | 254385.0 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 344614.0 ms | 333788.9 ms | 10825.1 ms | 248921.9 ms |
| XGo | LLGoFullLTONoGlobalDCE | 260933.3 ms | 253434.4 ms | 7498.9 ms | 206699.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 240671.5 ms | 234413.4 ms | 6258.1 ms | 150923.8 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 237174.3 ms | 231131.7 ms | 6042.6 ms | 160311.9 ms |
| XGo | LLGoFullLTOGlobalDCE | 223312.0 ms | 216310.9 ms | 7001.0 ms | 170156.4 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 220735.4 ms | 213727.8 ms | 7007.6 ms | 167468.1 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 216282.2 ms | 210296.6 ms | 5985.7 ms | 138168.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 206854.9 ms | 201372.0 ms | 5482.9 ms | 145411.8 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 204003.7 ms | 198750.2 ms | 5253.5 ms | 143232.5 ms |
| Aws_restjson | LLGoNoLTO | 202135.4 ms | 196786.5 ms | 5348.9 ms | 64035.4 ms |
| Etcdctl | LLGoDeadcodeDrop | 193434.3 ms | 183803.8 ms | 9630.6 ms | 68213.3 ms |
| Aws_restjson | LLGoDeadcodeDrop | 193321.6 ms | 187726.1 ms | 5595.4 ms | 62906.8 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 192128.0 ms | 186962.6 ms | 5165.4 ms | 134640.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 189457.4 ms | 184355.6 ms | 5101.8 ms | 125878.4 ms |
| Etcdctl | LLGoNoLTO | 186013.0 ms | 177330.1 ms | 8682.9 ms | 64690.4 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 185477.9 ms | 180546.1 ms | 4931.8 ms | 123481.3 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 170012.9 ms | 164916.0 ms | 5096.9 ms | 111006.4 ms |
| Uber_zap | LLGoDeadcodeDrop | 169802.9 ms | 164807.3 ms | 4995.6 ms | 56694.6 ms |
| Uber_zap | LLGoNoLTO | 163557.2 ms | 159137.8 ms | 4419.5 ms | 53097.4 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 155217.8 ms | 150580.6 ms | 4637.1 ms | 52272.5 ms |
| K8s_workqueue | LLGoNoLTO | 151416.7 ms | 147109.4 ms | 4307.3 ms | 49353.6 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 121624.0 ms | 118033.1 ms | 3590.9 ms | 85187.7 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 120281.6 ms | 116658.3 ms | 3623.3 ms | 82690.8 ms |
| XGo | LLGoNoLTO | 109711.4 ms | 103938.9 ms | 5772.5 ms | 40859.9 ms |
| Toml | LLGoFullLTONoGlobalDCE | 108998.9 ms | 105603.3 ms | 3395.6 ms | 74228.3 ms |
| XGo | LLGoDeadcodeDrop | 106280.2 ms | 99782.7 ms | 6497.5 ms | 39561.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 104493.2 ms | 100980.4 ms | 3512.8 ms | 67451.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 98639.5 ms | 95155.5 ms | 3484.0 ms | 61918.9 ms |
| Toml | LLGoFullLTOGlobalDCE | 96586.8 ms | 93343.7 ms | 3243.0 ms | 61854.7 ms |
| Gorm_schema | LLGoDeadcodeDrop | 93721.2 ms | 90359.2 ms | 3362.0 ms | 33683.4 ms |
| Gorm_schema | LLGoNoLTO | 91516.6 ms | 88417.4 ms | 3099.2 ms | 32216.4 ms |
| Toml | LLGoDeadcodeDrop | 83257.8 ms | 80397.9 ms | 2859.9 ms | 29276.0 ms |
| Toml | LLGoNoLTO | 83147.2 ms | 80358.2 ms | 2789.0 ms | 28983.2 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 82978.8 ms | 80350.5 ms | 2628.3 ms | 59664.1 ms |
| IXGo | Go | 72195.7 ms | 59303.3 ms | 12892.4 ms | 19827.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 66746.3 ms | 64304.8 ms | 2441.5 ms | 43421.1 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 62962.9 ms | 60816.7 ms | 2146.2 ms | 40801.2 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 58470.2 ms | 56408.4 ms | 2061.7 ms | 22526.9 ms |
| Dustin_humanize | LLGoNoLTO | 57792.4 ms | 55868.3 ms | 1924.1 ms | 22016.2 ms |
| Etcdctl | Go | 30008.9 ms | 25318.5 ms | 4690.4 ms | 9194.6 ms |
| XGo | Go | 16954.3 ms | 14231.2 ms | 2723.2 ms | 5144.5 ms |
| Aws_restjson | Go | 6888.3 ms | 5540.7 ms | 1347.6 ms | 2939.2 ms |
| Gorm_schema | Go | 4946.8 ms | 4091.7 ms | 855.1 ms | 1957.4 ms |
| Uber_zap | Go | 4504.2 ms | 3732.3 ms | 772.0 ms | 1849.9 ms |
| K8s_workqueue | Go | 4053.7 ms | 3283.4 ms | 770.3 ms | 1476.9 ms |
| Toml | Go | 1746.4 ms | 1426.0 ms | 320.4 ms | 843.4 ms |
| Dustin_humanize | Go | 727.4 ms | 527.7 ms | 199.7 ms | 362.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1554697.4 ms | 1118349.5 ms | 8 |
| LLGoFullLTOGlobalDCE | 1477700.6 ms | 1028243.6 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1427607.3 ms | 971973.0 ms | 8 |
| LLGoDeadcodeDrop | 1053505.9 ms | 365134.5 ms | 8 |
| LLGoNoLTO | 1045289.9 ms | 355252.6 ms | 8 |
| Go | 142025.6 ms | 43596.2 ms | 9 |

Dependency download details are in `download-timings.log`.
