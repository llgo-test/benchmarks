## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 278615.9 ms | 268513.2 ms | 10102.7 ms | 165921.1 ms |
| Etcdctl | LLGoNoLTO | 259606.7 ms | 247727.5 ms | 11879.2 ms | 67494.8 ms |
| XGo | LLGoNoLTO | 195940.8 ms | 186652.5 ms | 9288.3 ms | 50755.7 ms |
| XGo | LLGoFullLTO | 188524.2 ms | 181122.3 ms | 7401.9 ms | 108320.5 ms |
| K8s_workqueue | LLGoFullLTO | 147387.7 ms | 141374.0 ms | 6013.7 ms | 85027.4 ms |
| K8s_workqueue | LLGoNoLTO | 143396.0 ms | 136537.2 ms | 6858.8 ms | 37024.3 ms |
| Aws_restjson | LLGoFullLTO | 137101.8 ms | 130829.4 ms | 6272.4 ms | 76465.4 ms |
| Aws_restjson | LLGoNoLTO | 135611.2 ms | 128461.0 ms | 7150.2 ms | 35135.0 ms |
| Uber_zap | LLGoNoLTO | 122568.4 ms | 116072.6 ms | 6495.8 ms | 31711.0 ms |
| Uber_zap | LLGoFullLTO | 120665.2 ms | 115254.4 ms | 5410.8 ms | 66553.1 ms |
| IXGo | Go | 106746.3 ms | 89480.5 ms | 17265.7 ms | 28913.7 ms |
| Gorm_schema | LLGoFullLTO | 99738.7 ms | 95660.1 ms | 4078.6 ms | 58855.4 ms |
| Gorm_schema | LLGoNoLTO | 94676.8 ms | 89737.6 ms | 4939.2 ms | 24393.8 ms |
| Toml | LLGoNoLTO | 70873.8 ms | 66848.5 ms | 4025.3 ms | 18308.4 ms |
| Toml | LLGoFullLTO | 69338.2 ms | 66013.8 ms | 3324.4 ms | 38402.0 ms |
| Etcdctl | Go | 55127.8 ms | 46824.1 ms | 8303.7 ms | 15748.6 ms |
| Dustin_humanize | LLGoFullLTO | 49831.3 ms | 47015.8 ms | 2815.5 ms | 26310.4 ms |
| Dustin_humanize | LLGoNoLTO | 47464.1 ms | 44342.7 ms | 3121.4 ms | 12333.4 ms |
| XGo | Go | 47417.8 ms | 40485.4 ms | 6932.3 ms | 13612.4 ms |
| Aws_restjson | Go | 37041.4 ms | 31313.8 ms | 5727.6 ms | 11440.9 ms |
| K8s_workqueue | Go | 35100.5 ms | 29600.2 ms | 5500.3 ms | 10915.0 ms |
| Uber_zap | Go | 34858.6 ms | 29752.3 ms | 5106.3 ms | 11028.2 ms |
| Gorm_schema | Go | 22343.5 ms | 18993.2 ms | 3350.3 ms | 6872.7 ms |
| Toml | Go | 20976.2 ms | 17674.2 ms | 3302.0 ms | 6522.7 ms |
| Dustin_humanize | Go | 18223.1 ms | 15613.6 ms | 2609.5 ms | 5498.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1091203.0 ms | 625855.3 ms | 8 |
| LLGoNoLTO | 1070137.8 ms | 277156.5 ms | 8 |
| Go | 377835.2 ms | 110553.3 ms | 9 |

Dependency download details are in `download-timings.log`.
