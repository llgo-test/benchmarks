## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 342060.7 ms | 329834.0 ms | 12226.7 ms | 205919.2 ms |
| Etcdctl | LLGoNoLTO | 324477.1 ms | 312657.9 ms | 11819.2 ms | 84166.5 ms |
| XGo | LLGoFullLTO | 247532.2 ms | 238058.1 ms | 9474.1 ms | 143154.4 ms |
| XGo | LLGoNoLTO | 242421.9 ms | 232891.2 ms | 9530.6 ms | 62544.5 ms |
| K8s_workqueue | LLGoFullLTO | 183716.4 ms | 176514.6 ms | 7201.9 ms | 106943.9 ms |
| K8s_workqueue | LLGoNoLTO | 177140.5 ms | 169996.4 ms | 7144.0 ms | 45462.5 ms |
| Aws_restjson | LLGoFullLTO | 165626.8 ms | 158565.0 ms | 7061.8 ms | 93716.3 ms |
| Aws_restjson | LLGoNoLTO | 163243.5 ms | 155988.3 ms | 7255.2 ms | 42144.5 ms |
| Uber_zap | LLGoFullLTO | 153746.8 ms | 147260.1 ms | 6486.7 ms | 86990.2 ms |
| Uber_zap | LLGoNoLTO | 150508.4 ms | 143895.6 ms | 6612.8 ms | 38700.0 ms |
| IXGo | Go | 127901.8 ms | 105821.2 ms | 22080.7 ms | 34392.9 ms |
| Gorm_schema | LLGoFullLTO | 123055.9 ms | 118103.0 ms | 4952.9 ms | 72735.1 ms |
| Gorm_schema | LLGoNoLTO | 120501.1 ms | 115361.4 ms | 5139.7 ms | 31138.5 ms |
| Toml | LLGoNoLTO | 86955.2 ms | 82782.7 ms | 4172.5 ms | 22435.4 ms |
| Toml | LLGoFullLTO | 86061.2 ms | 81929.3 ms | 4131.9 ms | 48534.5 ms |
| Etcdctl | Go | 63782.1 ms | 53449.2 ms | 10332.9 ms | 18290.7 ms |
| Dustin_humanize | LLGoNoLTO | 60058.4 ms | 56707.1 ms | 3351.3 ms | 15594.3 ms |
| XGo | Go | 58530.7 ms | 49427.4 ms | 9103.3 ms | 16763.9 ms |
| Dustin_humanize | LLGoFullLTO | 58030.0 ms | 54757.4 ms | 3272.6 ms | 31138.1 ms |
| Aws_restjson | Go | 44948.1 ms | 37703.6 ms | 7244.5 ms | 13679.8 ms |
| Uber_zap | Go | 40659.2 ms | 34112.5 ms | 6546.7 ms | 12723.2 ms |
| K8s_workqueue | Go | 40186.8 ms | 33618.4 ms | 6568.4 ms | 12372.2 ms |
| Gorm_schema | Go | 27357.3 ms | 23022.3 ms | 4335.0 ms | 8392.0 ms |
| Toml | Go | 25637.7 ms | 21391.6 ms | 4246.1 ms | 7902.1 ms |
| Dustin_humanize | Go | 20948.3 ms | 17661.4 ms | 3286.9 ms | 6307.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1359830.0 ms | 789131.8 ms | 8 |
| LLGoNoLTO | 1325306.1 ms | 342186.0 ms | 8 |
| Go | 449952.1 ms | 130824.0 ms | 9 |

Dependency download details are in `download-timings.log`.
