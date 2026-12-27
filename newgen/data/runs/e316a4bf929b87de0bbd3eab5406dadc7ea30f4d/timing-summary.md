## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 482550.8 ms | 459285.8 ms | 23265.0 ms | 368032.7 ms |
| XGo | LLGoFullLTO | 375324.9 ms | 356675.1 ms | 18649.8 ms | 284676.0 ms |
| Aws_restjson | LLGoFullLTO | 323270.6 ms | 311364.5 ms | 11906.1 ms | 249973.4 ms |
| K8s_workqueue | LLGoFullLTO | 277168.3 ms | 263148.4 ms | 14019.9 ms | 212830.8 ms |
| Etcdctl | LLGoNoLTO | 267435.2 ms | 243882.4 ms | 23552.8 ms | 71233.8 ms |
| Uber_zap | LLGoFullLTO | 227176.1 ms | 215222.7 ms | 11953.3 ms | 170372.3 ms |
| XGo | LLGoNoLTO | 214830.2 ms | 194760.0 ms | 20070.1 ms | 57244.7 ms |
| Gorm_schema | LLGoFullLTO | 180663.3 ms | 171263.7 ms | 9399.5 ms | 136379.9 ms |
| Aws_restjson | LLGoNoLTO | 170837.6 ms | 157599.1 ms | 13238.5 ms | 47399.7 ms |
| K8s_workqueue | LLGoNoLTO | 156164.3 ms | 141392.9 ms | 14771.5 ms | 41592.6 ms |
| Uber_zap | LLGoNoLTO | 133242.5 ms | 120443.0 ms | 12799.5 ms | 35646.0 ms |
| IXGo | Go | 126787.1 ms | 105155.5 ms | 21631.6 ms | 34377.7 ms |
| Toml | LLGoFullLTO | 117045.7 ms | 110347.7 ms | 6698.0 ms | 86432.6 ms |
| Gorm_schema | LLGoNoLTO | 106425.8 ms | 96189.0 ms | 10236.8 ms | 28330.3 ms |
| Toml | LLGoNoLTO | 71717.7 ms | 64619.4 ms | 7098.3 ms | 19015.3 ms |
| Dustin_humanize | LLGoFullLTO | 69810.6 ms | 65105.9 ms | 4704.7 ms | 48824.1 ms |
| Etcdctl | Go | 64065.1 ms | 53793.0 ms | 10272.1 ms | 18387.9 ms |
| XGo | Go | 57936.2 ms | 48764.0 ms | 9172.3 ms | 16545.5 ms |
| Dustin_humanize | LLGoNoLTO | 47885.4 ms | 42707.4 ms | 5178.1 ms | 12797.5 ms |
| Aws_restjson | Go | 44569.4 ms | 37130.2 ms | 7439.2 ms | 13499.7 ms |
| K8s_workqueue | Go | 40242.7 ms | 33568.7 ms | 6674.0 ms | 12361.2 ms |
| Uber_zap | Go | 40025.0 ms | 33674.1 ms | 6350.9 ms | 12599.9 ms |
| Gorm_schema | Go | 27216.5 ms | 22880.6 ms | 4335.9 ms | 8461.0 ms |
| Toml | Go | 25457.6 ms | 21211.5 ms | 4246.1 ms | 7789.9 ms |
| Dustin_humanize | Go | 20658.3 ms | 17498.7 ms | 3159.6 ms | 6218.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2053010.2 ms | 1557521.8 ms | 8 |
| LLGoNoLTO | 1168538.8 ms | 313259.8 ms | 8 |
| Go | 446957.9 ms | 130241.4 ms | 9 |

Dependency download details are in `download-timings.log`.
