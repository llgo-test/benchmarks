## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 463578.1 ms | 449099.0 ms | 14479.1 ms | 264528.7 ms |
| Etcdctl | LLGoNoLTO | 462504.2 ms | 448234.0 ms | 14270.2 ms | 119578.3 ms |
| XGo | LLGoNoLTO | 372264.2 ms | 360710.5 ms | 11553.7 ms | 96091.5 ms |
| XGo | LLGoFullLTO | 357271.1 ms | 345725.4 ms | 11545.7 ms | 193770.6 ms |
| K8s_workqueue | LLGoNoLTO | 268401.2 ms | 259729.6 ms | 8671.5 ms | 69397.6 ms |
| K8s_workqueue | LLGoFullLTO | 263012.1 ms | 254626.8 ms | 8385.3 ms | 146796.0 ms |
| Uber_zap | LLGoNoLTO | 245749.7 ms | 237538.8 ms | 8210.9 ms | 63773.3 ms |
| Aws_restjson | LLGoNoLTO | 241975.2 ms | 233311.9 ms | 8663.4 ms | 62587.6 ms |
| Uber_zap | LLGoFullLTO | 235225.4 ms | 227162.4 ms | 8063.0 ms | 127207.0 ms |
| Aws_restjson | LLGoFullLTO | 230646.7 ms | 222243.7 ms | 8403.0 ms | 122681.2 ms |
| Gorm_schema | LLGoNoLTO | 173906.7 ms | 168042.7 ms | 5863.9 ms | 45066.2 ms |
| Gorm_schema | LLGoFullLTO | 168590.9 ms | 162567.3 ms | 6023.6 ms | 94314.6 ms |
| IXGo | Go | 168234.5 ms | 142645.4 ms | 25589.1 ms | 45035.2 ms |
| Toml | LLGoNoLTO | 129269.6 ms | 124347.7 ms | 4921.9 ms | 33719.1 ms |
| Toml | LLGoFullLTO | 125325.3 ms | 120262.1 ms | 5063.3 ms | 66897.7 ms |
| Dustin_humanize | LLGoNoLTO | 87555.3 ms | 83651.8 ms | 3903.5 ms | 22969.2 ms |
| Dustin_humanize | LLGoFullLTO | 84177.2 ms | 80260.2 ms | 3917.0 ms | 42826.5 ms |
| Etcdctl | Go | 84013.9 ms | 72136.9 ms | 11876.9 ms | 23894.1 ms |
| XGo | Go | 76907.9 ms | 66269.8 ms | 10638.1 ms | 21863.9 ms |
| Aws_restjson | Go | 58584.7 ms | 50109.9 ms | 8474.8 ms | 17579.2 ms |
| Uber_zap | Go | 53050.2 ms | 45499.3 ms | 7550.9 ms | 16448.4 ms |
| K8s_workqueue | Go | 52928.7 ms | 45182.1 ms | 7746.6 ms | 16125.2 ms |
| Gorm_schema | Go | 36234.0 ms | 31308.4 ms | 4925.6 ms | 11003.1 ms |
| Toml | Go | 33762.0 ms | 28781.3 ms | 4980.8 ms | 10272.4 ms |
| Dustin_humanize | Go | 27448.4 ms | 23617.4 ms | 3831.0 ms | 8193.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1981626.0 ms | 513182.9 ms | 8 |
| LLGoFullLTO | 1927827.0 ms | 1059022.2 ms | 8 |
| Go | 591164.4 ms | 170414.7 ms | 9 |

Dependency download details are in `download-timings.log`.
