## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCE | 668275.5 ms | 645476.2 ms | 22799.3 ms | 443188.9 ms |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 642750.5 ms | 620498.0 ms | 22252.5 ms | 409827.1 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 598928.3 ms | 577653.2 ms | 21275.1 ms | 382550.5 ms |
| IXGo | LLGoDeadcodeDrop | 386402.3 ms | 365092.2 ms | 21310.1 ms | 126227.8 ms |
| IXGo | LLGoNoLTO | 384574.4 ms | 365692.3 ms | 18882.1 ms | 120271.6 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 334868.0 ms | 324816.8 ms | 10051.2 ms | 236652.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 330147.7 ms | 320155.3 ms | 9992.4 ms | 236293.7 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 327374.3 ms | 317676.7 ms | 9697.6 ms | 237092.5 ms |
| XGo | LLGoFullLTONoGlobalDCE | 260440.1 ms | 252833.4 ms | 7606.7 ms | 194544.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 228646.3 ms | 222842.4 ms | 5803.8 ms | 152965.0 ms |
| Etcdctl | LLGoDeadcodeDrop | 226166.3 ms | 216915.1 ms | 9251.2 ms | 76869.7 ms |
| XGo | LLGoFullLTOGlobalDCE | 221386.5 ms | 214401.6 ms | 6985.0 ms | 160113.9 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 218477.5 ms | 211899.9 ms | 6577.5 ms | 159050.5 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 212284.9 ms | 207171.7 ms | 5113.2 ms | 151040.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 211647.7 ms | 206035.1 ms | 5612.6 ms | 134480.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 209133.2 ms | 203671.9 ms | 5461.3 ms | 132745.2 ms |
| Etcdctl | LLGoNoLTO | 208600.0 ms | 200103.3 ms | 8496.7 ms | 69383.4 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 192633.7 ms | 187561.8 ms | 5071.8 ms | 137386.0 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 192175.3 ms | 187257.6 ms | 4917.8 ms | 130746.4 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 178430.2 ms | 173771.8 ms | 4658.4 ms | 119297.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 174079.7 ms | 169391.0 ms | 4688.7 ms | 123877.5 ms |
| Aws_restjson | LLGoNoLTO | 171459.1 ms | 166690.7 ms | 4768.4 ms | 55208.1 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 167117.6 ms | 162404.4 ms | 4713.3 ms | 111809.7 ms |
| Aws_restjson | LLGoDeadcodeDrop | 164058.8 ms | 158995.3 ms | 5063.5 ms | 54565.8 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 158544.7 ms | 153877.7 ms | 4667.0 ms | 54403.2 ms |
| Uber_zap | LLGoNoLTO | 154856.0 ms | 150670.9 ms | 4185.0 ms | 50777.2 ms |
| Uber_zap | LLGoDeadcodeDrop | 141187.2 ms | 136927.9 ms | 4259.3 ms | 48064.5 ms |
| K8s_workqueue | LLGoNoLTO | 140782.2 ms | 136586.0 ms | 4196.3 ms | 45918.3 ms |
| XGo | LLGoNoLTO | 123039.9 ms | 117529.4 ms | 5510.5 ms | 42864.4 ms |
| XGo | LLGoDeadcodeDrop | 118473.9 ms | 112451.5 ms | 6022.4 ms | 41791.8 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 108625.8 ms | 105391.1 ms | 3234.7 ms | 76657.6 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 107036.3 ms | 103805.2 ms | 3231.2 ms | 74012.8 ms |
| Toml | LLGoFullLTONoGlobalDCE | 97552.2 ms | 94563.4 ms | 2988.8 ms | 67251.9 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 91953.1 ms | 88834.3 ms | 3118.8 ms | 58272.0 ms |
| Gorm_schema | LLGoNoLTO | 84491.6 ms | 81760.3 ms | 2731.3 ms | 29761.5 ms |
| Toml | LLGoFullLTOGlobalDCE | 82575.1 ms | 79717.8 ms | 2857.3 ms | 52835.9 ms |
| Toml | LLGoDeadcodeDrop | 81963.7 ms | 79120.1 ms | 2843.6 ms | 29684.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 81898.8 ms | 79062.2 ms | 2836.6 ms | 52833.9 ms |
| Gorm_schema | LLGoDeadcodeDrop | 81618.7 ms | 78620.2 ms | 2998.4 ms | 29504.2 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 80329.9 ms | 78034.7 ms | 2295.1 ms | 57958.6 ms |
| IXGo | Go | 72512.7 ms | 61055.0 ms | 11457.7 ms | 20153.6 ms |
| Toml | LLGoNoLTO | 71411.1 ms | 68952.9 ms | 2458.2 ms | 25381.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 66037.4 ms | 64032.7 ms | 2004.7 ms | 43776.8 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 57076.2 ms | 55071.0 ms | 2005.2 ms | 22413.6 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 55021.5 ms | 53077.6 ms | 1943.9 ms | 35686.8 ms |
| Dustin_humanize | LLGoNoLTO | 48810.8 ms | 47141.4 ms | 1669.4 ms | 18696.5 ms |
| Etcdctl | Go | 28637.9 ms | 24466.7 ms | 4171.1 ms | 9107.8 ms |
| XGo | Go | 16233.6 ms | 13808.7 ms | 2424.9 ms | 5170.7 ms |
| Aws_restjson | Go | 6208.7 ms | 5053.2 ms | 1155.6 ms | 2699.7 ms |
| Gorm_schema | Go | 4661.3 ms | 3870.4 ms | 790.8 ms | 2065.4 ms |
| Uber_zap | Go | 3785.6 ms | 3186.8 ms | 598.8 ms | 1595.9 ms |
| K8s_workqueue | Go | 3608.5 ms | 2944.2 ms | 664.3 ms | 1895.8 ms |
| Toml | Go | 1697.1 ms | 1387.2 ms | 309.9 ms | 879.4 ms |
| Dustin_humanize | Go | 689.6 ms | 523.0 ms | 166.6 ms | 362.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2109588.6 ms | 1456647.7 ms | 9 |
| LLGoFullLTOGlobalDCE | 2047065.7 ms | 1391594.7 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 1983172.7 ms | 1324704.8 ms | 9 |
| LLGoDeadcodeDrop | 1415491.7 ms | 483524.6 ms | 9 |
| LLGoNoLTO | 1388025.0 ms | 458262.8 ms | 9 |
| Go | 138035.0 ms | 43930.6 ms | 9 |

Dependency download details are in `download-timings.log`.
