## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 444461.6 ms | 426559.1 ms | 17902.5 ms | 252073.3 ms |
| Etcdctl | LLGoNoLTO | 415544.3 ms | 399711.4 ms | 15832.8 ms | 107800.5 ms |
| XGo | LLGoFullLTO | 339797.7 ms | 325753.7 ms | 14044.0 ms | 187154.0 ms |
| XGo | LLGoNoLTO | 327028.0 ms | 313691.7 ms | 13336.3 ms | 84464.3 ms |
| K8s_workqueue | LLGoFullLTO | 259814.6 ms | 249293.4 ms | 10521.3 ms | 145893.9 ms |
| K8s_workqueue | LLGoNoLTO | 240542.0 ms | 231289.9 ms | 9252.0 ms | 62078.2 ms |
| Uber_zap | LLGoNoLTO | 213466.6 ms | 203794.3 ms | 9672.3 ms | 55614.0 ms |
| Aws_restjson | LLGoNoLTO | 206331.3 ms | 197708.9 ms | 8622.4 ms | 53463.2 ms |
| Aws_restjson | LLGoFullLTO | 205697.4 ms | 196899.3 ms | 8798.1 ms | 110410.9 ms |
| Uber_zap | LLGoFullLTO | 203865.7 ms | 195600.1 ms | 8265.6 ms | 111655.4 ms |
| Gorm_schema | LLGoNoLTO | 161140.8 ms | 154452.5 ms | 6688.3 ms | 41650.1 ms |
| Gorm_schema | LLGoFullLTO | 159021.3 ms | 152200.2 ms | 6821.1 ms | 88966.7 ms |
| IXGo | Go | 112835.1 ms | 98550.0 ms | 14285.1 ms | 30268.1 ms |
| Toml | LLGoFullLTO | 111740.9 ms | 106544.5 ms | 5196.4 ms | 60071.1 ms |
| Toml | LLGoNoLTO | 108484.8 ms | 103842.6 ms | 4642.1 ms | 28036.8 ms |
| Dustin_humanize | LLGoNoLTO | 76014.3 ms | 72099.2 ms | 3915.1 ms | 19872.9 ms |
| Dustin_humanize | LLGoFullLTO | 71882.9 ms | 68079.5 ms | 3803.4 ms | 36801.3 ms |
| Etcdctl | Go | 58009.3 ms | 51227.2 ms | 6782.1 ms | 16543.8 ms |
| XGo | Go | 52542.4 ms | 46694.0 ms | 5848.4 ms | 15033.0 ms |
| Aws_restjson | Go | 40573.9 ms | 35807.5 ms | 4766.4 ms | 12225.3 ms |
| K8s_workqueue | Go | 36878.3 ms | 32515.5 ms | 4362.8 ms | 11172.0 ms |
| Uber_zap | Go | 34577.7 ms | 30715.3 ms | 3862.4 ms | 10637.2 ms |
| Gorm_schema | Go | 24819.7 ms | 21956.1 ms | 2863.6 ms | 7586.8 ms |
| Toml | Go | 22845.5 ms | 20134.9 ms | 2710.6 ms | 6841.3 ms |
| Dustin_humanize | Go | 18943.9 ms | 16754.7 ms | 2189.2 ms | 5640.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1796282.0 ms | 993026.7 ms | 8 |
| LLGoNoLTO | 1748552.0 ms | 452980.0 ms | 8 |
| Go | 402025.8 ms | 115947.4 ms | 9 |

Dependency download details are in `download-timings.log`.
