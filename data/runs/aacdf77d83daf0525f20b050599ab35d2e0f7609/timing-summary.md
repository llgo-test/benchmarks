## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 665790.4 ms | 647468.2 ms | 18322.2 ms | 433406.0 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 653231.7 ms | 634589.7 ms | 18642.0 ms | 421228.3 ms |
| IXGo | LLGoFullLTOGlobalDCE | 643899.0 ms | 625932.4 ms | 17966.6 ms | 418291.9 ms |
| IXGo | LLGoDeadcodeDrop | 393101.4 ms | 375235.4 ms | 17866.0 ms | 127527.9 ms |
| IXGo | LLGoNoLTO | 378617.4 ms | 363752.1 ms | 14865.3 ms | 118042.9 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 337408.2 ms | 329919.4 ms | 7488.8 ms | 239393.6 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 337353.0 ms | 329587.5 ms | 7765.6 ms | 239275.5 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 334125.9 ms | 326457.1 ms | 7668.8 ms | 238905.3 ms |
| XGo | LLGoFullLTONoGlobalDCE | 250519.1 ms | 245068.3 ms | 5450.8 ms | 191925.4 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 232066.6 ms | 227585.7 ms | 4480.9 ms | 158207.2 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 228798.3 ms | 223417.8 ms | 5380.5 ms | 166062.0 ms |
| XGo | LLGoFullLTOGlobalDCE | 225341.3 ms | 220029.7 ms | 5311.6 ms | 164625.6 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 208107.3 ms | 203725.3 ms | 4382.0 ms | 132431.7 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 200086.2 ms | 195977.5 ms | 4108.7 ms | 128362.7 ms |
| Etcdctl | LLGoNoLTO | 196531.3 ms | 190203.9 ms | 6327.5 ms | 65382.2 ms |
| Etcdctl | LLGoDeadcodeDrop | 194701.9 ms | 188213.5 ms | 6488.4 ms | 65758.1 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 187675.9 ms | 183957.1 ms | 3718.7 ms | 133270.2 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 181269.6 ms | 177729.7 ms | 3539.9 ms | 129452.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 180091.9 ms | 176533.8 ms | 3558.1 ms | 128445.0 ms |
| Aws_restjson | LLGoDeadcodeDrop | 179573.9 ms | 175491.7 ms | 4082.2 ms | 58513.0 ms |
| Aws_restjson | LLGoNoLTO | 178128.1 ms | 174423.9 ms | 3704.3 ms | 56056.3 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 173702.8 ms | 170010.9 ms | 3691.9 ms | 116895.3 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 167263.7 ms | 163776.2 ms | 3487.5 ms | 114313.9 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 155072.7 ms | 151607.4 ms | 3465.4 ms | 103376.0 ms |
| Uber_zap | LLGoDeadcodeDrop | 146040.1 ms | 142716.3 ms | 3323.8 ms | 48924.3 ms |
| Uber_zap | LLGoNoLTO | 144649.9 ms | 141576.6 ms | 3073.3 ms | 46845.6 ms |
| K8s_workqueue | LLGoNoLTO | 143544.2 ms | 140257.6 ms | 3286.5 ms | 46678.0 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 142746.4 ms | 139219.3 ms | 3527.1 ms | 48269.3 ms |
| XGo | LLGoNoLTO | 124067.4 ms | 119835.3 ms | 4232.1 ms | 43208.0 ms |
| XGo | LLGoDeadcodeDrop | 123660.3 ms | 119100.4 ms | 4559.9 ms | 42525.5 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 109149.6 ms | 106601.3 ms | 2548.3 ms | 76768.4 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 106857.6 ms | 104241.3 ms | 2616.3 ms | 73545.4 ms |
| Toml | LLGoFullLTONoGlobalDCE | 99191.1 ms | 96864.5 ms | 2326.6 ms | 68687.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 88791.0 ms | 86410.9 ms | 2380.1 ms | 56295.1 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 87488.1 ms | 85318.4 ms | 2169.7 ms | 55995.7 ms |
| Toml | LLGoFullLTOGlobalDCE | 83933.3 ms | 81728.1 ms | 2205.2 ms | 53836.4 ms |
| Gorm_schema | LLGoDeadcodeDrop | 81788.6 ms | 79390.1 ms | 2398.5 ms | 29151.1 ms |
| Gorm_schema | LLGoNoLTO | 81463.5 ms | 79237.5 ms | 2226.0 ms | 28587.9 ms |
| Toml | LLGoNoLTO | 74234.1 ms | 72272.5 ms | 1961.6 ms | 26141.7 ms |
| Toml | LLGoDeadcodeDrop | 73612.0 ms | 71572.6 ms | 2039.3 ms | 26018.5 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 71035.2 ms | 69372.7 ms | 1662.6 ms | 51285.9 ms |
| IXGo | Go | 63062.5 ms | 54988.3 ms | 8074.2 ms | 17651.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 58378.9 ms | 56770.4 ms | 1608.5 ms | 37853.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 54905.7 ms | 53412.7 ms | 1492.9 ms | 35624.0 ms |
| Dustin_humanize | LLGoNoLTO | 52481.6 ms | 51057.8 ms | 1423.8 ms | 19907.6 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 51598.6 ms | 50234.7 ms | 1363.9 ms | 19907.0 ms |
| Etcdctl | Go | 24978.6 ms | 22061.9 ms | 2916.7 ms | 7477.2 ms |
| XGo | Go | 13998.6 ms | 12351.3 ms | 1647.3 ms | 4112.8 ms |
| Aws_restjson | Go | 6159.4 ms | 5270.2 ms | 889.2 ms | 2796.7 ms |
| Gorm_schema | Go | 4426.1 ms | 3855.2 ms | 570.9 ms | 1721.9 ms |
| Uber_zap | Go | 4160.7 ms | 3677.0 ms | 483.7 ms | 1669.2 ms |
| K8s_workqueue | Go | 3481.7 ms | 3019.9 ms | 461.8 ms | 1245.0 ms |
| Toml | Go | 1554.2 ms | 1337.7 ms | 216.5 ms | 821.0 ms |
| Dustin_humanize | Go | 660.4 ms | 496.1 ms | 164.3 ms | 450.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2118264.8 ms | 1469730.1 ms | 9 |
| LLGoFullLTOGlobalDCE | 2003205.0 ms | 1358550.2 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2000064.4 ms | 1339479.4 ms | 9 |
| LLGoDeadcodeDrop | 1386823.2 ms | 466594.7 ms | 9 |
| LLGoNoLTO | 1373717.5 ms | 450850.1 ms | 9 |
| Go | 122482.2 ms | 37945.7 ms | 9 |

Dependency download details are in `download-timings.log`.
