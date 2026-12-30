// The baselines span both targets. Load only the LLGo modes for this page.
// All three datasets are joined by full commit SHA and application ID.
async function loadWasmBoard(track, target, modes) {
  const [catalog, baseline, size] = await readBoardDatasets(track, "wasm", {
    baseline: "B", [target === "js" ? "js" : "wasi"]: "B",
  });
  const bases = ["Go", "TinyGo"];
  const appIds = data => new Set(data.series.map(label => label.split(".")[0]));
  const all = appIds(baseline), selected = appIds(size);
  if (![...all].every(id => /^[a-z0-9][a-z0-9-]*$/.test(id)) || ![...selected].every(id => all.has(id))) {
    throw new Error("Invalid Board application IDs");
  }
  const columns = (ids, configs) => [...ids].flatMap(id => configs.map(config => id + "." + config));
  const getBaseline = boardMetric(baseline, columns(all, bases));
  const getSize = boardMetric(size, columns(selected, modes));
  return boardHistory(track, catalog, entry => {
    const {run, rows} = entry.meta;
    if (run.path !== "wasm/runs/" + entry.x + "/results.json" || run.llgoTrack !== track ||
        !/^[a-f0-9]{64}$/.test(entry.meta.revision) ||
        !Array.isArray(rows) || !rows.length || rows.length !== entry.y[0] ||
        new Set(rows.map(row => row.id)).size !== rows.length ||
        !rows.every(row => all.has(row.id) && ["wasip1", "js"].includes(row.target.goos) &&
          selected.has(row.id) === (row.target.goos === target))) {
      throw new Error("Invalid Board WASM run");
    }
    const base = getBaseline(entry), bytes = getSize(entry);
    // Preserve the actual rows, even if every build failed. An absent row
    // (for example WASI in a tsgo-only publication) is not a failed build.
    const benchmarks = rows.filter(row => row.target.goos === target).map(row => {
      const values = {};
      for (const config of bases) values[config] = base(row.id + "." + config);
      for (const config of modes) values[config] = bytes(row.id + "." + config);
      return {...row, values};
    });
    // The Pages index counts both targets, even on a WASI-only view.
    return {benchmarks, benchmarkCount: rows.length};
  });
}
