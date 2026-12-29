## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 478050.9 ms | 453597.3 ms | 24453.7 ms | 124776.1 ms |
| Etcdctl | LLGoFullLTO | 474220.9 ms | 448153.5 ms | 26067.3 ms | 261888.0 ms |
| XGo | LLGoFullLTO | 379179.1 ms | 359125.6 ms | 20053.5 ms | 203300.8 ms |
| XGo | LLGoNoLTO | 370294.2 ms | 350162.5 ms | 20131.8 ms | 96503.3 ms |
| K8s_workqueue | LLGoFullLTO | 289372.0 ms | 273780.5 ms | 15591.5 ms | 155887.4 ms |
| K8s_workqueue | LLGoNoLTO | 281120.4 ms | 266103.1 ms | 15017.4 ms | 73144.2 ms |
| Uber_zap | LLGoNoLTO | 242627.4 ms | 229028.6 ms | 13598.8 ms | 63512.7 ms |
| Aws_restjson | LLGoNoLTO | 240424.1 ms | 227065.0 ms | 13359.1 ms | 62681.1 ms |
| Aws_restjson | LLGoFullLTO | 237723.0 ms | 223872.6 ms | 13850.4 ms | 123533.0 ms |
| Uber_zap | LLGoFullLTO | 233963.6 ms | 220820.0 ms | 13143.6 ms | 123322.2 ms |
| Gorm_schema | LLGoNoLTO | 190103.5 ms | 179378.7 ms | 10724.8 ms | 49438.8 ms |
| Gorm_schema | LLGoFullLTO | 176066.6 ms | 165861.1 ms | 10205.5 ms | 94938.9 ms |
| IXGo | Go | 135215.0 ms | 112464.5 ms | 22750.4 ms | 36468.4 ms |
| Toml | LLGoNoLTO | 129238.1 ms | 121624.3 ms | 7613.8 ms | 33857.4 ms |
| Toml | LLGoFullLTO | 118163.8 ms | 110690.5 ms | 7473.3 ms | 61048.4 ms |
| Dustin_humanize | LLGoNoLTO | 83601.5 ms | 77889.5 ms | 5712.0 ms | 21980.5 ms |
| Dustin_humanize | LLGoFullLTO | 78286.2 ms | 72655.1 ms | 5631.1 ms | 38618.1 ms |
| Etcdctl | Go | 68945.6 ms | 57757.8 ms | 11187.8 ms | 19724.8 ms |
| XGo | Go | 60998.4 ms | 51438.1 ms | 9560.4 ms | 18076.2 ms |
| Aws_restjson | Go | 46111.4 ms | 38776.8 ms | 7334.6 ms | 13941.7 ms |
| K8s_workqueue | Go | 43951.1 ms | 36839.4 ms | 7111.7 ms | 13482.0 ms |
| Uber_zap | Go | 42664.5 ms | 35869.8 ms | 6794.7 ms | 13321.6 ms |
| Gorm_schema | Go | 28658.7 ms | 24124.4 ms | 4534.3 ms | 8737.3 ms |
| Toml | Go | 27722.7 ms | 23261.2 ms | 4461.4 ms | 8496.5 ms |
| Dustin_humanize | Go | 22013.0 ms | 18604.6 ms | 3408.4 ms | 6630.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2015460.2 ms | 525894.3 ms | 8 |
| LLGoFullLTO | 1986975.1 ms | 1062536.8 ms | 8 |
| Go | 476280.4 ms | 138879.3 ms | 9 |

Dependency download details are in `download-timings.log`.
