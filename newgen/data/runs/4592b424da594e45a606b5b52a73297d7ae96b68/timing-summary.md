## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 554298.9 ms | 523107.7 ms | 31191.2 ms | 409503.1 ms |
| XGo | LLGoFullLTO | 420546.6 ms | 395595.2 ms | 24951.4 ms | 311809.0 ms |
| Aws_restjson | LLGoFullLTO | 348418.0 ms | 333576.4 ms | 14841.6 ms | 266387.9 ms |
| K8s_workqueue | LLGoFullLTO | 313938.2 ms | 295307.2 ms | 18631.1 ms | 233799.1 ms |
| Etcdctl | LLGoNoLTO | 303768.9 ms | 273287.7 ms | 30481.3 ms | 80834.8 ms |
| Uber_zap | LLGoFullLTO | 251022.8 ms | 235966.7 ms | 15056.1 ms | 183285.4 ms |
| XGo | LLGoNoLTO | 245084.4 ms | 218549.4 ms | 26534.9 ms | 64722.3 ms |
| Gorm_schema | LLGoFullLTO | 199274.9 ms | 187762.3 ms | 11512.6 ms | 148883.3 ms |
| Aws_restjson | LLGoNoLTO | 189000.5 ms | 172253.4 ms | 16747.1 ms | 51793.5 ms |
| K8s_workqueue | LLGoNoLTO | 177745.0 ms | 159149.4 ms | 18595.6 ms | 47000.4 ms |
| Uber_zap | LLGoNoLTO | 151729.8 ms | 135124.7 ms | 16605.1 ms | 40464.5 ms |
| Toml | LLGoFullLTO | 128891.9 ms | 120661.1 ms | 8230.9 ms | 93090.9 ms |
| IXGo | Go | 127421.5 ms | 105761.8 ms | 21659.8 ms | 34768.8 ms |
| Gorm_schema | LLGoNoLTO | 116464.8 ms | 103928.4 ms | 12536.4 ms | 30983.3 ms |
| Toml | LLGoNoLTO | 80127.1 ms | 71161.2 ms | 8965.9 ms | 21304.0 ms |
| Dustin_humanize | LLGoFullLTO | 76535.0 ms | 70913.4 ms | 5621.6 ms | 52589.8 ms |
| Etcdctl | Go | 66189.6 ms | 55681.2 ms | 10508.4 ms | 19088.0 ms |
| XGo | Go | 59522.8 ms | 50076.9 ms | 9445.9 ms | 17254.0 ms |
| Dustin_humanize | LLGoNoLTO | 52362.8 ms | 46279.3 ms | 6083.5 ms | 14564.4 ms |
| Aws_restjson | Go | 44853.0 ms | 37563.9 ms | 7289.1 ms | 13653.1 ms |
| Uber_zap | Go | 41127.2 ms | 34561.8 ms | 6565.4 ms | 12976.2 ms |
| K8s_workqueue | Go | 40572.2 ms | 33924.6 ms | 6647.6 ms | 12649.2 ms |
| Gorm_schema | Go | 27530.8 ms | 23160.3 ms | 4370.4 ms | 8493.7 ms |
| Toml | Go | 25491.6 ms | 21179.8 ms | 4311.8 ms | 7873.0 ms |
| Dustin_humanize | Go | 21647.9 ms | 18324.2 ms | 3323.7 ms | 6587.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2292926.5 ms | 1699348.4 ms | 8 |
| LLGoNoLTO | 1316283.4 ms | 351667.1 ms | 8 |
| Go | 454356.6 ms | 133343.6 ms | 9 |

Dependency download details are in `download-timings.log`.
