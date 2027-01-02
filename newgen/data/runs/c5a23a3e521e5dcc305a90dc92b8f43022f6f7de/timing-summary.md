## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 342442.4 ms | 333640.3 ms | 8802.1 ms | 208548.3 ms |
| Etcdctl | LLGoNoLTO | 326037.7 ms | 315272.0 ms | 10765.6 ms | 83821.1 ms |
| XGo | LLGoFullLTO | 246767.3 ms | 239922.4 ms | 6844.9 ms | 142610.1 ms |
| XGo | LLGoNoLTO | 245322.5 ms | 237190.9 ms | 8131.6 ms | 62914.2 ms |
| K8s_workqueue | LLGoFullLTO | 183894.1 ms | 178592.7 ms | 5301.4 ms | 107385.9 ms |
| K8s_workqueue | LLGoNoLTO | 178224.0 ms | 172186.0 ms | 6038.0 ms | 45693.4 ms |
| Aws_restjson | LLGoFullLTO | 166361.7 ms | 161126.2 ms | 5235.5 ms | 93752.5 ms |
| Aws_restjson | LLGoNoLTO | 166215.6 ms | 160155.7 ms | 6059.9 ms | 42709.0 ms |
| Uber_zap | LLGoFullLTO | 153393.0 ms | 148818.1 ms | 4575.0 ms | 86649.6 ms |
| Uber_zap | LLGoNoLTO | 152949.4 ms | 147352.7 ms | 5596.7 ms | 39196.8 ms |
| IXGo | Go | 124624.2 ms | 109332.5 ms | 15291.6 ms | 33161.4 ms |
| Gorm_schema | LLGoFullLTO | 123017.2 ms | 119310.6 ms | 3706.6 ms | 73107.4 ms |
| Gorm_schema | LLGoNoLTO | 120383.7 ms | 115958.0 ms | 4425.7 ms | 30873.4 ms |
| Toml | LLGoNoLTO | 87849.5 ms | 84398.1 ms | 3451.4 ms | 22595.7 ms |
| Toml | LLGoFullLTO | 84929.5 ms | 81989.7 ms | 2939.8 ms | 47697.7 ms |
| Etcdctl | Go | 63162.9 ms | 55838.0 ms | 7324.9 ms | 17687.9 ms |
| Dustin_humanize | LLGoNoLTO | 60746.0 ms | 58109.5 ms | 2636.5 ms | 15679.7 ms |
| Dustin_humanize | LLGoFullLTO | 57958.7 ms | 55553.3 ms | 2405.4 ms | 30968.6 ms |
| XGo | Go | 57662.8 ms | 51100.4 ms | 6562.4 ms | 16167.0 ms |
| Aws_restjson | Go | 44682.2 ms | 39294.0 ms | 5388.3 ms | 13220.3 ms |
| Uber_zap | Go | 40447.3 ms | 35753.7 ms | 4693.6 ms | 12327.9 ms |
| K8s_workqueue | Go | 40237.6 ms | 35616.2 ms | 4621.4 ms | 12008.0 ms |
| Gorm_schema | Go | 27283.2 ms | 24192.5 ms | 3090.7 ms | 8366.0 ms |
| Toml | Go | 25345.1 ms | 22443.8 ms | 2901.2 ms | 7540.8 ms |
| Dustin_humanize | Go | 20937.4 ms | 18592.9 ms | 2344.5 ms | 6083.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1358763.9 ms | 790720.0 ms | 8 |
| LLGoNoLTO | 1337728.4 ms | 343483.3 ms | 8 |
| Go | 444382.6 ms | 126562.8 ms | 9 |

Dependency download details are in `download-timings.log`.
