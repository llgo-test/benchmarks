## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 346482.2 ms | 334636.8 ms | 11845.4 ms | 201506.3 ms |
| Etcdctl | LLGoNoLTO | 341865.2 ms | 330149.0 ms | 11716.3 ms | 88164.7 ms |
| XGo | LLGoNoLTO | 273145.2 ms | 263578.9 ms | 9566.3 ms | 70474.8 ms |
| XGo | LLGoFullLTO | 268635.3 ms | 258997.4 ms | 9637.9 ms | 149775.3 ms |
| K8s_workqueue | LLGoFullLTO | 199741.1 ms | 192417.5 ms | 7323.6 ms | 113387.1 ms |
| K8s_workqueue | LLGoNoLTO | 195605.0 ms | 188271.1 ms | 7333.9 ms | 50126.2 ms |
| Aws_restjson | LLGoNoLTO | 179993.6 ms | 172532.6 ms | 7461.0 ms | 46359.0 ms |
| Uber_zap | LLGoNoLTO | 179488.3 ms | 172701.1 ms | 6787.2 ms | 46015.1 ms |
| Uber_zap | LLGoFullLTO | 178807.9 ms | 171853.6 ms | 6954.3 ms | 98130.6 ms |
| Aws_restjson | LLGoFullLTO | 175923.5 ms | 168409.3 ms | 7514.3 ms | 95092.1 ms |
| Gorm_schema | LLGoNoLTO | 128621.5 ms | 123668.5 ms | 4953.0 ms | 33058.4 ms |
| IXGo | Go | 128124.8 ms | 106082.5 ms | 22042.3 ms | 34419.3 ms |
| Gorm_schema | LLGoFullLTO | 127685.5 ms | 122572.3 ms | 5113.2 ms | 72499.6 ms |
| Toml | LLGoNoLTO | 95718.8 ms | 91590.5 ms | 4128.3 ms | 24681.8 ms |
| Toml | LLGoFullLTO | 92632.3 ms | 88559.2 ms | 4073.1 ms | 49980.7 ms |
| Dustin_humanize | LLGoNoLTO | 65013.8 ms | 61539.4 ms | 3474.4 ms | 16961.1 ms |
| Etcdctl | Go | 64134.2 ms | 54039.1 ms | 10095.1 ms | 18417.4 ms |
| Dustin_humanize | LLGoFullLTO | 61441.3 ms | 58300.6 ms | 3140.7 ms | 31532.8 ms |
| XGo | Go | 58262.8 ms | 49219.8 ms | 9043.0 ms | 16726.3 ms |
| Aws_restjson | Go | 45035.9 ms | 37757.9 ms | 7278.0 ms | 13645.6 ms |
| Uber_zap | Go | 40970.7 ms | 34378.1 ms | 6592.5 ms | 12808.3 ms |
| K8s_workqueue | Go | 40694.9 ms | 34082.4 ms | 6612.5 ms | 12548.7 ms |
| Gorm_schema | Go | 27520.5 ms | 23248.3 ms | 4272.2 ms | 8371.3 ms |
| Toml | Go | 25569.9 ms | 21313.4 ms | 4256.5 ms | 7879.9 ms |
| Dustin_humanize | Go | 21061.7 ms | 17712.0 ms | 3349.6 ms | 6304.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1459451.6 ms | 375841.0 ms | 8 |
| LLGoFullLTO | 1451349.1 ms | 811904.4 ms | 8 |
| Go | 451375.3 ms | 131120.8 ms | 9 |

Dependency download details are in `download-timings.log`.
