## Build timing diagnostics

Native Bent `-report-build-time` records, sorted by CPU time (`user + sys`, slowest first). Wall time is diagnostic only.

| Benchmark | Configuration | CPU (user + sys) | User | Sys | Wall (reference) |
| --- | --- | ---: | ---: | ---: | ---: |
| Etcdctl | LLGoFullLTO | 377149.0 ms | 367947.3 ms | 9201.7 ms | 227168.4 ms |
| Etcdctl | LLGoNoLTO | 364219.0 ms | 355200.0 ms | 9019.0 ms | 94189.6 ms |
| XGo | LLGoNoLTO | 293293.1 ms | 285981.4 ms | 7311.6 ms | 75549.6 ms |
| XGo | LLGoFullLTO | 292206.4 ms | 284418.6 ms | 7787.8 ms | 165786.2 ms |
| K8s_workqueue | LLGoFullLTO | 213879.2 ms | 208315.1 ms | 5564.1 ms | 124902.3 ms |
| K8s_workqueue | LLGoNoLTO | 209791.8 ms | 204284.1 ms | 5507.6 ms | 54031.5 ms |
| Uber_zap | LLGoNoLTO | 193121.7 ms | 187814.2 ms | 5307.5 ms | 49879.8 ms |
| Aws_restjson | LLGoNoLTO | 192258.1 ms | 186616.5 ms | 5641.6 ms | 49646.7 ms |
| Uber_zap | LLGoFullLTO | 191834.4 ms | 186661.5 ms | 5173.0 ms | 108328.3 ms |
| Aws_restjson | LLGoFullLTO | 186888.7 ms | 181454.2 ms | 5434.4 ms | 103445.5 ms |
| Gorm_schema | LLGoFullLTO | 137933.0 ms | 134088.8 ms | 3844.2 ms | 80773.8 ms |
| Gorm_schema | LLGoNoLTO | 137315.3 ms | 133490.2 ms | 3825.1 ms | 35596.9 ms |
| IXGo | Go | 130997.6 ms | 114651.1 ms | 16346.5 ms | 34896.2 ms |
| Toml | LLGoNoLTO | 101346.0 ms | 98208.4 ms | 3137.6 ms | 26474.4 ms |
| Toml | LLGoFullLTO | 99617.1 ms | 96467.6 ms | 3149.5 ms | 55018.3 ms |
| Dustin_humanize | LLGoNoLTO | 68782.2 ms | 66394.4 ms | 2387.8 ms | 18002.7 ms |
| Etcdctl | Go | 66077.0 ms | 58444.3 ms | 7632.7 ms | 18458.1 ms |
| Dustin_humanize | LLGoFullLTO | 64222.1 ms | 61834.6 ms | 2387.5 ms | 33612.3 ms |
| XGo | Go | 60142.5 ms | 53391.5 ms | 6750.9 ms | 16854.3 ms |
| Aws_restjson | Go | 46423.8 ms | 40833.0 ms | 5590.8 ms | 13742.0 ms |
| Uber_zap | Go | 43391.2 ms | 38312.0 ms | 5079.3 ms | 13229.4 ms |
| K8s_workqueue | Go | 42319.2 ms | 37346.4 ms | 4972.8 ms | 12815.7 ms |
| Gorm_schema | Go | 28498.3 ms | 25296.8 ms | 3201.5 ms | 8482.3 ms |
| Toml | Go | 26995.2 ms | 23767.6 ms | 3227.5 ms | 8067.9 ms |
| Dustin_humanize | Go | 22032.3 ms | 19571.6 ms | 2460.7 ms | 6412.3 ms |

### Configuration totals

| Configuration | Total CPU (user + sys) | Total wall (reference) | Cases |
| --- | ---: | ---: | ---: |
| LLGoFullLTO | 1563729.9 ms | 899035.2 ms | 8 |
| LLGoNoLTO | 1560127.2 ms | 403371.1 ms | 8 |
| Go | 466877.1 ms | 132958.4 ms | 9 |

Dependency download details are in `download-timings.log`.
