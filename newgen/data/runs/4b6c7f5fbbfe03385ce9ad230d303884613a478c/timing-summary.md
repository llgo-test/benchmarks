## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 379936.2 ms | 367412.0 ms | 12524.1 ms | 222455.2 ms |
| Etcdctl | LLGoNoLTO | 364438.6 ms | 352312.6 ms | 12126.0 ms | 93893.3 ms |
| XGo | LLGoFullLTO | 289803.2 ms | 279284.3 ms | 10519.0 ms | 162501.7 ms |
| XGo | LLGoNoLTO | 282894.1 ms | 272788.2 ms | 10105.9 ms | 73043.7 ms |
| K8s_workqueue | LLGoFullLTO | 208167.0 ms | 200566.9 ms | 7600.1 ms | 118438.0 ms |
| K8s_workqueue | LLGoNoLTO | 205050.9 ms | 197343.1 ms | 7707.7 ms | 53013.2 ms |
| Aws_restjson | LLGoNoLTO | 198239.7 ms | 190367.5 ms | 7872.2 ms | 51010.0 ms |
| Aws_restjson | LLGoFullLTO | 194951.2 ms | 187192.6 ms | 7758.7 ms | 106068.3 ms |
| Uber_zap | LLGoNoLTO | 194015.5 ms | 186690.3 ms | 7325.2 ms | 49697.7 ms |
| Uber_zap | LLGoFullLTO | 191105.4 ms | 183850.3 ms | 7255.1 ms | 105979.5 ms |
| Gorm_schema | LLGoFullLTO | 137948.5 ms | 132515.5 ms | 5433.0 ms | 78032.4 ms |
| Gorm_schema | LLGoNoLTO | 134959.9 ms | 129686.8 ms | 5273.2 ms | 34634.2 ms |
| IXGo | Go | 132998.0 ms | 110766.4 ms | 22231.6 ms | 35788.3 ms |
| Toml | LLGoNoLTO | 97924.2 ms | 93664.6 ms | 4259.6 ms | 25238.9 ms |
| Toml | LLGoFullLTO | 97085.2 ms | 92846.8 ms | 4238.3 ms | 52152.9 ms |
| Dustin_humanize | LLGoNoLTO | 68567.0 ms | 64982.6 ms | 3584.4 ms | 17721.2 ms |
| Etcdctl | Go | 64262.5 ms | 54059.3 ms | 10203.3 ms | 18374.5 ms |
| Dustin_humanize | LLGoFullLTO | 64074.6 ms | 60640.9 ms | 3433.7 ms | 32736.3 ms |
| XGo | Go | 60323.2 ms | 50897.3 ms | 9426.0 ms | 17357.5 ms |
| Aws_restjson | Go | 47558.7 ms | 39933.7 ms | 7625.0 ms | 14623.6 ms |
| K8s_workqueue | Go | 42205.2 ms | 35344.2 ms | 6861.0 ms | 13259.4 ms |
| Uber_zap | Go | 41736.4 ms | 35133.4 ms | 6603.0 ms | 13345.0 ms |
| Gorm_schema | Go | 27842.2 ms | 23533.0 ms | 4309.2 ms | 8724.8 ms |
| Toml | Go | 26478.3 ms | 22083.2 ms | 4395.1 ms | 8342.0 ms |
| Dustin_humanize | Go | 21269.7 ms | 18061.3 ms | 3208.5 ms | 6430.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1563071.2 ms | 878364.4 ms | 8 |
| LLGoNoLTO | 1546089.9 ms | 398252.3 ms | 8 |
| Go | 464674.3 ms | 136245.1 ms | 9 |

Dependency download details are in `download-timings.log`.
