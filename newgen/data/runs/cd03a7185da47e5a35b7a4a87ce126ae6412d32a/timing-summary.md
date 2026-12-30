## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 477281.7 ms | 462627.6 ms | 14654.0 ms | 276455.5 ms |
| Etcdctl | LLGoNoLTO | 471446.6 ms | 457162.6 ms | 14284.0 ms | 122206.7 ms |
| XGo | LLGoNoLTO | 383083.2 ms | 371453.3 ms | 11629.8 ms | 99027.8 ms |
| XGo | LLGoFullLTO | 376456.5 ms | 364284.1 ms | 12172.3 ms | 207069.9 ms |
| K8s_workqueue | LLGoNoLTO | 275666.0 ms | 266790.8 ms | 8875.2 ms | 71262.2 ms |
| K8s_workqueue | LLGoFullLTO | 274580.8 ms | 265945.9 ms | 8634.9 ms | 154654.6 ms |
| Aws_restjson | LLGoNoLTO | 252063.4 ms | 243221.4 ms | 8842.0 ms | 65364.1 ms |
| Uber_zap | LLGoNoLTO | 250520.0 ms | 242279.7 ms | 8240.3 ms | 64989.5 ms |
| Aws_restjson | LLGoFullLTO | 245679.3 ms | 236702.2 ms | 8977.1 ms | 131850.4 ms |
| Uber_zap | LLGoFullLTO | 243602.6 ms | 235092.7 ms | 8509.9 ms | 132266.3 ms |
| Gorm_schema | LLGoNoLTO | 178583.5 ms | 172662.1 ms | 5921.3 ms | 46323.2 ms |
| IXGo | Go | 176413.1 ms | 149656.3 ms | 26756.8 ms | 47328.1 ms |
| Gorm_schema | LLGoFullLTO | 175949.7 ms | 169621.0 ms | 6328.7 ms | 99005.3 ms |
| Toml | LLGoNoLTO | 133398.6 ms | 128422.5 ms | 4976.1 ms | 34775.9 ms |
| Toml | LLGoFullLTO | 126896.7 ms | 122014.6 ms | 4882.1 ms | 68014.5 ms |
| Dustin_humanize | LLGoNoLTO | 91972.7 ms | 87944.6 ms | 4028.1 ms | 24137.2 ms |
| Etcdctl | Go | 86748.4 ms | 74484.1 ms | 12264.3 ms | 24567.6 ms |
| Dustin_humanize | LLGoFullLTO | 86150.3 ms | 82251.3 ms | 3898.9 ms | 44127.7 ms |
| XGo | Go | 78889.9 ms | 67965.5 ms | 10924.4 ms | 22481.9 ms |
| Aws_restjson | Go | 61327.8 ms | 52504.0 ms | 8823.8 ms | 18598.1 ms |
| Uber_zap | Go | 55374.0 ms | 47356.7 ms | 8017.3 ms | 17286.3 ms |
| K8s_workqueue | Go | 54771.3 ms | 46765.1 ms | 8006.2 ms | 16810.4 ms |
| Gorm_schema | Go | 38401.9 ms | 33068.6 ms | 5333.3 ms | 11659.1 ms |
| Toml | Go | 35755.7 ms | 30412.9 ms | 5342.8 ms | 10867.6 ms |
| Dustin_humanize | Go | 28803.8 ms | 24764.3 ms | 4039.5 ms | 8575.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2036734.0 ms | 528086.5 ms | 8 |
| LLGoFullLTO | 2006597.5 ms | 1113444.2 ms | 8 |
| Go | 616485.8 ms | 178174.1 ms | 9 |

Dependency download details are in `download-timings.log`.
