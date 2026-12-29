## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 435342.1 ms | 417631.4 ms | 17710.7 ms | 248555.5 ms |
| Etcdctl | LLGoNoLTO | 416850.7 ms | 399596.3 ms | 17254.5 ms | 107961.0 ms |
| XGo | LLGoFullLTO | 336957.5 ms | 323152.6 ms | 13805.0 ms | 186331.4 ms |
| XGo | LLGoNoLTO | 334085.3 ms | 320413.7 ms | 13671.7 ms | 86327.1 ms |
| K8s_workqueue | LLGoFullLTO | 253016.1 ms | 243343.7 ms | 9672.4 ms | 142323.5 ms |
| K8s_workqueue | LLGoNoLTO | 247160.9 ms | 237145.6 ms | 10015.3 ms | 63864.6 ms |
| Aws_restjson | LLGoNoLTO | 212744.6 ms | 203843.3 ms | 8901.3 ms | 55081.7 ms |
| Aws_restjson | LLGoFullLTO | 210111.9 ms | 201132.8 ms | 8979.1 ms | 113023.6 ms |
| Uber_zap | LLGoFullLTO | 209351.1 ms | 200555.5 ms | 8795.6 ms | 114632.8 ms |
| Uber_zap | LLGoNoLTO | 208399.3 ms | 199759.7 ms | 8639.6 ms | 54029.6 ms |
| Gorm_schema | LLGoNoLTO | 163982.0 ms | 156781.5 ms | 7200.6 ms | 42534.4 ms |
| Gorm_schema | LLGoFullLTO | 159072.0 ms | 152419.3 ms | 6652.7 ms | 89121.9 ms |
| Toml | LLGoNoLTO | 112012.1 ms | 107039.1 ms | 4972.9 ms | 29014.3 ms |
| IXGo | Go | 110972.9 ms | 97131.0 ms | 13841.9 ms | 29733.1 ms |
| Toml | LLGoFullLTO | 107113.7 ms | 102351.3 ms | 4762.5 ms | 57877.2 ms |
| Dustin_humanize | LLGoNoLTO | 74530.2 ms | 70870.8 ms | 3659.3 ms | 19475.6 ms |
| Dustin_humanize | LLGoFullLTO | 70040.7 ms | 66370.8 ms | 3669.8 ms | 35964.5 ms |
| Etcdctl | Go | 56654.9 ms | 50122.9 ms | 6532.0 ms | 16119.7 ms |
| XGo | Go | 51169.1 ms | 45440.7 ms | 5728.4 ms | 14483.5 ms |
| Aws_restjson | Go | 39684.0 ms | 35013.5 ms | 4670.4 ms | 11896.2 ms |
| Uber_zap | Go | 36147.9 ms | 32109.0 ms | 4038.9 ms | 11358.2 ms |
| K8s_workqueue | Go | 35502.9 ms | 31428.3 ms | 4074.7 ms | 10827.6 ms |
| Gorm_schema | Go | 24362.3 ms | 21614.7 ms | 2747.6 ms | 7326.6 ms |
| Toml | Go | 22914.6 ms | 20202.3 ms | 2712.3 ms | 6964.0 ms |
| Dustin_humanize | Go | 18638.5 ms | 16547.9 ms | 2090.6 ms | 5448.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1781005.1 ms | 987830.3 ms | 8 |
| LLGoNoLTO | 1769765.1 ms | 458288.3 ms | 8 |
| Go | 396047.1 ms | 114157.7 ms | 9 |

Dependency download details are in `download-timings.log`.
