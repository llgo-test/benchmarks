## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 429603.2 ms | 415062.7 ms | 14540.6 ms | 111349.9 ms |
| Etcdctl | LLGoFullLTO | 425180.3 ms | 411144.9 ms | 14035.4 ms | 247244.1 ms |
| XGo | LLGoNoLTO | 320510.0 ms | 309447.8 ms | 11062.2 ms | 82751.0 ms |
| XGo | LLGoFullLTO | 311816.2 ms | 300980.9 ms | 10835.3 ms | 174556.4 ms |
| K8s_workqueue | LLGoNoLTO | 232763.5 ms | 224296.3 ms | 8467.2 ms | 59721.9 ms |
| K8s_workqueue | LLGoFullLTO | 231896.1 ms | 223532.6 ms | 8363.5 ms | 130381.6 ms |
| Aws_restjson | LLGoNoLTO | 221329.4 ms | 212569.3 ms | 8760.1 ms | 57150.4 ms |
| Aws_restjson | LLGoFullLTO | 212057.5 ms | 203612.1 ms | 8445.4 ms | 115654.6 ms |
| Uber_zap | LLGoNoLTO | 199450.3 ms | 191588.6 ms | 7861.6 ms | 51182.8 ms |
| Uber_zap | LLGoFullLTO | 197974.5 ms | 190329.9 ms | 7644.6 ms | 108068.1 ms |
| IXGo | Go | 167085.7 ms | 141869.1 ms | 25216.6 ms | 44659.9 ms |
| Gorm_schema | LLGoNoLTO | 161853.3 ms | 155737.8 ms | 6115.5 ms | 41589.6 ms |
| Gorm_schema | LLGoFullLTO | 155606.1 ms | 149688.3 ms | 5917.8 ms | 89076.2 ms |
| Toml | LLGoNoLTO | 115359.7 ms | 110383.2 ms | 4976.5 ms | 29704.3 ms |
| Toml | LLGoFullLTO | 110567.9 ms | 105711.6 ms | 4856.3 ms | 60354.0 ms |
| Etcdctl | Go | 82841.4 ms | 71117.0 ms | 11724.4 ms | 23370.0 ms |
| Dustin_humanize | LLGoNoLTO | 79960.4 ms | 76015.9 ms | 3944.5 ms | 20615.5 ms |
| XGo | Go | 76178.6 ms | 65494.6 ms | 10684.1 ms | 21694.1 ms |
| Dustin_humanize | LLGoFullLTO | 74864.8 ms | 71170.4 ms | 3694.4 ms | 39045.7 ms |
| Aws_restjson | Go | 58357.9 ms | 50008.6 ms | 8349.3 ms | 17506.4 ms |
| Uber_zap | Go | 53943.1 ms | 46169.2 ms | 7773.9 ms | 16681.7 ms |
| K8s_workqueue | Go | 53092.4 ms | 45296.5 ms | 7795.8 ms | 16243.0 ms |
| Gorm_schema | Go | 36596.8 ms | 31419.0 ms | 5177.8 ms | 11106.5 ms |
| Toml | Go | 34411.0 ms | 29324.0 ms | 5087.0 ms | 10463.8 ms |
| Dustin_humanize | Go | 27736.2 ms | 23766.4 ms | 3969.8 ms | 8284.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1760829.8 ms | 454065.4 ms | 8 |
| LLGoFullLTO | 1719963.4 ms | 964380.8 ms | 8 |
| Go | 590243.0 ms | 170010.0 ms | 9 |

Dependency download details are in `download-timings.log`.
