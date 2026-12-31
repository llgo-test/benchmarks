## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 460420.9 ms | 445995.6 ms | 14425.3 ms | 268239.4 ms |
| Etcdctl | LLGoNoLTO | 453595.2 ms | 439598.8 ms | 13996.3 ms | 117399.7 ms |
| XGo | LLGoNoLTO | 368231.7 ms | 357058.2 ms | 11173.5 ms | 95036.3 ms |
| XGo | LLGoFullLTO | 362465.3 ms | 350571.4 ms | 11893.9 ms | 197795.2 ms |
| K8s_workqueue | LLGoNoLTO | 269541.1 ms | 260966.8 ms | 8574.3 ms | 69638.3 ms |
| K8s_workqueue | LLGoFullLTO | 260276.9 ms | 251779.1 ms | 8497.8 ms | 146086.8 ms |
| Uber_zap | LLGoNoLTO | 244367.5 ms | 236362.1 ms | 8005.5 ms | 63367.0 ms |
| Aws_restjson | LLGoNoLTO | 241781.0 ms | 233085.8 ms | 8695.2 ms | 62631.8 ms |
| Uber_zap | LLGoFullLTO | 234261.6 ms | 226020.8 ms | 8240.8 ms | 127408.0 ms |
| Aws_restjson | LLGoFullLTO | 231950.9 ms | 223296.5 ms | 8654.4 ms | 123998.6 ms |
| Gorm_schema | LLGoNoLTO | 175647.1 ms | 169447.0 ms | 6200.1 ms | 45661.1 ms |
| IXGo | Go | 168317.8 ms | 143019.7 ms | 25298.1 ms | 44947.2 ms |
| Gorm_schema | LLGoFullLTO | 167826.3 ms | 161720.1 ms | 6106.3 ms | 94419.6 ms |
| Toml | LLGoNoLTO | 128005.1 ms | 123245.7 ms | 4759.5 ms | 33322.5 ms |
| Toml | LLGoFullLTO | 125375.6 ms | 120341.5 ms | 5034.2 ms | 67306.8 ms |
| Dustin_humanize | LLGoNoLTO | 86079.6 ms | 82275.5 ms | 3804.0 ms | 22687.4 ms |
| Etcdctl | Go | 85145.4 ms | 72998.1 ms | 12147.3 ms | 24115.9 ms |
| Dustin_humanize | LLGoFullLTO | 80621.6 ms | 76798.7 ms | 3822.9 ms | 41112.2 ms |
| XGo | Go | 76559.5 ms | 65830.9 ms | 10728.6 ms | 21917.0 ms |
| Aws_restjson | Go | 58584.4 ms | 50138.4 ms | 8445.9 ms | 17576.0 ms |
| K8s_workqueue | Go | 54873.4 ms | 47023.8 ms | 7849.5 ms | 16827.3 ms |
| Uber_zap | Go | 53187.7 ms | 45638.7 ms | 7549.0 ms | 16462.4 ms |
| Gorm_schema | Go | 35636.3 ms | 30702.7 ms | 4933.5 ms | 10767.6 ms |
| Toml | Go | 33777.2 ms | 28819.7 ms | 4957.5 ms | 10139.4 ms |
| Dustin_humanize | Go | 27537.6 ms | 23730.3 ms | 3807.4 ms | 8144.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1967248.3 ms | 509744.0 ms | 8 |
| LLGoFullLTO | 1923199.2 ms | 1066366.5 ms | 8 |
| Go | 593619.3 ms | 170897.5 ms | 9 |

Dependency download details are in `download-timings.log`.
