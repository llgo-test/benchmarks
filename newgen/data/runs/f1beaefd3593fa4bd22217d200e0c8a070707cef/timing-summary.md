## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoNoLTO | 419467.1 ms | 405352.1 ms | 14115.1 ms | 108171.9 ms |
| Etcdctl | LLGoFullLTO | 416593.0 ms | 402663.2 ms | 13929.9 ms | 243973.6 ms |
| XGo | LLGoNoLTO | 328332.3 ms | 317377.7 ms | 10954.6 ms | 84390.6 ms |
| XGo | LLGoFullLTO | 316932.6 ms | 305979.6 ms | 10953.0 ms | 178069.0 ms |
| K8s_workqueue | LLGoNoLTO | 231133.4 ms | 222787.0 ms | 8346.4 ms | 59132.8 ms |
| K8s_workqueue | LLGoFullLTO | 228830.2 ms | 220562.0 ms | 8268.2 ms | 129230.1 ms |
| Aws_restjson | LLGoNoLTO | 223451.4 ms | 214752.8 ms | 8698.6 ms | 57304.6 ms |
| Aws_restjson | LLGoFullLTO | 218880.6 ms | 210313.0 ms | 8567.6 ms | 120486.4 ms |
| Uber_zap | LLGoNoLTO | 216851.5 ms | 208966.2 ms | 7885.2 ms | 55546.5 ms |
| Uber_zap | LLGoFullLTO | 212500.1 ms | 204718.6 ms | 7781.5 ms | 117887.5 ms |
| IXGo | Go | 170221.6 ms | 144624.1 ms | 25597.6 ms | 45460.6 ms |
| Gorm_schema | LLGoNoLTO | 161138.0 ms | 154959.9 ms | 6178.1 ms | 41346.4 ms |
| Gorm_schema | LLGoFullLTO | 154265.8 ms | 148544.1 ms | 5721.7 ms | 88088.9 ms |
| Toml | LLGoNoLTO | 114578.7 ms | 109664.6 ms | 4914.1 ms | 29544.9 ms |
| Toml | LLGoFullLTO | 108209.4 ms | 103583.2 ms | 4626.2 ms | 59046.0 ms |
| Etcdctl | Go | 83169.7 ms | 71468.4 ms | 11701.3 ms | 23435.8 ms |
| Dustin_humanize | LLGoNoLTO | 77895.9 ms | 73986.8 ms | 3909.1 ms | 20123.5 ms |
| XGo | Go | 75978.8 ms | 65499.3 ms | 10479.5 ms | 21500.2 ms |
| Dustin_humanize | LLGoFullLTO | 72963.2 ms | 69096.9 ms | 3866.3 ms | 37848.8 ms |
| Aws_restjson | Go | 58384.3 ms | 49895.8 ms | 8488.5 ms | 17541.0 ms |
| Uber_zap | Go | 52804.5 ms | 45337.6 ms | 7466.9 ms | 16399.9 ms |
| K8s_workqueue | Go | 52489.7 ms | 44948.1 ms | 7541.6 ms | 15962.6 ms |
| Gorm_schema | Go | 35649.4 ms | 30605.2 ms | 5044.2 ms | 10786.9 ms |
| Toml | Go | 33192.3 ms | 28298.0 ms | 4894.2 ms | 10114.7 ms |
| Dustin_humanize | Go | 27198.0 ms | 23443.4 ms | 3754.6 ms | 8036.6 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1772848.3 ms | 455561.2 ms | 8 |
| LLGoFullLTO | 1729175.0 ms | 974630.3 ms | 8 |
| Go | 589088.3 ms | 169238.2 ms | 9 |

Dependency download details are in `download-timings.log`.
