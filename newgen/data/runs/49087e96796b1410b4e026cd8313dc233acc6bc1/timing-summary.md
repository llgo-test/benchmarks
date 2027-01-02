## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 474473.3 ms | 460032.6 ms | 14440.7 ms | 280777.1 ms |
| Etcdctl | LLGoNoLTO | 472898.3 ms | 458339.5 ms | 14558.9 ms | 121825.3 ms |
| XGo | LLGoNoLTO | 351695.4 ms | 340329.4 ms | 11366.0 ms | 90260.1 ms |
| XGo | LLGoFullLTO | 346998.0 ms | 335452.6 ms | 11545.4 ms | 197956.9 ms |
| K8s_workqueue | LLGoFullLTO | 256246.5 ms | 247430.2 ms | 8816.3 ms | 146507.2 ms |
| K8s_workqueue | LLGoNoLTO | 256046.2 ms | 247572.8 ms | 8473.4 ms | 65583.0 ms |
| Aws_restjson | LLGoNoLTO | 234852.3 ms | 226116.6 ms | 8735.7 ms | 60216.9 ms |
| Aws_restjson | LLGoFullLTO | 231463.4 ms | 222698.3 ms | 8765.0 ms | 128529.4 ms |
| Uber_zap | LLGoNoLTO | 216899.9 ms | 208937.6 ms | 7962.3 ms | 55547.4 ms |
| Uber_zap | LLGoFullLTO | 215642.5 ms | 207749.6 ms | 7892.9 ms | 119710.5 ms |
| Gorm_schema | LLGoNoLTO | 176764.4 ms | 170544.4 ms | 6220.0 ms | 45362.5 ms |
| Gorm_schema | LLGoFullLTO | 174047.8 ms | 167815.0 ms | 6232.8 ms | 100849.3 ms |
| IXGo | Go | 169515.8 ms | 143950.9 ms | 25564.9 ms | 45608.3 ms |
| Toml | LLGoNoLTO | 125635.0 ms | 120727.0 ms | 4908.0 ms | 32203.6 ms |
| Toml | LLGoFullLTO | 120335.2 ms | 115309.7 ms | 5025.5 ms | 66617.3 ms |
| Dustin_humanize | LLGoNoLTO | 84732.8 ms | 80741.0 ms | 3991.8 ms | 21822.6 ms |
| Etcdctl | Go | 84286.1 ms | 72325.9 ms | 11960.2 ms | 23870.1 ms |
| Dustin_humanize | LLGoFullLTO | 80096.6 ms | 76115.4 ms | 3981.2 ms | 42274.6 ms |
| XGo | Go | 76479.1 ms | 65946.9 ms | 10532.2 ms | 21738.1 ms |
| Aws_restjson | Go | 59314.9 ms | 50728.9 ms | 8586.0 ms | 17799.1 ms |
| Uber_zap | Go | 53648.6 ms | 46033.9 ms | 7614.7 ms | 16640.0 ms |
| K8s_workqueue | Go | 53512.3 ms | 45782.3 ms | 7729.9 ms | 16270.5 ms |
| Gorm_schema | Go | 36119.6 ms | 31128.2 ms | 4991.4 ms | 10881.5 ms |
| Toml | Go | 34022.0 ms | 28985.0 ms | 5037.0 ms | 10228.1 ms |
| Dustin_humanize | Go | 27596.7 ms | 23775.1 ms | 3821.6 ms | 8135.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1919524.3 ms | 492821.4 ms | 8 |
| LLGoFullLTO | 1899303.3 ms | 1083222.3 ms | 8 |
| Go | 594495.0 ms | 171171.4 ms | 9 |

Dependency download details are in `download-timings.log`.
