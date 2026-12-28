## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 408665.6 ms | 390039.2 ms | 18626.4 ms | 298177.2 ms |
| XGo | LLGoFullLTO | 303239.0 ms | 289193.8 ms | 14045.1 ms | 220396.6 ms |
| K8s_workqueue | LLGoFullLTO | 227155.5 ms | 216824.6 ms | 10330.9 ms | 168956.4 ms |
| Etcdctl | LLGoNoLTO | 215581.0 ms | 197808.8 ms | 17772.1 ms | 57038.3 ms |
| Aws_restjson | LLGoFullLTO | 194848.0 ms | 186575.7 ms | 8272.3 ms | 141490.3 ms |
| Uber_zap | LLGoFullLTO | 180672.0 ms | 172088.6 ms | 8583.4 ms | 132400.7 ms |
| XGo | LLGoNoLTO | 168655.9 ms | 154167.0 ms | 14488.8 ms | 44709.7 ms |
| Gorm_schema | LLGoFullLTO | 143941.9 ms | 137515.8 ms | 6426.1 ms | 107014.1 ms |
| K8s_workqueue | LLGoNoLTO | 125902.3 ms | 115087.0 ms | 10815.3 ms | 33301.9 ms |
| Aws_restjson | LLGoNoLTO | 125649.5 ms | 116123.9 ms | 9525.7 ms | 36930.6 ms |
| IXGo | Go | 113462.4 ms | 99055.2 ms | 14407.2 ms | 30472.4 ms |
| Uber_zap | LLGoNoLTO | 102570.2 ms | 93786.3 ms | 8783.9 ms | 27357.3 ms |
| Toml | LLGoFullLTO | 93673.7 ms | 89052.1 ms | 4621.6 ms | 67412.0 ms |
| Gorm_schema | LLGoNoLTO | 83902.8 ms | 76713.3 ms | 7189.5 ms | 22305.7 ms |
| Dustin_humanize | LLGoFullLTO | 59200.8 ms | 55690.9 ms | 3509.8 ms | 40438.4 ms |
| Toml | LLGoNoLTO | 56112.5 ms | 50937.2 ms | 5175.3 ms | 14973.4 ms |
| Etcdctl | Go | 55827.3 ms | 49516.3 ms | 6311.0 ms | 15845.3 ms |
| XGo | Go | 50597.0 ms | 45018.4 ms | 5578.6 ms | 14377.8 ms |
| Aws_restjson | Go | 40049.6 ms | 35319.3 ms | 4730.3 ms | 11978.8 ms |
| Dustin_humanize | LLGoNoLTO | 38839.8 ms | 34964.1 ms | 3875.7 ms | 10492.0 ms |
| Uber_zap | Go | 37066.4 ms | 32789.4 ms | 4277.1 ms | 11587.2 ms |
| K8s_workqueue | Go | 35269.8 ms | 31194.4 ms | 4075.4 ms | 10726.8 ms |
| Gorm_schema | Go | 24461.1 ms | 21721.5 ms | 2739.6 ms | 7370.6 ms |
| Toml | Go | 22507.9 ms | 19845.0 ms | 2662.9 ms | 6813.1 ms |
| Dustin_humanize | Go | 19009.2 ms | 16828.1 ms | 2181.2 ms | 5689.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1611396.4 ms | 1176285.8 ms | 8 |
| LLGoNoLTO | 917213.9 ms | 247108.8 ms | 8 |
| Go | 398250.8 ms | 114861.9 ms | 9 |

Dependency download details are in `download-timings.log`.
