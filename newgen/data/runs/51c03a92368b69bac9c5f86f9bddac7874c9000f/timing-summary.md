## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 468475.1 ms | 456780.9 ms | 11694.2 ms | 275056.1 ms |
| Etcdctl | LLGoNoLTO | 465116.7 ms | 453634.1 ms | 11482.6 ms | 120499.9 ms |
| XGo | LLGoFullLTO | 370455.3 ms | 360881.9 ms | 9573.4 ms | 206304.7 ms |
| XGo | LLGoNoLTO | 362638.6 ms | 353647.4 ms | 8991.2 ms | 93638.8 ms |
| K8s_workqueue | LLGoFullLTO | 271903.9 ms | 264862.6 ms | 7041.3 ms | 154830.4 ms |
| K8s_workqueue | LLGoNoLTO | 269242.1 ms | 262228.6 ms | 7013.5 ms | 69604.0 ms |
| Uber_zap | LLGoNoLTO | 241320.7 ms | 234947.9 ms | 6372.8 ms | 62624.9 ms |
| Aws_restjson | LLGoNoLTO | 239657.4 ms | 232748.8 ms | 6908.6 ms | 62045.1 ms |
| Aws_restjson | LLGoFullLTO | 234942.7 ms | 227831.8 ms | 7110.9 ms | 127753.5 ms |
| Uber_zap | LLGoFullLTO | 233630.9 ms | 227326.7 ms | 6304.2 ms | 129389.8 ms |
| Gorm_schema | LLGoNoLTO | 176956.5 ms | 172157.3 ms | 4799.2 ms | 45992.3 ms |
| Gorm_schema | LLGoFullLTO | 168951.5 ms | 164178.5 ms | 4773.1 ms | 96730.1 ms |
| IXGo | Go | 162131.3 ms | 141739.4 ms | 20391.9 ms | 43296.1 ms |
| Toml | LLGoNoLTO | 130723.9 ms | 126684.3 ms | 4039.6 ms | 34025.0 ms |
| Toml | LLGoFullLTO | 122400.5 ms | 118447.1 ms | 3953.4 ms | 65345.7 ms |
| Dustin_humanize | LLGoNoLTO | 85880.3 ms | 82814.2 ms | 3066.1 ms | 22576.9 ms |
| Etcdctl | Go | 81988.7 ms | 72275.4 ms | 9713.3 ms | 23320.4 ms |
| Dustin_humanize | LLGoFullLTO | 79835.7 ms | 76881.4 ms | 2954.3 ms | 41424.1 ms |
| XGo | Go | 74926.6 ms | 66299.7 ms | 8626.9 ms | 21254.0 ms |
| Aws_restjson | Go | 58694.9 ms | 51491.8 ms | 7203.1 ms | 17593.9 ms |
| Uber_zap | Go | 54080.8 ms | 47558.7 ms | 6522.1 ms | 16989.7 ms |
| K8s_workqueue | Go | 51733.6 ms | 45490.0 ms | 6243.5 ms | 15786.4 ms |
| Gorm_schema | Go | 34679.7 ms | 30713.6 ms | 3966.1 ms | 10463.0 ms |
| Toml | Go | 32545.6 ms | 28518.4 ms | 4027.2 ms | 9848.6 ms |
| Dustin_humanize | Go | 27644.5 ms | 24401.2 ms | 3243.4 ms | 8195.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1971536.1 ms | 511006.9 ms | 8 |
| LLGoFullLTO | 1950595.6 ms | 1096834.4 ms | 8 |
| Go | 578425.7 ms | 166747.5 ms | 9 |

Dependency download details are in `download-timings.log`.
