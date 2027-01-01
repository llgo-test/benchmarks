## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 319911.7 ms | 308236.1 ms | 11675.6 ms | 192112.3 ms |
| Etcdctl | LLGoNoLTO | 310772.1 ms | 299248.0 ms | 11524.2 ms | 80481.2 ms |
| XGo | LLGoFullLTO | 243663.9 ms | 234560.8 ms | 9103.1 ms | 140739.9 ms |
| XGo | LLGoNoLTO | 243562.5 ms | 234193.5 ms | 9369.0 ms | 62967.2 ms |
| K8s_workqueue | LLGoFullLTO | 173864.1 ms | 166835.8 ms | 7028.3 ms | 100149.9 ms |
| K8s_workqueue | LLGoNoLTO | 170556.5 ms | 163607.4 ms | 6949.0 ms | 43699.7 ms |
| Aws_restjson | LLGoNoLTO | 164070.4 ms | 156876.9 ms | 7193.5 ms | 42185.2 ms |
| Aws_restjson | LLGoFullLTO | 163360.4 ms | 156193.7 ms | 7166.7 ms | 91796.8 ms |
| Uber_zap | LLGoFullLTO | 162358.1 ms | 155697.6 ms | 6660.5 ms | 91964.1 ms |
| Uber_zap | LLGoNoLTO | 161009.8 ms | 154453.4 ms | 6556.4 ms | 41330.2 ms |
| IXGo | Go | 127577.8 ms | 105956.0 ms | 21621.8 ms | 34791.3 ms |
| Gorm_schema | LLGoFullLTO | 117686.6 ms | 112810.2 ms | 4876.5 ms | 68881.9 ms |
| Gorm_schema | LLGoNoLTO | 116709.4 ms | 111930.6 ms | 4778.8 ms | 29956.4 ms |
| Toml | LLGoNoLTO | 85032.6 ms | 81030.7 ms | 4001.9 ms | 22016.6 ms |
| Toml | LLGoFullLTO | 82250.0 ms | 78222.5 ms | 4027.5 ms | 45766.6 ms |
| Etcdctl | Go | 63917.6 ms | 53816.8 ms | 10100.8 ms | 18245.5 ms |
| XGo | Go | 58404.0 ms | 49279.7 ms | 9124.3 ms | 16647.5 ms |
| Dustin_humanize | LLGoNoLTO | 57525.9 ms | 54310.6 ms | 3215.3 ms | 14898.6 ms |
| Dustin_humanize | LLGoFullLTO | 54928.9 ms | 51766.5 ms | 3162.4 ms | 28973.9 ms |
| Aws_restjson | Go | 44733.7 ms | 37413.6 ms | 7320.1 ms | 13594.4 ms |
| Uber_zap | Go | 41026.6 ms | 34458.3 ms | 6568.4 ms | 12998.8 ms |
| K8s_workqueue | Go | 40734.6 ms | 33916.8 ms | 6817.8 ms | 12481.8 ms |
| Gorm_schema | Go | 27138.6 ms | 22917.4 ms | 4221.2 ms | 8338.9 ms |
| Toml | Go | 25536.9 ms | 21269.2 ms | 4267.7 ms | 7876.8 ms |
| Dustin_humanize | Go | 20877.3 ms | 17616.3 ms | 3261.0 ms | 6247.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1318023.7 ms | 760385.5 ms | 8 |
| LLGoNoLTO | 1309239.2 ms | 337535.3 ms | 8 |
| Go | 449947.1 ms | 131222.6 ms | 9 |

Dependency download details are in `download-timings.log`.
