## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 886988.5 ms | 854314.9 ms | 32673.6 ms | 547011.0 ms |
| IXGo | LLGoFullLTOGlobalDCE | 851995.4 ms | 820875.9 ms | 31119.5 ms | 524531.5 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 846414.9 ms | 815522.8 ms | 30892.1 ms | 524330.5 ms |
| IXGo | LLGoDeadcodeDrop | 564723.9 ms | 533623.0 ms | 31100.9 ms | 181214.3 ms |
| IXGo | LLGoNoLTO | 560632.8 ms | 534562.1 ms | 26070.8 ms | 173296.3 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 457148.9 ms | 443073.8 ms | 14075.1 ms | 311720.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 448257.9 ms | 434526.0 ms | 13731.9 ms | 305847.9 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 442479.9 ms | 428906.9 ms | 13573.0 ms | 305207.4 ms |
| XGo | LLGoFullLTONoGlobalDCE | 336495.7 ms | 326543.4 ms | 9952.3 ms | 248144.7 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 298865.1 ms | 291589.2 ms | 7275.9 ms | 196726.6 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 294797.3 ms | 285644.4 ms | 9153.0 ms | 206700.3 ms |
| XGo | LLGoFullLTOGlobalDCE | 293961.3 ms | 284857.6 ms | 9103.8 ms | 206820.7 ms |
| Etcdctl | LLGoDeadcodeDrop | 285640.3 ms | 273661.5 ms | 11978.8 ms | 95144.5 ms |
| Etcdctl | LLGoNoLTO | 282366.0 ms | 271511.0 ms | 10855.0 ms | 92948.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 276706.6 ms | 269189.0 ms | 7517.6 ms | 172463.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 271030.1 ms | 263936.5 ms | 7093.6 ms | 168014.5 ms |
| Aws_restjson | LLGoNoLTO | 252511.7 ms | 246077.1 ms | 6434.6 ms | 79472.1 ms |
| Aws_restjson | LLGoDeadcodeDrop | 252226.1 ms | 245186.4 ms | 7039.7 ms | 81048.9 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 251794.9 ms | 245561.2 ms | 6233.7 ms | 170798.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 243564.4 ms | 237207.2 ms | 6357.2 ms | 166339.3 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 242258.2 ms | 236105.5 ms | 6152.8 ms | 165398.9 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 232728.3 ms | 226879.1 ms | 5849.2 ms | 151540.9 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 228851.6 ms | 222875.8 ms | 5975.8 ms | 147135.3 ms |
| Uber_zap | LLGoDeadcodeDrop | 217578.9 ms | 211254.8 ms | 6324.1 ms | 71648.1 ms |
| Uber_zap | LLGoNoLTO | 216142.4 ms | 210246.1 ms | 5896.3 ms | 69328.0 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 209433.8 ms | 203430.1 ms | 6003.7 ms | 132582.6 ms |
| K8s_workqueue | LLGoNoLTO | 207741.4 ms | 201821.9 ms | 5919.5 ms | 66588.5 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 206827.0 ms | 200532.7 ms | 6294.3 ms | 68826.3 ms |
| XGo | LLGoDeadcodeDrop | 180092.2 ms | 171413.2 ms | 8679.0 ms | 61602.6 ms |
| XGo | LLGoNoLTO | 177896.0 ms | 170287.6 ms | 7608.4 ms | 61023.0 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 148311.9 ms | 143957.3 ms | 4354.5 ms | 99770.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 147705.5 ms | 143628.8 ms | 4076.7 ms | 98123.4 ms |
| Toml | LLGoFullLTONoGlobalDCE | 135741.4 ms | 131751.4 ms | 3990.0 ms | 89897.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 126382.2 ms | 122194.2 ms | 4187.9 ms | 76314.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 120985.4 ms | 117139.9 ms | 3845.6 ms | 74493.2 ms |
| Toml | LLGoFullLTOGlobalDCE | 119516.9 ms | 115955.5 ms | 3561.4 ms | 73496.3 ms |
| Gorm_schema | LLGoNoLTO | 119501.0 ms | 115710.1 ms | 3790.9 ms | 41205.6 ms |
| Gorm_schema | LLGoDeadcodeDrop | 119284.7 ms | 115246.6 ms | 4038.0 ms | 41804.0 ms |
| Toml | LLGoNoLTO | 111153.1 ms | 107624.7 ms | 3528.4 ms | 38370.7 ms |
| Toml | LLGoDeadcodeDrop | 109103.3 ms | 105676.6 ms | 3426.7 ms | 37871.5 ms |
| IXGo | Go | 100458.0 ms | 84744.6 ms | 15713.4 ms | 27498.2 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 97002.3 ms | 94174.3 ms | 2828.0 ms | 67331.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 79933.8 ms | 77357.2 ms | 2576.6 ms | 49835.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 79668.8 ms | 77016.9 ms | 2652.0 ms | 49642.0 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 77489.5 ms | 74767.6 ms | 2721.9 ms | 29304.2 ms |
| Dustin_humanize | LLGoNoLTO | 76791.6 ms | 74339.6 ms | 2452.0 ms | 28697.7 ms |
| Etcdctl | Go | 38523.6 ms | 32933.7 ms | 5590.0 ms | 11780.6 ms |
| XGo | Go | 21781.1 ms | 18679.8 ms | 3101.3 ms | 6334.1 ms |
| Aws_restjson | Go | 9153.2 ms | 7591.4 ms | 1561.8 ms | 3726.7 ms |
| Gorm_schema | Go | 6696.8 ms | 5694.4 ms | 1002.4 ms | 2677.7 ms |
| Uber_zap | Go | 6019.5 ms | 5055.3 ms | 964.2 ms | 2620.1 ms |
| K8s_workqueue | Go | 5438.5 ms | 4536.2 ms | 902.2 ms | 1991.2 ms |
| Toml | Go | 2342.4 ms | 1918.8 ms | 423.6 ms | 1119.9 ms |
| Dustin_humanize | Go | 906.2 ms | 706.7 ms | 199.5 ms | 452.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2799364.3 ms | 1867605.7 ms | 9 |
| LLGoFullLTOGlobalDCE | 2694370.2 ms | 1748998.7 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2675286.7 ms | 1713613.8 ms | 9 |
| LLGoDeadcodeDrop | 2012965.8 ms | 668464.4 ms | 9 |
| LLGoNoLTO | 2004736.1 ms | 650930.1 ms | 9 |
| Go | 191319.2 ms | 58201.4 ms | 9 |

Dependency download details are in `download-timings.log`.
