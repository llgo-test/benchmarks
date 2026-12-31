## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 439125.7 ms | 428016.1 ms | 11109.5 ms | 263425.2 ms |
| Etcdctl | LLGoNoLTO | 424470.8 ms | 414035.3 ms | 10435.5 ms | 109835.4 ms |
| XGo | LLGoNoLTO | 343066.3 ms | 334155.1 ms | 8911.2 ms | 89303.1 ms |
| XGo | LLGoFullLTO | 340567.9 ms | 331701.5 ms | 8866.4 ms | 193480.4 ms |
| K8s_workqueue | LLGoFullLTO | 250726.0 ms | 244109.3 ms | 6616.7 ms | 146562.3 ms |
| K8s_workqueue | LLGoNoLTO | 245520.2 ms | 238966.4 ms | 6553.8 ms | 63347.0 ms |
| Uber_zap | LLGoFullLTO | 225741.8 ms | 219367.2 ms | 6374.5 ms | 127288.2 ms |
| Aws_restjson | LLGoNoLTO | 224828.7 ms | 218203.3 ms | 6625.3 ms | 58148.3 ms |
| Uber_zap | LLGoNoLTO | 223568.3 ms | 217439.1 ms | 6129.2 ms | 57970.4 ms |
| Aws_restjson | LLGoFullLTO | 221518.4 ms | 214914.9 ms | 6603.5 ms | 122466.2 ms |
| Gorm_schema | LLGoFullLTO | 161665.0 ms | 157021.4 ms | 4643.6 ms | 94320.8 ms |
| Gorm_schema | LLGoNoLTO | 159996.0 ms | 155382.1 ms | 4614.0 ms | 41497.6 ms |
| IXGo | Go | 154063.9 ms | 134627.2 ms | 19436.7 ms | 41365.7 ms |
| Toml | LLGoNoLTO | 118250.6 ms | 114530.6 ms | 3720.0 ms | 30829.1 ms |
| Toml | LLGoFullLTO | 116420.7 ms | 112474.0 ms | 3946.8 ms | 64280.8 ms |
| Dustin_humanize | LLGoNoLTO | 80656.4 ms | 77560.9 ms | 3095.5 ms | 21141.5 ms |
| Etcdctl | Go | 77865.8 ms | 68599.7 ms | 9266.1 ms | 22015.9 ms |
| Dustin_humanize | LLGoFullLTO | 76368.6 ms | 73465.5 ms | 2903.1 ms | 40280.5 ms |
| XGo | Go | 71262.1 ms | 62998.9 ms | 8263.2 ms | 20130.0 ms |
| Aws_restjson | Go | 55066.7 ms | 48488.0 ms | 6578.7 ms | 16457.8 ms |
| K8s_workqueue | Go | 49927.9 ms | 44043.8 ms | 5884.1 ms | 15089.3 ms |
| Uber_zap | Go | 49923.2 ms | 44112.3 ms | 5810.9 ms | 15365.0 ms |
| Gorm_schema | Go | 33828.6 ms | 30014.6 ms | 3813.9 ms | 10096.7 ms |
| Toml | Go | 31263.0 ms | 27578.7 ms | 3684.3 ms | 9376.6 ms |
| Dustin_humanize | Go | 25522.3 ms | 22535.7 ms | 2986.5 ms | 7571.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1832134.0 ms | 1052104.4 ms | 8 |
| LLGoNoLTO | 1820357.3 ms | 472072.4 ms | 8 |
| Go | 548723.5 ms | 157468.8 ms | 9 |

Dependency download details are in `download-timings.log`.
