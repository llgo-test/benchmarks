## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 337325.2 ms | 328304.5 ms | 9020.8 ms | 208520.2 ms |
| Etcdctl | LLGoNoLTO | 308236.6 ms | 299592.9 ms | 8643.7 ms | 79982.2 ms |
| XGo | LLGoFullLTO | 239127.0 ms | 232140.8 ms | 6986.1 ms | 140358.6 ms |
| XGo | LLGoNoLTO | 231055.3 ms | 224079.4 ms | 6975.9 ms | 59640.7 ms |
| K8s_workqueue | LLGoFullLTO | 177983.5 ms | 172778.5 ms | 5205.0 ms | 105841.0 ms |
| K8s_workqueue | LLGoNoLTO | 166940.2 ms | 161728.0 ms | 5212.2 ms | 42838.7 ms |
| Aws_restjson | LLGoFullLTO | 160822.8 ms | 155430.1 ms | 5392.8 ms | 92026.0 ms |
| Aws_restjson | LLGoNoLTO | 155513.3 ms | 150243.7 ms | 5269.6 ms | 40069.7 ms |
| Uber_zap | LLGoFullLTO | 149694.7 ms | 144964.7 ms | 4730.0 ms | 85861.6 ms |
| Uber_zap | LLGoNoLTO | 142729.2 ms | 137989.1 ms | 4740.0 ms | 36699.7 ms |
| Gorm_schema | LLGoFullLTO | 120483.4 ms | 116734.5 ms | 3748.9 ms | 72621.9 ms |
| IXGo | Go | 119807.9 ms | 104005.0 ms | 15802.9 ms | 32479.4 ms |
| Gorm_schema | LLGoNoLTO | 114245.9 ms | 110514.0 ms | 3731.9 ms | 29400.2 ms |
| Toml | LLGoNoLTO | 83217.3 ms | 80227.2 ms | 2990.1 ms | 21529.3 ms |
| Toml | LLGoFullLTO | 82862.9 ms | 79868.6 ms | 2994.3 ms | 47159.6 ms |
| Etcdctl | Go | 60883.5 ms | 53397.3 ms | 7486.2 ms | 17146.7 ms |
| Dustin_humanize | LLGoNoLTO | 58027.3 ms | 55590.5 ms | 2436.8 ms | 15049.6 ms |
| Dustin_humanize | LLGoFullLTO | 56138.2 ms | 53744.3 ms | 2393.9 ms | 30378.0 ms |
| XGo | Go | 55546.1 ms | 48972.1 ms | 6574.0 ms | 15730.7 ms |
| Aws_restjson | Go | 42476.4 ms | 37157.2 ms | 5319.2 ms | 12692.0 ms |
| Uber_zap | Go | 38650.2 ms | 33991.1 ms | 4659.1 ms | 11881.0 ms |
| K8s_workqueue | Go | 38626.9 ms | 33864.0 ms | 4762.9 ms | 11760.5 ms |
| Gorm_schema | Go | 25989.6 ms | 22896.6 ms | 3092.9 ms | 7802.6 ms |
| Toml | Go | 24278.9 ms | 21207.3 ms | 3071.6 ms | 7353.3 ms |
| Dustin_humanize | Go | 19963.8 ms | 17553.0 ms | 2410.8 ms | 5883.0 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1324437.9 ms | 782767.0 ms | 8 |
| LLGoNoLTO | 1259965.0 ms | 325210.1 ms | 8 |
| Go | 426223.4 ms | 122729.1 ms | 9 |

Dependency download details are in `download-timings.log`.
