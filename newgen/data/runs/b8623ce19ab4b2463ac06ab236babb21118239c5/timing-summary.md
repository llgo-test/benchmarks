## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 352098.7 ms | 339976.7 ms | 12122.0 ms | 206328.6 ms |
| Etcdctl | LLGoNoLTO | 343349.2 ms | 331665.1 ms | 11684.1 ms | 89362.2 ms |
| XGo | LLGoNoLTO | 276020.1 ms | 266413.6 ms | 9606.5 ms | 71574.5 ms |
| XGo | LLGoFullLTO | 273856.4 ms | 264083.3 ms | 9773.1 ms | 153214.0 ms |
| K8s_workqueue | LLGoNoLTO | 203891.1 ms | 196359.7 ms | 7531.4 ms | 53231.1 ms |
| K8s_workqueue | LLGoFullLTO | 203010.9 ms | 195778.0 ms | 7232.9 ms | 116347.0 ms |
| Aws_restjson | LLGoNoLTO | 181853.9 ms | 174438.5 ms | 7415.4 ms | 47177.9 ms |
| Uber_zap | LLGoNoLTO | 180240.4 ms | 173391.7 ms | 6848.7 ms | 46887.3 ms |
| Uber_zap | LLGoFullLTO | 178412.4 ms | 171695.9 ms | 6716.5 ms | 99079.0 ms |
| Aws_restjson | LLGoFullLTO | 177802.3 ms | 170538.8 ms | 7263.5 ms | 96986.5 ms |
| Gorm_schema | LLGoNoLTO | 129857.6 ms | 124976.4 ms | 4881.1 ms | 33774.9 ms |
| Gorm_schema | LLGoFullLTO | 129789.3 ms | 124578.0 ms | 5211.3 ms | 74765.7 ms |
| IXGo | Go | 128650.6 ms | 106866.0 ms | 21784.6 ms | 34589.3 ms |
| Toml | LLGoNoLTO | 97021.4 ms | 92884.5 ms | 4136.9 ms | 25294.8 ms |
| Toml | LLGoFullLTO | 95392.9 ms | 91280.4 ms | 4112.5 ms | 52071.1 ms |
| Etcdctl | Go | 66035.6 ms | 55722.1 ms | 10313.5 ms | 18917.0 ms |
| Dustin_humanize | LLGoNoLTO | 64917.5 ms | 61662.0 ms | 3255.5 ms | 17200.6 ms |
| Dustin_humanize | LLGoFullLTO | 61899.5 ms | 58692.6 ms | 3206.9 ms | 32287.6 ms |
| XGo | Go | 58923.7 ms | 49792.0 ms | 9131.7 ms | 16897.6 ms |
| Aws_restjson | Go | 45694.0 ms | 38325.8 ms | 7368.2 ms | 13830.3 ms |
| K8s_workqueue | Go | 40947.6 ms | 34359.1 ms | 6588.5 ms | 12664.8 ms |
| Uber_zap | Go | 40664.5 ms | 34195.3 ms | 6469.2 ms | 12832.3 ms |
| Gorm_schema | Go | 27647.6 ms | 23276.6 ms | 4371.0 ms | 8476.9 ms |
| Toml | Go | 26107.8 ms | 21810.7 ms | 4297.1 ms | 7911.4 ms |
| Dustin_humanize | Go | 20797.2 ms | 17515.4 ms | 3281.8 ms | 6315.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1477151.2 ms | 384503.3 ms | 8 |
| LLGoFullLTO | 1472262.4 ms | 831079.4 ms | 8 |
| Go | 455468.6 ms | 132434.6 ms | 9 |

Dependency download details are in `download-timings.log`.
