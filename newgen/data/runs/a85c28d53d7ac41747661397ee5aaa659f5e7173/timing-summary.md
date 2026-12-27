## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 480408.9 ms | 459212.1 ms | 21196.8 ms | 357771.8 ms |
| XGo | LLGoFullLTO | 373434.4 ms | 356263.3 ms | 17171.1 ms | 277334.7 ms |
| Aws_restjson | LLGoFullLTO | 353262.3 ms | 342027.8 ms | 11234.5 ms | 280427.3 ms |
| K8s_workqueue | LLGoFullLTO | 264969.9 ms | 253266.8 ms | 11703.1 ms | 198656.1 ms |
| Etcdctl | LLGoNoLTO | 254698.3 ms | 234131.9 ms | 20566.5 ms | 66706.2 ms |
| Uber_zap | LLGoFullLTO | 222978.7 ms | 212284.5 ms | 10694.2 ms | 164328.1 ms |
| XGo | LLGoNoLTO | 207655.4 ms | 189798.5 ms | 17856.8 ms | 54450.3 ms |
| Gorm_schema | LLGoFullLTO | 175265.0 ms | 167719.4 ms | 7545.6 ms | 133074.1 ms |
| Aws_restjson | LLGoNoLTO | 154590.6 ms | 143306.6 ms | 11284.1 ms | 41575.7 ms |
| K8s_workqueue | LLGoNoLTO | 145581.2 ms | 133118.7 ms | 12462.5 ms | 38125.9 ms |
| Uber_zap | LLGoNoLTO | 126909.9 ms | 115840.4 ms | 11069.5 ms | 33526.4 ms |
| Toml | LLGoFullLTO | 115015.4 ms | 109595.5 ms | 5419.9 ms | 84267.7 ms |
| IXGo | Go | 107314.5 ms | 94407.3 ms | 12907.3 ms | 28916.1 ms |
| Gorm_schema | LLGoNoLTO | 98074.5 ms | 89376.0 ms | 8698.4 ms | 25799.2 ms |
| Dustin_humanize | LLGoFullLTO | 69293.7 ms | 65509.9 ms | 3783.8 ms | 48572.1 ms |
| Toml | LLGoNoLTO | 66117.0 ms | 60163.0 ms | 5954.0 ms | 17401.3 ms |
| Etcdctl | Go | 55480.9 ms | 49159.3 ms | 6321.5 ms | 15599.2 ms |
| XGo | Go | 50454.5 ms | 44811.8 ms | 5642.7 ms | 14281.1 ms |
| Dustin_humanize | LLGoNoLTO | 43859.6 ms | 39806.2 ms | 4053.4 ms | 11576.7 ms |
| Aws_restjson | Go | 38822.6 ms | 34381.9 ms | 4440.7 ms | 11635.6 ms |
| Uber_zap | Go | 35201.9 ms | 31299.8 ms | 3902.1 ms | 10865.9 ms |
| K8s_workqueue | Go | 34791.0 ms | 30715.3 ms | 4075.7 ms | 10491.1 ms |
| Gorm_schema | Go | 23054.5 ms | 20567.1 ms | 2487.4 ms | 6942.9 ms |
| Toml | Go | 22156.8 ms | 19573.9 ms | 2582.9 ms | 6713.2 ms |
| Dustin_humanize | Go | 17948.4 ms | 15943.3 ms | 2005.1 ms | 5293.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2054628.3 ms | 1544431.8 ms | 8 |
| LLGoNoLTO | 1097486.6 ms | 289161.8 ms | 8 |
| Go | 385225.1 ms | 110738.2 ms | 9 |

Dependency download details are in `download-timings.log`.
