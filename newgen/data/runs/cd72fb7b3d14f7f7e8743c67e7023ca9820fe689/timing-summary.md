## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 475727.6 ms | 460989.6 ms | 14738.0 ms | 273652.3 ms |
| Etcdctl | LLGoNoLTO | 471590.9 ms | 457448.3 ms | 14142.6 ms | 121331.7 ms |
| XGo | LLGoFullLTO | 376833.5 ms | 364564.6 ms | 12268.9 ms | 203848.5 ms |
| XGo | LLGoNoLTO | 375416.0 ms | 363598.8 ms | 11817.2 ms | 96654.7 ms |
| K8s_workqueue | LLGoFullLTO | 274264.9 ms | 265217.6 ms | 9047.3 ms | 152652.9 ms |
| K8s_workqueue | LLGoNoLTO | 272890.6 ms | 263846.0 ms | 9044.7 ms | 69862.8 ms |
| Aws_restjson | LLGoNoLTO | 262144.8 ms | 252981.9 ms | 9162.9 ms | 67411.7 ms |
| Uber_zap | LLGoNoLTO | 250245.3 ms | 241830.3 ms | 8414.9 ms | 64181.8 ms |
| Aws_restjson | LLGoFullLTO | 244938.6 ms | 236056.8 ms | 8881.8 ms | 130434.4 ms |
| Uber_zap | LLGoFullLTO | 240834.7 ms | 232567.1 ms | 8267.6 ms | 129680.9 ms |
| Gorm_schema | LLGoNoLTO | 180101.8 ms | 173849.3 ms | 6252.5 ms | 46220.7 ms |
| Gorm_schema | LLGoFullLTO | 174236.7 ms | 168100.9 ms | 6135.8 ms | 97628.7 ms |
| IXGo | Go | 168791.8 ms | 143376.7 ms | 25415.1 ms | 45276.6 ms |
| Toml | LLGoNoLTO | 132300.0 ms | 127086.5 ms | 5213.5 ms | 34022.5 ms |
| Toml | LLGoFullLTO | 123006.9 ms | 118026.3 ms | 4980.7 ms | 65439.9 ms |
| Dustin_humanize | LLGoNoLTO | 87640.5 ms | 83667.3 ms | 3973.2 ms | 22635.9 ms |
| Etcdctl | Go | 83172.1 ms | 71386.0 ms | 11786.2 ms | 23572.4 ms |
| Dustin_humanize | LLGoFullLTO | 81744.4 ms | 77799.2 ms | 3945.2 ms | 41123.7 ms |
| XGo | Go | 77202.1 ms | 66430.0 ms | 10772.1 ms | 21939.0 ms |
| Aws_restjson | Go | 58598.3 ms | 50152.9 ms | 8445.3 ms | 17632.7 ms |
| K8s_workqueue | Go | 53141.6 ms | 45396.7 ms | 7744.9 ms | 16141.6 ms |
| Uber_zap | Go | 52900.8 ms | 45370.5 ms | 7530.4 ms | 16397.7 ms |
| Gorm_schema | Go | 36470.7 ms | 31403.0 ms | 5067.7 ms | 11078.8 ms |
| Toml | Go | 33441.8 ms | 28382.7 ms | 5059.1 ms | 10234.1 ms |
| Dustin_humanize | Go | 27719.9 ms | 23800.7 ms | 3919.2 ms | 8263.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2032329.9 ms | 522321.7 ms | 8 |
| LLGoFullLTO | 1991587.3 ms | 1094461.2 ms | 8 |
| Go | 591439.1 ms | 170536.5 ms | 9 |

Dependency download details are in `download-timings.log`.
