## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 515158.1 ms | 484281.1 ms | 30877.0 ms | 371945.8 ms |
| XGo | LLGoFullLTO | 415272.8 ms | 389910.5 ms | 25362.3 ms | 302451.6 ms |
| Aws_restjson | LLGoFullLTO | 411629.5 ms | 395430.0 ms | 16199.5 ms | 324581.8 ms |
| Etcdctl | LLGoNoLTO | 306969.4 ms | 276238.1 ms | 30731.4 ms | 81471.3 ms |
| K8s_workqueue | LLGoFullLTO | 293296.0 ms | 275972.6 ms | 17323.4 ms | 217688.4 ms |
| XGo | LLGoNoLTO | 250656.3 ms | 224920.5 ms | 25735.8 ms | 66417.4 ms |
| Uber_zap | LLGoFullLTO | 247328.3 ms | 231904.9 ms | 15423.4 ms | 177078.1 ms |
| Gorm_schema | LLGoFullLTO | 193968.0 ms | 182748.8 ms | 11219.2 ms | 143522.4 ms |
| Aws_restjson | LLGoNoLTO | 190632.3 ms | 173878.1 ms | 16754.2 ms | 52633.4 ms |
| K8s_workqueue | LLGoNoLTO | 180109.3 ms | 161553.8 ms | 18555.5 ms | 47506.7 ms |
| Uber_zap | LLGoNoLTO | 153718.7 ms | 137652.5 ms | 16066.2 ms | 40923.6 ms |
| IXGo | Go | 132128.9 ms | 109630.5 ms | 22498.4 ms | 35730.9 ms |
| Toml | LLGoFullLTO | 123605.1 ms | 115390.7 ms | 8214.4 ms | 87231.9 ms |
| Gorm_schema | LLGoNoLTO | 118565.5 ms | 105871.3 ms | 12694.2 ms | 31599.9 ms |
| Toml | LLGoNoLTO | 81626.4 ms | 72232.8 ms | 9393.6 ms | 21708.8 ms |
| Dustin_humanize | LLGoFullLTO | 78669.6 ms | 72802.3 ms | 5867.3 ms | 53064.1 ms |
| Etcdctl | Go | 67031.2 ms | 56464.0 ms | 10567.1 ms | 19200.2 ms |
| XGo | Go | 60067.4 ms | 50676.9 ms | 9390.5 ms | 17271.2 ms |
| Dustin_humanize | LLGoNoLTO | 54137.8 ms | 47925.3 ms | 6212.5 ms | 15070.2 ms |
| Aws_restjson | Go | 45784.7 ms | 38303.1 ms | 7481.6 ms | 13940.4 ms |
| K8s_workqueue | Go | 43706.7 ms | 36591.8 ms | 7114.9 ms | 13748.6 ms |
| Uber_zap | Go | 42040.5 ms | 35347.5 ms | 6693.0 ms | 13294.2 ms |
| Gorm_schema | Go | 28677.0 ms | 24197.7 ms | 4479.3 ms | 8825.1 ms |
| Toml | Go | 27102.0 ms | 22782.0 ms | 4320.0 ms | 8363.1 ms |
| Dustin_humanize | Go | 21859.6 ms | 18503.5 ms | 3356.1 ms | 6626.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2278927.3 ms | 1677564.1 ms | 8 |
| LLGoNoLTO | 1336415.7 ms | 357331.3 ms | 8 |
| Go | 468398.0 ms | 136999.8 ms | 9 |

Dependency download details are in `download-timings.log`.
