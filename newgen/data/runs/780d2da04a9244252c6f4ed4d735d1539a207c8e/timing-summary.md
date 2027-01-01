## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 370633.0 ms | 358169.6 ms | 12463.4 ms | 218430.6 ms |
| Etcdctl | LLGoNoLTO | 348229.4 ms | 336149.9 ms | 12079.5 ms | 89888.4 ms |
| XGo | LLGoFullLTO | 281274.6 ms | 271237.0 ms | 10037.6 ms | 157007.2 ms |
| XGo | LLGoNoLTO | 280567.8 ms | 270873.8 ms | 9693.9 ms | 72414.8 ms |
| K8s_workqueue | LLGoFullLTO | 207415.9 ms | 199784.3 ms | 7631.7 ms | 118797.4 ms |
| K8s_workqueue | LLGoNoLTO | 200419.5 ms | 193108.3 ms | 7311.1 ms | 51340.3 ms |
| Uber_zap | LLGoNoLTO | 185750.4 ms | 178747.8 ms | 7002.6 ms | 47620.0 ms |
| Uber_zap | LLGoFullLTO | 182584.6 ms | 175687.2 ms | 6897.4 ms | 100337.5 ms |
| Aws_restjson | LLGoNoLTO | 182278.0 ms | 174775.5 ms | 7502.5 ms | 47027.1 ms |
| Aws_restjson | LLGoFullLTO | 178382.5 ms | 170970.4 ms | 7412.1 ms | 97025.2 ms |
| Gorm_schema | LLGoNoLTO | 134644.0 ms | 129497.5 ms | 5146.5 ms | 34629.5 ms |
| Gorm_schema | LLGoFullLTO | 130874.2 ms | 125918.0 ms | 4956.2 ms | 74554.9 ms |
| IXGo | Go | 130513.2 ms | 108766.7 ms | 21746.4 ms | 35083.8 ms |
| Toml | LLGoNoLTO | 97240.7 ms | 93072.7 ms | 4168.0 ms | 25390.6 ms |
| Toml | LLGoFullLTO | 94213.7 ms | 90026.8 ms | 4186.8 ms | 50946.6 ms |
| Dustin_humanize | LLGoNoLTO | 65037.5 ms | 61769.4 ms | 3268.0 ms | 16806.6 ms |
| Etcdctl | Go | 64558.8 ms | 54401.9 ms | 10156.9 ms | 18409.6 ms |
| Dustin_humanize | LLGoFullLTO | 62441.6 ms | 59116.1 ms | 3325.5 ms | 32041.9 ms |
| XGo | Go | 59392.1 ms | 50145.0 ms | 9247.1 ms | 17089.3 ms |
| Aws_restjson | Go | 45499.6 ms | 38194.5 ms | 7305.0 ms | 13902.1 ms |
| K8s_workqueue | Go | 41198.6 ms | 34610.9 ms | 6587.7 ms | 12726.2 ms |
| Uber_zap | Go | 40978.5 ms | 34485.4 ms | 6493.1 ms | 12977.6 ms |
| Gorm_schema | Go | 27618.8 ms | 23284.1 ms | 4334.7 ms | 8475.7 ms |
| Toml | Go | 25619.2 ms | 21424.9 ms | 4194.3 ms | 7866.8 ms |
| Dustin_humanize | Go | 21053.1 ms | 17762.7 ms | 3290.4 ms | 6364.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1507820.1 ms | 849141.2 ms | 8 |
| LLGoNoLTO | 1494167.3 ms | 385117.3 ms | 8 |
| Go | 456431.8 ms | 132895.8 ms | 9 |

Dependency download details are in `download-timings.log`.
