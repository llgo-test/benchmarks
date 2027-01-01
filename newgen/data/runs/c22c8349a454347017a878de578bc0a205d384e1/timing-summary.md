## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 363326.2 ms | 350510.2 ms | 12816.0 ms | 211933.4 ms |
| Etcdctl | LLGoNoLTO | 353258.4 ms | 340934.3 ms | 12324.0 ms | 91146.3 ms |
| XGo | LLGoNoLTO | 283532.9 ms | 273509.1 ms | 10023.8 ms | 73213.0 ms |
| XGo | LLGoFullLTO | 279120.0 ms | 268974.1 ms | 10145.9 ms | 155398.6 ms |
| K8s_workqueue | LLGoNoLTO | 207138.2 ms | 199492.9 ms | 7645.3 ms | 53003.2 ms |
| K8s_workqueue | LLGoFullLTO | 205526.3 ms | 198014.0 ms | 7512.3 ms | 117247.1 ms |
| Aws_restjson | LLGoNoLTO | 189985.6 ms | 181875.3 ms | 8110.3 ms | 49137.4 ms |
| Uber_zap | LLGoNoLTO | 189915.8 ms | 182728.7 ms | 7187.1 ms | 48684.0 ms |
| Aws_restjson | LLGoFullLTO | 186694.2 ms | 178897.8 ms | 7796.4 ms | 101714.7 ms |
| Uber_zap | LLGoFullLTO | 185902.4 ms | 178776.0 ms | 7126.4 ms | 102153.0 ms |
| Gorm_schema | LLGoFullLTO | 135322.7 ms | 129794.7 ms | 5528.0 ms | 76563.5 ms |
| IXGo | Go | 132119.1 ms | 109699.5 ms | 22419.6 ms | 35668.3 ms |
| Gorm_schema | LLGoNoLTO | 132092.3 ms | 126730.3 ms | 5362.0 ms | 33925.5 ms |
| Toml | LLGoNoLTO | 98376.5 ms | 94052.4 ms | 4324.0 ms | 25339.1 ms |
| Toml | LLGoFullLTO | 97434.8 ms | 92981.2 ms | 4453.6 ms | 52247.5 ms |
| Dustin_humanize | LLGoNoLTO | 67824.5 ms | 64266.8 ms | 3557.6 ms | 17515.0 ms |
| Etcdctl | Go | 65833.6 ms | 55536.2 ms | 10297.4 ms | 18875.1 ms |
| Dustin_humanize | LLGoFullLTO | 63171.9 ms | 59798.0 ms | 3374.0 ms | 32283.1 ms |
| XGo | Go | 60051.8 ms | 50689.8 ms | 9361.9 ms | 17456.3 ms |
| Aws_restjson | Go | 46557.4 ms | 39041.4 ms | 7516.0 ms | 14284.4 ms |
| K8s_workqueue | Go | 42408.9 ms | 35385.5 ms | 7023.4 ms | 13190.9 ms |
| Uber_zap | Go | 40956.4 ms | 34370.7 ms | 6585.7 ms | 12916.7 ms |
| Gorm_schema | Go | 27835.9 ms | 23496.7 ms | 4339.2 ms | 8533.6 ms |
| Toml | Go | 26102.5 ms | 21769.5 ms | 4333.0 ms | 8055.4 ms |
| Dustin_humanize | Go | 21180.2 ms | 17949.3 ms | 3230.9 ms | 6358.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1522124.1 ms | 391963.5 ms | 8 |
| LLGoFullLTO | 1516498.5 ms | 849540.8 ms | 8 |
| Go | 463045.7 ms | 135339.3 ms | 9 |

Dependency download details are in `download-timings.log`.
