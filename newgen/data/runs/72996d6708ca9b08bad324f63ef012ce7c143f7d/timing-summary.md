## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 381831.2 ms | 364930.0 ms | 16901.2 ms | 280312.5 ms |
| XGo | LLGoFullLTO | 281053.3 ms | 267951.3 ms | 13102.0 ms | 204922.5 ms |
| K8s_workqueue | LLGoFullLTO | 219772.4 ms | 210137.7 ms | 9634.7 ms | 164476.9 ms |
| Etcdctl | LLGoNoLTO | 210828.8 ms | 193921.0 ms | 16907.8 ms | 55560.8 ms |
| Aws_restjson | LLGoFullLTO | 193796.9 ms | 185225.4 ms | 8571.4 ms | 141238.7 ms |
| Uber_zap | LLGoFullLTO | 171889.1 ms | 163588.6 ms | 8300.5 ms | 125905.4 ms |
| XGo | LLGoNoLTO | 159151.5 ms | 145601.2 ms | 13550.3 ms | 42078.5 ms |
| Gorm_schema | LLGoFullLTO | 141130.9 ms | 134776.2 ms | 6354.7 ms | 104848.7 ms |
| Aws_restjson | LLGoNoLTO | 120017.2 ms | 111200.8 ms | 8816.3 ms | 35398.8 ms |
| K8s_workqueue | LLGoNoLTO | 117114.2 ms | 107259.5 ms | 9854.7 ms | 30815.9 ms |
| IXGo | Go | 110964.3 ms | 97210.3 ms | 13754.0 ms | 29744.1 ms |
| Uber_zap | LLGoNoLTO | 99668.9 ms | 91121.5 ms | 8547.4 ms | 26600.8 ms |
| Toml | LLGoFullLTO | 93125.8 ms | 88355.2 ms | 4770.6 ms | 66876.8 ms |
| Gorm_schema | LLGoNoLTO | 79371.8 ms | 72798.6 ms | 6573.3 ms | 21075.1 ms |
| Dustin_humanize | LLGoFullLTO | 55981.5 ms | 52592.0 ms | 3389.5 ms | 38498.4 ms |
| Toml | LLGoNoLTO | 54425.0 ms | 49543.6 ms | 4881.3 ms | 14512.8 ms |
| Etcdctl | Go | 53806.4 ms | 47793.4 ms | 6013.0 ms | 15157.7 ms |
| XGo | Go | 49320.5 ms | 43961.3 ms | 5359.1 ms | 13804.1 ms |
| Aws_restjson | Go | 38423.0 ms | 33999.6 ms | 4423.4 ms | 11496.2 ms |
| Dustin_humanize | LLGoNoLTO | 37072.6 ms | 33446.0 ms | 3626.6 ms | 9979.6 ms |
| Uber_zap | Go | 35959.3 ms | 31767.4 ms | 4191.9 ms | 11149.6 ms |
| K8s_workqueue | Go | 34150.5 ms | 30290.2 ms | 3860.2 ms | 10295.0 ms |
| Gorm_schema | Go | 23435.8 ms | 20949.6 ms | 2486.2 ms | 7039.9 ms |
| Toml | Go | 21435.5 ms | 18935.4 ms | 2500.1 ms | 6467.5 ms |
| Dustin_humanize | Go | 18105.5 ms | 16088.9 ms | 2016.7 ms | 5392.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1538581.2 ms | 1127079.9 ms | 8 |
| LLGoNoLTO | 877650.1 ms | 236022.2 ms | 8 |
| Go | 385600.8 ms | 110547.1 ms | 9 |

Dependency download details are in `download-timings.log`.
