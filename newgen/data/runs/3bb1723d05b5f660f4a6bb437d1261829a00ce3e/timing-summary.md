## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 450581.2 ms | 426821.6 ms | 23759.6 ms | 117757.3 ms |
| Etcdctl | LLGoFullLTO | 432888.5 ms | 411004.2 ms | 21884.4 ms | 241152.4 ms |
| XGo | LLGoFullLTO | 379264.3 ms | 359682.5 ms | 19581.8 ms | 198402.0 ms |
| XGo | LLGoNoLTO | 344947.4 ms | 326157.1 ms | 18790.3 ms | 90146.2 ms |
| K8s_workqueue | LLGoFullLTO | 247556.0 ms | 234562.9 ms | 12993.1 ms | 134782.2 ms |
| K8s_workqueue | LLGoNoLTO | 243874.4 ms | 230724.5 ms | 13149.9 ms | 63326.5 ms |
| Uber_zap | LLGoNoLTO | 214836.1 ms | 202566.9 ms | 12269.1 ms | 56190.8 ms |
| Uber_zap | LLGoFullLTO | 210487.0 ms | 198583.0 ms | 11904.0 ms | 112287.7 ms |
| Aws_restjson | LLGoNoLTO | 208838.7 ms | 196842.5 ms | 11996.2 ms | 54444.1 ms |
| Aws_restjson | LLGoFullLTO | 206657.0 ms | 194736.8 ms | 11920.2 ms | 107973.4 ms |
| Gorm_schema | LLGoNoLTO | 171453.0 ms | 161853.7 ms | 9599.3 ms | 44740.3 ms |
| Gorm_schema | LLGoFullLTO | 156541.7 ms | 147416.0 ms | 9125.7 ms | 84024.9 ms |
| IXGo | Go | 122278.5 ms | 102509.5 ms | 19768.9 ms | 33027.2 ms |
| Toml | LLGoNoLTO | 112058.4 ms | 105457.6 ms | 6600.9 ms | 29172.5 ms |
| Toml | LLGoFullLTO | 110099.1 ms | 103391.5 ms | 6707.6 ms | 57741.9 ms |
| Dustin_humanize | LLGoNoLTO | 75915.5 ms | 70849.9 ms | 5065.6 ms | 19973.1 ms |
| Dustin_humanize | LLGoFullLTO | 72513.8 ms | 67468.3 ms | 5045.5 ms | 36289.8 ms |
| Etcdctl | Go | 60521.4 ms | 51359.2 ms | 9162.2 ms | 17314.8 ms |
| XGo | Go | 51799.2 ms | 44135.8 ms | 7663.4 ms | 14905.5 ms |
| Aws_restjson | Go | 42504.0 ms | 35901.3 ms | 6602.8 ms | 13112.5 ms |
| Uber_zap | Go | 37859.9 ms | 31955.3 ms | 5904.6 ms | 11836.1 ms |
| K8s_workqueue | Go | 37339.4 ms | 31414.6 ms | 5924.7 ms | 11446.5 ms |
| Gorm_schema | Go | 25762.7 ms | 21972.7 ms | 3790.0 ms | 7845.2 ms |
| Toml | Go | 23934.2 ms | 20168.3 ms | 3765.9 ms | 7512.0 ms |
| Dustin_humanize | Go | 19197.5 ms | 16333.5 ms | 2864.0 ms | 5742.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1822504.6 ms | 475750.9 ms | 8 |
| LLGoFullLTO | 1816007.5 ms | 972654.4 ms | 8 |
| Go | 421196.7 ms | 122742.6 ms | 9 |

Dependency download details are in `download-timings.log`.
