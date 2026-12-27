## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 523575.0 ms | 493341.3 ms | 30233.7 ms | 379376.3 ms |
| XGo | LLGoFullLTO | 416099.0 ms | 391259.8 ms | 24839.2 ms | 302003.3 ms |
| Aws_restjson | LLGoFullLTO | 350285.6 ms | 335133.1 ms | 15152.5 ms | 267742.3 ms |
| Etcdctl | LLGoNoLTO | 303894.0 ms | 273156.0 ms | 30738.0 ms | 80858.8 ms |
| K8s_workqueue | LLGoFullLTO | 296368.2 ms | 279119.6 ms | 17248.7 ms | 218514.3 ms |
| XGo | LLGoNoLTO | 255718.2 ms | 229635.5 ms | 26082.8 ms | 67789.8 ms |
| Uber_zap | LLGoFullLTO | 244915.7 ms | 229773.4 ms | 15142.3 ms | 176471.7 ms |
| Gorm_schema | LLGoFullLTO | 199405.4 ms | 187364.7 ms | 12040.7 ms | 146876.1 ms |
| Aws_restjson | LLGoNoLTO | 190798.1 ms | 173694.1 ms | 17103.9 ms | 52324.0 ms |
| K8s_workqueue | LLGoNoLTO | 175246.9 ms | 156811.6 ms | 18435.2 ms | 46568.7 ms |
| Uber_zap | LLGoNoLTO | 151652.0 ms | 135712.0 ms | 15940.0 ms | 40634.7 ms |
| IXGo | Go | 128895.0 ms | 106858.7 ms | 22036.3 ms | 34769.8 ms |
| Toml | LLGoFullLTO | 125834.1 ms | 117721.4 ms | 8112.6 ms | 90013.4 ms |
| Gorm_schema | LLGoNoLTO | 118317.5 ms | 105808.6 ms | 12508.9 ms | 31392.7 ms |
| Toml | LLGoNoLTO | 79649.4 ms | 70665.4 ms | 8984.1 ms | 21200.0 ms |
| Dustin_humanize | LLGoFullLTO | 76177.8 ms | 70200.3 ms | 5977.5 ms | 51543.9 ms |
| Etcdctl | Go | 65920.4 ms | 55405.7 ms | 10514.7 ms | 18892.0 ms |
| XGo | Go | 59559.3 ms | 50434.7 ms | 9124.6 ms | 17255.1 ms |
| Dustin_humanize | LLGoNoLTO | 54572.7 ms | 48140.6 ms | 6432.1 ms | 14665.4 ms |
| Aws_restjson | Go | 45466.1 ms | 38052.5 ms | 7413.6 ms | 13888.5 ms |
| Uber_zap | Go | 42246.0 ms | 35533.9 ms | 6712.2 ms | 13340.4 ms |
| K8s_workqueue | Go | 41970.8 ms | 35155.7 ms | 6815.1 ms | 13113.4 ms |
| Gorm_schema | Go | 28097.5 ms | 23686.1 ms | 4411.4 ms | 8648.5 ms |
| Toml | Go | 25865.6 ms | 21696.3 ms | 4169.2 ms | 8102.6 ms |
| Dustin_humanize | Go | 22011.7 ms | 18471.3 ms | 3540.3 ms | 6709.5 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2232660.7 ms | 1632541.2 ms | 8 |
| LLGoNoLTO | 1329848.8 ms | 355434.1 ms | 8 |
| Go | 460032.4 ms | 134719.8 ms | 9 |

Dependency download details are in `download-timings.log`.
