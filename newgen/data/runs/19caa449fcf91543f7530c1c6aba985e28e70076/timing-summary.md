## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 446870.8 ms | 432333.0 ms | 14537.8 ms | 261461.1 ms |
| Etcdctl | LLGoNoLTO | 440842.1 ms | 423216.9 ms | 17625.2 ms | 113795.9 ms |
| XGo | LLGoNoLTO | 344745.1 ms | 330759.5 ms | 13985.6 ms | 88952.5 ms |
| XGo | LLGoFullLTO | 327919.8 ms | 316458.3 ms | 11461.5 ms | 183570.0 ms |
| K8s_workqueue | LLGoFullLTO | 252651.1 ms | 243822.7 ms | 8828.4 ms | 143630.7 ms |
| K8s_workqueue | LLGoNoLTO | 244143.0 ms | 233903.3 ms | 10239.7 ms | 62686.0 ms |
| Aws_restjson | LLGoFullLTO | 229298.0 ms | 220081.4 ms | 9216.5 ms | 126043.8 ms |
| Aws_restjson | LLGoNoLTO | 227821.6 ms | 217656.3 ms | 10165.3 ms | 58874.5 ms |
| Uber_zap | LLGoNoLTO | 211454.3 ms | 201938.7 ms | 9515.6 ms | 54555.0 ms |
| Uber_zap | LLGoFullLTO | 203973.0 ms | 196080.5 ms | 7892.5 ms | 111757.8 ms |
| IXGo | Go | 173067.7 ms | 146918.9 ms | 26148.8 ms | 46479.3 ms |
| Gorm_schema | LLGoNoLTO | 165798.3 ms | 158521.1 ms | 7277.2 ms | 42654.8 ms |
| Gorm_schema | LLGoFullLTO | 164604.2 ms | 158669.8 ms | 5934.4 ms | 94587.0 ms |
| Toml | LLGoNoLTO | 118958.7 ms | 113135.3 ms | 5823.5 ms | 30604.5 ms |
| Toml | LLGoFullLTO | 113547.2 ms | 108657.9 ms | 4889.2 ms | 61889.3 ms |
| Etcdctl | Go | 89346.6 ms | 76650.7 ms | 12695.9 ms | 25456.6 ms |
| Dustin_humanize | LLGoNoLTO | 83069.6 ms | 78518.2 ms | 4551.4 ms | 21492.4 ms |
| XGo | Go | 78565.6 ms | 67629.7 ms | 10935.9 ms | 22424.6 ms |
| Dustin_humanize | LLGoFullLTO | 78220.5 ms | 74073.1 ms | 4147.3 ms | 40924.0 ms |
| Aws_restjson | Go | 59984.6 ms | 51192.0 ms | 8792.6 ms | 18184.9 ms |
| Uber_zap | Go | 55609.6 ms | 47697.4 ms | 7912.1 ms | 17339.8 ms |
| K8s_workqueue | Go | 54994.2 ms | 47070.3 ms | 7923.9 ms | 16868.1 ms |
| Gorm_schema | Go | 37335.7 ms | 32126.7 ms | 5209.0 ms | 11365.5 ms |
| Toml | Go | 36033.7 ms | 30695.2 ms | 5338.5 ms | 11079.1 ms |
| Dustin_humanize | Go | 28757.6 ms | 24743.0 ms | 4014.5 ms | 8596.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1836832.7 ms | 473615.7 ms | 8 |
| LLGoFullLTO | 1817084.5 ms | 1023863.8 ms | 8 |
| Go | 613695.2 ms | 177794.2 ms | 9 |

Dependency download details are in `download-timings.log`.
