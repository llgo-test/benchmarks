## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 289366.8 ms | 278449.4 ms | 10917.4 ms | 74868.6 ms |
| Etcdctl | LLGoFullLTO | 288028.4 ms | 277780.6 ms | 10247.8 ms | 174579.9 ms |
| XGo | LLGoNoLTO | 214430.6 ms | 205999.2 ms | 8431.5 ms | 55524.2 ms |
| XGo | LLGoFullLTO | 196729.1 ms | 188908.4 ms | 7820.7 ms | 113502.6 ms |
| K8s_workqueue | LLGoNoLTO | 167708.2 ms | 161173.5 ms | 6534.7 ms | 43158.7 ms |
| K8s_workqueue | LLGoFullLTO | 158347.9 ms | 152090.8 ms | 6257.1 ms | 92345.3 ms |
| Aws_restjson | LLGoFullLTO | 146645.2 ms | 140165.3 ms | 6480.0 ms | 81789.2 ms |
| Uber_zap | LLGoFullLTO | 146124.3 ms | 140217.6 ms | 5906.7 ms | 82141.1 ms |
| Aws_restjson | LLGoNoLTO | 143672.3 ms | 137047.9 ms | 6624.4 ms | 37296.1 ms |
| Uber_zap | LLGoNoLTO | 136652.3 ms | 130878.1 ms | 5774.2 ms | 35086.2 ms |
| IXGo | Go | 108591.7 ms | 91047.5 ms | 17544.2 ms | 29358.9 ms |
| Gorm_schema | LLGoNoLTO | 107174.1 ms | 102635.3 ms | 4538.7 ms | 27537.7 ms |
| Gorm_schema | LLGoFullLTO | 105415.0 ms | 101139.7 ms | 4275.3 ms | 62166.1 ms |
| Toml | LLGoNoLTO | 75201.7 ms | 71619.9 ms | 3581.9 ms | 19422.3 ms |
| Toml | LLGoFullLTO | 73379.4 ms | 69887.9 ms | 3491.5 ms | 40690.4 ms |
| Etcdctl | Go | 53119.4 ms | 45069.5 ms | 8049.9 ms | 15289.7 ms |
| XGo | Go | 51233.3 ms | 43640.1 ms | 7593.2 ms | 14786.6 ms |
| Dustin_humanize | LLGoNoLTO | 48574.9 ms | 45873.6 ms | 2701.3 ms | 12633.3 ms |
| Dustin_humanize | LLGoFullLTO | 45668.4 ms | 43101.0 ms | 2567.4 ms | 24199.6 ms |
| Aws_restjson | Go | 41195.5 ms | 34917.5 ms | 6278.0 ms | 12599.8 ms |
| Uber_zap | Go | 35414.6 ms | 29990.3 ms | 5424.3 ms | 11229.4 ms |
| K8s_workqueue | Go | 34440.1 ms | 29172.4 ms | 5267.7 ms | 10781.5 ms |
| Gorm_schema | Go | 22994.9 ms | 19612.4 ms | 3382.6 ms | 7029.5 ms |
| Toml | Go | 21302.8 ms | 17935.3 ms | 3367.5 ms | 6651.9 ms |
| Dustin_humanize | Go | 18509.1 ms | 15759.5 ms | 2749.6 ms | 5640.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1182780.9 ms | 305527.1 ms | 8 |
| LLGoFullLTO | 1160337.8 ms | 671414.1 ms | 8 |
| Go | 386801.2 ms | 113368.2 ms | 9 |

Dependency download details are in `download-timings.log`.
