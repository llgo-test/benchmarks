## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 522563.9 ms | 498853.1 ms | 23710.8 ms | 368337.5 ms |
| XGo | LLGoFullLTO | 384529.6 ms | 366632.7 ms | 17897.0 ms | 270439.3 ms |
| Etcdctl | LLGoNoLTO | 317978.5 ms | 294445.2 ms | 23533.3 ms | 83774.4 ms |
| K8s_workqueue | LLGoFullLTO | 295888.8 ms | 282544.5 ms | 13344.3 ms | 213443.8 ms |
| Aws_restjson | LLGoFullLTO | 263342.6 ms | 252041.3 ms | 11301.3 ms | 186445.5 ms |
| XGo | LLGoNoLTO | 243316.2 ms | 224170.8 ms | 19145.4 ms | 64366.8 ms |
| Uber_zap | LLGoFullLTO | 236264.5 ms | 224642.2 ms | 11622.3 ms | 167220.4 ms |
| Gorm_schema | LLGoFullLTO | 190187.3 ms | 181848.7 ms | 8338.6 ms | 136202.5 ms |
| K8s_workqueue | LLGoNoLTO | 179099.2 ms | 165565.6 ms | 13533.7 ms | 47104.3 ms |
| Aws_restjson | LLGoNoLTO | 178003.3 ms | 165614.3 ms | 12389.0 ms | 52761.7 ms |
| IXGo | Go | 154695.3 ms | 135507.0 ms | 19188.3 ms | 41267.3 ms |
| Uber_zap | LLGoNoLTO | 153544.7 ms | 141464.0 ms | 12080.7 ms | 40925.5 ms |
| Toml | LLGoFullLTO | 123857.5 ms | 117648.9 ms | 6208.6 ms | 86393.6 ms |
| Gorm_schema | LLGoNoLTO | 119259.5 ms | 109852.6 ms | 9407.0 ms | 31599.2 ms |
| Toml | LLGoNoLTO | 79777.7 ms | 73219.2 ms | 6558.5 ms | 21292.6 ms |
| Dustin_humanize | LLGoFullLTO | 79687.8 ms | 74821.7 ms | 4866.1 ms | 51957.0 ms |
| Etcdctl | Go | 77675.4 ms | 68786.9 ms | 8888.5 ms | 21885.8 ms |
| XGo | Go | 72467.3 ms | 64409.2 ms | 8058.1 ms | 20528.1 ms |
| Dustin_humanize | LLGoNoLTO | 54864.2 ms | 50044.9 ms | 4819.4 ms | 14764.5 ms |
| Aws_restjson | Go | 54507.1 ms | 48148.7 ms | 6358.4 ms | 16303.0 ms |
| K8s_workqueue | Go | 50945.7 ms | 44794.9 ms | 6150.8 ms | 15441.5 ms |
| Uber_zap | Go | 50830.6 ms | 44962.5 ms | 5868.0 ms | 15709.7 ms |
| Gorm_schema | Go | 34160.0 ms | 30302.0 ms | 3858.0 ms | 10241.2 ms |
| Toml | Go | 31300.4 ms | 27445.9 ms | 3854.5 ms | 9448.4 ms |
| Dustin_humanize | Go | 25459.9 ms | 22567.0 ms | 2892.9 ms | 7532.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2096322.1 ms | 1480439.5 ms | 8 |
| LLGoNoLTO | 1325843.4 ms | 356588.9 ms | 8 |
| Go | 552041.5 ms | 158357.7 ms | 9 |

Dependency download details are in `download-timings.log`.
