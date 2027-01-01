## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 470862.0 ms | 456259.3 ms | 14602.7 ms | 270570.0 ms |
| Etcdctl | LLGoNoLTO | 458946.2 ms | 444594.2 ms | 14352.0 ms | 118916.0 ms |
| XGo | LLGoNoLTO | 368897.4 ms | 357423.5 ms | 11473.9 ms | 95341.2 ms |
| XGo | LLGoFullLTO | 357977.1 ms | 346495.6 ms | 11481.4 ms | 195835.4 ms |
| K8s_workqueue | LLGoNoLTO | 264555.2 ms | 255969.0 ms | 8586.2 ms | 68388.9 ms |
| K8s_workqueue | LLGoFullLTO | 264289.7 ms | 255645.2 ms | 8644.5 ms | 148024.3 ms |
| Uber_zap | LLGoNoLTO | 251556.1 ms | 243219.0 ms | 8337.1 ms | 65231.7 ms |
| Aws_restjson | LLGoNoLTO | 243216.0 ms | 234342.5 ms | 8873.5 ms | 62972.5 ms |
| Uber_zap | LLGoFullLTO | 241694.6 ms | 233446.7 ms | 8247.9 ms | 130230.1 ms |
| Aws_restjson | LLGoFullLTO | 233748.9 ms | 225175.6 ms | 8573.3 ms | 124294.4 ms |
| Gorm_schema | LLGoNoLTO | 176009.7 ms | 170071.1 ms | 5938.6 ms | 45662.6 ms |
| Gorm_schema | LLGoFullLTO | 174022.2 ms | 167945.6 ms | 6076.6 ms | 97787.6 ms |
| IXGo | Go | 169349.6 ms | 143566.4 ms | 25783.1 ms | 45274.9 ms |
| Toml | LLGoNoLTO | 133090.9 ms | 128056.5 ms | 5034.4 ms | 34781.4 ms |
| Toml | LLGoFullLTO | 122040.9 ms | 117162.4 ms | 4878.5 ms | 64989.9 ms |
| Etcdctl | Go | 87228.4 ms | 74910.8 ms | 12317.5 ms | 24755.0 ms |
| Dustin_humanize | LLGoNoLTO | 86845.0 ms | 83076.4 ms | 3768.6 ms | 22832.7 ms |
| Dustin_humanize | LLGoFullLTO | 81201.2 ms | 77310.3 ms | 3890.9 ms | 41364.8 ms |
| XGo | Go | 79691.9 ms | 68788.0 ms | 10903.9 ms | 22826.3 ms |
| Aws_restjson | Go | 58884.7 ms | 50368.9 ms | 8515.8 ms | 17733.4 ms |
| Uber_zap | Go | 55667.1 ms | 47756.4 ms | 7910.7 ms | 17447.5 ms |
| K8s_workqueue | Go | 55136.9 ms | 47174.8 ms | 7962.1 ms | 16933.1 ms |
| Gorm_schema | Go | 36077.6 ms | 30999.4 ms | 5078.2 ms | 10908.7 ms |
| Toml | Go | 33568.3 ms | 28661.3 ms | 4907.0 ms | 10211.6 ms |
| Dustin_humanize | Go | 28994.5 ms | 24898.6 ms | 4095.8 ms | 9041.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1983116.5 ms | 514127.1 ms | 8 |
| LLGoFullLTO | 1945836.6 ms | 1073096.6 ms | 8 |
| Go | 604598.8 ms | 175132.1 ms | 9 |

Dependency download details are in `download-timings.log`.
