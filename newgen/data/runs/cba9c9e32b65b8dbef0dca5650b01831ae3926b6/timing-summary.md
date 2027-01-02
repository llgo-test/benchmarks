## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 318502.6 ms | 309853.5 ms | 8649.1 ms | 196110.2 ms |
| Etcdctl | LLGoNoLTO | 290978.0 ms | 280601.1 ms | 10376.9 ms | 74853.8 ms |
| XGo | LLGoFullLTO | 223115.9 ms | 217115.2 ms | 6000.7 ms | 131671.9 ms |
| XGo | LLGoNoLTO | 219174.1 ms | 211404.9 ms | 7769.2 ms | 56346.1 ms |
| K8s_workqueue | LLGoFullLTO | 168464.4 ms | 163617.9 ms | 4846.4 ms | 100290.7 ms |
| K8s_workqueue | LLGoNoLTO | 158599.0 ms | 152723.0 ms | 5875.9 ms | 40636.4 ms |
| Aws_restjson | LLGoFullLTO | 156630.1 ms | 151527.9 ms | 5102.1 ms | 89634.6 ms |
| Aws_restjson | LLGoNoLTO | 146716.4 ms | 141052.3 ms | 5664.2 ms | 37688.5 ms |
| Uber_zap | LLGoFullLTO | 145459.7 ms | 140879.0 ms | 4580.8 ms | 83565.0 ms |
| Uber_zap | LLGoNoLTO | 136902.9 ms | 131774.4 ms | 5128.5 ms | 35170.8 ms |
| Gorm_schema | LLGoFullLTO | 116362.7 ms | 112785.1 ms | 3577.7 ms | 70505.9 ms |
| Gorm_schema | LLGoNoLTO | 110874.2 ms | 106557.1 ms | 4317.1 ms | 28506.9 ms |
| IXGo | Go | 107529.4 ms | 94641.5 ms | 12887.9 ms | 28658.6 ms |
| Toml | LLGoNoLTO | 81415.2 ms | 77919.0 ms | 3496.3 ms | 21289.2 ms |
| Toml | LLGoFullLTO | 77417.7 ms | 74722.3 ms | 2695.4 ms | 44410.6 ms |
| Etcdctl | Go | 54686.3 ms | 48537.8 ms | 6148.5 ms | 15373.0 ms |
| Dustin_humanize | LLGoNoLTO | 53195.5 ms | 50710.9 ms | 2484.6 ms | 13778.3 ms |
| XGo | Go | 51706.3 ms | 45889.7 ms | 5816.6 ms | 14720.7 ms |
| Dustin_humanize | LLGoFullLTO | 51060.7 ms | 49019.1 ms | 2041.5 ms | 27707.7 ms |
| Aws_restjson | Go | 38141.4 ms | 33788.5 ms | 4352.9 ms | 11415.4 ms |
| K8s_workqueue | Go | 35443.5 ms | 31323.2 ms | 4120.3 ms | 10801.3 ms |
| Uber_zap | Go | 34809.5 ms | 31077.4 ms | 3732.1 ms | 10708.1 ms |
| Gorm_schema | Go | 23550.8 ms | 21068.8 ms | 2482.0 ms | 7065.7 ms |
| Toml | Go | 22148.0 ms | 19602.8 ms | 2545.2 ms | 6619.4 ms |
| Dustin_humanize | Go | 18761.2 ms | 16671.2 ms | 2089.9 ms | 5503.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1257013.7 ms | 743896.6 ms | 8 |
| LLGoNoLTO | 1197855.4 ms | 308269.9 ms | 8 |
| Go | 386776.4 ms | 110865.6 ms | 9 |

Dependency download details are in `download-timings.log`.
