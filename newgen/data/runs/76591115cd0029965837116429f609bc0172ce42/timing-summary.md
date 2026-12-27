## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 464374.2 ms | 447956.0 ms | 16418.2 ms | 358753.8 ms |
| XGo | LLGoFullLTO | 364579.2 ms | 350756.0 ms | 13823.2 ms | 283616.5 ms |
| Aws_restjson | LLGoFullLTO | 351653.1 ms | 342786.2 ms | 8866.9 ms | 284200.4 ms |
| K8s_workqueue | LLGoFullLTO | 269298.0 ms | 258889.3 ms | 10408.7 ms | 209646.7 ms |
| Etcdctl | LLGoNoLTO | 238087.5 ms | 220740.4 ms | 17347.1 ms | 62725.1 ms |
| Uber_zap | LLGoFullLTO | 218221.1 ms | 209562.4 ms | 8658.7 ms | 166909.4 ms |
| XGo | LLGoNoLTO | 184584.7 ms | 170310.2 ms | 14274.5 ms | 48500.9 ms |
| Gorm_schema | LLGoFullLTO | 169748.7 ms | 163315.5 ms | 6433.2 ms | 131198.4 ms |
| Aws_restjson | LLGoNoLTO | 148497.0 ms | 139277.4 ms | 9219.6 ms | 40395.1 ms |
| K8s_workqueue | LLGoNoLTO | 137304.5 ms | 127071.0 ms | 10233.6 ms | 36150.7 ms |
| Uber_zap | LLGoNoLTO | 118595.6 ms | 109410.3 ms | 9185.3 ms | 31493.5 ms |
| Toml | LLGoFullLTO | 113638.5 ms | 108853.3 ms | 4785.2 ms | 85693.2 ms |
| IXGo | Go | 110677.5 ms | 96898.1 ms | 13779.3 ms | 29585.0 ms |
| Gorm_schema | LLGoNoLTO | 92840.7 ms | 85408.7 ms | 7432.0 ms | 24500.9 ms |
| Dustin_humanize | LLGoFullLTO | 66496.2 ms | 63326.5 ms | 3169.7 ms | 47781.8 ms |
| Toml | LLGoNoLTO | 63467.5 ms | 58417.2 ms | 5050.3 ms | 16785.9 ms |
| Etcdctl | Go | 55187.8 ms | 49013.6 ms | 6174.2 ms | 15572.3 ms |
| XGo | Go | 52791.3 ms | 46676.0 ms | 6115.3 ms | 15202.0 ms |
| Dustin_humanize | LLGoNoLTO | 41141.5 ms | 37541.5 ms | 3600.1 ms | 10989.6 ms |
| Aws_restjson | Go | 40632.6 ms | 35885.2 ms | 4747.4 ms | 12243.6 ms |
| K8s_workqueue | Go | 36780.8 ms | 32330.8 ms | 4450.0 ms | 11330.2 ms |
| Uber_zap | Go | 35173.5 ms | 31179.6 ms | 3994.0 ms | 10875.5 ms |
| Gorm_schema | Go | 24386.5 ms | 21649.4 ms | 2737.1 ms | 7470.9 ms |
| Toml | Go | 23443.2 ms | 20620.8 ms | 2822.4 ms | 7092.6 ms |
| Dustin_humanize | Go | 18507.5 ms | 16448.9 ms | 2058.5 ms | 5491.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2018009.0 ms | 1567800.1 ms | 8 |
| LLGoNoLTO | 1024519.0 ms | 271541.8 ms | 8 |
| Go | 397580.6 ms | 114863.2 ms | 9 |

Dependency download details are in `download-timings.log`.
