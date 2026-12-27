## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 537284.3 ms | 511577.0 ms | 25707.3 ms | 408175.3 ms |
| XGo | LLGoFullLTO | 417224.7 ms | 396176.2 ms | 21048.5 ms | 315721.1 ms |
| Aws_restjson | LLGoFullLTO | 363402.0 ms | 350035.5 ms | 13366.5 ms | 281308.3 ms |
| Etcdctl | LLGoNoLTO | 316804.1 ms | 288704.2 ms | 28099.8 ms | 84277.2 ms |
| K8s_workqueue | LLGoFullLTO | 305292.7 ms | 289704.3 ms | 15588.4 ms | 229882.3 ms |
| Uber_zap | LLGoFullLTO | 256310.0 ms | 242852.4 ms | 13457.6 ms | 192841.0 ms |
| XGo | LLGoNoLTO | 243933.6 ms | 221319.1 ms | 22614.6 ms | 64670.5 ms |
| Gorm_schema | LLGoFullLTO | 202061.0 ms | 191144.8 ms | 10916.2 ms | 150826.1 ms |
| Aws_restjson | LLGoNoLTO | 190404.8 ms | 175715.9 ms | 14689.0 ms | 52418.4 ms |
| K8s_workqueue | LLGoNoLTO | 172418.8 ms | 156472.1 ms | 15946.7 ms | 45659.7 ms |
| Uber_zap | LLGoNoLTO | 155387.1 ms | 140401.6 ms | 14985.5 ms | 41711.9 ms |
| IXGo | Go | 148016.3 ms | 123240.0 ms | 24776.3 ms | 40008.7 ms |
| Toml | LLGoFullLTO | 131520.0 ms | 123935.7 ms | 7584.3 ms | 96271.4 ms |
| Gorm_schema | LLGoNoLTO | 123606.4 ms | 111832.1 ms | 11774.3 ms | 33039.5 ms |
| Dustin_humanize | LLGoFullLTO | 78135.5 ms | 72913.6 ms | 5221.9 ms | 54997.7 ms |
| Toml | LLGoNoLTO | 77784.2 ms | 70037.8 ms | 7746.4 ms | 20637.3 ms |
| Etcdctl | Go | 74454.4 ms | 62688.1 ms | 11766.3 ms | 21347.2 ms |
| XGo | Go | 67142.9 ms | 56853.3 ms | 10289.6 ms | 19200.9 ms |
| Dustin_humanize | LLGoNoLTO | 54068.5 ms | 48407.6 ms | 5660.9 ms | 15518.4 ms |
| Aws_restjson | Go | 52816.8 ms | 44172.9 ms | 8643.8 ms | 16029.6 ms |
| K8s_workqueue | Go | 46664.6 ms | 39048.7 ms | 7615.8 ms | 14401.1 ms |
| Uber_zap | Go | 45210.2 ms | 37962.2 ms | 7248.0 ms | 14216.8 ms |
| Gorm_schema | Go | 32268.1 ms | 27277.3 ms | 4990.8 ms | 10007.4 ms |
| Toml | Go | 30261.2 ms | 25175.5 ms | 5085.7 ms | 9287.9 ms |
| Dustin_humanize | Go | 24035.6 ms | 20352.5 ms | 3683.1 ms | 8126.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 2291230.1 ms | 1730023.3 ms | 8 |
| LLGoNoLTO | 1334407.5 ms | 357932.8 ms | 8 |
| Go | 520870.0 ms | 152626.0 ms | 9 |

Dependency download details are in `download-timings.log`.
