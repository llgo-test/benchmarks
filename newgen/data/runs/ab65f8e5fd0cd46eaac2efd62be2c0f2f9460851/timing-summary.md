## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 438458.2 ms | 424412.0 ms | 14046.2 ms | 257478.9 ms |
| Etcdctl | LLGoNoLTO | 431839.6 ms | 417840.9 ms | 13998.7 ms | 111487.6 ms |
| XGo | LLGoNoLTO | 324611.9 ms | 313443.8 ms | 11168.2 ms | 83494.4 ms |
| XGo | LLGoFullLTO | 322641.0 ms | 311360.1 ms | 11280.9 ms | 182657.3 ms |
| K8s_workqueue | LLGoFullLTO | 238919.5 ms | 230477.3 ms | 8442.2 ms | 135926.6 ms |
| K8s_workqueue | LLGoNoLTO | 237024.9 ms | 228766.7 ms | 8258.2 ms | 60652.1 ms |
| Aws_restjson | LLGoNoLTO | 218523.5 ms | 209882.6 ms | 8640.9 ms | 56175.1 ms |
| Aws_restjson | LLGoFullLTO | 215658.2 ms | 207327.2 ms | 8331.1 ms | 119002.6 ms |
| Uber_zap | LLGoNoLTO | 201089.4 ms | 193470.0 ms | 7619.4 ms | 51541.6 ms |
| Uber_zap | LLGoFullLTO | 201063.8 ms | 193365.3 ms | 7698.5 ms | 111117.1 ms |
| IXGo | Go | 166079.3 ms | 141073.5 ms | 25005.8 ms | 44463.7 ms |
| Gorm_schema | LLGoNoLTO | 160566.9 ms | 154726.4 ms | 5840.5 ms | 41238.7 ms |
| Gorm_schema | LLGoFullLTO | 159592.3 ms | 153598.7 ms | 5993.6 ms | 92181.7 ms |
| Toml | LLGoNoLTO | 116684.7 ms | 111747.7 ms | 4937.0 ms | 29948.4 ms |
| Toml | LLGoFullLTO | 112573.2 ms | 107539.1 ms | 5034.2 ms | 62260.4 ms |
| Etcdctl | Go | 82721.6 ms | 71072.5 ms | 11649.1 ms | 23359.5 ms |
| Dustin_humanize | LLGoNoLTO | 80198.8 ms | 76160.5 ms | 4038.3 ms | 20669.4 ms |
| Dustin_humanize | LLGoFullLTO | 75525.1 ms | 71739.6 ms | 3785.5 ms | 39666.4 ms |
| XGo | Go | 75415.5 ms | 64937.6 ms | 10477.9 ms | 21340.4 ms |
| Aws_restjson | Go | 58042.6 ms | 49688.5 ms | 8354.1 ms | 17417.4 ms |
| Uber_zap | Go | 52807.8 ms | 45400.2 ms | 7407.5 ms | 16270.8 ms |
| K8s_workqueue | Go | 52613.8 ms | 44995.1 ms | 7618.7 ms | 16025.0 ms |
| Gorm_schema | Go | 35902.2 ms | 30862.9 ms | 5039.3 ms | 10976.1 ms |
| Toml | Go | 32987.0 ms | 28164.0 ms | 4823.0 ms | 10034.3 ms |
| Dustin_humanize | Go | 27017.1 ms | 23186.3 ms | 3830.8 ms | 8025.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1770539.7 ms | 455207.3 ms | 8 |
| LLGoFullLTO | 1764431.3 ms | 1000291.0 ms | 8 |
| Go | 583586.8 ms | 167912.1 ms | 9 |

Dependency download details are in `download-timings.log`.
