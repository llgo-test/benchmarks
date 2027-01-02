## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 346626.0 ms | 337361.8 ms | 9264.2 ms | 216837.0 ms |
| Etcdctl | LLGoNoLTO | 330146.5 ms | 320415.3 ms | 9731.2 ms | 85402.8 ms |
| XGo | LLGoFullLTO | 255546.4 ms | 248130.6 ms | 7415.8 ms | 152325.9 ms |
| XGo | LLGoNoLTO | 250938.9 ms | 243346.6 ms | 7592.2 ms | 64674.8 ms |
| K8s_workqueue | LLGoFullLTO | 191392.8 ms | 185893.6 ms | 5499.2 ms | 114502.5 ms |
| Aws_restjson | LLGoFullLTO | 168614.1 ms | 163106.4 ms | 5507.6 ms | 97788.1 ms |
| K8s_workqueue | LLGoNoLTO | 167384.4 ms | 162238.7 ms | 5145.7 ms | 42858.9 ms |
| Aws_restjson | LLGoNoLTO | 161746.5 ms | 155845.9 ms | 5900.5 ms | 41596.8 ms |
| Uber_zap | LLGoFullLTO | 157235.8 ms | 152169.1 ms | 5066.7 ms | 91497.7 ms |
| Uber_zap | LLGoNoLTO | 142990.6 ms | 138323.2 ms | 4667.5 ms | 36600.7 ms |
| Gorm_schema | LLGoFullLTO | 125973.5 ms | 122232.6 ms | 3740.9 ms | 77753.2 ms |
| Gorm_schema | LLGoNoLTO | 123889.9 ms | 119770.2 ms | 4119.7 ms | 31875.6 ms |
| IXGo | Go | 118181.5 ms | 101742.2 ms | 16439.3 ms | 31778.8 ms |
| Toml | LLGoNoLTO | 89165.5 ms | 85811.0 ms | 3354.4 ms | 23173.6 ms |
| Toml | LLGoFullLTO | 85984.2 ms | 82964.0 ms | 3020.2 ms | 49903.9 ms |
| Etcdctl | Go | 60281.0 ms | 52399.3 ms | 7881.8 ms | 17295.8 ms |
| Dustin_humanize | LLGoNoLTO | 59067.7 ms | 56438.6 ms | 2629.0 ms | 15304.2 ms |
| Dustin_humanize | LLGoFullLTO | 58805.7 ms | 56426.6 ms | 2379.1 ms | 31920.5 ms |
| XGo | Go | 57432.1 ms | 50245.1 ms | 7186.9 ms | 16342.5 ms |
| Aws_restjson | Go | 41245.8 ms | 35908.4 ms | 5337.4 ms | 12722.2 ms |
| K8s_workqueue | Go | 37694.6 ms | 32709.8 ms | 4984.9 ms | 11587.3 ms |
| Uber_zap | Go | 36104.9 ms | 31679.1 ms | 4425.8 ms | 11229.1 ms |
| Gorm_schema | Go | 24422.9 ms | 21334.0 ms | 3089.0 ms | 7352.8 ms |
| Toml | Go | 23921.0 ms | 20781.6 ms | 3139.4 ms | 7301.9 ms |
| Dustin_humanize | Go | 19845.3 ms | 17338.8 ms | 2506.5 ms | 5930.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1390178.3 ms | 832528.8 ms | 8 |
| LLGoNoLTO | 1325329.9 ms | 341487.4 ms | 8 |
| Go | 419129.2 ms | 121540.2 ms | 9 |

Dependency download details are in `download-timings.log`.
