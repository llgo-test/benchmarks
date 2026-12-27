## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 467939.6 ms | 440201.8 ms | 27737.8 ms | 340091.5 ms |
| Aws_restjson | LLGoFullLTO | 351683.9 ms | 336815.8 ms | 14868.0 ms | 272468.8 ms |
| XGo | LLGoFullLTO | 350597.1 ms | 328563.4 ms | 22033.8 ms | 253052.2 ms |
| K8s_workqueue | LLGoFullLTO | 258907.9 ms | 243152.8 ms | 15755.1 ms | 190843.1 ms |
| Etcdctl | LLGoNoLTO | 252757.9 ms | 226488.9 ms | 26268.9 ms | 67110.1 ms |
| XGo | LLGoNoLTO | 201485.0 ms | 179689.3 ms | 21795.7 ms | 53642.1 ms |
| Uber_zap | LLGoFullLTO | 196526.1 ms | 183709.9 ms | 12816.3 ms | 139546.2 ms |
| Gorm_schema | LLGoFullLTO | 168452.6 ms | 157648.4 ms | 10804.2 ms | 121526.2 ms |
| Aws_restjson | LLGoNoLTO | 152876.3 ms | 138628.1 ms | 14248.3 ms | 41929.6 ms |
| K8s_workqueue | LLGoNoLTO | 150532.4 ms | 134453.4 ms | 16078.9 ms | 39966.6 ms |
| Uber_zap | LLGoNoLTO | 126158.0 ms | 112029.4 ms | 14128.6 ms | 33617.5 ms |
| Toml | LLGoFullLTO | 124640.9 ms | 116731.9 ms | 7909.0 ms | 87772.2 ms |
| Gorm_schema | LLGoNoLTO | 108866.0 ms | 96933.1 ms | 11932.9 ms | 28965.4 ms |
| IXGo | Go | 107303.5 ms | 89825.1 ms | 17478.4 ms | 29140.5 ms |
| Toml | LLGoNoLTO | 64916.0 ms | 57179.0 ms | 7737.0 ms | 17267.3 ms |
| Dustin_humanize | LLGoFullLTO | 64861.8 ms | 59683.0 ms | 5178.8 ms | 43367.9 ms |
| Etcdctl | Go | 54018.1 ms | 45854.3 ms | 8163.8 ms | 15679.0 ms |
| XGo | Go | 50445.6 ms | 42812.1 ms | 7633.5 ms | 14428.4 ms |
| Dustin_humanize | LLGoNoLTO | 44046.8 ms | 38287.1 ms | 5759.6 ms | 11797.3 ms |
| Aws_restjson | Go | 43569.5 ms | 36982.4 ms | 6587.1 ms | 13574.9 ms |
| Uber_zap | Go | 39641.6 ms | 33709.9 ms | 5931.7 ms | 12530.0 ms |
| K8s_workqueue | Go | 33934.8 ms | 28558.8 ms | 5376.0 ms | 10496.8 ms |
| Gorm_schema | Go | 23532.6 ms | 19962.0 ms | 3570.7 ms | 7145.2 ms |
| Toml | Go | 21679.9 ms | 18100.7 ms | 3579.2 ms | 6651.0 ms |
| Dustin_humanize | Go | 18016.3 ms | 15274.5 ms | 2741.7 ms | 5541.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1983609.9 ms | 1448668.0 ms | 8 |
| LLGoNoLTO | 1101638.3 ms | 294295.9 ms | 8 |
| Go | 392141.9 ms | 115187.4 ms | 9 |

Dependency download details are in `download-timings.log`.
