## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 465109.3 ms | 450681.5 ms | 14427.8 ms | 269283.8 ms |
| Etcdctl | LLGoNoLTO | 460711.2 ms | 446755.8 ms | 13955.4 ms | 119447.1 ms |
| XGo | LLGoNoLTO | 373429.5 ms | 362088.9 ms | 11340.6 ms | 96518.6 ms |
| XGo | LLGoFullLTO | 361201.3 ms | 349564.8 ms | 11636.5 ms | 199684.6 ms |
| K8s_workqueue | LLGoFullLTO | 271490.5 ms | 262466.0 ms | 9024.5 ms | 152809.2 ms |
| K8s_workqueue | LLGoNoLTO | 267708.8 ms | 258983.4 ms | 8725.4 ms | 69232.8 ms |
| Uber_zap | LLGoNoLTO | 246999.7 ms | 238755.9 ms | 8243.7 ms | 64030.5 ms |
| Aws_restjson | LLGoNoLTO | 244887.5 ms | 236078.1 ms | 8809.5 ms | 63434.1 ms |
| Uber_zap | LLGoFullLTO | 240506.9 ms | 232233.8 ms | 8273.0 ms | 130626.5 ms |
| Aws_restjson | LLGoFullLTO | 236321.3 ms | 227627.8 ms | 8693.4 ms | 126265.1 ms |
| Gorm_schema | LLGoNoLTO | 176740.9 ms | 170754.3 ms | 5986.6 ms | 45911.8 ms |
| IXGo | Go | 172181.4 ms | 146388.0 ms | 25793.4 ms | 46600.2 ms |
| Gorm_schema | LLGoFullLTO | 172071.1 ms | 165980.4 ms | 6090.7 ms | 96784.5 ms |
| Toml | LLGoNoLTO | 131489.6 ms | 126513.7 ms | 4975.9 ms | 34283.1 ms |
| Toml | LLGoFullLTO | 123891.6 ms | 118924.2 ms | 4967.3 ms | 66029.3 ms |
| Dustin_humanize | LLGoNoLTO | 86940.0 ms | 83127.5 ms | 3812.5 ms | 22875.1 ms |
| Etcdctl | Go | 84246.0 ms | 72247.7 ms | 11998.3 ms | 23832.2 ms |
| Dustin_humanize | LLGoFullLTO | 81924.2 ms | 78057.2 ms | 3867.0 ms | 42083.9 ms |
| XGo | Go | 78102.4 ms | 67357.7 ms | 10744.7 ms | 22265.0 ms |
| Aws_restjson | Go | 60402.2 ms | 51737.2 ms | 8665.0 ms | 18080.6 ms |
| K8s_workqueue | Go | 54235.2 ms | 46373.3 ms | 7861.9 ms | 16616.2 ms |
| Uber_zap | Go | 53985.4 ms | 46501.4 ms | 7484.0 ms | 16854.6 ms |
| Gorm_schema | Go | 37068.6 ms | 32026.3 ms | 5042.2 ms | 11257.1 ms |
| Toml | Go | 33669.8 ms | 28711.6 ms | 4958.2 ms | 10204.9 ms |
| Dustin_humanize | Go | 28226.9 ms | 24265.4 ms | 3961.5 ms | 8477.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1988907.2 ms | 515733.3 ms | 8 |
| LLGoFullLTO | 1952516.1 ms | 1083567.0 ms | 8 |
| Go | 602117.8 ms | 174188.6 ms | 9 |

Dependency download details are in `download-timings.log`.
