## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| XGo | LLGoFullLTO | 335172.4 ms | 324736.6 ms | 10435.8 ms | 189778.3 ms |
| XGo | LLGoNoLTO | 328567.5 ms | 318642.2 ms | 9925.2 ms | 88311.8 ms |
| K8s_workqueue | LLGoFullLTO | 251088.0 ms | 243289.6 ms | 7798.4 ms | 144327.0 ms |
| K8s_workqueue | LLGoNoLTO | 240967.3 ms | 233332.2 ms | 7635.2 ms | 62047.7 ms |
| Uber_zap | LLGoFullLTO | 222621.9 ms | 215426.6 ms | 7195.3 ms | 123261.7 ms |
| Aws_restjson | LLGoNoLTO | 219975.2 ms | 212413.5 ms | 7561.7 ms | 56759.6 ms |
| Uber_zap | LLGoNoLTO | 219770.7 ms | 212765.4 ms | 7005.2 ms | 56738.9 ms |
| Aws_restjson | LLGoFullLTO | 218557.6 ms | 210968.9 ms | 7588.8 ms | 118913.3 ms |
| Gorm_schema | LLGoFullLTO | 157326.7 ms | 152272.0 ms | 5054.7 ms | 91024.7 ms |
| Gorm_schema | LLGoNoLTO | 156754.6 ms | 151700.4 ms | 5054.2 ms | 40558.7 ms |
| IXGo | Go | 146979.7 ms | 128606.6 ms | 18373.1 ms | 39273.5 ms |
| Toml | LLGoNoLTO | 115712.1 ms | 111455.9 ms | 4256.2 ms | 29983.0 ms |
| Toml | LLGoFullLTO | 112340.0 ms | 108137.1 ms | 4202.9 ms | 61039.4 ms |
| Dustin_humanize | LLGoNoLTO | 80322.8 ms | 76955.7 ms | 3367.1 ms | 21044.9 ms |
| Dustin_humanize | LLGoFullLTO | 75951.1 ms | 72713.7 ms | 3237.4 ms | 39259.9 ms |
| Etcdctl | Go | 73908.9 ms | 65381.7 ms | 8527.2 ms | 20751.5 ms |
| XGo | Go | 68339.7 ms | 60713.5 ms | 7626.2 ms | 19328.1 ms |
| Aws_restjson | Go | 51588.8 ms | 45612.3 ms | 5976.6 ms | 15358.1 ms |
| Uber_zap | Go | 47408.5 ms | 41968.3 ms | 5440.2 ms | 14523.5 ms |
| K8s_workqueue | Go | 46863.6 ms | 41469.8 ms | 5393.8 ms | 14152.1 ms |
| Gorm_schema | Go | 31983.7 ms | 28350.3 ms | 3633.3 ms | 9555.5 ms |
| Toml | Go | 30211.2 ms | 26655.8 ms | 3555.4 ms | 9111.6 ms |
| Dustin_humanize | Go | 23754.8 ms | 21094.4 ms | 2660.4 ms | 7000.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1373057.7 ms | 767604.2 ms | 7 |
| LLGoNoLTO | 1362070.2 ms | 355444.6 ms | 7 |
| Go | 521039.0 ms | 149054.5 ms | 9 |

Dependency download details are in `download-timings.log`.
