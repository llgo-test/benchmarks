## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 504406.3 ms | 485580.7 ms | 18825.6 ms | 130966.7 ms |
| Etcdctl | LLGoFullLTO | 487370.7 ms | 467646.5 ms | 19724.3 ms | 271411.8 ms |
| XGo | LLGoNoLTO | 368951.5 ms | 354110.9 ms | 14840.6 ms | 99484.8 ms |
| XGo | LLGoFullLTO | 363695.3 ms | 347535.3 ms | 16160.0 ms | 200067.5 ms |
| K8s_workqueue | LLGoNoLTO | 296510.4 ms | 284473.2 ms | 12037.2 ms | 76740.3 ms |
| K8s_workqueue | LLGoFullLTO | 288919.1 ms | 277026.3 ms | 11892.8 ms | 159706.3 ms |
| Aws_restjson | LLGoNoLTO | 253781.0 ms | 242214.9 ms | 11566.1 ms | 66075.9 ms |
| Uber_zap | LLGoNoLTO | 251715.2 ms | 240549.1 ms | 11166.1 ms | 65656.9 ms |
| Uber_zap | LLGoFullLTO | 242658.5 ms | 231749.9 ms | 10908.6 ms | 130920.1 ms |
| Aws_restjson | LLGoFullLTO | 242188.2 ms | 230537.1 ms | 11651.0 ms | 128305.4 ms |
| Gorm_schema | LLGoNoLTO | 197506.6 ms | 189407.5 ms | 8099.1 ms | 51356.6 ms |
| Gorm_schema | LLGoFullLTO | 186648.9 ms | 178712.9 ms | 7935.9 ms | 102933.6 ms |
| IXGo | Go | 168937.8 ms | 143265.1 ms | 25672.7 ms | 45222.9 ms |
| Toml | LLGoNoLTO | 135562.4 ms | 129091.1 ms | 6471.3 ms | 35273.4 ms |
| Toml | LLGoFullLTO | 126325.9 ms | 120029.6 ms | 6296.3 ms | 66999.0 ms |
| Dustin_humanize | LLGoNoLTO | 91664.6 ms | 86933.0 ms | 4731.6 ms | 24044.3 ms |
| Dustin_humanize | LLGoFullLTO | 84926.5 ms | 80267.9 ms | 4658.6 ms | 43128.8 ms |
| Etcdctl | Go | 84608.3 ms | 72708.1 ms | 11900.3 ms | 23931.9 ms |
| XGo | Go | 76533.2 ms | 65929.3 ms | 10603.9 ms | 21766.4 ms |
| Aws_restjson | Go | 59662.1 ms | 51092.8 ms | 8569.4 ms | 18009.8 ms |
| K8s_workqueue | Go | 53654.9 ms | 45936.3 ms | 7718.6 ms | 16406.7 ms |
| Uber_zap | Go | 53527.6 ms | 45895.5 ms | 7632.1 ms | 16652.0 ms |
| Gorm_schema | Go | 35952.6 ms | 31011.2 ms | 4941.4 ms | 10930.7 ms |
| Toml | Go | 33996.7 ms | 29014.7 ms | 4982.0 ms | 10354.7 ms |
| Dustin_humanize | Go | 27653.4 ms | 23755.6 ms | 3897.8 ms | 8226.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2100098.0 ms | 549598.9 ms | 8 |
| LLGoFullLTO | 2022733.1 ms | 1103472.5 ms | 8 |
| Go | 594526.7 ms | 171501.9 ms | 9 |

Dependency download details are in `download-timings.log`.
