## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 330832.7 ms | 322907.5 ms | 7925.3 ms | 209229.9 ms |
| Etcdctl | LLGoNoLTO | 300983.6 ms | 292801.5 ms | 8182.1 ms | 77647.3 ms |
| XGo | LLGoFullLTO | 238517.9 ms | 232210.0 ms | 6308.0 ms | 142988.8 ms |
| XGo | LLGoNoLTO | 222750.4 ms | 216391.2 ms | 6359.1 ms | 57174.5 ms |
| K8s_workqueue | LLGoFullLTO | 175203.9 ms | 170454.3 ms | 4749.6 ms | 105799.7 ms |
| K8s_workqueue | LLGoNoLTO | 162785.6 ms | 157960.4 ms | 4825.2 ms | 41629.6 ms |
| Aws_restjson | LLGoFullLTO | 155441.0 ms | 150730.2 ms | 4710.8 ms | 90946.2 ms |
| Aws_restjson | LLGoNoLTO | 148447.9 ms | 143745.1 ms | 4702.8 ms | 38116.0 ms |
| Uber_zap | LLGoFullLTO | 145949.8 ms | 141662.1 ms | 4287.6 ms | 85584.2 ms |
| Uber_zap | LLGoNoLTO | 136599.2 ms | 132270.4 ms | 4328.8 ms | 35059.0 ms |
| Gorm_schema | LLGoFullLTO | 116687.1 ms | 113331.0 ms | 3356.1 ms | 71843.7 ms |
| Gorm_schema | LLGoNoLTO | 109991.7 ms | 106611.4 ms | 3380.3 ms | 28191.1 ms |
| IXGo | Go | 106839.4 ms | 94048.9 ms | 12790.5 ms | 28533.7 ms |
| Toml | LLGoFullLTO | 81153.9 ms | 78321.6 ms | 2832.3 ms | 47224.7 ms |
| Toml | LLGoNoLTO | 80148.5 ms | 77394.8 ms | 2753.7 ms | 20617.0 ms |
| Dustin_humanize | LLGoNoLTO | 54806.5 ms | 52511.7 ms | 2294.9 ms | 14200.2 ms |
| Etcdctl | Go | 54203.6 ms | 48328.4 ms | 5875.2 ms | 15534.1 ms |
| Dustin_humanize | LLGoFullLTO | 53317.7 ms | 51219.1 ms | 2098.7 ms | 29675.6 ms |
| XGo | Go | 48832.1 ms | 43638.2 ms | 5193.9 ms | 13861.8 ms |
| Aws_restjson | Go | 37631.9 ms | 33464.6 ms | 4167.3 ms | 11205.0 ms |
| Uber_zap | Go | 34351.3 ms | 30645.8 ms | 3705.5 ms | 10563.7 ms |
| K8s_workqueue | Go | 34008.1 ms | 30150.5 ms | 3857.6 ms | 10308.9 ms |
| Gorm_schema | Go | 23434.4 ms | 20832.7 ms | 2601.8 ms | 7082.2 ms |
| Toml | Go | 21492.1 ms | 19039.7 ms | 2452.4 ms | 6447.0 ms |
| Dustin_humanize | Go | 18289.3 ms | 16271.3 ms | 2018.0 ms | 5381.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1297104.1 ms | 783292.8 ms | 8 |
| LLGoNoLTO | 1216513.4 ms | 312634.8 ms | 8 |
| Go | 379082.2 ms | 108917.9 ms | 9 |

Dependency download details are in `download-timings.log`.
