## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 437769.2 ms | 420418.2 ms | 17351.0 ms | 112994.1 ms |
| Etcdctl | LLGoFullLTO | 428230.7 ms | 414215.8 ms | 14014.9 ms | 247963.9 ms |
| XGo | LLGoNoLTO | 326494.4 ms | 313518.2 ms | 12976.2 ms | 83942.3 ms |
| XGo | LLGoFullLTO | 318862.3 ms | 307786.1 ms | 11076.2 ms | 178520.1 ms |
| K8s_workqueue | LLGoFullLTO | 237762.0 ms | 229479.5 ms | 8282.5 ms | 133885.0 ms |
| K8s_workqueue | LLGoNoLTO | 234286.2 ms | 224540.1 ms | 9746.1 ms | 60125.4 ms |
| Aws_restjson | LLGoNoLTO | 218211.8 ms | 208470.1 ms | 9741.7 ms | 56197.3 ms |
| Aws_restjson | LLGoFullLTO | 213353.3 ms | 205103.0 ms | 8250.3 ms | 116012.2 ms |
| Uber_zap | LLGoNoLTO | 204032.3 ms | 194967.3 ms | 9065.1 ms | 52406.2 ms |
| Uber_zap | LLGoFullLTO | 201815.2 ms | 194101.8 ms | 7713.4 ms | 110862.0 ms |
| IXGo | Go | 172563.3 ms | 146426.3 ms | 26137.0 ms | 46272.2 ms |
| Gorm_schema | LLGoNoLTO | 162148.5 ms | 154863.4 ms | 7285.0 ms | 41661.8 ms |
| Gorm_schema | LLGoFullLTO | 157539.7 ms | 151562.2 ms | 5977.5 ms | 89911.0 ms |
| Toml | LLGoNoLTO | 118090.9 ms | 112349.1 ms | 5741.8 ms | 30404.4 ms |
| Toml | LLGoFullLTO | 114216.3 ms | 109251.7 ms | 4964.7 ms | 62281.4 ms |
| Etcdctl | Go | 86306.9 ms | 74054.2 ms | 12252.7 ms | 24440.8 ms |
| Dustin_humanize | LLGoNoLTO | 81281.7 ms | 76763.3 ms | 4518.4 ms | 20962.6 ms |
| XGo | Go | 76298.6 ms | 65814.1 ms | 10484.5 ms | 21554.5 ms |
| Dustin_humanize | LLGoFullLTO | 76241.9 ms | 72390.3 ms | 3851.7 ms | 39557.8 ms |
| Aws_restjson | Go | 60147.3 ms | 51303.9 ms | 8843.4 ms | 18456.6 ms |
| Uber_zap | Go | 53370.0 ms | 45838.1 ms | 7531.9 ms | 16502.9 ms |
| K8s_workqueue | Go | 52926.2 ms | 45266.2 ms | 7660.0 ms | 16047.4 ms |
| Gorm_schema | Go | 37136.9 ms | 32021.1 ms | 5115.9 ms | 11253.8 ms |
| Toml | Go | 34086.2 ms | 28946.9 ms | 5139.3 ms | 10385.3 ms |
| Dustin_humanize | Go | 28340.7 ms | 24431.4 ms | 3909.3 ms | 8395.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1782315.0 ms | 458694.1 ms | 8 |
| LLGoFullLTO | 1748021.6 ms | 978993.4 ms | 8 |
| Go | 601176.2 ms | 173308.5 ms | 9 |

Dependency download details are in `download-timings.log`.
