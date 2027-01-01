## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 473355.3 ms | 457843.7 ms | 15511.7 ms | 286534.3 ms |
| Etcdctl | LLGoNoLTO | 438037.4 ms | 423073.1 ms | 14964.3 ms | 113165.2 ms |
| XGo | LLGoNoLTO | 346477.6 ms | 334086.2 ms | 12391.4 ms | 89267.1 ms |
| XGo | LLGoFullLTO | 340764.7 ms | 328667.1 ms | 12097.6 ms | 199082.3 ms |
| K8s_workqueue | LLGoFullLTO | 245291.1 ms | 236411.6 ms | 8879.5 ms | 144639.2 ms |
| K8s_workqueue | LLGoNoLTO | 237994.7 ms | 229085.8 ms | 8909.0 ms | 60933.7 ms |
| Aws_restjson | LLGoFullLTO | 232049.0 ms | 222793.4 ms | 9255.6 ms | 132100.7 ms |
| Aws_restjson | LLGoNoLTO | 230511.6 ms | 221165.3 ms | 9346.3 ms | 59340.3 ms |
| Uber_zap | LLGoNoLTO | 226885.1 ms | 218154.8 ms | 8730.3 ms | 58227.8 ms |
| Uber_zap | LLGoFullLTO | 225928.6 ms | 217455.5 ms | 8473.1 ms | 129825.9 ms |
| Gorm_schema | LLGoNoLTO | 168943.1 ms | 162493.1 ms | 6450.0 ms | 43410.7 ms |
| Gorm_schema | LLGoFullLTO | 164761.2 ms | 158348.9 ms | 6412.3 ms | 97856.6 ms |
| IXGo | Go | 162351.9 ms | 135227.5 ms | 27124.4 ms | 43485.5 ms |
| Toml | LLGoNoLTO | 117173.8 ms | 111954.8 ms | 5219.0 ms | 30217.9 ms |
| Toml | LLGoFullLTO | 115512.8 ms | 110409.5 ms | 5103.4 ms | 65581.0 ms |
| Etcdctl | Go | 79860.6 ms | 67280.0 ms | 12580.6 ms | 22722.9 ms |
| Dustin_humanize | LLGoNoLTO | 78720.5 ms | 74482.2 ms | 4238.3 ms | 20318.1 ms |
| Dustin_humanize | LLGoFullLTO | 76042.4 ms | 72046.5 ms | 3995.9 ms | 40874.9 ms |
| XGo | Go | 73471.7 ms | 62064.2 ms | 11407.5 ms | 21097.3 ms |
| Aws_restjson | Go | 57070.8 ms | 47857.2 ms | 9213.6 ms | 17289.6 ms |
| K8s_workqueue | Go | 51140.7 ms | 42933.1 ms | 8207.6 ms | 15627.4 ms |
| Uber_zap | Go | 51127.0 ms | 43087.9 ms | 8039.1 ms | 15942.8 ms |
| Gorm_schema | Go | 35639.4 ms | 30255.2 ms | 5384.2 ms | 10850.9 ms |
| Toml | Go | 33003.9 ms | 27492.9 ms | 5511.0 ms | 10105.0 ms |
| Dustin_humanize | Go | 26262.0 ms | 22287.7 ms | 3974.3 ms | 7822.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1873705.1 ms | 1096494.8 ms | 8 |
| LLGoNoLTO | 1844743.9 ms | 474880.8 ms | 8 |
| Go | 569928.0 ms | 164943.6 ms | 9 |

Dependency download details are in `download-timings.log`.
