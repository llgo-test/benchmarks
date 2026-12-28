## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 667125.9 ms | 629845.6 ms | 37280.3 ms | 478050.6 ms |
| XGo | LLGoFullLTO | 524568.3 ms | 494145.5 ms | 30422.9 ms | 376714.8 ms |
| Aws_restjson | LLGoFullLTO | 463392.3 ms | 444078.0 ms | 19314.3 ms | 350670.8 ms |
| Etcdctl | LLGoNoLTO | 425182.4 ms | 387428.3 ms | 37754.1 ms | 112423.1 ms |
| K8s_workqueue | LLGoFullLTO | 379246.8 ms | 358005.9 ms | 21240.8 ms | 275199.1 ms |
| XGo | LLGoNoLTO | 335820.0 ms | 304229.3 ms | 31590.8 ms | 89093.0 ms |
| Uber_zap | LLGoFullLTO | 309182.5 ms | 290642.0 ms | 18540.5 ms | 219437.0 ms |
| Aws_restjson | LLGoNoLTO | 260009.6 ms | 239473.9 ms | 20535.7 ms | 69513.3 ms |
| Gorm_schema | LLGoFullLTO | 251721.9 ms | 237475.8 ms | 14246.1 ms | 182372.9 ms |
| K8s_workqueue | LLGoNoLTO | 246957.8 ms | 223759.3 ms | 23198.5 ms | 64936.4 ms |
| Uber_zap | LLGoNoLTO | 205249.9 ms | 185687.3 ms | 19562.5 ms | 54495.9 ms |
| IXGo | Go | 176866.8 ms | 150292.7 ms | 26574.1 ms | 47407.5 ms |
| Gorm_schema | LLGoNoLTO | 163411.9 ms | 147508.5 ms | 15903.4 ms | 43197.8 ms |
| Toml | LLGoFullLTO | 161952.8 ms | 152171.0 ms | 9781.8 ms | 114376.1 ms |
| Toml | LLGoNoLTO | 110205.5 ms | 99309.5 ms | 10896.0 ms | 29293.1 ms |
| Dustin_humanize | LLGoFullLTO | 99394.1 ms | 92316.3 ms | 7077.8 ms | 66648.9 ms |
| Etcdctl | Go | 87809.7 ms | 75224.3 ms | 12585.4 ms | 24835.0 ms |
| XGo | Go | 79843.4 ms | 68832.2 ms | 11011.2 ms | 22775.4 ms |
| Dustin_humanize | LLGoNoLTO | 73599.8 ms | 65780.6 ms | 7819.3 ms | 19531.6 ms |
| Aws_restjson | Go | 61198.9 ms | 52400.2 ms | 8798.8 ms | 18629.7 ms |
| Uber_zap | Go | 55814.9 ms | 47796.2 ms | 8018.7 ms | 17440.9 ms |
| K8s_workqueue | Go | 55735.2 ms | 47567.3 ms | 8167.9 ms | 17107.6 ms |
| Gorm_schema | Go | 37739.7 ms | 32418.1 ms | 5321.6 ms | 11435.7 ms |
| Toml | Go | 35191.8 ms | 30016.9 ms | 5174.9 ms | 10807.5 ms |
| Dustin_humanize | Go | 28617.5 ms | 24725.2 ms | 3892.3 ms | 8641.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2856584.4 ms | 2063470.1 ms | 8 |
| LLGoNoLTO | 1820436.9 ms | 482484.1 ms | 8 |
| Go | 618817.8 ms | 179081.1 ms | 9 |

Dependency download details are in `download-timings.log`.
