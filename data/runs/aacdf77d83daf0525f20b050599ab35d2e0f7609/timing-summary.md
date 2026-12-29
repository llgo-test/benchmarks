## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| IXGo | LLGoFullLTOGlobalDCEPlugin | 596045.7 ms | 575198.3 ms | 20847.4 ms | 386761.8 ms |
| IXGo | LLGoFullLTOGlobalDCE | 589802.3 ms | 568506.0 ms | 21296.4 ms | 375782.8 ms |
| IXGo | LLGoFullLTONoGlobalDCE | 582990.4 ms | 561290.4 ms | 21700.0 ms | 372023.0 ms |
| IXGo | LLGoDeadcodeDrop | 369871.8 ms | 349236.3 ms | 20635.5 ms | 121571.0 ms |
| IXGo | LLGoNoLTO | 365520.0 ms | 348162.8 ms | 17357.2 ms | 113510.2 ms |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 316453.6 ms | 307067.8 ms | 9385.8 ms | 223020.6 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 311730.7 ms | 302471.0 ms | 9259.6 ms | 219403.5 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 298607.4 ms | 289404.4 ms | 9203.1 ms | 210405.4 ms |
| XGo | LLGoFullLTONoGlobalDCE | 223095.4 ms | 216211.1 ms | 6884.3 ms | 168769.0 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 217426.3 ms | 210987.8 ms | 6438.5 ms | 158672.4 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 216916.7 ms | 211444.8 ms | 5471.9 ms | 144755.2 ms |
| XGo | LLGoFullLTOGlobalDCE | 206623.8 ms | 200076.0 ms | 6547.8 ms | 149557.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 199706.0 ms | 194369.3 ms | 5336.7 ms | 126234.3 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 183937.2 ms | 178779.2 ms | 5158.0 ms | 117089.4 ms |
| Etcdctl | LLGoDeadcodeDrop | 177005.2 ms | 168959.4 ms | 8045.8 ms | 60483.6 ms |
| Etcdctl | LLGoNoLTO | 175620.1 ms | 168322.7 ms | 7297.4 ms | 58859.1 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 172682.7 ms | 168224.5 ms | 4458.2 ms | 122680.1 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 160836.7 ms | 156602.7 ms | 4234.0 ms | 113480.4 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 160130.4 ms | 155966.5 ms | 4163.8 ms | 114433.7 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 157455.1 ms | 153115.4 ms | 4339.7 ms | 106016.1 ms |
| Aws_restjson | LLGoNoLTO | 156510.1 ms | 152148.4 ms | 4361.7 ms | 50067.3 ms |
| Aws_restjson | LLGoDeadcodeDrop | 154770.8 ms | 150099.1 ms | 4671.7 ms | 51154.5 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 151783.8 ms | 147605.8 ms | 4178.1 ms | 101101.1 ms |
| Uber_zap | LLGoDeadcodeDrop | 137488.0 ms | 133505.2 ms | 3982.7 ms | 46778.6 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 134777.4 ms | 130825.6 ms | 3951.8 ms | 89217.9 ms |
| Uber_zap | LLGoNoLTO | 132898.6 ms | 129061.4 ms | 3837.2 ms | 43602.9 ms |
| K8s_workqueue | LLGoNoLTO | 129755.0 ms | 125866.3 ms | 3888.7 ms | 42346.4 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 129722.0 ms | 125568.5 ms | 4153.5 ms | 44756.9 ms |
| XGo | LLGoNoLTO | 115419.3 ms | 110187.6 ms | 5231.7 ms | 40016.2 ms |
| XGo | LLGoDeadcodeDrop | 110621.2 ms | 105196.7 ms | 5424.5 ms | 38598.3 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 99217.3 ms | 96246.6 ms | 2970.7 ms | 69288.9 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 95077.0 ms | 92082.8 ms | 2994.2 ms | 65763.0 ms |
| Toml | LLGoFullLTONoGlobalDCE | 92378.7 ms | 89455.5 ms | 2923.1 ms | 63520.5 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 86017.6 ms | 83045.8 ms | 2971.8 ms | 54357.8 ms |
| Toml | LLGoFullLTOGlobalDCE | 80835.9 ms | 78140.0 ms | 2695.9 ms | 51622.2 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 80629.0 ms | 77983.7 ms | 2645.3 ms | 51534.8 ms |
| Gorm_schema | LLGoNoLTO | 78452.1 ms | 75834.5 ms | 2617.6 ms | 27743.2 ms |
| Gorm_schema | LLGoDeadcodeDrop | 77456.5 ms | 74596.6 ms | 2859.9 ms | 27944.1 ms |
| Toml | LLGoNoLTO | 68000.9 ms | 65720.0 ms | 2280.9 ms | 23973.6 ms |
| Toml | LLGoDeadcodeDrop | 67454.3 ms | 65084.0 ms | 2370.3 ms | 24132.0 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 64861.7 ms | 62894.8 ms | 1966.8 ms | 46609.0 ms |
| IXGo | Go | 58474.3 ms | 48172.7 ms | 10301.6 ms | 16391.8 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 54150.1 ms | 52304.0 ms | 1846.1 ms | 35238.3 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 51787.0 ms | 49979.3 ms | 1807.7 ms | 33773.1 ms |
| Dustin_humanize | LLGoNoLTO | 47268.5 ms | 45658.5 ms | 1610.0 ms | 17943.2 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 46274.1 ms | 44587.2 ms | 1686.9 ms | 17840.8 ms |
| Etcdctl | Go | 23480.9 ms | 19882.3 ms | 3598.6 ms | 7190.6 ms |
| XGo | Go | 14460.7 ms | 12296.5 ms | 2164.2 ms | 4298.7 ms |
| Aws_restjson | Go | 6135.6 ms | 5007.6 ms | 1128.0 ms | 2940.2 ms |
| Gorm_schema | Go | 4210.6 ms | 3529.2 ms | 681.4 ms | 1672.4 ms |
| Uber_zap | Go | 3845.1 ms | 3208.1 ms | 637.0 ms | 1611.1 ms |
| K8s_workqueue | Go | 3192.8 ms | 2597.5 ms | 595.3 ms | 1176.7 ms |
| Toml | Go | 1497.3 ms | 1203.4 ms | 293.8 ms | 733.1 ms |
| Dustin_humanize | Go | 567.7 ms | 397.6 ms | 170.0 ms | 298.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1924003.8 ms | 1321483.0 ms | 9 |
| LLGoFullLTOGlobalDCEPlugin | 1834626.5 ms | 1224673.8 ms | 9 |
| LLGoFullLTOGlobalDCE | 1827325.5 ms | 1224955.0 ms | 9 |
| LLGoDeadcodeDrop | 1270663.8 ms | 433259.9 ms | 9 |
| LLGoNoLTO | 1269444.5 ms | 418062.2 ms | 9 |
| Go | 115864.9 ms | 36312.8 ms | 9 |

Dependency download details are in `download-timings.log`.
