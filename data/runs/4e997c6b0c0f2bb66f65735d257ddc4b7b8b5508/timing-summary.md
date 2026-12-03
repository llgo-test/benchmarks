## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTOGlobalDCEPlugin | 416289.1 ms | 403809.6 ms | 12479.5 ms | 294349.4 ms |
| Etcdctl | LLGoFullLTONoGlobalDCE | 416268.4 ms | 403741.2 ms | 12527.2 ms | 296854.6 ms |
| Etcdctl | LLGoFullLTOGlobalDCE | 414398.1 ms | 402147.0 ms | 12251.2 ms | 292952.4 ms |
| XGo | LLGoFullLTONoGlobalDCE | 303905.3 ms | 295381.1 ms | 8524.3 ms | 236008.8 ms |
| Aws_restjson | LLGoFullLTONoGlobalDCE | 293497.4 ms | 286606.6 ms | 6890.8 ms | 193867.8 ms |
| XGo | LLGoFullLTOGlobalDCEPlugin | 268981.6 ms | 260892.8 ms | 8088.8 ms | 199033.4 ms |
| XGo | LLGoFullLTOGlobalDCE | 268849.5 ms | 260797.2 ms | 8052.4 ms | 199519.0 ms |
| Aws_restjson | LLGoFullLTOGlobalDCE | 265931.7 ms | 259156.1 ms | 6775.6 ms | 164997.2 ms |
| Aws_restjson | LLGoFullLTOGlobalDCEPlugin | 265331.8 ms | 258560.2 ms | 6771.6 ms | 164151.7 ms |
| Uber_zap | LLGoFullLTONoGlobalDCE | 251088.0 ms | 245177.7 ms | 5910.3 ms | 169933.6 ms |
| Aws_restjson | LLGoNoLTO | 249109.8 ms | 243025.1 ms | 6084.7 ms | 78455.9 ms |
| Aws_restjson | LLGoDeadcodeDrop | 248298.8 ms | 241871.0 ms | 6427.8 ms | 79203.9 ms |
| Etcdctl | LLGoDeadcodeDrop | 244390.7 ms | 232996.6 ms | 11394.1 ms | 84395.4 ms |
| Etcdctl | LLGoNoLTO | 242738.4 ms | 232633.6 ms | 10104.7 ms | 83079.2 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCE | 241657.2 ms | 235627.9 ms | 6029.3 ms | 163319.3 ms |
| K8s_workqueue | LLGoFullLTONoGlobalDCE | 241291.3 ms | 235424.4 ms | 5866.9 ms | 163803.2 ms |
| Uber_zap | LLGoFullLTOGlobalDCE | 232309.0 ms | 226514.7 ms | 5794.3 ms | 150419.3 ms |
| Uber_zap | LLGoFullLTOGlobalDCEPlugin | 227977.1 ms | 222250.0 ms | 5727.0 ms | 145763.8 ms |
| Uber_zap | LLGoNoLTO | 211062.1 ms | 205713.5 ms | 5348.6 ms | 67408.1 ms |
| Uber_zap | LLGoDeadcodeDrop | 210370.0 ms | 205119.8 ms | 5250.1 ms | 68467.7 ms |
| K8s_workqueue | LLGoFullLTOGlobalDCEPlugin | 209718.8 ms | 204168.5 ms | 5550.3 ms | 131913.4 ms |
| K8s_workqueue | LLGoNoLTO | 201801.4 ms | 196426.2 ms | 5375.2 ms | 64847.5 ms |
| K8s_workqueue | LLGoDeadcodeDrop | 201562.5 ms | 196122.9 ms | 5439.7 ms | 66072.6 ms |
| Gorm_schema | LLGoFullLTONoGlobalDCE | 148481.1 ms | 144495.6 ms | 3985.5 ms | 99843.9 ms |
| Gorm_schema | LLGoFullLTOGlobalDCE | 147504.1 ms | 143467.1 ms | 4037.0 ms | 98135.0 ms |
| XGo | LLGoNoLTO | 138644.0 ms | 132066.8 ms | 6577.2 ms | 50809.5 ms |
| XGo | LLGoDeadcodeDrop | 138003.3 ms | 130285.8 ms | 7717.5 ms | 49653.0 ms |
| Toml | LLGoFullLTONoGlobalDCE | 137602.8 ms | 133862.8 ms | 3740.0 ms | 91069.2 ms |
| Gorm_schema | LLGoFullLTOGlobalDCEPlugin | 125509.6 ms | 121590.8 ms | 3918.8 ms | 75980.4 ms |
| Toml | LLGoFullLTOGlobalDCE | 122723.5 ms | 118996.3 ms | 3727.3 ms | 75278.6 ms |
| Toml | LLGoFullLTOGlobalDCEPlugin | 122655.8 ms | 118904.2 ms | 3751.6 ms | 75639.1 ms |
| Gorm_schema | LLGoDeadcodeDrop | 119110.2 ms | 115224.5 ms | 3885.7 ms | 41520.9 ms |
| Gorm_schema | LLGoNoLTO | 117855.7 ms | 114532.6 ms | 3323.1 ms | 40528.4 ms |
| Toml | LLGoDeadcodeDrop | 110648.5 ms | 107436.7 ms | 3211.7 ms | 38010.0 ms |
| Toml | LLGoNoLTO | 110287.3 ms | 107108.0 ms | 3179.2 ms | 37654.0 ms |
| Dustin_humanize | LLGoFullLTONoGlobalDCE | 97011.8 ms | 94361.0 ms | 2650.8 ms | 67507.0 ms |
| IXGo | Go | 95303.9 ms | 80541.4 ms | 14762.5 ms | 25914.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCE | 79642.3 ms | 77202.1 ms | 2440.2 ms | 49512.9 ms |
| Dustin_humanize | LLGoFullLTOGlobalDCEPlugin | 79157.7 ms | 76706.9 ms | 2450.8 ms | 49307.3 ms |
| Dustin_humanize | LLGoDeadcodeDrop | 76022.2 ms | 73613.9 ms | 2408.3 ms | 28326.2 ms |
| Dustin_humanize | LLGoNoLTO | 75510.3 ms | 73345.0 ms | 2165.4 ms | 27928.5 ms |
| Etcdctl | Go | 37200.1 ms | 31924.0 ms | 5276.2 ms | 11760.7 ms |
| XGo | Go | 21185.9 ms | 18142.6 ms | 3043.3 ms | 6167.5 ms |
| Aws_restjson | Go | 8891.1 ms | 7383.8 ms | 1507.3 ms | 3600.9 ms |
| Gorm_schema | Go | 6452.0 ms | 5486.2 ms | 965.8 ms | 2507.3 ms |
| Uber_zap | Go | 5844.6 ms | 4936.3 ms | 908.3 ms | 2323.7 ms |
| K8s_workqueue | Go | 5325.4 ms | 4353.4 ms | 972.0 ms | 2226.8 ms |
| Toml | Go | 2209.5 ms | 1829.8 ms | 379.7 ms | 1040.2 ms |
| Dustin_humanize | Go | 888.4 ms | 669.2 ms | 219.2 ms | 427.1 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTONoGlobalDCE | 1889146.1 ms | 1318888.1 ms | 8 |
| LLGoFullLTOGlobalDCE | 1773015.5 ms | 1194133.7 ms | 8 |
| LLGoFullLTOGlobalDCEPlugin | 1715621.5 ms | 1136138.5 ms | 8 |
| LLGoDeadcodeDrop | 1348406.2 ms | 455649.7 ms | 8 |
| LLGoNoLTO | 1347009.0 ms | 450711.2 ms | 8 |
| Go | 183300.9 ms | 55969.0 ms | 9 |

Dependency download details are in `download-timings.log`.
