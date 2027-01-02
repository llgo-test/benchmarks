## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 324230.7 ms | 313052.8 ms | 11177.9 ms | 191763.7 ms |
| Etcdctl | LLGoNoLTO | 298707.5 ms | 285607.3 ms | 13100.2 ms | 78116.1 ms |
| XGo | LLGoNoLTO | 225566.9 ms | 215219.2 ms | 10347.8 ms | 58732.6 ms |
| XGo | LLGoFullLTO | 218868.3 ms | 210763.1 ms | 8105.2 ms | 127752.8 ms |
| Aws_restjson | LLGoNoLTO | 148924.3 ms | 141287.2 ms | 7637.1 ms | 38609.4 ms |
| K8s_workqueue | LLGoNoLTO | 148617.2 ms | 141435.1 ms | 7182.1 ms | 38382.8 ms |
| K8s_workqueue | LLGoFullLTO | 147172.2 ms | 141148.1 ms | 6024.1 ms | 87079.7 ms |
| Uber_zap | LLGoFullLTO | 144343.6 ms | 138320.2 ms | 6023.4 ms | 81798.2 ms |
| Uber_zap | LLGoNoLTO | 141063.2 ms | 134102.5 ms | 6960.7 ms | 36541.5 ms |
| Aws_restjson | LLGoFullLTO | 132808.6 ms | 126710.4 ms | 6098.2 ms | 75262.0 ms |
| Gorm_schema | LLGoNoLTO | 110590.1 ms | 105052.1 ms | 5537.9 ms | 28598.6 ms |
| IXGo | Go | 108027.5 ms | 90328.0 ms | 17699.5 ms | 29125.7 ms |
| Gorm_schema | LLGoFullLTO | 95382.2 ms | 91309.5 ms | 4072.7 ms | 56408.1 ms |
| Toml | LLGoNoLTO | 80231.7 ms | 75883.5 ms | 4348.2 ms | 20764.2 ms |
| Toml | LLGoFullLTO | 72685.4 ms | 69192.0 ms | 3493.4 ms | 40850.6 ms |
| Etcdctl | Go | 55968.8 ms | 47467.4 ms | 8501.4 ms | 16089.1 ms |
| Dustin_humanize | LLGoFullLTO | 48504.8 ms | 45612.1 ms | 2892.8 ms | 25775.3 ms |
| Dustin_humanize | LLGoNoLTO | 47850.8 ms | 44774.9 ms | 3075.9 ms | 12430.6 ms |
| XGo | Go | 47796.1 ms | 40656.4 ms | 7139.7 ms | 13837.7 ms |
| Aws_restjson | Go | 43950.1 ms | 37420.9 ms | 6529.2 ms | 13510.1 ms |
| Uber_zap | Go | 37516.4 ms | 31880.7 ms | 5635.7 ms | 11927.5 ms |
| K8s_workqueue | Go | 34588.4 ms | 29164.1 ms | 5424.3 ms | 10684.1 ms |
| Toml | Go | 24152.5 ms | 20401.0 ms | 3751.5 ms | 7491.8 ms |
| Gorm_schema | Go | 23254.0 ms | 19777.6 ms | 3476.5 ms | 7193.8 ms |
| Dustin_humanize | Go | 17977.4 ms | 15386.4 ms | 2591.0 ms | 5408.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1201551.7 ms | 312175.9 ms | 8 |
| LLGoFullLTO | 1183995.8 ms | 686690.3 ms | 8 |
| Go | 393231.1 ms | 115268.2 ms | 9 |

Dependency download details are in `download-timings.log`.
