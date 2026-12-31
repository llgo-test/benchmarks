## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 347324.1 ms | 335476.0 ms | 11848.1 ms | 203103.2 ms |
| Etcdctl | LLGoNoLTO | 342833.2 ms | 330950.7 ms | 11882.5 ms | 89150.0 ms |
| XGo | LLGoNoLTO | 274480.9 ms | 264906.3 ms | 9574.6 ms | 71068.4 ms |
| XGo | LLGoFullLTO | 268577.3 ms | 258871.3 ms | 9706.0 ms | 150767.2 ms |
| K8s_workqueue | LLGoFullLTO | 199846.9 ms | 192493.3 ms | 7353.6 ms | 114922.9 ms |
| K8s_workqueue | LLGoNoLTO | 194449.8 ms | 187199.4 ms | 7250.4 ms | 50417.5 ms |
| Aws_restjson | LLGoFullLTO | 184217.7 ms | 176688.9 ms | 7528.8 ms | 101247.5 ms |
| Uber_zap | LLGoFullLTO | 178477.9 ms | 171709.7 ms | 6768.2 ms | 99179.6 ms |
| Aws_restjson | LLGoNoLTO | 177234.3 ms | 170006.4 ms | 7227.9 ms | 46020.4 ms |
| Uber_zap | LLGoNoLTO | 176763.5 ms | 170072.3 ms | 6691.2 ms | 46030.1 ms |
| Gorm_schema | LLGoNoLTO | 129425.8 ms | 124367.5 ms | 5058.2 ms | 33627.8 ms |
| IXGo | Go | 128193.5 ms | 106700.1 ms | 21493.4 ms | 35282.2 ms |
| Gorm_schema | LLGoFullLTO | 126498.4 ms | 121596.1 ms | 4902.4 ms | 72432.4 ms |
| Toml | LLGoNoLTO | 95960.7 ms | 91719.6 ms | 4241.0 ms | 25121.7 ms |
| Toml | LLGoFullLTO | 91225.4 ms | 87146.0 ms | 4079.4 ms | 49732.8 ms |
| Etcdctl | Go | 64955.2 ms | 54767.4 ms | 10187.7 ms | 18627.4 ms |
| Dustin_humanize | LLGoNoLTO | 64933.9 ms | 61638.3 ms | 3295.6 ms | 17112.7 ms |
| Dustin_humanize | LLGoFullLTO | 60652.3 ms | 57567.9 ms | 3084.4 ms | 31574.2 ms |
| XGo | Go | 59606.7 ms | 50406.7 ms | 9200.0 ms | 17166.8 ms |
| Aws_restjson | Go | 44489.9 ms | 37387.5 ms | 7102.4 ms | 13466.7 ms |
| K8s_workqueue | Go | 40899.3 ms | 34324.2 ms | 6575.1 ms | 12633.9 ms |
| Uber_zap | Go | 40411.1 ms | 33939.5 ms | 6471.6 ms | 12667.4 ms |
| Gorm_schema | Go | 27538.2 ms | 23297.5 ms | 4240.7 ms | 8436.7 ms |
| Toml | Go | 25353.8 ms | 21126.6 ms | 4227.3 ms | 7853.6 ms |
| Dustin_humanize | Go | 21012.9 ms | 17685.0 ms | 3327.9 ms | 6246.4 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1456820.1 ms | 822959.8 ms | 8 |
| LLGoNoLTO | 1456082.1 ms | 378548.7 ms | 8 |
| Go | 452460.6 ms | 132381.0 ms | 9 |

Dependency download details are in `download-timings.log`.
