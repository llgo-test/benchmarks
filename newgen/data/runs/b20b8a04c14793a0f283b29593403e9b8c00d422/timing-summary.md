## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 411610.2 ms | 387964.3 ms | 23645.9 ms | 293666.0 ms |
| XGo | LLGoFullLTO | 302126.4 ms | 284343.0 ms | 17783.4 ms | 214377.9 ms |
| Etcdctl | LLGoNoLTO | 210773.3 ms | 188551.9 ms | 22221.4 ms | 56274.6 ms |
| K8s_workqueue | LLGoFullLTO | 208651.3 ms | 196150.6 ms | 12500.7 ms | 151048.8 ms |
| Aws_restjson | LLGoFullLTO | 198540.0 ms | 187374.8 ms | 11165.2 ms | 141936.8 ms |
| XGo | LLGoNoLTO | 177857.6 ms | 159021.9 ms | 18835.7 ms | 47660.3 ms |
| Uber_zap | LLGoFullLTO | 170563.0 ms | 159449.6 ms | 11113.4 ms | 121318.0 ms |
| K8s_workqueue | LLGoNoLTO | 137156.0 ms | 122751.5 ms | 14404.5 ms | 37001.1 ms |
| Gorm_schema | LLGoFullLTO | 136770.7 ms | 128109.3 ms | 8661.3 ms | 98588.1 ms |
| Aws_restjson | LLGoNoLTO | 127686.2 ms | 115683.4 ms | 12002.8 ms | 36685.7 ms |
| IXGo | Go | 127360.3 ms | 107721.2 ms | 19639.1 ms | 34456.5 ms |
| Uber_zap | LLGoNoLTO | 107495.6 ms | 96095.6 ms | 11400.0 ms | 29040.5 ms |
| Toml | LLGoFullLTO | 92585.6 ms | 86292.1 ms | 6293.5 ms | 64328.5 ms |
| Gorm_schema | LLGoNoLTO | 86714.5 ms | 77509.7 ms | 9204.8 ms | 23230.7 ms |
| Dustin_humanize | LLGoFullLTO | 60494.6 ms | 55875.5 ms | 4619.0 ms | 40876.0 ms |
| Toml | LLGoNoLTO | 58388.2 ms | 51694.0 ms | 6694.3 ms | 15719.4 ms |
| Etcdctl | Go | 57287.2 ms | 48874.4 ms | 8412.7 ms | 16541.8 ms |
| XGo | Go | 53401.6 ms | 45485.2 ms | 7916.4 ms | 15515.4 ms |
| Dustin_humanize | LLGoNoLTO | 41571.6 ms | 36573.6 ms | 4998.0 ms | 11302.3 ms |
| Aws_restjson | Go | 40550.2 ms | 34210.4 ms | 6339.8 ms | 12617.7 ms |
| Uber_zap | Go | 38845.1 ms | 33058.4 ms | 5786.7 ms | 12274.6 ms |
| K8s_workqueue | Go | 34505.3 ms | 29171.7 ms | 5333.6 ms | 10707.1 ms |
| Gorm_schema | Go | 25832.0 ms | 22119.9 ms | 3712.1 ms | 7958.8 ms |
| Toml | Go | 23515.1 ms | 19795.3 ms | 3719.7 ms | 7281.5 ms |
| Dustin_humanize | Go | 19719.8 ms | 16869.0 ms | 2850.8 ms | 6066.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1581341.7 ms | 1126140.2 ms | 8 |
| LLGoNoLTO | 947642.9 ms | 256914.5 ms | 8 |
| Go | 421016.4 ms | 123420.1 ms | 9 |

Dependency download details are in `download-timings.log`.
