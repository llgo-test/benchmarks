// Both publishers write metrics first and the run catalog last. Only show a
// revision after all requested metrics agree with the catalog on its identity.
async function readBoardDatasets(track, suite, metrics) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  async function read([metric, unit]) {
    const id = "llgo." + track + "." + suite + "." + metric;
    const response = await fetch("https://board.xgo.dev/v1/datasets/" + id + "?limit=0", {
      credentials: "omit", cache: "no-store", signal: controller.signal,
    });
    if (!response.ok) throw new Error(id + " returned HTTP " + response.status);
    const data = await response.json();
    if (data.id !== id || data.unit !== unit || !Array.isArray(data.series) || !data.series.length ||
        !Array.isArray(data.points) || !data.points.length) {
      throw new Error("Invalid Board dataset: " + id);
    }
    return data;
  }
  try {
    return await Promise.all(Object.entries({runs: "rows", ...metrics}).map(read));
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
}

function boardMetric(data, columns) {
  // Column order and point offsets are local to each dataset. A new metric
  // point can precede its catalog entry during a sync.
  const positions = new Map(data.series.map((label, i) => [label, i]));
  const points = new Map(data.points.map(point => [point.x, point]));
  if (data.series.length !== columns.length || !columns.every(label => positions.has(label)) ||
      points.size !== data.points.length) {
    throw new Error("Invalid series or duplicate SHA in " + data.id);
  }
  return function (entry) {
    const point = points.get(entry.x);
    // A rerun or a late tsgo result can rewrite measurements for the same SHA.
    if (!point || point.order !== entry.order || point.meta?.revision !== entry.meta.revision ||
        !Array.isArray(point.y) || point.y.length !== columns.length ||
        !point.y.every(value => value === null || (Number.isSafeInteger(value) && value > 0))) {
      throw new Error("Incomplete measurements in " + data.id);
    }
    return label => point.y[positions.get(label)];
  };
}

function boardHistory(track, catalog, report) {
  if (catalog.series.length !== 1 || catalog.series[0] !== "Benchmarks") {
    throw new Error("Invalid Board benchmark catalog");
  }
  const reports = new Map();
  const runs = [];
  for (const entry of catalog.points) {
    const {run} = entry.meta;
    if (!/^[a-f0-9]{40}$/.test(entry.x) || run.key !== entry.x || run.llgoCommit !== entry.x ||
        (run.llgoTrack || "main") !== track || reports.has(entry.x) ||
        !Number.isSafeInteger(entry.order) || entry.order <= 0 || entry.order !== run.llgoMainIndex ||
        !Array.isArray(entry.y) || entry.y.length !== 1) {
      throw new Error("Invalid Board run");
    }
    reports.set(run.key, {run, ...report(entry)});
    runs.push(run);
  }
  runs.sort((a, b) => b.llgoMainIndex - a.llgoMainIndex);
  if (runs.some((run, i) => i && runs[i - 1].llgoMainIndex === run.llgoMainIndex)) {
    throw new Error("Duplicate Board run order");
  }
  return {index: {runs}, reports};
}

// Load independently of the data. The native SVG charts remain available if
// the script is slow, unavailable or no longer matches the reviewed v0.2.0.
function loadBoardWidget(onReady) {
  const script = document.createElement("script");
  script.src = "https://board.xgo.dev/widget.js";
  script.crossOrigin = "anonymous";
  script.integrity = "sha384-kMfgom10dldNacrnxiAsi+yDaj8GL3q6ZHdhXQUpqusht8PzSdtH5xlObbaBzKUP";
  script.onload = () => onReady(window.Board);
  document.head.append(script);
}
