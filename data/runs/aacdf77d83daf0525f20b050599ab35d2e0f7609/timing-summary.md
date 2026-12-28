## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 902084.3 ms | 878021.0 ms | 24063.3 ms | 554392.8 ms |
| IXGo | LLGoFullLTOGlobalDCE | 896558.5 ms | 872282.4 ms | 24276.1 ms | 550027.4 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 873594.7 ms | 850132.9 ms | 23461.9 ms | 543388.9 ms |
| IXGo | LLGoDeadcodeDrop | 584538.6 ms | 555986.0 ms | 28552.6 ms | 214089.9 ms |
| IXGo | LLGoNoLTO | 562195.0 ms | 542625.5 ms | 19569.4 ms | 173337.2 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 458499.9 ms | 448157.3 ms | 10342.6 ms | 313447.0 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 455558.7 ms | 445029.7 ms | 10529.0 ms | 310500.3 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 454808.7 ms | 444468.2 ms | 10340.5 ms | 312263.6 ms |
| XGo | LLGoFullLTONoGlobalDCE | 337681.9 ms | 330199.5 ms | 7482.4 ms | 248763.5 ms |
| XGo | LLGoFullLTOGlobalDCE | 308825.2 ms | 301417.4 ms | 7407.8 ms | 217808.5 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 307025.7 ms | 301305.8 ms | 5719.9 ms | 201196.6 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 298001.6 ms | 290789.1 ms | 7212.5 ms | 209352.9 ms |
| Etcdctl | LLGoDeadcodeDrop | 287983.5 ms | 278581.9 ms | 9401.6 ms | 96078.9 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 286772.7 ms | 281096.9 ms | 5675.8 ms | 175917.5 ms |
| Etcdctl | LLGoNoLTO | 285489.9 ms | 276879.9 ms | 8610.0 ms | 94799.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 274740.9 ms | 269176.3 ms | 5564.7 ms | 170359.5 ms |
| Aws_restjson | LLGoDeadcodeDrop | 263282.4 ms | 257950.6 ms | 5331.7 ms | 84046.3 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 256047.3 ms | 251264.8 ms | 4782.5 ms | 174434.1 ms |
| Aws_restjson | LLGoNoLTO | 254774.3 ms | 249763.3 ms | 5011.0 ms | 80101.9 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 243067.0 ms | 238314.3 ms | 4752.8 ms | 165622.7 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 242685.6 ms | 237942.0 ms | 4743.6 ms | 166067.0 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 236995.3 ms | 232487.0 ms | 4508.3 ms | 154807.8 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 231863.7 ms | 227141.5 ms | 4722.1 ms | 150051.6 ms |
| Uber_zap | LLGoNoLTO | 217538.5 ms | 213169.1 ms | 4369.4 ms | 69592.8 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 213857.1 ms | 209288.5 ms | 4568.5 ms | 136635.6 ms |
| Uber_zap | LLGoDeadcodeDrop | 211075.7 ms | 206693.5 ms | 4382.3 ms | 69392.7 ms |
| K8s_workqueue | LLGoNoLTO | 206282.1 ms | 201929.6 ms | 4352.5 ms | 66032.0 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 203688.0 ms | 199272.3 ms | 4415.7 ms | 68000.6 ms |
| XGo | LLGoNoLTO | 177921.4 ms | 172030.3 ms | 5891.0 ms | 61019.4 ms |
| XGo | LLGoDeadcodeDrop | 172988.9 ms | 166744.3 ms | 6244.6 ms | 59344.7 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 148916.5 ms | 145606.4 ms | 3310.1 ms | 99254.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 147570.2 ms | 144206.5 ms | 3363.6 ms | 99353.5 ms |
| Toml | LLGoFullLTONoGlobalDCE | 138603.3 ms | 135533.9 ms | 3069.5 ms | 92006.0 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 125957.0 ms | 122817.7 ms | 3139.3 ms | 76687.0 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 122699.1 ms | 119889.5 ms | 2809.6 ms | 75282.4 ms |
| Toml | LLGoFullLTOGlobalDCE | 121161.5 ms | 118311.9 ms | 2849.5 ms | 74578.0 ms |
| Gorm_schema | LLGoDeadcodeDrop | 115514.4 ms | 112509.6 ms | 3004.8 ms | 40589.7 ms |
| Gorm_schema | LLGoNoLTO | 115099.7 ms | 112371.8 ms | 2727.9 ms | 39536.2 ms |
| Toml | LLGoNoLTO | 108287.0 ms | 105806.2 ms | 2480.7 ms | 37217.2 ms |
| Toml | LLGoDeadcodeDrop | 108112.3 ms | 105479.7 ms | 2632.6 ms | 37624.3 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 97778.8 ms | 95644.0 ms | 2134.8 ms | 68099.0 ms |
| IXGo | Go | 94760.1 ms | 82863.7 ms | 11896.3 ms | 26177.2 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 79549.9 ms | 77550.1 ms | 1999.8 ms | 49443.0 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 79092.4 ms | 77114.9 ms | 1977.5 ms | 49505.7 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 75310.4 ms | 73464.0 ms | 1846.4 ms | 28286.5 ms |
| Dustin_humanize | LLGoNoLTO | 73929.1 ms | 72177.7 ms | 1751.4 ms | 27246.0 ms |
| Etcdctl | Go | 36691.7 ms | 32490.1 ms | 4201.6 ms | 10967.4 ms |
| XGo | Go | 21103.9 ms | 18638.3 ms | 2465.6 ms | 6270.3 ms |
| Aws_restjson | Go | 8720.1 ms | 7587.1 ms | 1133.0 ms | 3605.4 ms |
| Gorm_schema | Go | 6369.1 ms | 5586.3 ms | 782.8 ms | 2457.3 ms |
| Uber_zap | Go | 5897.8 ms | 5135.2 ms | 762.6 ms | 2443.1 ms |
| K8s_workqueue | Go | 5101.7 ms | 4398.7 ms | 703.0 ms | 1816.1 ms |
| Toml | Go | 2181.3 ms | 1877.9 ms | 303.3 ms | 1012.7 ms |
| Dustin_humanize | Go | 928.9 ms | 708.2 ms | 220.7 ms | 612.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 2855796.1 ms | 1905572.3 ms | 9 |
| LLGoFullLTOGlobalDCE | 2776947.8 ms | 1798022.0 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 2707253.4 ms | 1735651.7 ms | 9 |
| LLGoDeadcodeDrop | 2022494.2 ms | 697453.7 ms | 9 |
| LLGoNoLTO | 2001516.9 ms | 648881.8 ms | 9 |
| Go | 181754.7 ms | 55362.0 ms | 9 |

Dependency download details are in `download-timings.log`.
