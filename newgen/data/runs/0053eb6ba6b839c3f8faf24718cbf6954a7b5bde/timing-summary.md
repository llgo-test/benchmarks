## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 517782.7 ms | 488431.6 ms | 29351.1 ms | 368106.4 ms |
| XGo | LLGoFullLTO | 389819.4 ms | 366537.6 ms | 23281.8 ms | 274314.3 ms |
| Etcdctl | LLGoNoLTO | 325729.8 ms | 296538.0 ms | 29191.8 ms | 86284.8 ms |
| K8s_workqueue | LLGoFullLTO | 291831.2 ms | 275143.7 ms | 16687.5 ms | 210998.9 ms |
| Aws_restjson | LLGoFullLTO | 260809.1 ms | 246612.5 ms | 14196.6 ms | 184787.9 ms |
| XGo | LLGoNoLTO | 247409.5 ms | 223168.3 ms | 24241.3 ms | 65651.9 ms |
| Uber_zap | LLGoFullLTO | 235967.0 ms | 221514.7 ms | 14452.3 ms | 166044.3 ms |
| Gorm_schema | LLGoFullLTO | 190965.0 ms | 180058.7 ms | 10906.3 ms | 136363.2 ms |
| K8s_workqueue | LLGoNoLTO | 185125.1 ms | 167436.1 ms | 17689.0 ms | 48846.6 ms |
| Aws_restjson | LLGoNoLTO | 182912.3 ms | 166886.0 ms | 16026.4 ms | 54414.2 ms |
| IXGo | Go | 166423.9 ms | 141376.1 ms | 25047.8 ms | 44550.1 ms |
| Uber_zap | LLGoNoLTO | 155471.3 ms | 140012.2 ms | 15459.0 ms | 42223.6 ms |
| Toml | LLGoFullLTO | 124196.4 ms | 116190.7 ms | 8005.6 ms | 86145.3 ms |
| Gorm_schema | LLGoNoLTO | 124033.6 ms | 111860.3 ms | 12173.3 ms | 32941.2 ms |
| Toml | LLGoNoLTO | 83155.5 ms | 74453.7 ms | 8701.9 ms | 22090.2 ms |
| Etcdctl | Go | 82689.3 ms | 70994.1 ms | 11695.2 ms | 23358.4 ms |
| Dustin_humanize | LLGoFullLTO | 77556.4 ms | 71662.5 ms | 5894.0 ms | 50985.1 ms |
| XGo | Go | 76127.7 ms | 65410.7 ms | 10717.0 ms | 21592.7 ms |
| Aws_restjson | Go | 58264.0 ms | 49786.0 ms | 8478.0 ms | 17579.0 ms |
| Dustin_humanize | LLGoNoLTO | 56235.1 ms | 49960.4 ms | 6274.7 ms | 15167.3 ms |
| K8s_workqueue | Go | 53344.2 ms | 45587.7 ms | 7756.5 ms | 16303.7 ms |
| Uber_zap | Go | 52729.6 ms | 45234.1 ms | 7495.5 ms | 16288.1 ms |
| Gorm_schema | Go | 35460.4 ms | 30551.4 ms | 4909.0 ms | 10697.0 ms |
| Toml | Go | 33382.2 ms | 28391.4 ms | 4990.8 ms | 10085.4 ms |
| Dustin_humanize | Go | 27269.1 ms | 23472.5 ms | 3796.5 ms | 8154.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2088927.3 ms | 1477745.5 ms | 8 |
| LLGoNoLTO | 1360072.2 ms | 367619.6 ms | 8 |
| Go | 585690.4 ms | 168609.3 ms | 9 |

Dependency download details are in `download-timings.log`.
