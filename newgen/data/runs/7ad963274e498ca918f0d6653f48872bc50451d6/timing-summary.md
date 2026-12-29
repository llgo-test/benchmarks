## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 382628.7 ms | 367091.7 ms | 15537.0 ms | 99639.2 ms |
| Etcdctl | LLGoFullLTO | 374450.4 ms | 358495.5 ms | 15954.9 ms | 212806.3 ms |
| XGo | LLGoNoLTO | 295995.2 ms | 283255.0 ms | 12740.2 ms | 80180.3 ms |
| XGo | LLGoFullLTO | 280136.9 ms | 267902.2 ms | 12234.7 ms | 157057.9 ms |
| K8s_workqueue | LLGoNoLTO | 225683.2 ms | 216060.6 ms | 9622.6 ms | 58471.0 ms |
| K8s_workqueue | LLGoFullLTO | 218838.3 ms | 209101.3 ms | 9737.0 ms | 122479.7 ms |
| Aws_restjson | LLGoNoLTO | 198278.3 ms | 188320.6 ms | 9957.7 ms | 51808.4 ms |
| Uber_zap | LLGoFullLTO | 195481.2 ms | 186288.3 ms | 9192.9 ms | 107326.3 ms |
| Uber_zap | LLGoNoLTO | 188263.8 ms | 179341.2 ms | 8922.6 ms | 49263.9 ms |
| Aws_restjson | LLGoFullLTO | 184188.6 ms | 175153.3 ms | 9035.3 ms | 99436.5 ms |
| Gorm_schema | LLGoNoLTO | 152439.8 ms | 146266.2 ms | 6173.7 ms | 39729.5 ms |
| Gorm_schema | LLGoFullLTO | 143239.7 ms | 136816.2 ms | 6423.5 ms | 80485.4 ms |
| IXGo | Go | 135115.2 ms | 112438.2 ms | 22677.0 ms | 36415.1 ms |
| Toml | LLGoNoLTO | 105622.1 ms | 100312.0 ms | 5310.1 ms | 27549.8 ms |
| Toml | LLGoFullLTO | 97732.2 ms | 92629.5 ms | 5102.7 ms | 53553.6 ms |
| Dustin_humanize | LLGoNoLTO | 69873.0 ms | 65890.1 ms | 3982.9 ms | 18364.8 ms |
| Etcdctl | Go | 67437.7 ms | 56874.5 ms | 10563.2 ms | 19435.9 ms |
| Dustin_humanize | LLGoFullLTO | 65609.8 ms | 61662.9 ms | 3946.9 ms | 34008.4 ms |
| XGo | Go | 58621.2 ms | 49406.3 ms | 9214.9 ms | 16848.5 ms |
| Aws_restjson | Go | 47659.3 ms | 40198.1 ms | 7461.2 ms | 14596.1 ms |
| K8s_workqueue | Go | 42574.3 ms | 35626.2 ms | 6948.1 ms | 13202.1 ms |
| Uber_zap | Go | 42521.6 ms | 35764.2 ms | 6757.5 ms | 13412.1 ms |
| Gorm_schema | Go | 28072.7 ms | 23747.6 ms | 4325.1 ms | 8616.2 ms |
| Toml | Go | 25901.9 ms | 21664.9 ms | 4236.9 ms | 7936.2 ms |
| Dustin_humanize | Go | 20899.7 ms | 17631.1 ms | 3268.6 ms | 6336.9 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1618784.2 ms | 425006.8 ms | 8 |
| LLGoFullLTO | 1559677.3 ms | 867154.1 ms | 8 |
| Go | 468803.5 ms | 136799.1 ms | 9 |

Dependency download details are in `download-timings.log`.
