## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 533756.3 ms | 503161.6 ms | 30594.7 ms | 377567.6 ms |
| XGo | LLGoFullLTO | 403524.5 ms | 380572.6 ms | 22951.9 ms | 286141.8 ms |
| Etcdctl | LLGoNoLTO | 328793.9 ms | 299028.4 ms | 29765.5 ms | 87302.0 ms |
| K8s_workqueue | LLGoFullLTO | 297596.4 ms | 280512.1 ms | 17084.3 ms | 214039.7 ms |
| Aws_restjson | LLGoFullLTO | 274184.9 ms | 259050.2 ms | 15134.7 ms | 193872.5 ms |
| XGo | LLGoNoLTO | 259123.3 ms | 233690.1 ms | 25433.2 ms | 68829.5 ms |
| Uber_zap | LLGoFullLTO | 252310.3 ms | 237230.8 ms | 15079.5 ms | 177626.2 ms |
| Gorm_schema | LLGoFullLTO | 193365.6 ms | 182239.5 ms | 11126.0 ms | 138913.2 ms |
| Aws_restjson | LLGoNoLTO | 188063.9 ms | 171737.2 ms | 16326.6 ms | 54789.9 ms |
| K8s_workqueue | LLGoNoLTO | 183931.0 ms | 165846.8 ms | 18084.2 ms | 48655.1 ms |
| IXGo | Go | 175320.7 ms | 148733.3 ms | 26587.4 ms | 46897.0 ms |
| Uber_zap | LLGoNoLTO | 164895.3 ms | 148979.9 ms | 15915.5 ms | 44097.6 ms |
| Toml | LLGoFullLTO | 130191.3 ms | 121708.5 ms | 8482.9 ms | 90925.2 ms |
| Gorm_schema | LLGoNoLTO | 127168.0 ms | 114514.4 ms | 12653.6 ms | 33954.7 ms |
| Etcdctl | Go | 87258.4 ms | 75002.7 ms | 12255.8 ms | 24712.2 ms |
| Toml | LLGoNoLTO | 86068.1 ms | 76957.8 ms | 9110.3 ms | 22951.5 ms |
| Dustin_humanize | LLGoFullLTO | 83539.4 ms | 77309.2 ms | 6230.2 ms | 55086.7 ms |
| XGo | Go | 79531.4 ms | 68573.7 ms | 10957.7 ms | 22671.5 ms |
| Aws_restjson | Go | 61346.5 ms | 52605.7 ms | 8740.8 ms | 18576.3 ms |
| Dustin_humanize | LLGoNoLTO | 60297.8 ms | 53598.3 ms | 6699.4 ms | 16884.1 ms |
| Uber_zap | Go | 57612.1 ms | 49289.3 ms | 8322.8 ms | 18164.6 ms |
| K8s_workqueue | Go | 56489.3 ms | 48385.5 ms | 8103.8 ms | 17387.9 ms |
| Gorm_schema | Go | 37573.0 ms | 32404.2 ms | 5168.8 ms | 11425.0 ms |
| Toml | Go | 35225.0 ms | 29894.9 ms | 5330.1 ms | 11014.1 ms |
| Dustin_humanize | Go | 29092.9 ms | 24972.4 ms | 4120.5 ms | 8674.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2168468.6 ms | 1534172.9 ms | 8 |
| LLGoNoLTO | 1398341.3 ms | 377464.3 ms | 8 |
| Go | 619449.4 ms | 179523.0 ms | 9 |

Dependency download details are in `download-timings.log`.
