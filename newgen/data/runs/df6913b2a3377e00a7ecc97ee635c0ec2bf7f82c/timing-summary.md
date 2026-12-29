## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 483855.1 ms | 464307.2 ms | 19547.9 ms | 274048.0 ms |
| Etcdctl | LLGoNoLTO | 462163.0 ms | 441996.8 ms | 20166.3 ms | 120665.5 ms |
| XGo | LLGoFullLTO | 376390.3 ms | 360138.5 ms | 16251.8 ms | 206880.4 ms |
| XGo | LLGoNoLTO | 363619.3 ms | 347129.3 ms | 16490.1 ms | 94680.8 ms |
| K8s_workqueue | LLGoFullLTO | 282349.0 ms | 270635.6 ms | 11713.3 ms | 157924.9 ms |
| K8s_workqueue | LLGoNoLTO | 270854.3 ms | 259160.5 ms | 11693.7 ms | 70412.0 ms |
| Aws_restjson | LLGoNoLTO | 236989.3 ms | 226072.5 ms | 10916.8 ms | 62130.9 ms |
| Uber_zap | LLGoNoLTO | 235633.5 ms | 224605.2 ms | 11028.2 ms | 61893.3 ms |
| Uber_zap | LLGoFullLTO | 233625.5 ms | 222901.1 ms | 10724.4 ms | 127393.6 ms |
| Aws_restjson | LLGoFullLTO | 228077.6 ms | 217468.9 ms | 10608.7 ms | 122875.1 ms |
| Gorm_schema | LLGoNoLTO | 179178.1 ms | 170914.4 ms | 8263.7 ms | 46606.8 ms |
| Gorm_schema | LLGoFullLTO | 178835.0 ms | 170468.9 ms | 8366.1 ms | 99331.1 ms |
| IXGo | Go | 124873.2 ms | 107812.7 ms | 17060.5 ms | 33647.8 ms |
| Toml | LLGoFullLTO | 123000.3 ms | 117067.8 ms | 5932.4 ms | 65723.1 ms |
| Toml | LLGoNoLTO | 122972.6 ms | 117150.4 ms | 5822.3 ms | 32492.8 ms |
| Dustin_humanize | LLGoNoLTO | 82645.6 ms | 78149.7 ms | 4495.9 ms | 21788.9 ms |
| Dustin_humanize | LLGoFullLTO | 77540.4 ms | 73142.2 ms | 4398.2 ms | 39624.9 ms |
| Etcdctl | Go | 62934.6 ms | 54905.1 ms | 8029.5 ms | 18014.4 ms |
| XGo | Go | 59027.3 ms | 51745.5 ms | 7281.8 ms | 16926.4 ms |
| Aws_restjson | Go | 43508.8 ms | 37951.0 ms | 5557.8 ms | 13161.0 ms |
| Uber_zap | Go | 41070.7 ms | 35849.6 ms | 5221.2 ms | 12820.2 ms |
| K8s_workqueue | Go | 40609.9 ms | 35482.9 ms | 5126.9 ms | 12460.3 ms |
| Gorm_schema | Go | 27446.6 ms | 24019.1 ms | 3427.6 ms | 8313.8 ms |
| Toml | Go | 25806.9 ms | 22414.7 ms | 3392.2 ms | 7917.3 ms |
| Dustin_humanize | Go | 21044.3 ms | 18491.1 ms | 2553.2 ms | 6316.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1983673.1 ms | 1093801.2 ms | 8 |
| LLGoNoLTO | 1954055.7 ms | 510671.0 ms | 8 |
| Go | 446322.3 ms | 129577.7 ms | 9 |

Dependency download details are in `download-timings.log`.
