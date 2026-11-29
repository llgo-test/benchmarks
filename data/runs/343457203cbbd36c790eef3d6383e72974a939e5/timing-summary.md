## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 740755.4 ms | 723136.6 ms | 17618.8 ms | 488827.7 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 683311.5 ms | 666073.4 ms | 17238.1 ms | 458480.9 ms |
| IXGo | LLGoFullLTOGlobalDCE | 678940.4 ms | 661536.7 ms | 17403.7 ms | 453426.3 ms |
| IXGo | LLGoDeadcodeDrop | 398416.4 ms | 380953.4 ms | 17463.0 ms | 128018.3 ms |
| IXGo | LLGoNoLTO | 378262.8 ms | 363562.9 ms | 14699.9 ms | 118074.4 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 364627.7 ms | 356939.7 ms | 7688.1 ms | 270820.0 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 362342.0 ms | 354398.3 ms | 7943.7 ms | 269760.8 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 361439.5 ms | 353376.5 ms | 8063.0 ms | 267838.7 ms |
| XGo | LLGoFullLTONoGlobalDCE | 265300.5 ms | 259779.9 ms | 5520.6 ms | 213835.3 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 246342.7 ms | 241978.5 ms | 4364.3 ms | 168841.8 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 232374.2 ms | 227307.9 ms | 5066.3 ms | 179852.1 ms |
| XGo | LLGoFullLTOGlobalDCE | 231250.0 ms | 226169.1 ms | 5080.8 ms | 180113.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 226333.0 ms | 221956.5 ms | 4376.5 ms | 145854.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 224725.2 ms | 220467.2 ms | 4257.9 ms | 144806.9 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 206548.3 ms | 202755.6 ms | 3792.7 ms | 147590.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 198656.4 ms | 194926.0 ms | 3730.4 ms | 142273.1 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 198261.0 ms | 194525.0 ms | 3736.0 ms | 143161.0 ms |
| Aws_restjson | LLGoDeadcodeDrop | 195389.4 ms | 191182.9 ms | 4206.5 ms | 62689.6 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 193371.1 ms | 189588.8 ms | 3782.3 ms | 132866.9 ms |
| Aws_restjson | LLGoNoLTO | 191701.9 ms | 187927.4 ms | 3774.5 ms | 60180.4 ms |
| Etcdctl | LLGoNoLTO | 186948.9 ms | 180422.3 ms | 6526.7 ms | 64357.0 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 186449.0 ms | 182666.2 ms | 3782.7 ms | 126200.6 ms |
| Etcdctl | LLGoDeadcodeDrop | 182683.7 ms | 176048.9 ms | 6634.8 ms | 63908.5 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 171901.9 ms | 168391.3 ms | 3510.6 ms | 115096.6 ms |
| Uber_zap | LLGoDeadcodeDrop | 158242.1 ms | 154950.6 ms | 3291.4 ms | 52200.2 ms |
| Uber_zap | LLGoNoLTO | 157610.7 ms | 154343.5 ms | 3267.2 ms | 50626.9 ms |
| K8s_workqueue | LLGoNoLTO | 152848.8 ms | 149563.1 ms | 3285.7 ms | 49329.5 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 148947.4 ms | 145643.6 ms | 3303.8 ms | 49531.5 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 120755.0 ms | 118091.0 ms | 2664.0 ms | 85722.3 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 119976.9 ms | 117306.1 ms | 2670.8 ms | 84355.1 ms |
| Toml | LLGoFullLTONoGlobalDCE | 111958.9 ms | 109438.1 ms | 2520.8 ms | 78643.7 ms |
| XGo | LLGoNoLTO | 104119.4 ms | 100201.2 ms | 3918.2 ms | 38490.3 ms |
| XGo | LLGoDeadcodeDrop | 102364.5 ms | 97888.4 ms | 4476.0 ms | 37709.8 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 101745.7 ms | 99130.1 ms | 2615.6 ms | 65250.8 ms |
| Toml | LLGoFullLTOGlobalDCE | 99170.8 ms | 96921.7 ms | 2249.1 ms | 65250.7 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 95771.9 ms | 93462.5 ms | 2309.4 ms | 62626.8 ms |
| Gorm_schema | LLGoDeadcodeDrop | 86889.0 ms | 84472.5 ms | 2416.5 ms | 30965.2 ms |
| Gorm_schema | LLGoNoLTO | 86769.0 ms | 84525.1 ms | 2243.9 ms | 30271.6 ms |
| Toml | LLGoNoLTO | 79935.4 ms | 77927.6 ms | 2007.8 ms | 27940.9 ms |
| Toml | LLGoDeadcodeDrop | 79108.6 ms | 77052.0 ms | 2056.6 ms | 27846.2 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 78084.6 ms | 76400.1 ms | 1684.6 ms | 57160.2 ms |
| IXGo | Go | 64215.7 ms | 55877.2 ms | 8338.6 ms | 17866.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 63053.4 ms | 61429.3 ms | 1624.0 ms | 41919.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 62462.6 ms | 60903.6 ms | 1558.9 ms | 41329.2 ms |
| Dustin_humanize | LLGoNoLTO | 56629.8 ms | 55263.5 ms | 1366.3 ms | 21312.8 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 56512.1 ms | 55007.8 ms | 1504.4 ms | 21666.7 ms |
| Etcdctl | Go | 25650.5 ms | 22547.8 ms | 3102.7 ms | 7804.1 ms |
| XGo | Go | 14872.6 ms | 13156.6 ms | 1716.0 ms | 4446.9 ms |
| Aws_restjson | Go | 6339.9 ms | 5477.8 ms | 862.1 ms | 2610.7 ms |
| Gorm_schema | Go | 4608.7 ms | 4041.6 ms | 567.0 ms | 1801.1 ms |
| Uber_zap | Go | 4200.7 ms | 3651.5 ms | 549.2 ms | 1689.7 ms |
| K8s_workqueue | Go | 3675.3 ms | 3177.0 ms | 498.4 ms | 1359.6 ms |
| Toml | Go | 1592.3 ms | 1355.3 ms | 237.0 ms | 764.4 ms |
| Dustin_humanize | Go | 639.5 ms | 513.0 ms | 126.5 ms | 317.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2272904.5 ms | 1623196.2 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2177625.2 ms | 1491829.3 ms | 9 |
| LLGoFullLTOGlobalDCE | 2175379.7 ms | 1516878.4 ms | 9 |
| LLGoDeadcodeDrop | 1408553.2 ms | 474536.0 ms | 9 |
| LLGoNoLTO | 1394826.7 ms | 460583.7 ms | 9 |
| Go | 125795.3 ms | 38660.4 ms | 9 |

Dependency download details are in `download-timings.log`.
