## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 466894.4 ms | 448800.3 ms | 18094.1 ms | 121191.9 ms |
| Etcdctl | LLGoFullLTO | 455616.8 ms | 437411.5 ms | 18205.4 ms | 254444.3 ms |
| XGo | LLGoNoLTO | 354875.9 ms | 340189.1 ms | 14686.8 ms | 96561.9 ms |
| XGo | LLGoFullLTO | 348387.5 ms | 333196.2 ms | 15191.3 ms | 192658.0 ms |
| K8s_workqueue | LLGoNoLTO | 284494.8 ms | 272909.5 ms | 11585.3 ms | 73674.0 ms |
| K8s_workqueue | LLGoFullLTO | 275410.2 ms | 263844.1 ms | 11566.0 ms | 150904.9 ms |
| Aws_restjson | LLGoNoLTO | 244712.6 ms | 233141.2 ms | 11571.4 ms | 63724.8 ms |
| Uber_zap | LLGoNoLTO | 242894.1 ms | 232199.5 ms | 10694.6 ms | 63401.1 ms |
| Uber_zap | LLGoFullLTO | 236162.0 ms | 225648.4 ms | 10513.6 ms | 127151.7 ms |
| Aws_restjson | LLGoFullLTO | 233545.9 ms | 222555.5 ms | 10990.4 ms | 123341.0 ms |
| Gorm_schema | LLGoNoLTO | 182738.9 ms | 175382.0 ms | 7356.9 ms | 49351.8 ms |
| Gorm_schema | LLGoFullLTO | 175342.1 ms | 167831.0 ms | 7511.1 ms | 97179.4 ms |
| IXGo | Go | 167249.6 ms | 142389.4 ms | 24860.2 ms | 44705.7 ms |
| Toml | LLGoNoLTO | 129304.6 ms | 123378.6 ms | 5926.0 ms | 33669.6 ms |
| Toml | LLGoFullLTO | 122479.9 ms | 116401.8 ms | 6078.1 ms | 64664.8 ms |
| Dustin_humanize | LLGoNoLTO | 88599.1 ms | 84095.0 ms | 4504.2 ms | 23280.5 ms |
| Etcdctl | Go | 83594.2 ms | 71734.4 ms | 11859.9 ms | 23696.7 ms |
| Dustin_humanize | LLGoFullLTO | 82146.9 ms | 77558.9 ms | 4588.0 ms | 41517.1 ms |
| XGo | Go | 76384.0 ms | 65828.2 ms | 10555.8 ms | 22068.1 ms |
| Aws_restjson | Go | 58161.0 ms | 49856.6 ms | 8304.4 ms | 17527.6 ms |
| Uber_zap | Go | 52842.5 ms | 45552.1 ms | 7290.4 ms | 16364.5 ms |
| K8s_workqueue | Go | 52650.7 ms | 45241.3 ms | 7409.4 ms | 16042.8 ms |
| Gorm_schema | Go | 36032.9 ms | 31029.5 ms | 5003.4 ms | 10890.9 ms |
| Toml | Go | 33291.3 ms | 28515.5 ms | 4775.8 ms | 10125.8 ms |
| Dustin_humanize | Go | 27243.1 ms | 23548.3 ms | 3694.7 ms | 8021.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1994514.4 ms | 524855.7 ms | 8 |
| LLGoFullLTO | 1929091.3 ms | 1051861.1 ms | 8 |
| Go | 587449.3 ms | 169443.4 ms | 9 |

Dependency download details are in `download-timings.log`.
