## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 487086.4 ms | 461608.5 ms | 25477.9 ms | 126957.1 ms |
| Etcdctl | LLGoFullLTO | 485771.5 ms | 460208.9 ms | 25562.6 ms | 266765.9 ms |
| XGo | LLGoNoLTO | 380290.9 ms | 359539.5 ms | 20751.3 ms | 99086.0 ms |
| XGo | LLGoFullLTO | 371583.3 ms | 352162.4 ms | 19420.9 ms | 199568.7 ms |
| K8s_workqueue | LLGoNoLTO | 275107.5 ms | 260594.6 ms | 14512.9 ms | 71560.6 ms |
| K8s_workqueue | LLGoFullLTO | 272793.7 ms | 258588.7 ms | 14205.0 ms | 148748.3 ms |
| Aws_restjson | LLGoNoLTO | 262584.4 ms | 248955.5 ms | 13628.9 ms | 68368.8 ms |
| Aws_restjson | LLGoFullLTO | 252882.9 ms | 240022.5 ms | 12860.4 ms | 132387.8 ms |
| Uber_zap | LLGoNoLTO | 235114.2 ms | 222359.6 ms | 12754.6 ms | 61368.0 ms |
| Uber_zap | LLGoFullLTO | 230215.9 ms | 217444.6 ms | 12771.3 ms | 122750.5 ms |
| Gorm_schema | LLGoNoLTO | 185386.9 ms | 175807.6 ms | 9579.3 ms | 48230.0 ms |
| Gorm_schema | LLGoFullLTO | 179754.9 ms | 169855.7 ms | 9899.2 ms | 97621.5 ms |
| Toml | LLGoNoLTO | 127275.3 ms | 120201.3 ms | 7074.0 ms | 33170.7 ms |
| IXGo | Go | 125810.3 ms | 104244.1 ms | 21566.3 ms | 33823.5 ms |
| Toml | LLGoFullLTO | 119908.9 ms | 112764.5 ms | 7144.3 ms | 62785.5 ms |
| Dustin_humanize | LLGoNoLTO | 83554.9 ms | 78182.9 ms | 5372.0 ms | 21880.9 ms |
| Dustin_humanize | LLGoFullLTO | 77550.0 ms | 72230.3 ms | 5319.7 ms | 38567.7 ms |
| Etcdctl | Go | 62769.6 ms | 52774.8 ms | 9994.8 ms | 17994.8 ms |
| XGo | Go | 57487.9 ms | 48615.6 ms | 8872.3 ms | 16415.5 ms |
| Aws_restjson | Go | 44321.4 ms | 37102.4 ms | 7219.0 ms | 13396.2 ms |
| Uber_zap | Go | 39996.2 ms | 33572.2 ms | 6424.0 ms | 12500.6 ms |
| K8s_workqueue | Go | 39981.5 ms | 33417.7 ms | 6563.8 ms | 12282.8 ms |
| Gorm_schema | Go | 27113.1 ms | 22889.7 ms | 4223.4 ms | 8248.2 ms |
| Toml | Go | 25460.0 ms | 21167.7 ms | 4292.3 ms | 7785.2 ms |
| Dustin_humanize | Go | 20790.4 ms | 17544.5 ms | 3245.9 ms | 6232.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2036400.4 ms | 530622.2 ms | 8 |
| LLGoFullLTO | 1990461.0 ms | 1069195.9 ms | 8 |
| Go | 443730.4 ms | 128679.2 ms | 9 |

Dependency download details are in `download-timings.log`.
