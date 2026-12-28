## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 474151.4 ms | 452316.2 ms | 21835.2 ms | 347557.6 ms |
| XGo | LLGoFullLTO | 365463.3 ms | 347823.7 ms | 17639.7 ms | 268282.2 ms |
| Aws_restjson | LLGoFullLTO | 343347.2 ms | 332626.9 ms | 10720.3 ms | 272304.0 ms |
| K8s_workqueue | LLGoFullLTO | 261002.0 ms | 249276.8 ms | 11725.2 ms | 194446.5 ms |
| Etcdctl | LLGoNoLTO | 252530.4 ms | 232086.4 ms | 20444.1 ms | 66358.5 ms |
| Uber_zap | LLGoFullLTO | 216784.2 ms | 206199.6 ms | 10584.5 ms | 158493.0 ms |
| XGo | LLGoNoLTO | 200471.7 ms | 182756.6 ms | 17715.1 ms | 52751.4 ms |
| Gorm_schema | LLGoFullLTO | 165081.8 ms | 157663.6 ms | 7418.1 ms | 123389.8 ms |
| Aws_restjson | LLGoNoLTO | 148435.8 ms | 137977.6 ms | 10458.2 ms | 40817.8 ms |
| K8s_workqueue | LLGoNoLTO | 142000.1 ms | 130381.1 ms | 11619.1 ms | 37352.7 ms |
| Uber_zap | LLGoNoLTO | 120722.0 ms | 110275.1 ms | 10446.9 ms | 32099.2 ms |
| IXGo | Go | 107638.7 ms | 94716.2 ms | 12922.5 ms | 28755.7 ms |
| Toml | LLGoFullLTO | 107008.8 ms | 101339.7 ms | 5669.1 ms | 77701.5 ms |
| Gorm_schema | LLGoNoLTO | 95387.6 ms | 87180.4 ms | 8207.2 ms | 25253.6 ms |
| Dustin_humanize | LLGoFullLTO | 67366.7 ms | 63150.4 ms | 4216.3 ms | 46144.4 ms |
| Toml | LLGoNoLTO | 64300.6 ms | 58299.7 ms | 6000.9 ms | 17075.4 ms |
| Etcdctl | Go | 55139.2 ms | 48807.2 ms | 6332.0 ms | 15624.2 ms |
| XGo | Go | 50623.9 ms | 44988.3 ms | 5635.6 ms | 14424.8 ms |
| Dustin_humanize | LLGoNoLTO | 42447.9 ms | 38277.0 ms | 4170.9 ms | 11393.6 ms |
| Aws_restjson | Go | 40368.7 ms | 35552.9 ms | 4815.9 ms | 12167.7 ms |
| Uber_zap | Go | 35989.1 ms | 31811.8 ms | 4177.3 ms | 11121.4 ms |
| K8s_workqueue | Go | 34823.6 ms | 30753.0 ms | 4070.6 ms | 10540.9 ms |
| Gorm_schema | Go | 24349.7 ms | 21659.1 ms | 2690.6 ms | 7340.1 ms |
| Toml | Go | 22086.6 ms | 19522.3 ms | 2564.4 ms | 6654.2 ms |
| Dustin_humanize | Go | 18378.0 ms | 16270.8 ms | 2107.2 ms | 5439.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2000205.3 ms | 1488319.1 ms | 8 |
| LLGoNoLTO | 1066296.1 ms | 283102.3 ms | 8 |
| Go | 389397.7 ms | 112067.9 ms | 9 |

Dependency download details are in `download-timings.log`.
