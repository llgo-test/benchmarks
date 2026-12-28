## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 439806.4 ms | 414181.9 ms | 25624.5 ms | 315371.0 ms |
| XGo | LLGoFullLTO | 337772.3 ms | 318346.8 ms | 19425.5 ms | 244220.6 ms |
| Etcdctl | LLGoNoLTO | 259657.7 ms | 234026.2 ms | 25631.5 ms | 69491.0 ms |
| K8s_workqueue | LLGoFullLTO | 255815.1 ms | 240587.1 ms | 15228.0 ms | 188685.0 ms |
| Aws_restjson | LLGoFullLTO | 224570.6 ms | 211952.6 ms | 12618.1 ms | 159224.3 ms |
| Uber_zap | LLGoFullLTO | 206361.2 ms | 194060.4 ms | 12300.8 ms | 148673.2 ms |
| XGo | LLGoNoLTO | 200804.4 ms | 179925.5 ms | 20878.9 ms | 53701.1 ms |
| Gorm_schema | LLGoFullLTO | 167733.1 ms | 158128.4 ms | 9604.6 ms | 124038.2 ms |
| Aws_restjson | LLGoNoLTO | 150052.6 ms | 135902.4 ms | 14150.2 ms | 44887.2 ms |
| K8s_workqueue | LLGoNoLTO | 150000.4 ms | 134799.4 ms | 15201.1 ms | 40057.1 ms |
| IXGo | Go | 135650.4 ms | 113047.8 ms | 22602.7 ms | 36720.6 ms |
| Uber_zap | LLGoNoLTO | 121606.6 ms | 108603.8 ms | 13002.8 ms | 32895.3 ms |
| Toml | LLGoFullLTO | 105883.7 ms | 98852.8 ms | 7030.8 ms | 74987.9 ms |
| Gorm_schema | LLGoNoLTO | 95164.8 ms | 84899.4 ms | 10265.4 ms | 25416.8 ms |
| Toml | LLGoNoLTO | 68009.9 ms | 60199.1 ms | 7810.8 ms | 18284.0 ms |
| Etcdctl | Go | 67727.0 ms | 57165.4 ms | 10561.7 ms | 19701.4 ms |
| Dustin_humanize | LLGoFullLTO | 66010.9 ms | 60866.8 ms | 5144.1 ms | 44692.5 ms |
| XGo | Go | 62350.4 ms | 52759.4 ms | 9591.0 ms | 18118.5 ms |
| Aws_restjson | Go | 45821.3 ms | 38504.7 ms | 7316.6 ms | 13979.1 ms |
| Dustin_humanize | LLGoNoLTO | 45387.3 ms | 39707.7 ms | 5679.6 ms | 12405.0 ms |
| K8s_workqueue | Go | 43295.1 ms | 36379.9 ms | 6915.2 ms | 13522.6 ms |
| Uber_zap | Go | 43269.9 ms | 36566.5 ms | 6703.5 ms | 13818.9 ms |
| Gorm_schema | Go | 29203.1 ms | 24729.1 ms | 4474.0 ms | 9073.6 ms |
| Toml | Go | 27135.5 ms | 22659.1 ms | 4476.4 ms | 8491.6 ms |
| Dustin_humanize | Go | 22456.5 ms | 19124.4 ms | 3332.0 ms | 6822.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1803953.2 ms | 1299892.8 ms | 8 |
| LLGoNoLTO | 1090683.8 ms | 297137.5 ms | 8 |
| Go | 476909.3 ms | 140249.0 ms | 9 |

Dependency download details are in `download-timings.log`.
