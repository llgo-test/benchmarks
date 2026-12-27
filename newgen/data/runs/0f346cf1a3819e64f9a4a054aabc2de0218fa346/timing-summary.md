## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 393165.3 ms | 373122.8 ms | 20042.5 ms | 298766.1 ms |
| XGo | LLGoFullLTO | 319955.0 ms | 303331.3 ms | 16623.8 ms | 241827.7 ms |
| Aws_restjson | LLGoFullLTO | 274002.8 ms | 263288.6 ms | 10714.2 ms | 212167.1 ms |
| K8s_workqueue | LLGoFullLTO | 218244.9 ms | 206729.6 ms | 11515.4 ms | 166271.3 ms |
| Etcdctl | LLGoNoLTO | 216674.7 ms | 196822.2 ms | 19852.5 ms | 57560.5 ms |
| Uber_zap | LLGoFullLTO | 183270.2 ms | 172742.9 ms | 10527.3 ms | 136634.1 ms |
| XGo | LLGoNoLTO | 165843.8 ms | 149322.3 ms | 16521.6 ms | 44029.8 ms |
| Gorm_schema | LLGoFullLTO | 150828.9 ms | 142507.8 ms | 8321.1 ms | 113133.8 ms |
| Aws_restjson | LLGoNoLTO | 131806.0 ms | 120855.3 ms | 10950.7 ms | 35462.9 ms |
| K8s_workqueue | LLGoNoLTO | 121631.9 ms | 109516.8 ms | 12115.0 ms | 32253.3 ms |
| Uber_zap | LLGoNoLTO | 103487.9 ms | 92899.0 ms | 10588.9 ms | 27804.7 ms |
| IXGo | Go | 99974.5 ms | 83317.3 ms | 16657.2 ms | 27004.8 ms |
| Toml | LLGoFullLTO | 97648.7 ms | 91836.2 ms | 5812.4 ms | 71834.0 ms |
| Gorm_schema | LLGoNoLTO | 84498.0 ms | 76123.3 ms | 8374.7 ms | 22967.5 ms |
| Dustin_humanize | LLGoFullLTO | 56930.7 ms | 52928.5 ms | 4002.2 ms | 39538.1 ms |
| Toml | LLGoNoLTO | 55640.3 ms | 49678.1 ms | 5962.2 ms | 14796.8 ms |
| Etcdctl | Go | 53309.3 ms | 45222.8 ms | 8086.6 ms | 15308.6 ms |
| XGo | Go | 45940.3 ms | 39014.1 ms | 6926.2 ms | 13140.9 ms |
| Dustin_humanize | LLGoNoLTO | 38826.9 ms | 34298.4 ms | 4528.5 ms | 10437.9 ms |
| Aws_restjson | Go | 36071.6 ms | 30433.1 ms | 5638.4 ms | 11001.2 ms |
| Uber_zap | Go | 32700.9 ms | 27671.0 ms | 5029.9 ms | 10293.9 ms |
| K8s_workqueue | Go | 32280.6 ms | 27258.2 ms | 5022.3 ms | 9973.5 ms |
| Gorm_schema | Go | 22724.7 ms | 19384.1 ms | 3340.5 ms | 6967.4 ms |
| Toml | Go | 20276.5 ms | 17024.4 ms | 3252.1 ms | 6204.2 ms |
| Dustin_humanize | Go | 16856.1 ms | 14325.2 ms | 2530.9 ms | 5031.2 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1694046.5 ms | 1280172.2 ms | 8 |
| LLGoNoLTO | 918409.4 ms | 245313.3 ms | 8 |
| Go | 360134.5 ms | 104925.6 ms | 9 |

Dependency download details are in `download-timings.log`.
