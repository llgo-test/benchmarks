## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 592551.1 ms | 568946.5 ms | 23604.5 ms | 153770.3 ms |
| Etcdctl | LLGoFullLTO | 587884.6 ms | 564424.2 ms | 23460.4 ms | 329539.4 ms |
| XGo | LLGoFullLTO | 494578.0 ms | 474248.4 ms | 20329.6 ms | 262908.9 ms |
| XGo | LLGoNoLTO | 473964.1 ms | 455039.2 ms | 18924.9 ms | 122778.9 ms |
| K8s_workqueue | LLGoFullLTO | 349453.8 ms | 335610.2 ms | 13843.6 ms | 190684.2 ms |
| K8s_workqueue | LLGoNoLTO | 346936.0 ms | 333173.4 ms | 13762.5 ms | 89627.5 ms |
| Aws_restjson | LLGoNoLTO | 304177.6 ms | 291153.7 ms | 13023.9 ms | 79123.3 ms |
| Uber_zap | LLGoNoLTO | 295681.4 ms | 282962.7 ms | 12718.7 ms | 77034.6 ms |
| Aws_restjson | LLGoFullLTO | 294595.4 ms | 281627.2 ms | 12968.2 ms | 154489.5 ms |
| Uber_zap | LLGoFullLTO | 290679.9 ms | 278664.8 ms | 12015.0 ms | 154677.8 ms |
| Gorm_schema | LLGoNoLTO | 235245.8 ms | 225594.0 ms | 9651.8 ms | 61196.9 ms |
| Gorm_schema | LLGoFullLTO | 233577.3 ms | 223513.4 ms | 10064.0 ms | 129126.4 ms |
| Toml | LLGoNoLTO | 156427.0 ms | 149577.8 ms | 6849.2 ms | 40572.9 ms |
| IXGo | Go | 156185.3 ms | 136336.6 ms | 19848.7 ms | 41959.1 ms |
| Toml | LLGoFullLTO | 150120.2 ms | 143154.0 ms | 6966.2 ms | 79528.1 ms |
| Dustin_humanize | LLGoNoLTO | 107241.6 ms | 101571.9 ms | 5669.7 ms | 28064.8 ms |
| Dustin_humanize | LLGoFullLTO | 97481.5 ms | 92153.3 ms | 5328.2 ms | 48712.1 ms |
| Etcdctl | Go | 80321.6 ms | 70894.6 ms | 9426.9 ms | 22778.6 ms |
| XGo | Go | 73308.1 ms | 64912.0 ms | 8396.1 ms | 20763.9 ms |
| Aws_restjson | Go | 55983.1 ms | 49443.3 ms | 6539.8 ms | 16770.3 ms |
| Uber_zap | Go | 51063.7 ms | 45065.4 ms | 5998.2 ms | 15723.9 ms |
| K8s_workqueue | Go | 50539.7 ms | 44513.6 ms | 6026.2 ms | 15396.3 ms |
| Gorm_schema | Go | 34314.5 ms | 30418.7 ms | 3895.8 ms | 10339.0 ms |
| Toml | Go | 33344.9 ms | 29333.2 ms | 4011.7 ms | 10067.2 ms |
| Dustin_humanize | Go | 25570.8 ms | 22668.0 ms | 2902.7 ms | 7598.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2512224.5 ms | 652169.1 ms | 8 |
| LLGoFullLTO | 2498370.7 ms | 1349666.3 ms | 8 |
| Go | 560631.6 ms | 161396.3 ms | 9 |

Dependency download details are in `download-timings.log`.
