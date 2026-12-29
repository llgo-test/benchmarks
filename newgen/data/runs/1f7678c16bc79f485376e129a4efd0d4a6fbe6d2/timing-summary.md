## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 552387.0 ms | 528050.9 ms | 24336.1 ms | 305140.4 ms |
| Etcdctl | LLGoNoLTO | 529539.6 ms | 507344.3 ms | 22195.3 ms | 137327.9 ms |
| XGo | LLGoNoLTO | 431532.3 ms | 412588.8 ms | 18943.4 ms | 111737.9 ms |
| XGo | LLGoFullLTO | 419064.5 ms | 400748.3 ms | 18316.3 ms | 225130.8 ms |
| K8s_workqueue | LLGoFullLTO | 318407.1 ms | 305071.2 ms | 13335.9 ms | 173554.8 ms |
| K8s_workqueue | LLGoNoLTO | 314661.0 ms | 301458.2 ms | 13202.8 ms | 81307.8 ms |
| Aws_restjson | LLGoNoLTO | 273985.9 ms | 261359.4 ms | 12626.4 ms | 71677.5 ms |
| Aws_restjson | LLGoFullLTO | 268226.3 ms | 255120.0 ms | 13106.2 ms | 140572.1 ms |
| Uber_zap | LLGoNoLTO | 266582.2 ms | 255273.9 ms | 11308.3 ms | 69534.7 ms |
| Uber_zap | LLGoFullLTO | 263544.1 ms | 251083.9 ms | 12460.1 ms | 140672.6 ms |
| Gorm_schema | LLGoNoLTO | 210217.4 ms | 200965.7 ms | 9251.7 ms | 54517.7 ms |
| Gorm_schema | LLGoFullLTO | 202173.6 ms | 192831.3 ms | 9342.4 ms | 110066.1 ms |
| IXGo | Go | 150786.5 ms | 131270.6 ms | 19515.9 ms | 40331.0 ms |
| Toml | LLGoNoLTO | 145075.3 ms | 138507.1 ms | 6568.1 ms | 37677.9 ms |
| Toml | LLGoFullLTO | 137863.8 ms | 131090.2 ms | 6773.6 ms | 72479.3 ms |
| Dustin_humanize | LLGoNoLTO | 97238.5 ms | 92148.6 ms | 5090.0 ms | 25421.5 ms |
| Dustin_humanize | LLGoFullLTO | 88963.4 ms | 83872.0 ms | 5091.5 ms | 44262.4 ms |
| Etcdctl | Go | 76385.0 ms | 67449.8 ms | 8935.2 ms | 21447.9 ms |
| XGo | Go | 69321.8 ms | 61219.9 ms | 8101.9 ms | 19579.8 ms |
| Aws_restjson | Go | 53026.7 ms | 46558.7 ms | 6468.0 ms | 15855.1 ms |
| Uber_zap | Go | 48562.4 ms | 42960.8 ms | 5601.6 ms | 14816.5 ms |
| K8s_workqueue | Go | 48507.8 ms | 42574.2 ms | 5933.5 ms | 14822.7 ms |
| Gorm_schema | Go | 32806.8 ms | 29003.2 ms | 3803.6 ms | 9840.4 ms |
| Toml | Go | 30683.5 ms | 26976.4 ms | 3707.0 ms | 9199.3 ms |
| Dustin_humanize | Go | 25101.5 ms | 22202.5 ms | 2898.9 ms | 7433.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 2268832.1 ms | 589202.9 ms | 8 |
| LLGoFullLTO | 2250629.9 ms | 1211878.5 ms | 8 |
| Go | 535181.8 ms | 153325.9 ms | 9 |

Dependency download details are in `download-timings.log`.
