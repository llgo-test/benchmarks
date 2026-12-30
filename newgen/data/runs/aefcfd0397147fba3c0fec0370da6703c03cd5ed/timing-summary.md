## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 436709.7 ms | 422200.9 ms | 14508.8 ms | 254720.3 ms |
| Etcdctl | LLGoNoLTO | 414801.4 ms | 400911.5 ms | 13889.9 ms | 107857.1 ms |
| XGo | LLGoNoLTO | 338832.1 ms | 327119.8 ms | 11712.2 ms | 87822.4 ms |
| XGo | LLGoFullLTO | 338347.3 ms | 326493.5 ms | 11853.8 ms | 191681.7 ms |
| K8s_workqueue | LLGoFullLTO | 255161.3 ms | 246304.4 ms | 8856.9 ms | 146184.6 ms |
| K8s_workqueue | LLGoNoLTO | 252228.3 ms | 243209.9 ms | 9018.4 ms | 65412.4 ms |
| Aws_restjson | LLGoFullLTO | 229562.0 ms | 220133.1 ms | 9428.9 ms | 124676.9 ms |
| Uber_zap | LLGoNoLTO | 224269.5 ms | 215973.6 ms | 8295.9 ms | 58521.6 ms |
| Uber_zap | LLGoFullLTO | 220273.0 ms | 212050.8 ms | 8222.2 ms | 122373.1 ms |
| Aws_restjson | LLGoNoLTO | 214982.1 ms | 206325.2 ms | 8656.9 ms | 55928.1 ms |
| IXGo | Go | 162296.0 ms | 134751.1 ms | 27544.9 ms | 43865.7 ms |
| Gorm_schema | LLGoNoLTO | 161369.5 ms | 155224.5 ms | 6145.0 ms | 41985.0 ms |
| Gorm_schema | LLGoFullLTO | 156976.1 ms | 151025.4 ms | 5950.7 ms | 90648.8 ms |
| Toml | LLGoNoLTO | 120148.7 ms | 115207.1 ms | 4941.5 ms | 31439.1 ms |
| Toml | LLGoFullLTO | 110049.6 ms | 105285.3 ms | 4764.3 ms | 61053.2 ms |
| Dustin_humanize | LLGoNoLTO | 80350.3 ms | 76424.7 ms | 3925.6 ms | 21194.5 ms |
| Etcdctl | Go | 77632.6 ms | 65523.8 ms | 12108.8 ms | 22236.1 ms |
| Dustin_humanize | LLGoFullLTO | 77518.4 ms | 73518.5 ms | 3999.9 ms | 40072.6 ms |
| XGo | Go | 74227.1 ms | 62758.9 ms | 11468.2 ms | 21241.4 ms |
| Aws_restjson | Go | 57480.7 ms | 48231.0 ms | 9249.7 ms | 17786.1 ms |
| Uber_zap | Go | 50790.9 ms | 42829.6 ms | 7961.3 ms | 15998.1 ms |
| K8s_workqueue | Go | 50352.6 ms | 42109.3 ms | 8243.3 ms | 15591.9 ms |
| Gorm_schema | Go | 35231.2 ms | 29716.1 ms | 5515.1 ms | 10740.5 ms |
| Toml | Go | 33914.4 ms | 28336.1 ms | 5578.4 ms | 10430.1 ms |
| Dustin_humanize | Go | 25017.2 ms | 21110.0 ms | 3907.2 ms | 7602.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1824597.3 ms | 1031411.2 ms | 8 |
| LLGoNoLTO | 1806981.9 ms | 470160.3 ms | 8 |
| Go | 566942.7 ms | 165492.3 ms | 9 |

Dependency download details are in `download-timings.log`.
