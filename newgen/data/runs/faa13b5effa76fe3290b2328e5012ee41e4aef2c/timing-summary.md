## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 530417.0 ms | 498801.8 ms | 31615.2 ms | 387145.1 ms |
| Aws_restjson | LLGoFullLTO | 447848.4 ms | 431042.4 ms | 16805.9 ms | 358714.3 ms |
| XGo | LLGoFullLTO | 414248.0 ms | 389070.2 ms | 25177.8 ms | 300461.6 ms |
| Etcdctl | LLGoNoLTO | 328146.7 ms | 295704.5 ms | 32442.1 ms | 87143.0 ms |
| K8s_workqueue | LLGoFullLTO | 313554.1 ms | 295488.8 ms | 18065.3 ms | 231359.1 ms |
| XGo | LLGoNoLTO | 258742.3 ms | 232078.0 ms | 26664.3 ms | 68415.2 ms |
| Uber_zap | LLGoFullLTO | 254653.9 ms | 239335.7 ms | 15318.2 ms | 185005.9 ms |
| Gorm_schema | LLGoFullLTO | 205177.5 ms | 193121.6 ms | 12055.9 ms | 152139.2 ms |
| Aws_restjson | LLGoNoLTO | 200991.8 ms | 183232.4 ms | 17759.4 ms | 55812.1 ms |
| K8s_workqueue | LLGoNoLTO | 178659.0 ms | 159906.3 ms | 18752.7 ms | 47770.9 ms |
| Uber_zap | LLGoNoLTO | 149439.0 ms | 134016.3 ms | 15422.7 ms | 39927.2 ms |
| IXGo | Go | 136735.8 ms | 113888.7 ms | 22847.1 ms | 37014.3 ms |
| Toml | LLGoFullLTO | 125699.0 ms | 117164.9 ms | 8534.0 ms | 89196.2 ms |
| Gorm_schema | LLGoNoLTO | 124638.0 ms | 111736.2 ms | 12901.8 ms | 33107.9 ms |
| Toml | LLGoNoLTO | 83111.4 ms | 74066.9 ms | 9044.5 ms | 22215.9 ms |
| Dustin_humanize | LLGoFullLTO | 80502.1 ms | 74496.8 ms | 6005.3 ms | 55318.0 ms |
| Etcdctl | Go | 67567.0 ms | 56803.4 ms | 10763.6 ms | 19372.5 ms |
| XGo | Go | 61471.9 ms | 52003.1 ms | 9468.8 ms | 17675.9 ms |
| Dustin_humanize | LLGoNoLTO | 53696.4 ms | 47185.3 ms | 6511.1 ms | 14461.4 ms |
| Aws_restjson | Go | 48735.3 ms | 40977.3 ms | 7758.0 ms | 14977.4 ms |
| Uber_zap | Go | 43472.8 ms | 36619.3 ms | 6853.5 ms | 13875.2 ms |
| K8s_workqueue | Go | 41639.4 ms | 34902.4 ms | 6737.0 ms | 12957.6 ms |
| Gorm_schema | Go | 29308.7 ms | 24834.9 ms | 4473.8 ms | 9057.5 ms |
| Toml | Go | 27098.9 ms | 22645.4 ms | 4453.6 ms | 8454.9 ms |
| Dustin_humanize | Go | 22177.0 ms | 18760.7 ms | 3416.3 ms | 6727.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2372100.0 ms | 1759339.5 ms | 8 |
| LLGoNoLTO | 1377424.6 ms | 368853.6 ms | 8 |
| Go | 478206.7 ms | 140112.3 ms | 9 |

Dependency download details are in `download-timings.log`.
