## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 466391.8 ms | 441598.8 ms | 24793.0 ms | 257987.8 ms |
| Etcdctl | LLGoNoLTO | 457937.4 ms | 433159.5 ms | 24777.9 ms | 120505.5 ms |
| XGo | LLGoFullLTO | 374020.4 ms | 353553.5 ms | 20466.9 ms | 195666.6 ms |
| XGo | LLGoNoLTO | 367297.0 ms | 347181.6 ms | 20115.4 ms | 95843.1 ms |
| K8s_workqueue | LLGoNoLTO | 276402.9 ms | 261895.6 ms | 14507.3 ms | 71843.4 ms |
| K8s_workqueue | LLGoFullLTO | 271385.9 ms | 257187.6 ms | 14198.3 ms | 145464.5 ms |
| Aws_restjson | LLGoFullLTO | 241901.4 ms | 227937.8 ms | 13963.6 ms | 125625.3 ms |
| Aws_restjson | LLGoNoLTO | 234691.7 ms | 221236.9 ms | 13454.9 ms | 61296.9 ms |
| Uber_zap | LLGoNoLTO | 232169.8 ms | 219475.7 ms | 12694.1 ms | 60774.4 ms |
| Uber_zap | LLGoFullLTO | 230042.7 ms | 216640.8 ms | 13401.9 ms | 119762.0 ms |
| Gorm_schema | LLGoNoLTO | 176811.3 ms | 167010.6 ms | 9800.7 ms | 46026.1 ms |
| Gorm_schema | LLGoFullLTO | 175676.6 ms | 165493.1 ms | 10183.4 ms | 94068.5 ms |
| IXGo | Go | 133688.0 ms | 110764.9 ms | 22923.1 ms | 35983.7 ms |
| Toml | LLGoNoLTO | 126746.4 ms | 119327.0 ms | 7419.4 ms | 33030.4 ms |
| Toml | LLGoFullLTO | 113396.5 ms | 106264.3 ms | 7132.2 ms | 59104.0 ms |
| Dustin_humanize | LLGoNoLTO | 82671.2 ms | 77085.5 ms | 5585.8 ms | 21776.8 ms |
| Dustin_humanize | LLGoFullLTO | 77572.9 ms | 71881.1 ms | 5691.8 ms | 38068.8 ms |
| Etcdctl | Go | 66145.8 ms | 55605.3 ms | 10540.5 ms | 19070.1 ms |
| XGo | Go | 59497.0 ms | 50398.9 ms | 9098.1 ms | 17031.7 ms |
| Aws_restjson | Go | 46638.9 ms | 39002.9 ms | 7636.1 ms | 14161.3 ms |
| K8s_workqueue | Go | 43682.6 ms | 36614.2 ms | 7068.4 ms | 13422.5 ms |
| Uber_zap | Go | 41871.7 ms | 35133.5 ms | 6738.2 ms | 13078.5 ms |
| Gorm_schema | Go | 28364.7 ms | 23950.2 ms | 4414.5 ms | 8695.0 ms |
| Toml | Go | 27251.0 ms | 22794.3 ms | 4456.7 ms | 8331.1 ms |
| Dustin_humanize | Go | 21874.0 ms | 18398.4 ms | 3475.6 ms | 6537.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1954727.6 ms | 511096.7 ms | 8 |
| LLGoFullLTO | 1950388.2 ms | 1035747.5 ms | 8 |
| Go | 469013.8 ms | 136310.8 ms | 9 |

Dependency download details are in `download-timings.log`.
