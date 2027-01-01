## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 335287.0 ms | 323507.7 ms | 11779.2 ms | 202279.6 ms |
| Etcdctl | LLGoNoLTO | 312018.5 ms | 300200.3 ms | 11818.2 ms | 80841.4 ms |
| XGo | LLGoNoLTO | 245414.6 ms | 236096.4 ms | 9318.2 ms | 63688.8 ms |
| XGo | LLGoFullLTO | 244276.1 ms | 235075.1 ms | 9201.0 ms | 141689.1 ms |
| K8s_workqueue | LLGoFullLTO | 175357.4 ms | 168347.4 ms | 7010.1 ms | 101471.4 ms |
| K8s_workqueue | LLGoNoLTO | 174833.8 ms | 167656.4 ms | 7177.4 ms | 44954.1 ms |
| Uber_zap | LLGoFullLTO | 173902.0 ms | 166959.5 ms | 6942.5 ms | 100407.2 ms |
| Aws_restjson | LLGoFullLTO | 167986.9 ms | 160686.2 ms | 7300.7 ms | 94322.1 ms |
| Aws_restjson | LLGoNoLTO | 167782.7 ms | 160430.1 ms | 7352.7 ms | 43191.0 ms |
| Uber_zap | LLGoNoLTO | 163090.3 ms | 156441.9 ms | 6648.4 ms | 41901.5 ms |
| IXGo | Go | 132386.1 ms | 110644.5 ms | 21741.5 ms | 35674.4 ms |
| Gorm_schema | LLGoFullLTO | 122538.8 ms | 117607.1 ms | 4931.7 ms | 72258.4 ms |
| Gorm_schema | LLGoNoLTO | 119021.0 ms | 113843.8 ms | 5177.3 ms | 30629.5 ms |
| Toml | LLGoNoLTO | 86484.4 ms | 82366.9 ms | 4117.4 ms | 22423.7 ms |
| Toml | LLGoFullLTO | 86273.3 ms | 82240.1 ms | 4033.3 ms | 48282.2 ms |
| Etcdctl | Go | 63896.6 ms | 53761.5 ms | 10135.1 ms | 18301.1 ms |
| Dustin_humanize | LLGoNoLTO | 59421.5 ms | 56126.6 ms | 3294.9 ms | 15395.4 ms |
| XGo | Go | 59057.7 ms | 50070.7 ms | 8987.0 ms | 17060.5 ms |
| Dustin_humanize | LLGoFullLTO | 55924.6 ms | 52804.9 ms | 3119.7 ms | 29580.9 ms |
| Aws_restjson | Go | 45259.6 ms | 38034.5 ms | 7225.0 ms | 13845.1 ms |
| K8s_workqueue | Go | 41267.6 ms | 34629.0 ms | 6638.6 ms | 12783.8 ms |
| Uber_zap | Go | 40292.5 ms | 33982.7 ms | 6309.8 ms | 12946.3 ms |
| Gorm_schema | Go | 27874.2 ms | 23604.3 ms | 4269.9 ms | 8550.3 ms |
| Toml | Go | 26079.9 ms | 21828.7 ms | 4251.2 ms | 8100.8 ms |
| Dustin_humanize | Go | 20924.0 ms | 17739.9 ms | 3184.1 ms | 6330.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1361546.1 ms | 790290.9 ms | 8 |
| LLGoNoLTO | 1328066.8 ms | 343025.5 ms | 8 |
| Go | 457038.2 ms | 133592.6 ms | 9 |

Dependency download details are in `download-timings.log`.
