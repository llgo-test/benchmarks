## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 364319.1 ms | 352197.9 ms | 12121.2 ms | 214352.0 ms |
| Etcdctl | LLGoNoLTO | 357616.8 ms | 345746.1 ms | 11870.8 ms | 92336.3 ms |
| XGo | LLGoFullLTO | 287909.9 ms | 277919.0 ms | 9990.9 ms | 160451.3 ms |
| XGo | LLGoNoLTO | 279637.1 ms | 269787.1 ms | 9850.0 ms | 72296.6 ms |
| K8s_workqueue | LLGoFullLTO | 212293.2 ms | 204827.0 ms | 7466.2 ms | 121361.0 ms |
| K8s_workqueue | LLGoNoLTO | 201761.3 ms | 194586.7 ms | 7174.6 ms | 51780.4 ms |
| Uber_zap | LLGoFullLTO | 195191.5 ms | 187935.8 ms | 7255.7 ms | 107922.8 ms |
| Uber_zap | LLGoNoLTO | 182702.9 ms | 175680.2 ms | 7022.7 ms | 46816.0 ms |
| Aws_restjson | LLGoNoLTO | 182324.0 ms | 174648.3 ms | 7675.6 ms | 47020.8 ms |
| Aws_restjson | LLGoFullLTO | 178137.6 ms | 170829.1 ms | 7308.5 ms | 96627.0 ms |
| IXGo | Go | 137551.0 ms | 115084.0 ms | 22467.0 ms | 37199.1 ms |
| Gorm_schema | LLGoNoLTO | 133191.1 ms | 127985.6 ms | 5205.5 ms | 34231.9 ms |
| Gorm_schema | LLGoFullLTO | 129315.9 ms | 124199.1 ms | 5116.8 ms | 72988.5 ms |
| Toml | LLGoNoLTO | 99511.3 ms | 95249.8 ms | 4261.5 ms | 25743.2 ms |
| Toml | LLGoFullLTO | 91901.3 ms | 87928.1 ms | 3973.1 ms | 49734.1 ms |
| Dustin_humanize | LLGoNoLTO | 66071.8 ms | 62768.5 ms | 3303.3 ms | 17050.7 ms |
| Etcdctl | Go | 65887.7 ms | 55715.4 ms | 10172.3 ms | 18888.3 ms |
| Dustin_humanize | LLGoFullLTO | 64685.9 ms | 61334.4 ms | 3351.4 ms | 33051.9 ms |
| XGo | Go | 59739.2 ms | 50514.5 ms | 9224.7 ms | 17198.8 ms |
| Aws_restjson | Go | 48363.8 ms | 40754.3 ms | 7609.5 ms | 14835.6 ms |
| Uber_zap | Go | 42787.3 ms | 36035.7 ms | 6751.6 ms | 13590.3 ms |
| K8s_workqueue | Go | 42291.4 ms | 35558.9 ms | 6732.5 ms | 13193.6 ms |
| Gorm_schema | Go | 29557.4 ms | 25080.8 ms | 4476.7 ms | 9112.3 ms |
| Toml | Go | 26984.2 ms | 22568.8 ms | 4415.4 ms | 8323.4 ms |
| Dustin_humanize | Go | 21321.4 ms | 18090.1 ms | 3231.2 ms | 6384.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1523754.4 ms | 856488.7 ms | 8 |
| LLGoNoLTO | 1502816.2 ms | 387275.9 ms | 8 |
| Go | 474483.4 ms | 138726.4 ms | 9 |

Dependency download details are in `download-timings.log`.
