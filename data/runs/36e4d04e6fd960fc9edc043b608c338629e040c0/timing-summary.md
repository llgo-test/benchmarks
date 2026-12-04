## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 349000.7 ms | 339251.4 ms | 9749.3 ms | 256927.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 322997.3 ms | 313683.9 ms | 9313.4 ms | 236776.7 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 276663.0 ms | 268273.5 ms | 8389.5 ms | 203530.1 ms |
| XGo | LLGoFullLTONoGlobalDCE | 242729.0 ms | 236026.1 ms | 6703.0 ms | 193204.5 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 240029.6 ms | 234590.8 ms | 5438.7 ms | 162016.0 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 210961.2 ms | 204893.6 ms | 6067.6 ms | 162111.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 203172.3 ms | 197950.7 ms | 5221.6 ms | 133627.4 ms |
| XGo | LLGoFullLTOGlobalDCE | 179264.4 ms | 173743.8 ms | 5520.6 ms | 137674.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 175651.8 ms | 171516.1 ms | 4135.7 ms | 118732.5 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 172244.1 ms | 167679.5 ms | 4564.7 ms | 109872.0 ms |
| Aws_restjson | LLGoDeadcodeDrop | 166555.9 ms | 161682.3 ms | 4873.6 ms | 54487.2 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 166185.2 ms | 162088.5 ms | 4096.7 ms | 117299.7 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 156412.1 ms | 152403.4 ms | 4008.7 ms | 110500.6 ms |
| Aws_restjson | LLGoNoLTO | 155710.7 ms | 151688.3 ms | 4022.5 ms | 49653.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 154017.0 ms | 149951.3 ms | 4065.7 ms | 108439.4 ms |
| Etcdctl | LLGoDeadcodeDrop | 150661.4 ms | 143555.7 ms | 7105.7 ms | 53257.4 ms |
| Uber_zap | LLGoDeadcodeDrop | 149809.8 ms | 145520.1 ms | 4289.7 ms | 50023.0 ms |
| Etcdctl | LLGoNoLTO | 147754.2 ms | 141315.1 ms | 6439.1 ms | 51352.0 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 147730.2 ms | 143807.8 ms | 3922.4 ms | 98882.4 ms |
| K8s_workqueue | LLGoNoLTO | 146396.4 ms | 142430.6 ms | 3965.7 ms | 47633.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 141072.7 ms | 137109.6 ms | 3963.1 ms | 93008.1 ms |
| Uber_zap | LLGoNoLTO | 128184.8 ms | 124644.6 ms | 3540.2 ms | 41935.6 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 121794.5 ms | 118032.5 ms | 3762.0 ms | 41134.4 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 115979.2 ms | 112918.5 ms | 3060.6 ms | 81692.7 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 104178.1 ms | 101140.2 ms | 3037.8 ms | 71979.7 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 95285.4 ms | 92446.4 ms | 2839.0 ms | 61837.2 ms |
| XGo | LLGoNoLTO | 90989.5 ms | 86130.0 ms | 4859.5 ms | 33848.2 ms |
| Toml | LLGoFullLTONoGlobalDCE | 86402.5 ms | 83896.8 ms | 2505.7 ms | 59822.3 ms |
| XGo | LLGoDeadcodeDrop | 84710.4 ms | 79681.0 ms | 5029.4 ms | 31591.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 79655.2 ms | 76962.4 ms | 2692.8 ms | 50669.2 ms |
| Toml | LLGoFullLTOGlobalDCE | 79094.8 ms | 76444.2 ms | 2650.6 ms | 51528.2 ms |
| Toml | LLGoNoLTO | 75998.3 ms | 73483.8 ms | 2514.6 ms | 27041.7 ms |
| Gorm_schema | LLGoDeadcodeDrop | 72724.4 ms | 70081.7 ms | 2642.8 ms | 26339.3 ms |
| Toml | LLGoDeadcodeDrop | 72647.1 ms | 70253.2 ms | 2393.9 ms | 25729.2 ms |
| Gorm_schema | LLGoNoLTO | 71585.7 ms | 69119.8 ms | 2465.9 ms | 25424.1 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 67189.0 ms | 65188.5 ms | 2000.5 ms | 48320.5 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 60273.8 ms | 58322.4 ms | 1951.4 ms | 39853.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 59938.3 ms | 58027.4 ms | 1910.9 ms | 39150.1 ms |
| IXGo | Go | 56017.3 ms | 46224.9 ms | 9792.4 ms | 15746.1 ms |
| Dustin_humanize | LLGoNoLTO | 53530.5 ms | 51762.4 ms | 1768.1 ms | 20657.9 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 47491.5 ms | 45863.9 ms | 1627.6 ms | 18437.1 ms |
| Etcdctl | Go | 26165.1 ms | 22145.0 ms | 4020.2 ms | 8201.8 ms |
| XGo | Go | 12927.6 ms | 10925.6 ms | 2002.0 ms | 3900.4 ms |
| Aws_restjson | Go | 6640.7 ms | 5475.2 ms | 1165.5 ms | 3007.9 ms |
| Gorm_schema | Go | 4586.6 ms | 3797.8 ms | 788.7 ms | 2077.0 ms |
| Uber_zap | Go | 3636.3 ms | 2981.9 ms | 654.4 ms | 1489.9 ms |
| K8s_workqueue | Go | 3386.6 ms | 2716.5 ms | 670.1 ms | 1529.3 ms |
| Toml | Go | 1337.6 ms | 1089.6 ms | 248.0 ms | 648.6 ms |
| Dustin_humanize | Go | 646.0 ms | 483.5 ms | 162.4 ms | 333.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1351589.6 ms | 976386.4 ms | 8 |
| LLGoFullLTOGlobalDCE | 1278649.4 ms | 898611.8 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1255887.9 ms | 872457.9 ms | 8 |
| LLGoNoLTO | 870150.1 ms | 297545.7 ms | 8 |
| LLGoDeadcodeDrop | 866395.0 ms | 300999.0 ms | 8 |
| Go | 115343.8 ms | 36933.9 ms | 9 |

Dependency download details are in `download-timings.log`.
