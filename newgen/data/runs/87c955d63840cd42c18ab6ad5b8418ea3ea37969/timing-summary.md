## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 472980.4 ms | 455460.0 ms | 17520.4 ms | 269168.7 ms |
| Etcdctl | LLGoNoLTO | 472632.2 ms | 455204.1 ms | 17428.1 ms | 122449.2 ms |
| XGo | LLGoNoLTO | 370402.7 ms | 356785.9 ms | 13616.7 ms | 99846.1 ms |
| XGo | LLGoFullLTO | 363410.9 ms | 349491.9 ms | 13918.9 ms | 199641.9 ms |
| K8s_workqueue | LLGoFullLTO | 273556.3 ms | 263050.9 ms | 10505.5 ms | 151691.7 ms |
| K8s_workqueue | LLGoNoLTO | 272530.6 ms | 262138.5 ms | 10392.1 ms | 70290.9 ms |
| Aws_restjson | LLGoNoLTO | 253617.8 ms | 242383.6 ms | 11234.2 ms | 65628.1 ms |
| Uber_zap | LLGoNoLTO | 250610.4 ms | 240487.8 ms | 10122.5 ms | 64944.4 ms |
| Uber_zap | LLGoFullLTO | 247600.3 ms | 237676.5 ms | 9923.8 ms | 132704.6 ms |
| Aws_restjson | LLGoFullLTO | 242992.0 ms | 232625.1 ms | 10366.9 ms | 128273.1 ms |
| Gorm_schema | LLGoNoLTO | 178283.5 ms | 171426.2 ms | 6857.3 ms | 46156.6 ms |
| Gorm_schema | LLGoFullLTO | 176659.0 ms | 169779.6 ms | 6879.5 ms | 97846.5 ms |
| IXGo | Go | 169794.3 ms | 143770.2 ms | 26024.1 ms | 45969.3 ms |
| Toml | LLGoNoLTO | 134625.3 ms | 128645.0 ms | 5980.3 ms | 34998.0 ms |
| Toml | LLGoFullLTO | 126734.1 ms | 120874.5 ms | 5859.6 ms | 66860.1 ms |
| Dustin_humanize | LLGoNoLTO | 90984.9 ms | 86302.3 ms | 4682.7 ms | 23898.3 ms |
| Etcdctl | Go | 84726.4 ms | 72717.1 ms | 12009.3 ms | 24036.6 ms |
| Dustin_humanize | LLGoFullLTO | 83983.5 ms | 79563.6 ms | 4419.9 ms | 42167.7 ms |
| XGo | Go | 78502.8 ms | 67526.8 ms | 10976.0 ms | 22293.3 ms |
| Aws_restjson | Go | 59293.9 ms | 50792.0 ms | 8501.8 ms | 17826.1 ms |
| K8s_workqueue | Go | 54578.3 ms | 46574.7 ms | 8003.6 ms | 16700.5 ms |
| Uber_zap | Go | 54059.4 ms | 46338.6 ms | 7720.8 ms | 16766.6 ms |
| Gorm_schema | Go | 36239.5 ms | 31207.0 ms | 5032.6 ms | 10985.9 ms |
| Toml | Go | 33873.4 ms | 28925.6 ms | 4947.8 ms | 10317.0 ms |
| Dustin_humanize | Go | 27724.9 ms | 23881.0 ms | 3844.0 ms | 8224.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2023687.4 ms | 528211.6 ms | 8 |
| LLGoFullLTO | 1987916.4 ms | 1088354.4 ms | 8 |
| Go | 598793.1 ms | 173119.5 ms | 9 |

Dependency download details are in `download-timings.log`.
