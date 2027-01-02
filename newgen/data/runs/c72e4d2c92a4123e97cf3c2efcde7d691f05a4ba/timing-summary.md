## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 325671.4 ms | 313815.1 ms | 11856.3 ms | 194192.9 ms |
| Etcdctl | LLGoNoLTO | 316475.0 ms | 302185.0 ms | 14290.0 ms | 82172.2 ms |
| XGo | LLGoNoLTO | 248177.5 ms | 236432.0 ms | 11745.5 ms | 64302.5 ms |
| XGo | LLGoFullLTO | 244293.0 ms | 235081.3 ms | 9211.7 ms | 139565.5 ms |
| K8s_workqueue | LLGoFullLTO | 174330.6 ms | 167342.9 ms | 6987.7 ms | 100215.7 ms |
| K8s_workqueue | LLGoNoLTO | 173895.5 ms | 165454.9 ms | 8440.6 ms | 44750.2 ms |
| Aws_restjson | LLGoFullLTO | 160235.9 ms | 153032.3 ms | 7203.6 ms | 88945.7 ms |
| Aws_restjson | LLGoNoLTO | 159848.2 ms | 151421.9 ms | 8426.3 ms | 41340.0 ms |
| Uber_zap | LLGoFullLTO | 148350.1 ms | 141877.5 ms | 6472.6 ms | 82920.1 ms |
| Uber_zap | LLGoNoLTO | 147668.0 ms | 140195.8 ms | 7472.2 ms | 38029.3 ms |
| IXGo | Go | 127345.3 ms | 105744.1 ms | 21601.2 ms | 34924.5 ms |
| Gorm_schema | LLGoNoLTO | 120904.2 ms | 114801.8 ms | 6102.4 ms | 31218.9 ms |
| Gorm_schema | LLGoFullLTO | 119250.1 ms | 114146.7 ms | 5103.3 ms | 69395.8 ms |
| Toml | LLGoNoLTO | 87707.5 ms | 82705.9 ms | 5001.6 ms | 22894.3 ms |
| Toml | LLGoFullLTO | 82806.8 ms | 78778.0 ms | 4028.8 ms | 46011.1 ms |
| Etcdctl | Go | 64449.5 ms | 54186.8 ms | 10262.7 ms | 18505.2 ms |
| Dustin_humanize | LLGoNoLTO | 60579.8 ms | 56702.9 ms | 3876.9 ms | 15704.8 ms |
| XGo | Go | 58655.2 ms | 49621.7 ms | 9033.5 ms | 16874.1 ms |
| Dustin_humanize | LLGoFullLTO | 57854.1 ms | 54621.5 ms | 3232.6 ms | 30640.2 ms |
| Aws_restjson | Go | 44467.7 ms | 37141.2 ms | 7326.5 ms | 13479.1 ms |
| Uber_zap | Go | 41513.0 ms | 34773.7 ms | 6739.3 ms | 13037.0 ms |
| K8s_workqueue | Go | 40264.7 ms | 33716.8 ms | 6547.9 ms | 12385.7 ms |
| Gorm_schema | Go | 27628.6 ms | 23219.8 ms | 4408.8 ms | 8534.6 ms |
| Toml | Go | 26323.5 ms | 21947.7 ms | 4375.8 ms | 8132.5 ms |
| Dustin_humanize | Go | 21669.5 ms | 18241.9 ms | 3427.6 ms | 6614.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1315255.8 ms | 340412.2 ms | 8 |
| LLGoFullLTO | 1312791.9 ms | 751887.0 ms | 8 |
| Go | 452317.2 ms | 132487.1 ms | 9 |

Dependency download details are in `download-timings.log`.
