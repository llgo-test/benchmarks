## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 322949.5 ms | 314656.6 ms | 8292.9 ms | 201384.6 ms |
| Etcdctl | LLGoNoLTO | 292847.0 ms | 282838.5 ms | 10008.4 ms | 75836.0 ms |
| XGo | LLGoFullLTO | 229793.0 ms | 223170.4 ms | 6622.7 ms | 135140.7 ms |
| XGo | LLGoNoLTO | 216515.5 ms | 208758.4 ms | 7757.2 ms | 55986.2 ms |
| K8s_workqueue | LLGoFullLTO | 167631.4 ms | 162960.3 ms | 4671.0 ms | 100486.2 ms |
| K8s_workqueue | LLGoNoLTO | 159767.5 ms | 153830.9 ms | 5936.5 ms | 41007.6 ms |
| Aws_restjson | LLGoFullLTO | 151548.3 ms | 146646.0 ms | 4902.3 ms | 87099.5 ms |
| Aws_restjson | LLGoNoLTO | 149594.7 ms | 143380.6 ms | 6214.1 ms | 38566.6 ms |
| Uber_zap | LLGoFullLTO | 140488.9 ms | 136114.7 ms | 4374.2 ms | 81036.3 ms |
| Uber_zap | LLGoNoLTO | 137760.1 ms | 132317.5 ms | 5442.6 ms | 35374.5 ms |
| Gorm_schema | LLGoFullLTO | 117226.8 ms | 113678.6 ms | 3548.2 ms | 71026.0 ms |
| Gorm_schema | LLGoNoLTO | 110765.8 ms | 106509.0 ms | 4256.8 ms | 28507.5 ms |
| IXGo | Go | 108074.3 ms | 94756.3 ms | 13318.0 ms | 28863.8 ms |
| Toml | LLGoNoLTO | 79262.7 ms | 75926.8 ms | 3335.9 ms | 20417.0 ms |
| Toml | LLGoFullLTO | 79105.6 ms | 76308.4 ms | 2797.1 ms | 45250.0 ms |
| Etcdctl | Go | 57638.6 ms | 50877.8 ms | 6760.8 ms | 16319.2 ms |
| Dustin_humanize | LLGoNoLTO | 54135.9 ms | 51470.1 ms | 2665.8 ms | 14051.5 ms |
| Dustin_humanize | LLGoFullLTO | 51873.7 ms | 49793.3 ms | 2080.3 ms | 28378.1 ms |
| XGo | Go | 51225.8 ms | 45459.1 ms | 5766.7 ms | 14564.3 ms |
| Aws_restjson | Go | 39880.6 ms | 35305.6 ms | 4575.0 ms | 11968.6 ms |
| K8s_workqueue | Go | 36344.3 ms | 32100.1 ms | 4244.2 ms | 11027.6 ms |
| Uber_zap | Go | 35657.3 ms | 31603.0 ms | 4054.2 ms | 10991.2 ms |
| Gorm_schema | Go | 24715.1 ms | 21996.2 ms | 2718.9 ms | 7485.5 ms |
| Toml | Go | 22526.9 ms | 19847.0 ms | 2679.9 ms | 6756.9 ms |
| Dustin_humanize | Go | 18009.6 ms | 16065.5 ms | 1944.2 ms | 5268.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1260617.1 ms | 749801.4 ms | 8 |
| LLGoNoLTO | 1200649.1 ms | 309747.0 ms | 8 |
| Go | 394072.5 ms | 113245.5 ms | 9 |

Dependency download details are in `download-timings.log`.
