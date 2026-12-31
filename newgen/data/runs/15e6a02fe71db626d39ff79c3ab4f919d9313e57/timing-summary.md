## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 443552.6 ms | 432719.6 ms | 10833.0 ms | 266058.0 ms |
| Etcdctl | LLGoNoLTO | 431437.0 ms | 420189.9 ms | 11247.1 ms | 111728.5 ms |
| XGo | LLGoFullLTO | 346649.7 ms | 337473.5 ms | 9176.2 ms | 196640.2 ms |
| XGo | LLGoNoLTO | 346547.0 ms | 337432.6 ms | 9114.5 ms | 89421.3 ms |
| K8s_workqueue | LLGoFullLTO | 257012.7 ms | 250241.9 ms | 6770.8 ms | 149546.7 ms |
| K8s_workqueue | LLGoNoLTO | 247878.0 ms | 241410.9 ms | 6467.1 ms | 64043.3 ms |
| Uber_zap | LLGoFullLTO | 228196.8 ms | 221709.0 ms | 6487.8 ms | 128164.1 ms |
| Aws_restjson | LLGoNoLTO | 226518.7 ms | 219806.8 ms | 6711.9 ms | 58552.1 ms |
| Uber_zap | LLGoNoLTO | 225039.5 ms | 219053.8 ms | 5985.7 ms | 58321.3 ms |
| Aws_restjson | LLGoFullLTO | 224710.0 ms | 218078.4 ms | 6631.6 ms | 124137.2 ms |
| Gorm_schema | LLGoFullLTO | 164002.6 ms | 159181.2 ms | 4821.4 ms | 95286.8 ms |
| Gorm_schema | LLGoNoLTO | 161588.7 ms | 157094.6 ms | 4494.0 ms | 41921.5 ms |
| IXGo | Go | 155639.9 ms | 136074.8 ms | 19565.0 ms | 41712.1 ms |
| Toml | LLGoNoLTO | 120252.6 ms | 116406.8 ms | 3845.8 ms | 31315.5 ms |
| Toml | LLGoFullLTO | 115899.8 ms | 112081.4 ms | 3818.4 ms | 64050.5 ms |
| Dustin_humanize | LLGoNoLTO | 81289.1 ms | 78229.3 ms | 3059.7 ms | 21390.7 ms |
| Etcdctl | Go | 79138.2 ms | 70008.9 ms | 9129.4 ms | 22422.6 ms |
| Dustin_humanize | LLGoFullLTO | 77170.7 ms | 74216.4 ms | 2954.4 ms | 40525.6 ms |
| XGo | Go | 71201.2 ms | 63191.5 ms | 8009.7 ms | 20175.7 ms |
| Aws_restjson | Go | 54892.6 ms | 48335.6 ms | 6557.0 ms | 16371.5 ms |
| Uber_zap | Go | 50643.4 ms | 44837.7 ms | 5805.7 ms | 15551.6 ms |
| K8s_workqueue | Go | 49982.0 ms | 44067.8 ms | 5914.2 ms | 15107.8 ms |
| Gorm_schema | Go | 34086.9 ms | 30286.0 ms | 3800.8 ms | 10149.3 ms |
| Toml | Go | 31739.9 ms | 28086.9 ms | 3653.1 ms | 9590.1 ms |
| Dustin_humanize | Go | 25832.1 ms | 22919.2 ms | 2912.9 ms | 7640.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1857195.0 ms | 1064409.0 ms | 8 |
| LLGoNoLTO | 1840550.5 ms | 476694.2 ms | 8 |
| Go | 553156.2 ms | 158721.5 ms | 9 |

Dependency download details are in `download-timings.log`.
