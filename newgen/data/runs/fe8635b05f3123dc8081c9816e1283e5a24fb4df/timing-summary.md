## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 597046.6 ms | 570016.1 ms | 27030.5 ms | 449068.7 ms |
| Aws_restjson | LLGoFullLTO | 409872.6 ms | 395412.8 ms | 14459.7 ms | 313169.0 ms |
| Etcdctl | LLGoNoLTO | 362127.6 ms | 333433.4 ms | 28694.2 ms | 95648.0 ms |
| K8s_workqueue | LLGoFullLTO | 346206.6 ms | 330138.6 ms | 16068.0 ms | 261209.5 ms |
| Uber_zap | LLGoFullLTO | 284353.0 ms | 269821.0 ms | 14532.0 ms | 211156.2 ms |
| Gorm_schema | LLGoFullLTO | 231350.6 ms | 219735.4 ms | 11615.2 ms | 172390.1 ms |
| Aws_restjson | LLGoNoLTO | 229134.2 ms | 213204.2 ms | 15930.0 ms | 61311.4 ms |
| K8s_workqueue | LLGoNoLTO | 212704.9 ms | 195025.6 ms | 17679.3 ms | 55788.8 ms |
| Uber_zap | LLGoNoLTO | 180561.4 ms | 165021.9 ms | 15539.5 ms | 47779.9 ms |
| IXGo | Go | 169825.7 ms | 143767.2 ms | 26058.5 ms | 45580.6 ms |
| Toml | LLGoFullLTO | 150307.4 ms | 142225.9 ms | 8081.5 ms | 109573.7 ms |
| Gorm_schema | LLGoNoLTO | 144069.8 ms | 131907.1 ms | 12162.7 ms | 38097.3 ms |
| Toml | LLGoNoLTO | 97607.6 ms | 88847.5 ms | 8760.1 ms | 25659.7 ms |
| Dustin_humanize | LLGoFullLTO | 90527.7 ms | 84916.1 ms | 5611.6 ms | 62981.7 ms |
| Etcdctl | Go | 84311.5 ms | 72233.1 ms | 12078.3 ms | 23810.3 ms |
| XGo | Go | 76949.0 ms | 66200.9 ms | 10748.2 ms | 21797.7 ms |
| Dustin_humanize | LLGoNoLTO | 64303.1 ms | 57951.0 ms | 6352.1 ms | 17111.8 ms |
| Aws_restjson | Go | 58917.6 ms | 50214.0 ms | 8703.6 ms | 17751.2 ms |
| K8s_workqueue | Go | 53487.7 ms | 45731.8 ms | 7755.9 ms | 16392.4 ms |
| Uber_zap | Go | 53482.3 ms | 45762.5 ms | 7719.9 ms | 16535.2 ms |
| Gorm_schema | Go | 36234.7 ms | 31157.5 ms | 5077.1 ms | 10959.4 ms |
| Toml | Go | 34081.0 ms | 29065.2 ms | 5015.8 ms | 10327.1 ms |
| Dustin_humanize | Go | 27600.6 ms | 23616.6 ms | 3984.0 ms | 8295.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2109664.4 ms | 1579549.0 ms | 7 |
| LLGoNoLTO | 1290508.7 ms | 341396.8 ms | 7 |
| Go | 594890.1 ms | 171449.9 ms | 9 |

Dependency download details are in `download-timings.log`.
