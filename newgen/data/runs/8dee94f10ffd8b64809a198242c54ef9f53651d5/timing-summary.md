## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 331189.8 ms | 322923.7 ms | 8266.1 ms | 203489.7 ms |
| Etcdctl | LLGoNoLTO | 305098.3 ms | 297029.4 ms | 8068.9 ms | 78960.5 ms |
| XGo | LLGoFullLTO | 251345.4 ms | 244865.5 ms | 6479.9 ms | 146607.2 ms |
| XGo | LLGoNoLTO | 241831.7 ms | 235454.1 ms | 6377.6 ms | 62331.6 ms |
| K8s_workqueue | LLGoFullLTO | 189826.7 ms | 184846.6 ms | 4980.1 ms | 113283.2 ms |
| K8s_workqueue | LLGoNoLTO | 173776.2 ms | 169009.1 ms | 4767.1 ms | 44835.1 ms |
| Uber_zap | LLGoFullLTO | 164236.1 ms | 159541.5 ms | 4694.6 ms | 94394.8 ms |
| Uber_zap | LLGoNoLTO | 158430.0 ms | 153993.7 ms | 4436.3 ms | 41105.5 ms |
| Aws_restjson | LLGoFullLTO | 158068.2 ms | 153454.7 ms | 4613.5 ms | 89405.0 ms |
| Aws_restjson | LLGoNoLTO | 156829.3 ms | 152271.8 ms | 4557.5 ms | 40763.0 ms |
| Gorm_schema | LLGoFullLTO | 122596.5 ms | 118923.0 ms | 3673.5 ms | 72820.7 ms |
| Gorm_schema | LLGoNoLTO | 117898.1 ms | 114269.6 ms | 3628.6 ms | 30579.8 ms |
| IXGo | Go | 109435.9 ms | 96051.6 ms | 13384.3 ms | 29236.6 ms |
| Toml | LLGoNoLTO | 86307.8 ms | 83349.5 ms | 2958.2 ms | 22424.8 ms |
| Toml | LLGoFullLTO | 80667.5 ms | 78162.1 ms | 2505.4 ms | 45296.2 ms |
| Dustin_humanize | LLGoNoLTO | 59021.3 ms | 56753.2 ms | 2268.1 ms | 15498.7 ms |
| Etcdctl | Go | 56435.1 ms | 49872.6 ms | 6562.5 ms | 16057.4 ms |
| Dustin_humanize | LLGoFullLTO | 56368.0 ms | 54190.4 ms | 2177.6 ms | 30295.2 ms |
| XGo | Go | 50786.0 ms | 45109.2 ms | 5676.8 ms | 14339.7 ms |
| Aws_restjson | Go | 39036.3 ms | 34518.0 ms | 4518.4 ms | 11591.6 ms |
| K8s_workqueue | Go | 35829.9 ms | 31749.8 ms | 4080.0 ms | 10885.9 ms |
| Uber_zap | Go | 34662.0 ms | 30799.7 ms | 3862.2 ms | 10673.9 ms |
| Gorm_schema | Go | 23577.8 ms | 21012.2 ms | 2565.6 ms | 7108.4 ms |
| Toml | Go | 22722.4 ms | 20043.1 ms | 2679.4 ms | 6827.4 ms |
| Dustin_humanize | Go | 17980.1 ms | 16018.9 ms | 1961.2 ms | 5312.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1354298.2 ms | 795592.0 ms | 8 |
| LLGoNoLTO | 1299192.7 ms | 336499.0 ms | 8 |
| Go | 390465.5 ms | 112033.4 ms | 9 |

Dependency download details are in `download-timings.log`.
