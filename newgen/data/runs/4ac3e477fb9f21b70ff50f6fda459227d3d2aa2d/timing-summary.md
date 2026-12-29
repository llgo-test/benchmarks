## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 360441.9 ms | 349216.6 ms | 11225.4 ms | 211980.7 ms |
| Etcdctl | LLGoNoLTO | 340731.3 ms | 329765.8 ms | 10965.5 ms | 88094.9 ms |
| XGo | LLGoFullLTO | 263119.9 ms | 253964.0 ms | 9155.9 ms | 151696.1 ms |
| XGo | LLGoNoLTO | 255328.2 ms | 246427.0 ms | 8901.2 ms | 68576.3 ms |
| K8s_workqueue | LLGoFullLTO | 207561.3 ms | 200905.7 ms | 6655.5 ms | 121685.7 ms |
| K8s_workqueue | LLGoNoLTO | 204056.4 ms | 197216.2 ms | 6840.2 ms | 52784.9 ms |
| Uber_zap | LLGoFullLTO | 175606.4 ms | 169412.7 ms | 6193.7 ms | 100223.2 ms |
| Aws_restjson | LLGoNoLTO | 173892.3 ms | 167105.5 ms | 6786.8 ms | 45141.5 ms |
| Aws_restjson | LLGoFullLTO | 173237.7 ms | 166681.4 ms | 6556.2 ms | 97019.6 ms |
| Uber_zap | LLGoNoLTO | 166260.8 ms | 160205.6 ms | 6055.2 ms | 43310.0 ms |
| Gorm_schema | LLGoFullLTO | 135228.1 ms | 130408.9 ms | 4819.2 ms | 78337.7 ms |
| Gorm_schema | LLGoNoLTO | 130259.0 ms | 125985.4 ms | 4273.6 ms | 33768.4 ms |
| IXGo | Go | 107737.0 ms | 94707.6 ms | 13029.4 ms | 28811.7 ms |
| Toml | LLGoNoLTO | 90150.7 ms | 86685.1 ms | 3465.6 ms | 23440.0 ms |
| Toml | LLGoFullLTO | 86779.4 ms | 83425.6 ms | 3353.8 ms | 48826.3 ms |
| Dustin_humanize | LLGoNoLTO | 63129.2 ms | 60204.8 ms | 2924.4 ms | 16653.7 ms |
| Dustin_humanize | LLGoFullLTO | 58005.7 ms | 55381.0 ms | 2624.7 ms | 30872.7 ms |
| Etcdctl | Go | 57066.6 ms | 50508.4 ms | 6558.1 ms | 16145.8 ms |
| XGo | Go | 51761.9 ms | 45994.0 ms | 5767.9 ms | 14806.2 ms |
| Aws_restjson | Go | 40384.8 ms | 35628.1 ms | 4756.7 ms | 12138.4 ms |
| Uber_zap | Go | 36741.6 ms | 32601.4 ms | 4140.2 ms | 11407.4 ms |
| K8s_workqueue | Go | 36402.2 ms | 32083.0 ms | 4319.2 ms | 11152.3 ms |
| Gorm_schema | Go | 24729.6 ms | 21881.4 ms | 2848.2 ms | 7481.8 ms |
| Toml | Go | 23192.0 ms | 20388.5 ms | 2803.5 ms | 6990.4 ms |
| Dustin_humanize | Go | 18595.0 ms | 16428.2 ms | 2166.7 ms | 5748.8 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1459980.4 ms | 840642.0 ms | 8 |
| LLGoNoLTO | 1423807.9 ms | 371769.7 ms | 8 |
| Go | 396610.6 ms | 114682.9 ms | 9 |

Dependency download details are in `download-timings.log`.
