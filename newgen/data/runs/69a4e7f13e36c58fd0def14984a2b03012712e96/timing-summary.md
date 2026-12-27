## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 606596.6 ms | 578412.3 ms | 28184.4 ms | 439824.4 ms |
| XGo | LLGoFullLTO | 468772.6 ms | 446114.3 ms | 22658.3 ms | 340839.7 ms |
| Aws_restjson | LLGoFullLTO | 418405.2 ms | 404004.1 ms | 14401.1 ms | 324154.1 ms |
| Etcdctl | LLGoNoLTO | 350082.2 ms | 322099.1 ms | 27983.1 ms | 91993.8 ms |
| K8s_workqueue | LLGoFullLTO | 334922.1 ms | 319606.0 ms | 15316.1 ms | 248922.0 ms |
| Uber_zap | LLGoFullLTO | 280477.8 ms | 266797.6 ms | 13680.2 ms | 202740.3 ms |
| XGo | LLGoNoLTO | 276411.3 ms | 253684.5 ms | 22726.8 ms | 72900.9 ms |
| Gorm_schema | LLGoFullLTO | 219505.8 ms | 209530.9 ms | 9975.0 ms | 162959.8 ms |
| Aws_restjson | LLGoNoLTO | 211642.0 ms | 196436.7 ms | 15205.3 ms | 55625.9 ms |
| K8s_workqueue | LLGoNoLTO | 197443.5 ms | 181509.0 ms | 15934.5 ms | 51665.0 ms |
| Uber_zap | LLGoNoLTO | 171611.4 ms | 157173.8 ms | 14437.7 ms | 45350.8 ms |
| IXGo | Go | 145989.3 ms | 127715.9 ms | 18273.4 ms | 39046.5 ms |
| Toml | LLGoFullLTO | 143035.6 ms | 135890.1 ms | 7145.5 ms | 102825.7 ms |
| Gorm_schema | LLGoNoLTO | 129697.4 ms | 119173.8 ms | 10523.6 ms | 34030.2 ms |
| Toml | LLGoNoLTO | 90542.1 ms | 82665.0 ms | 7877.1 ms | 23857.1 ms |
| Dustin_humanize | LLGoFullLTO | 84335.7 ms | 79311.4 ms | 5024.2 ms | 57706.9 ms |
| Etcdctl | Go | 74734.0 ms | 66018.2 ms | 8715.8 ms | 21116.3 ms |
| XGo | Go | 67095.0 ms | 59466.2 ms | 7628.8 ms | 19060.2 ms |
| Dustin_humanize | LLGoNoLTO | 60853.4 ms | 55097.1 ms | 5756.3 ms | 16273.7 ms |
| Aws_restjson | Go | 51398.0 ms | 45278.1 ms | 6119.9 ms | 15259.5 ms |
| K8s_workqueue | Go | 47448.1 ms | 41816.5 ms | 5631.7 ms | 14253.1 ms |
| Uber_zap | Go | 47051.7 ms | 41614.5 ms | 5437.1 ms | 14417.8 ms |
| Gorm_schema | Go | 31696.6 ms | 28106.8 ms | 3589.8 ms | 9464.7 ms |
| Toml | Go | 29836.5 ms | 26223.5 ms | 3613.0 ms | 8995.5 ms |
| Dustin_humanize | Go | 24787.5 ms | 21926.1 ms | 2861.4 ms | 7317.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2556051.5 ms | 1879972.9 ms | 8 |
| LLGoNoLTO | 1488283.4 ms | 391697.5 ms | 8 |
| Go | 520036.6 ms | 148931.2 ms | 9 |

Dependency download details are in `download-timings.log`.
