## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 333922.3 ms | 325538.6 ms | 8383.7 ms | 204893.6 ms |
| Etcdctl | LLGoNoLTO | 308539.8 ms | 300618.0 ms | 7921.8 ms | 79958.6 ms |
| XGo | LLGoFullLTO | 267354.1 ms | 260177.5 ms | 7176.6 ms | 153604.1 ms |
| XGo | LLGoNoLTO | 251100.7 ms | 244198.8 ms | 6901.9 ms | 64713.1 ms |
| K8s_workqueue | LLGoFullLTO | 191713.0 ms | 186515.8 ms | 5197.2 ms | 113840.5 ms |
| K8s_workqueue | LLGoNoLTO | 180198.1 ms | 174993.5 ms | 5204.5 ms | 46491.3 ms |
| Uber_zap | LLGoFullLTO | 170648.5 ms | 165610.0 ms | 5038.5 ms | 98171.3 ms |
| Aws_restjson | LLGoFullLTO | 167965.3 ms | 162745.2 ms | 5220.1 ms | 95724.5 ms |
| Uber_zap | LLGoNoLTO | 164785.7 ms | 159856.6 ms | 4929.1 ms | 42659.7 ms |
| Aws_restjson | LLGoNoLTO | 163237.9 ms | 158101.3 ms | 5136.6 ms | 42205.9 ms |
| Gorm_schema | LLGoFullLTO | 123550.4 ms | 119927.2 ms | 3623.2 ms | 73273.2 ms |
| Gorm_schema | LLGoNoLTO | 118567.4 ms | 115013.2 ms | 3554.2 ms | 30764.9 ms |
| IXGo | Go | 107508.8 ms | 94519.2 ms | 12989.6 ms | 28712.0 ms |
| Toml | LLGoFullLTO | 88064.2 ms | 85136.1 ms | 2928.1 ms | 49420.2 ms |
| Toml | LLGoNoLTO | 87608.5 ms | 84782.6 ms | 2825.9 ms | 22832.2 ms |
| Dustin_humanize | LLGoNoLTO | 58609.5 ms | 56417.5 ms | 2192.0 ms | 15397.1 ms |
| Dustin_humanize | LLGoFullLTO | 58380.8 ms | 56101.4 ms | 2279.4 ms | 31153.9 ms |
| Etcdctl | Go | 56318.0 ms | 49814.4 ms | 6503.6 ms | 16117.5 ms |
| XGo | Go | 52102.0 ms | 46037.1 ms | 6064.9 ms | 14780.7 ms |
| Aws_restjson | Go | 39497.8 ms | 34851.6 ms | 4646.2 ms | 11805.7 ms |
| K8s_workqueue | Go | 35936.9 ms | 31767.3 ms | 4169.6 ms | 10921.0 ms |
| Uber_zap | Go | 35671.5 ms | 31684.5 ms | 3987.0 ms | 10999.8 ms |
| Gorm_schema | Go | 24332.0 ms | 21606.7 ms | 2725.3 ms | 7321.4 ms |
| Toml | Go | 21926.3 ms | 19477.8 ms | 2448.5 ms | 6543.8 ms |
| Dustin_humanize | Go | 18594.4 ms | 16499.4 ms | 2094.9 ms | 5472.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1401598.6 ms | 820081.2 ms | 8 |
| LLGoNoLTO | 1332647.7 ms | 345022.7 ms | 8 |
| Go | 391887.7 ms | 112673.8 ms | 9 |

Dependency download details are in `download-timings.log`.
