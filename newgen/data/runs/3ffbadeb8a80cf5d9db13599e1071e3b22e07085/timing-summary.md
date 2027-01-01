## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 301686.1 ms | 291004.5 ms | 10681.6 ms | 77995.6 ms |
| Etcdctl | LLGoFullLTO | 296245.6 ms | 285632.0 ms | 10613.5 ms | 173974.5 ms |
| XGo | LLGoNoLTO | 222990.0 ms | 214631.7 ms | 8358.3 ms | 57510.4 ms |
| XGo | LLGoFullLTO | 220866.2 ms | 212743.6 ms | 8122.6 ms | 123186.5 ms |
| K8s_workqueue | LLGoNoLTO | 166903.0 ms | 160712.3 ms | 6190.8 ms | 42819.3 ms |
| K8s_workqueue | LLGoFullLTO | 166453.9 ms | 160093.9 ms | 6360.0 ms | 95037.8 ms |
| Uber_zap | LLGoFullLTO | 156101.1 ms | 150010.5 ms | 6090.6 ms | 85910.4 ms |
| Aws_restjson | LLGoNoLTO | 150974.8 ms | 144413.7 ms | 6561.2 ms | 38967.3 ms |
| Uber_zap | LLGoNoLTO | 145058.1 ms | 139424.9 ms | 5633.2 ms | 37190.7 ms |
| Aws_restjson | LLGoFullLTO | 143718.7 ms | 137546.5 ms | 6172.2 ms | 78969.4 ms |
| Gorm_schema | LLGoFullLTO | 107050.4 ms | 102860.2 ms | 4190.2 ms | 61392.3 ms |
| Gorm_schema | LLGoNoLTO | 104829.7 ms | 100557.0 ms | 4272.7 ms | 26958.3 ms |
| IXGo | Go | 104322.7 ms | 87211.7 ms | 17111.0 ms | 28159.4 ms |
| Toml | LLGoNoLTO | 81791.2 ms | 78222.7 ms | 3568.5 ms | 21129.0 ms |
| Toml | LLGoFullLTO | 80421.0 ms | 76839.8 ms | 3581.2 ms | 43333.6 ms |
| Dustin_humanize | LLGoNoLTO | 56375.8 ms | 53482.9 ms | 2892.9 ms | 14654.0 ms |
| Etcdctl | Go | 55992.8 ms | 47519.1 ms | 8473.7 ms | 16043.9 ms |
| Dustin_humanize | LLGoFullLTO | 51401.5 ms | 48656.9 ms | 2744.6 ms | 26463.2 ms |
| XGo | Go | 50333.9 ms | 42849.8 ms | 7484.1 ms | 14604.6 ms |
| Aws_restjson | Go | 39413.1 ms | 33434.4 ms | 5978.7 ms | 11984.0 ms |
| K8s_workqueue | Go | 34751.3 ms | 29197.4 ms | 5553.9 ms | 10756.7 ms |
| Uber_zap | Go | 34024.2 ms | 28692.0 ms | 5332.2 ms | 10688.2 ms |
| Gorm_schema | Go | 24348.5 ms | 20835.6 ms | 3512.8 ms | 7405.8 ms |
| Toml | Go | 22360.5 ms | 18816.7 ms | 3543.9 ms | 6909.3 ms |
| Dustin_humanize | Go | 17386.2 ms | 14796.8 ms | 2589.4 ms | 5211.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1230608.8 ms | 317224.5 ms | 8 |
| LLGoFullLTO | 1222258.4 ms | 688267.7 ms | 8 |
| Go | 382933.3 ms | 111763.6 ms | 9 |

Dependency download details are in `download-timings.log`.
