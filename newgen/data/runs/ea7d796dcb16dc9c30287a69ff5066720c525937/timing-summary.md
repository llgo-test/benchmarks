## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 418390.9 ms | 397079.3 ms | 21311.5 ms | 109862.7 ms |
| Etcdctl | LLGoFullLTO | 398976.9 ms | 378123.7 ms | 20853.2 ms | 224729.3 ms |
| XGo | LLGoNoLTO | 334409.0 ms | 316270.0 ms | 18139.0 ms | 87277.0 ms |
| XGo | LLGoFullLTO | 325236.5 ms | 308068.3 ms | 17168.2 ms | 178163.8 ms |
| K8s_workqueue | LLGoNoLTO | 256146.4 ms | 243001.8 ms | 13144.6 ms | 66630.9 ms |
| K8s_workqueue | LLGoFullLTO | 254749.0 ms | 241751.1 ms | 12997.9 ms | 136865.0 ms |
| Aws_restjson | LLGoNoLTO | 212883.0 ms | 201018.6 ms | 11864.4 ms | 55509.1 ms |
| Aws_restjson | LLGoFullLTO | 212584.6 ms | 200385.8 ms | 12198.8 ms | 110261.9 ms |
| Uber_zap | LLGoNoLTO | 212145.3 ms | 200882.3 ms | 11263.0 ms | 55628.0 ms |
| Uber_zap | LLGoFullLTO | 204803.0 ms | 193046.1 ms | 11756.9 ms | 107922.5 ms |
| Gorm_schema | LLGoNoLTO | 164467.2 ms | 155124.5 ms | 9342.7 ms | 42877.7 ms |
| Gorm_schema | LLGoFullLTO | 158894.7 ms | 149808.5 ms | 9086.1 ms | 85513.4 ms |
| Toml | LLGoFullLTO | 115404.6 ms | 108820.0 ms | 6584.6 ms | 60488.7 ms |
| IXGo | Go | 114730.4 ms | 96164.5 ms | 18565.8 ms | 30953.4 ms |
| Toml | LLGoNoLTO | 113428.5 ms | 106867.5 ms | 6561.0 ms | 29671.0 ms |
| Dustin_humanize | LLGoNoLTO | 78071.3 ms | 73032.2 ms | 5039.1 ms | 20684.0 ms |
| Dustin_humanize | LLGoFullLTO | 71703.7 ms | 66966.9 ms | 4736.8 ms | 35709.2 ms |
| Etcdctl | Go | 58397.3 ms | 49716.7 ms | 8680.6 ms | 16900.4 ms |
| XGo | Go | 52319.3 ms | 44654.2 ms | 7665.1 ms | 15066.6 ms |
| Aws_restjson | Go | 40086.0 ms | 33834.0 ms | 6252.0 ms | 12204.1 ms |
| K8s_workqueue | Go | 37174.8 ms | 31389.4 ms | 5785.4 ms | 11559.1 ms |
| Uber_zap | Go | 36517.7 ms | 30935.9 ms | 5581.8 ms | 11578.2 ms |
| Gorm_schema | Go | 24977.5 ms | 21307.8 ms | 3669.7 ms | 7730.2 ms |
| Toml | Go | 22476.8 ms | 18865.0 ms | 3611.8 ms | 6971.0 ms |
| Dustin_humanize | Go | 19899.6 ms | 17045.0 ms | 2854.6 ms | 6073.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1789941.5 ms | 468140.3 ms | 8 |
| LLGoFullLTO | 1742353.0 ms | 939653.9 ms | 8 |
| Go | 406579.2 ms | 119036.4 ms | 9 |

Dependency download details are in `download-timings.log`.
