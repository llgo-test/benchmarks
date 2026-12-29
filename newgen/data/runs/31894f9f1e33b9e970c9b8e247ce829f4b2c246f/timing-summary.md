## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 462656.3 ms | 443675.0 ms | 18981.3 ms | 260388.6 ms |
| Etcdctl | LLGoNoLTO | 452600.7 ms | 434089.9 ms | 18510.8 ms | 117248.2 ms |
| XGo | LLGoNoLTO | 364815.3 ms | 349947.7 ms | 14867.6 ms | 94197.5 ms |
| XGo | LLGoFullLTO | 362548.3 ms | 346821.6 ms | 15726.6 ms | 195224.6 ms |
| K8s_workqueue | LLGoFullLTO | 274017.0 ms | 263252.2 ms | 10764.9 ms | 152456.5 ms |
| K8s_workqueue | LLGoNoLTO | 270557.7 ms | 259607.6 ms | 10950.1 ms | 69821.8 ms |
| Aws_restjson | LLGoNoLTO | 237405.8 ms | 226954.5 ms | 10451.3 ms | 61424.0 ms |
| Uber_zap | LLGoNoLTO | 231972.5 ms | 222208.3 ms | 9764.2 ms | 60338.6 ms |
| Uber_zap | LLGoFullLTO | 226676.2 ms | 216380.0 ms | 10296.2 ms | 122655.2 ms |
| Aws_restjson | LLGoFullLTO | 224367.8 ms | 213821.4 ms | 10546.3 ms | 118685.3 ms |
| Gorm_schema | LLGoNoLTO | 183217.6 ms | 175555.9 ms | 7661.7 ms | 47322.0 ms |
| Gorm_schema | LLGoFullLTO | 178220.9 ms | 170475.1 ms | 7745.7 ms | 97670.4 ms |
| IXGo | Go | 130298.7 ms | 113567.1 ms | 16731.6 ms | 35085.4 ms |
| Toml | LLGoNoLTO | 122805.1 ms | 117252.0 ms | 5553.0 ms | 31905.5 ms |
| Toml | LLGoFullLTO | 117085.1 ms | 111655.9 ms | 5429.3 ms | 61746.1 ms |
| Dustin_humanize | LLGoNoLTO | 81835.8 ms | 77669.0 ms | 4166.8 ms | 21413.5 ms |
| Dustin_humanize | LLGoFullLTO | 74957.2 ms | 70912.5 ms | 4044.6 ms | 37551.4 ms |
| Etcdctl | Go | 65765.5 ms | 57877.4 ms | 7888.1 ms | 18627.4 ms |
| XGo | Go | 60500.7 ms | 53550.2 ms | 6950.6 ms | 17060.7 ms |
| Aws_restjson | Go | 44838.6 ms | 39448.7 ms | 5389.9 ms | 13323.1 ms |
| Uber_zap | Go | 42666.9 ms | 37656.8 ms | 5010.1 ms | 13045.5 ms |
| K8s_workqueue | Go | 41288.0 ms | 36377.0 ms | 4911.0 ms | 12388.9 ms |
| Gorm_schema | Go | 28505.3 ms | 25276.7 ms | 3228.6 ms | 8553.8 ms |
| Toml | Go | 26184.3 ms | 23012.8 ms | 3171.5 ms | 7814.8 ms |
| Dustin_humanize | Go | 21265.6 ms | 18737.8 ms | 2527.8 ms | 6262.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1945210.5 ms | 503671.2 ms | 8 |
| LLGoFullLTO | 1920528.7 ms | 1046378.1 ms | 8 |
| Go | 461313.6 ms | 132162.4 ms | 9 |

Dependency download details are in `download-timings.log`.
