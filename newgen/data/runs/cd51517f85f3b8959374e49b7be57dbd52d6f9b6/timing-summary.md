## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 378481.4 ms | 365431.9 ms | 13049.6 ms | 221646.6 ms |
| Etcdctl | LLGoNoLTO | 364716.8 ms | 352158.1 ms | 12558.7 ms | 94166.7 ms |
| XGo | LLGoNoLTO | 296429.3 ms | 285900.0 ms | 10529.3 ms | 76556.9 ms |
| XGo | LLGoFullLTO | 287141.6 ms | 276407.4 ms | 10734.3 ms | 159663.4 ms |
| K8s_workqueue | LLGoFullLTO | 223722.2 ms | 215333.5 ms | 8388.6 ms | 126184.4 ms |
| K8s_workqueue | LLGoNoLTO | 222148.1 ms | 213857.0 ms | 8291.1 ms | 57175.0 ms |
| Aws_restjson | LLGoNoLTO | 202745.3 ms | 194461.5 ms | 8283.8 ms | 52241.0 ms |
| Aws_restjson | LLGoFullLTO | 196780.5 ms | 188690.5 ms | 8089.9 ms | 106070.9 ms |
| Uber_zap | LLGoNoLTO | 193931.1 ms | 186322.8 ms | 7608.3 ms | 49734.4 ms |
| Uber_zap | LLGoFullLTO | 193192.9 ms | 185620.2 ms | 7572.7 ms | 105521.2 ms |
| Gorm_schema | LLGoNoLTO | 139584.3 ms | 134313.9 ms | 5270.3 ms | 35895.4 ms |
| Gorm_schema | LLGoFullLTO | 139521.4 ms | 133827.8 ms | 5693.6 ms | 78476.0 ms |
| IXGo | Go | 137155.9 ms | 114476.5 ms | 22679.4 ms | 36928.1 ms |
| Toml | LLGoFullLTO | 104990.4 ms | 100306.6 ms | 4683.7 ms | 56371.0 ms |
| Toml | LLGoNoLTO | 103235.5 ms | 98737.4 ms | 4498.1 ms | 26596.8 ms |
| Dustin_humanize | LLGoNoLTO | 71843.8 ms | 68190.5 ms | 3653.4 ms | 18563.6 ms |
| Etcdctl | Go | 66346.9 ms | 56039.2 ms | 10307.7 ms | 18963.4 ms |
| Dustin_humanize | LLGoFullLTO | 65342.6 ms | 61847.7 ms | 3494.9 ms | 33440.1 ms |
| XGo | Go | 59455.3 ms | 50527.6 ms | 8927.8 ms | 17118.0 ms |
| Aws_restjson | Go | 47253.0 ms | 39899.4 ms | 7353.6 ms | 14489.5 ms |
| Uber_zap | Go | 42296.2 ms | 35825.4 ms | 6470.9 ms | 13233.0 ms |
| K8s_workqueue | Go | 41718.2 ms | 35042.9 ms | 6675.4 ms | 13054.8 ms |
| Gorm_schema | Go | 28100.9 ms | 23751.2 ms | 4349.7 ms | 8602.4 ms |
| Toml | Go | 26692.0 ms | 22427.1 ms | 4264.8 ms | 8323.5 ms |
| Dustin_humanize | Go | 21724.6 ms | 18478.6 ms | 3246.1 ms | 6516.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1594634.2 ms | 410929.7 ms | 8 |
| LLGoFullLTO | 1589172.9 ms | 887373.5 ms | 8 |
| Go | 470743.1 ms | 137229.1 ms | 9 |

Dependency download details are in `download-timings.log`.
