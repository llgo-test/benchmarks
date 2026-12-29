## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 420135.9 ms | 403805.7 ms | 16330.2 ms | 239317.0 ms |
| Etcdctl | LLGoNoLTO | 404425.0 ms | 388313.5 ms | 16111.5 ms | 104700.5 ms |
| XGo | LLGoNoLTO | 330931.5 ms | 316992.9 ms | 13938.6 ms | 85795.9 ms |
| XGo | LLGoFullLTO | 323426.7 ms | 310176.4 ms | 13250.3 ms | 178374.7 ms |
| K8s_workqueue | LLGoNoLTO | 238989.7 ms | 229460.1 ms | 9529.6 ms | 61582.5 ms |
| K8s_workqueue | LLGoFullLTO | 236786.7 ms | 227813.1 ms | 8973.6 ms | 132979.9 ms |
| Aws_restjson | LLGoFullLTO | 206234.1 ms | 197242.3 ms | 8991.8 ms | 110300.2 ms |
| Uber_zap | LLGoNoLTO | 201971.8 ms | 193439.9 ms | 8531.9 ms | 52482.8 ms |
| Aws_restjson | LLGoNoLTO | 201758.0 ms | 193448.5 ms | 8309.4 ms | 52423.0 ms |
| Uber_zap | LLGoFullLTO | 200168.8 ms | 191601.3 ms | 8567.5 ms | 109290.6 ms |
| Gorm_schema | LLGoNoLTO | 160210.3 ms | 153301.6 ms | 6908.7 ms | 41472.5 ms |
| Gorm_schema | LLGoFullLTO | 155043.4 ms | 148501.0 ms | 6542.4 ms | 86787.2 ms |
| IXGo | Go | 109818.7 ms | 96016.2 ms | 13802.5 ms | 29415.7 ms |
| Toml | LLGoNoLTO | 107703.9 ms | 102885.4 ms | 4818.4 ms | 27841.9 ms |
| Toml | LLGoFullLTO | 105912.0 ms | 100866.5 ms | 5045.6 ms | 56722.3 ms |
| Dustin_humanize | LLGoNoLTO | 70972.2 ms | 67345.2 ms | 3627.1 ms | 18517.5 ms |
| Dustin_humanize | LLGoFullLTO | 67756.7 ms | 64299.7 ms | 3457.0 ms | 34800.6 ms |
| Etcdctl | Go | 54918.3 ms | 48771.2 ms | 6147.1 ms | 15518.3 ms |
| XGo | Go | 49930.0 ms | 44459.8 ms | 5470.2 ms | 14109.0 ms |
| Aws_restjson | Go | 38879.5 ms | 34351.4 ms | 4528.1 ms | 11662.9 ms |
| Uber_zap | Go | 36108.0 ms | 31911.3 ms | 4196.7 ms | 11157.0 ms |
| K8s_workqueue | Go | 35330.0 ms | 31207.2 ms | 4122.7 ms | 10729.2 ms |
| Gorm_schema | Go | 24005.5 ms | 21271.4 ms | 2734.2 ms | 7212.9 ms |
| Toml | Go | 22798.7 ms | 20042.3 ms | 2756.4 ms | 6901.3 ms |
| Dustin_humanize | Go | 18681.5 ms | 16685.7 ms | 1995.8 ms | 5491.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1716962.4 ms | 444816.7 ms | 8 |
| LLGoFullLTO | 1715464.3 ms | 948572.4 ms | 8 |
| Go | 390470.1 ms | 112197.9 ms | 9 |

Dependency download details are in `download-timings.log`.
