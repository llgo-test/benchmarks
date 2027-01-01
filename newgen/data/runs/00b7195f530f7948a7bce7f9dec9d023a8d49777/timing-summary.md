## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 284459.6 ms | 274650.3 ms | 9809.3 ms | 170319.8 ms |
| Etcdctl | LLGoNoLTO | 273200.1 ms | 263268.8 ms | 9931.2 ms | 70466.3 ms |
| XGo | LLGoFullLTO | 219210.8 ms | 210966.9 ms | 8243.9 ms | 123769.3 ms |
| XGo | LLGoNoLTO | 217098.8 ms | 209076.9 ms | 8022.0 ms | 56154.4 ms |
| K8s_workqueue | LLGoFullLTO | 169727.9 ms | 163312.2 ms | 6415.7 ms | 99457.5 ms |
| Aws_restjson | LLGoNoLTO | 158059.8 ms | 151329.2 ms | 6730.6 ms | 40738.9 ms |
| Uber_zap | LLGoNoLTO | 157363.3 ms | 151160.6 ms | 6202.8 ms | 40348.8 ms |
| K8s_workqueue | LLGoNoLTO | 153893.8 ms | 147948.4 ms | 5945.4 ms | 39593.1 ms |
| Uber_zap | LLGoFullLTO | 145915.1 ms | 140180.1 ms | 5735.1 ms | 81868.2 ms |
| Aws_restjson | LLGoFullLTO | 145497.3 ms | 139397.2 ms | 6100.1 ms | 80161.7 ms |
| Gorm_schema | LLGoFullLTO | 105199.3 ms | 101054.7 ms | 4144.6 ms | 60853.7 ms |
| IXGo | Go | 102753.2 ms | 85867.9 ms | 16885.3 ms | 27736.3 ms |
| Gorm_schema | LLGoNoLTO | 101175.5 ms | 96903.7 ms | 4271.9 ms | 25943.5 ms |
| Toml | LLGoNoLTO | 76176.9 ms | 72708.9 ms | 3468.0 ms | 19610.8 ms |
| Toml | LLGoFullLTO | 74715.0 ms | 71253.4 ms | 3461.6 ms | 40540.1 ms |
| Dustin_humanize | LLGoNoLTO | 53322.1 ms | 50533.6 ms | 2788.5 ms | 13783.3 ms |
| Etcdctl | Go | 51290.2 ms | 43334.2 ms | 7956.0 ms | 14672.4 ms |
| Dustin_humanize | LLGoFullLTO | 50278.5 ms | 47483.2 ms | 2795.2 ms | 25805.6 ms |
| XGo | Go | 46858.4 ms | 39955.9 ms | 6902.5 ms | 13454.8 ms |
| Aws_restjson | Go | 35758.9 ms | 30006.3 ms | 5752.6 ms | 10835.6 ms |
| K8s_workqueue | Go | 32630.3 ms | 27334.3 ms | 5296.0 ms | 9955.1 ms |
| Uber_zap | Go | 32315.0 ms | 27250.8 ms | 5064.2 ms | 10065.5 ms |
| Gorm_schema | Go | 21632.1 ms | 18414.4 ms | 3217.7 ms | 6665.3 ms |
| Toml | Go | 20490.3 ms | 17199.5 ms | 3290.7 ms | 6309.9 ms |
| Dustin_humanize | Go | 16740.2 ms | 14207.9 ms | 2532.2 ms | 5007.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1195003.5 ms | 682775.9 ms | 8 |
| LLGoNoLTO | 1190290.4 ms | 306639.0 ms | 8 |
| Go | 360468.6 ms | 104702.6 ms | 9 |

Dependency download details are in `download-timings.log`.
