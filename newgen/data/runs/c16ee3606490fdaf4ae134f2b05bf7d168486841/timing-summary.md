## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 480612.8 ms | 457877.9 ms | 22734.9 ms | 366372.4 ms |
| XGo | LLGoFullLTO | 379367.8 ms | 360486.0 ms | 18881.8 ms | 287666.5 ms |
| Aws_restjson | LLGoFullLTO | 351712.6 ms | 339734.6 ms | 11978.0 ms | 276367.6 ms |
| K8s_workqueue | LLGoFullLTO | 274512.0 ms | 260591.3 ms | 13920.7 ms | 209875.2 ms |
| Etcdctl | LLGoNoLTO | 272200.8 ms | 248064.5 ms | 24136.3 ms | 72341.6 ms |
| Uber_zap | LLGoFullLTO | 230931.0 ms | 219092.7 ms | 11838.3 ms | 173773.6 ms |
| XGo | LLGoNoLTO | 215941.6 ms | 195361.0 ms | 20580.6 ms | 57662.1 ms |
| Gorm_schema | LLGoFullLTO | 188046.1 ms | 178314.7 ms | 9731.4 ms | 142349.6 ms |
| Aws_restjson | LLGoNoLTO | 173953.2 ms | 160921.7 ms | 13031.5 ms | 48078.7 ms |
| K8s_workqueue | LLGoNoLTO | 160004.6 ms | 145112.4 ms | 14892.2 ms | 42322.9 ms |
| Uber_zap | LLGoNoLTO | 134275.5 ms | 121472.0 ms | 12803.5 ms | 36261.5 ms |
| IXGo | Go | 127717.4 ms | 105447.1 ms | 22270.3 ms | 34411.0 ms |
| Toml | LLGoFullLTO | 118120.7 ms | 111311.2 ms | 6809.5 ms | 87676.4 ms |
| Gorm_schema | LLGoNoLTO | 108174.6 ms | 97427.1 ms | 10747.5 ms | 29377.9 ms |
| Toml | LLGoNoLTO | 73479.4 ms | 66235.3 ms | 7244.1 ms | 19470.0 ms |
| Dustin_humanize | LLGoFullLTO | 73123.1 ms | 68245.0 ms | 4878.1 ms | 51559.9 ms |
| Etcdctl | Go | 64323.1 ms | 54099.1 ms | 10224.1 ms | 18319.4 ms |
| XGo | Go | 58913.8 ms | 49791.5 ms | 9122.3 ms | 17072.6 ms |
| Dustin_humanize | LLGoNoLTO | 48060.5 ms | 42693.4 ms | 5367.1 ms | 12937.7 ms |
| Aws_restjson | Go | 45782.0 ms | 38351.6 ms | 7430.4 ms | 14005.6 ms |
| Uber_zap | Go | 41064.6 ms | 34498.9 ms | 6565.7 ms | 12870.8 ms |
| K8s_workqueue | Go | 40710.4 ms | 34005.6 ms | 6704.8 ms | 12528.8 ms |
| Gorm_schema | Go | 27666.5 ms | 23251.9 ms | 4414.6 ms | 8449.2 ms |
| Toml | Go | 26040.8 ms | 21723.9 ms | 4316.9 ms | 8021.7 ms |
| Dustin_humanize | Go | 21201.7 ms | 17848.7 ms | 3353.0 ms | 6397.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2096426.1 ms | 1595641.3 ms | 8 |
| LLGoNoLTO | 1186090.2 ms | 318452.4 ms | 8 |
| Go | 453420.2 ms | 132077.0 ms | 9 |

Dependency download details are in `download-timings.log`.
