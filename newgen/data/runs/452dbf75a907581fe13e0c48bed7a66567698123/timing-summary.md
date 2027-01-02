## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 429857.7 ms | 415279.1 ms | 14578.5 ms | 249313.4 ms |
| Etcdctl | LLGoNoLTO | 427020.2 ms | 410081.0 ms | 16939.2 ms | 110148.4 ms |
| XGo | LLGoNoLTO | 324077.2 ms | 311169.5 ms | 12907.7 ms | 83483.1 ms |
| XGo | LLGoFullLTO | 316046.1 ms | 305194.8 ms | 10851.3 ms | 176352.0 ms |
| K8s_workqueue | LLGoNoLTO | 235998.8 ms | 226082.7 ms | 9916.1 ms | 60549.9 ms |
| K8s_workqueue | LLGoFullLTO | 235891.2 ms | 227388.3 ms | 8502.9 ms | 132655.7 ms |
| Aws_restjson | LLGoNoLTO | 219903.2 ms | 210054.5 ms | 9848.7 ms | 56701.7 ms |
| Aws_restjson | LLGoFullLTO | 214422.1 ms | 205811.7 ms | 8610.5 ms | 116756.7 ms |
| Uber_zap | LLGoNoLTO | 202346.7 ms | 193504.7 ms | 8842.0 ms | 52023.0 ms |
| Uber_zap | LLGoFullLTO | 199420.7 ms | 191710.2 ms | 7710.5 ms | 109015.2 ms |
| IXGo | Go | 169013.5 ms | 143667.5 ms | 25346.0 ms | 45195.4 ms |
| Gorm_schema | LLGoNoLTO | 160226.0 ms | 153101.2 ms | 7124.8 ms | 41207.8 ms |
| Gorm_schema | LLGoFullLTO | 159526.6 ms | 153483.5 ms | 6043.2 ms | 91981.6 ms |
| Toml | LLGoNoLTO | 117378.2 ms | 111676.5 ms | 5701.7 ms | 30274.9 ms |
| Toml | LLGoFullLTO | 110525.8 ms | 105644.1 ms | 4881.7 ms | 60061.2 ms |
| Etcdctl | Go | 84460.7 ms | 72683.2 ms | 11777.5 ms | 23930.4 ms |
| Dustin_humanize | LLGoNoLTO | 81083.8 ms | 76650.7 ms | 4433.1 ms | 20936.1 ms |
| XGo | Go | 76680.3 ms | 66084.5 ms | 10595.8 ms | 21763.3 ms |
| Dustin_humanize | LLGoFullLTO | 75791.4 ms | 71868.6 ms | 3922.8 ms | 39306.6 ms |
| Aws_restjson | Go | 59093.3 ms | 50565.4 ms | 8528.0 ms | 17728.3 ms |
| Uber_zap | Go | 53829.6 ms | 46275.6 ms | 7553.9 ms | 16645.3 ms |
| K8s_workqueue | Go | 53673.7 ms | 45876.6 ms | 7797.2 ms | 16316.2 ms |
| Gorm_schema | Go | 36189.6 ms | 31217.0 ms | 4972.6 ms | 10934.0 ms |
| Toml | Go | 33835.9 ms | 28791.9 ms | 5043.9 ms | 10319.3 ms |
| Dustin_humanize | Go | 28856.2 ms | 24777.8 ms | 4078.3 ms | 8692.7 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoNoLTO | 1768034.1 ms | 455324.9 ms | 8 |
| LLGoFullLTO | 1741481.6 ms | 975442.4 ms | 8 |
| Go | 595632.7 ms | 171524.9 ms | 9 |

Dependency download details are in `download-timings.log`.
