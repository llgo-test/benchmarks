## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 331548.1 ms | 323655.6 ms | 7892.5 ms | 204884.8 ms |
| Etcdctl | LLGoNoLTO | 308582.7 ms | 300718.6 ms | 7864.1 ms | 79183.4 ms |
| XGo | LLGoFullLTO | 246226.9 ms | 239776.6 ms | 6450.4 ms | 143767.1 ms |
| XGo | LLGoNoLTO | 241054.6 ms | 234481.5 ms | 6573.0 ms | 61977.0 ms |
| K8s_workqueue | LLGoFullLTO | 182072.6 ms | 177451.9 ms | 4620.8 ms | 108685.1 ms |
| K8s_workqueue | LLGoNoLTO | 173294.2 ms | 168664.4 ms | 4629.8 ms | 44257.3 ms |
| Aws_restjson | LLGoFullLTO | 164352.3 ms | 159609.5 ms | 4742.8 ms | 93563.5 ms |
| Aws_restjson | LLGoNoLTO | 164191.0 ms | 159250.0 ms | 4941.0 ms | 42082.5 ms |
| Uber_zap | LLGoFullLTO | 161294.5 ms | 157001.9 ms | 4292.6 ms | 92209.1 ms |
| Uber_zap | LLGoNoLTO | 157163.6 ms | 152846.6 ms | 4317.0 ms | 40240.5 ms |
| Gorm_schema | LLGoFullLTO | 116975.4 ms | 113846.0 ms | 3129.4 ms | 70091.9 ms |
| Gorm_schema | LLGoNoLTO | 114075.4 ms | 110766.9 ms | 3308.5 ms | 29163.6 ms |
| IXGo | Go | 103587.1 ms | 91927.0 ms | 11660.1 ms | 27617.6 ms |
| Toml | LLGoNoLTO | 83804.4 ms | 81113.1 ms | 2691.2 ms | 21504.6 ms |
| Toml | LLGoFullLTO | 81614.0 ms | 79030.6 ms | 2583.3 ms | 45738.3 ms |
| Dustin_humanize | LLGoNoLTO | 56260.6 ms | 54215.5 ms | 2045.1 ms | 14431.0 ms |
| Dustin_humanize | LLGoFullLTO | 54389.5 ms | 52380.7 ms | 2008.8 ms | 28909.7 ms |
| Etcdctl | Go | 53001.2 ms | 47146.0 ms | 5855.2 ms | 14935.6 ms |
| XGo | Go | 48922.4 ms | 43642.7 ms | 5279.7 ms | 13768.5 ms |
| Aws_restjson | Go | 37525.1 ms | 33253.3 ms | 4271.9 ms | 11199.6 ms |
| Uber_zap | Go | 33788.2 ms | 30299.4 ms | 3488.7 ms | 10312.7 ms |
| K8s_workqueue | Go | 33637.2 ms | 29900.0 ms | 3737.2 ms | 10153.4 ms |
| Gorm_schema | Go | 22820.2 ms | 20476.1 ms | 2344.1 ms | 6800.5 ms |
| Toml | Go | 21539.1 ms | 19166.3 ms | 2372.8 ms | 6467.4 ms |
| Dustin_humanize | Go | 17407.1 ms | 15502.4 ms | 1904.6 ms | 5136.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1338473.4 ms | 787849.5 ms | 8 |
| LLGoNoLTO | 1298426.4 ms | 332839.9 ms | 8 |
| Go | 372227.6 ms | 106392.0 ms | 9 |

Dependency download details are in `download-timings.log`.
