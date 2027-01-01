## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 423475.8 ms | 409561.0 ms | 13914.9 ms | 249664.3 ms |
| Etcdctl | LLGoNoLTO | 421808.7 ms | 407953.9 ms | 13854.8 ms | 108813.3 ms |
| XGo | LLGoNoLTO | 330588.4 ms | 319470.5 ms | 11117.8 ms | 84994.0 ms |
| XGo | LLGoFullLTO | 320515.9 ms | 309527.0 ms | 10988.8 ms | 181042.6 ms |
| K8s_workqueue | LLGoNoLTO | 232029.3 ms | 223806.5 ms | 8222.8 ms | 59348.0 ms |
| K8s_workqueue | LLGoFullLTO | 231503.1 ms | 223267.8 ms | 8235.3 ms | 131514.4 ms |
| Aws_restjson | LLGoNoLTO | 225561.5 ms | 216740.8 ms | 8820.7 ms | 57914.5 ms |
| Uber_zap | LLGoNoLTO | 218803.9 ms | 210729.8 ms | 8074.1 ms | 56041.6 ms |
| Aws_restjson | LLGoFullLTO | 218395.4 ms | 209912.4 ms | 8483.1 ms | 120535.0 ms |
| Uber_zap | LLGoFullLTO | 214398.9 ms | 206460.6 ms | 7938.3 ms | 118970.4 ms |
| IXGo | Go | 169255.2 ms | 143744.1 ms | 25511.1 ms | 45286.9 ms |
| Gorm_schema | LLGoNoLTO | 159044.9 ms | 153017.2 ms | 6027.7 ms | 40784.3 ms |
| Gorm_schema | LLGoFullLTO | 155637.0 ms | 149857.3 ms | 5779.7 ms | 89343.8 ms |
| Toml | LLGoNoLTO | 115053.3 ms | 110204.2 ms | 4849.1 ms | 29642.9 ms |
| Toml | LLGoFullLTO | 109958.8 ms | 105104.6 ms | 4854.2 ms | 59862.6 ms |
| Etcdctl | Go | 84563.7 ms | 72639.9 ms | 11923.8 ms | 23959.2 ms |
| Dustin_humanize | LLGoNoLTO | 78283.1 ms | 74453.6 ms | 3829.4 ms | 20227.5 ms |
| XGo | Go | 77101.7 ms | 66574.7 ms | 10527.0 ms | 22011.5 ms |
| Dustin_humanize | LLGoFullLTO | 73746.1 ms | 69925.7 ms | 3820.4 ms | 38055.4 ms |
| Aws_restjson | Go | 58954.5 ms | 50618.3 ms | 8336.2 ms | 17779.3 ms |
| Uber_zap | Go | 53850.6 ms | 46344.7 ms | 7505.9 ms | 16700.3 ms |
| K8s_workqueue | Go | 53483.0 ms | 45782.8 ms | 7700.1 ms | 16367.3 ms |
| Gorm_schema | Go | 36349.8 ms | 31399.4 ms | 4950.3 ms | 11032.8 ms |
| Toml | Go | 33819.4 ms | 28893.3 ms | 4926.1 ms | 10321.0 ms |
| Dustin_humanize | Go | 27686.8 ms | 23823.7 ms | 3863.1 ms | 8193.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1781173.0 ms | 457766.2 ms | 8 |
| LLGoFullLTO | 1747631.1 ms | 988988.5 ms | 8 |
| Go | 595064.7 ms | 171651.5 ms | 9 |

Dependency download details are in `download-timings.log`.
