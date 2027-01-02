## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 293612.8 ms | 283238.9 ms | 10373.9 ms | 176800.2 ms |
| Etcdctl | LLGoNoLTO | 275960.8 ms | 265524.7 ms | 10436.1 ms | 72150.6 ms |
| XGo | LLGoFullLTO | 222510.3 ms | 214154.5 ms | 8355.8 ms | 128278.7 ms |
| XGo | LLGoNoLTO | 193641.9 ms | 185780.3 ms | 7861.7 ms | 50252.1 ms |
| K8s_workqueue | LLGoFullLTO | 164927.0 ms | 158556.8 ms | 6370.1 ms | 94941.4 ms |
| K8s_workqueue | LLGoNoLTO | 151508.9 ms | 145353.3 ms | 6155.6 ms | 39154.4 ms |
| Aws_restjson | LLGoNoLTO | 141736.5 ms | 135237.2 ms | 6499.3 ms | 36676.2 ms |
| Uber_zap | LLGoNoLTO | 131524.3 ms | 125641.1 ms | 5883.1 ms | 34022.2 ms |
| Aws_restjson | LLGoFullLTO | 128921.5 ms | 122882.3 ms | 6039.2 ms | 71922.4 ms |
| Uber_zap | LLGoFullLTO | 128733.1 ms | 123255.9 ms | 5477.2 ms | 72304.1 ms |
| IXGo | Go | 110820.4 ms | 92979.9 ms | 17840.6 ms | 30212.4 ms |
| Gorm_schema | LLGoFullLTO | 105081.4 ms | 100739.1 ms | 4342.2 ms | 61125.5 ms |
| Gorm_schema | LLGoNoLTO | 98160.2 ms | 93832.7 ms | 4327.5 ms | 25332.6 ms |
| Toml | LLGoFullLTO | 76088.5 ms | 72570.1 ms | 3518.4 ms | 42763.9 ms |
| Toml | LLGoNoLTO | 73774.6 ms | 70142.8 ms | 3631.8 ms | 19063.9 ms |
| Etcdctl | Go | 56060.6 ms | 47751.5 ms | 8309.1 ms | 16140.3 ms |
| Dustin_humanize | LLGoNoLTO | 53265.9 ms | 50288.3 ms | 2977.6 ms | 13846.2 ms |
| Dustin_humanize | LLGoFullLTO | 51544.5 ms | 48589.7 ms | 2954.8 ms | 27716.9 ms |
| XGo | Go | 48541.9 ms | 41308.9 ms | 7232.9 ms | 13918.5 ms |
| Aws_restjson | Go | 40059.1 ms | 33988.9 ms | 6070.2 ms | 12233.1 ms |
| Uber_zap | Go | 36724.6 ms | 31192.4 ms | 5532.2 ms | 11670.9 ms |
| K8s_workqueue | Go | 32302.6 ms | 27261.3 ms | 5041.3 ms | 9961.5 ms |
| Gorm_schema | Go | 24716.5 ms | 21165.9 ms | 3550.7 ms | 7621.7 ms |
| Toml | Go | 22602.8 ms | 19076.2 ms | 3526.6 ms | 6999.1 ms |
| Dustin_humanize | Go | 18017.4 ms | 15398.5 ms | 2618.9 ms | 5459.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1171419.1 ms | 675853.1 ms | 8 |
| LLGoNoLTO | 1119573.2 ms | 290498.2 ms | 8 |
| Go | 389846.0 ms | 114217.1 ms | 9 |

Dependency download details are in `download-timings.log`.
