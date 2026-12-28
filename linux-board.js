// The Linux publisher writes the metric datasets first and the run catalog last.
// Only expose a commit once the catalog and every requested metric agree on it.
async function loadLinuxBoard(track, measure, configs) {
  const prefix = "https://board.xgo.dev/v1/datasets/";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  async function read(metric, unit) {
    const id = "llgo." + track + ".linux." + metric;
    const response = await fetch(prefix + id + "?limit=0", {
      credentials: "omit", cache: "no-store", signal: controller.signal,
    });
    if (!response.ok) throw new Error(id + " returned HTTP " + response.status);
    const data = await response.json();
    if (data.id !== id || data.unit !== unit || !Array.isArray(data.series) ||
        !Array.isArray(data.points) || !data.points.length) {
      throw new Error("Invalid Board dataset: " + id);
    }
    return data;
  }
  try {
    const [catalog, size, wall, cpu] = await Promise.all([
      read("runs", "rows"), read(measure.toLowerCase(), "B"), read("wall", "ns"), read("cpu", "ns"),
    ]);
    return linuxBoardHistory(track, measure, configs, catalog, size, wall, cpu);
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
}

function linuxBoardHistory(track, measure, configs, catalog, size, wall, cpu) {
  const benchmarkNames = [...new Set(size.series.map(label => label.split(".")[0]))];
  if (!benchmarkNames.length || !benchmarkNames.every(name => /^[A-Za-z0-9_]+$/.test(name)) ||
      catalog.series.length !== 1 || catalog.series[0] !== "Benchmarks") {
    throw new Error("Invalid Board benchmark catalog");
  }
  const columns = benchmarkNames.flatMap(name => configs.map(config => name + "." + config));
  function metric(data) {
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
      if (!point || point.order !== entry.order || !Array.isArray(point.y) ||
          point.y.length !== columns.length ||
          !point.y.every(value => value === null || (Number.isSafeInteger(value) && value > 0))) {
        throw new Error("Incomplete measurements in " + data.id);
      }
      return label => point.y[positions.get(label)];
    };
  }

  const getSize = metric(size), getWall = metric(wall), getCPU = metric(cpu);
  const reports = new Map();
  const runs = [];
  for (const entry of catalog.points) {
    const {run, names, paired} = entry.meta;
    if (!/^[a-f0-9]{40}$/.test(entry.x) || run.key !== entry.x || run.llgoCommit !== entry.x ||
        (run.llgoTrack || "main") !== track || reports.has(entry.x) ||
        !Number.isSafeInteger(entry.order) || entry.order <= 0 || entry.order !== run.llgoMainIndex ||
        !Array.isArray(names) || !names.length || entry.y[0] !== names.length ||
        new Set(names).size !== names.length || !names.every(name => benchmarkNames.includes(name)) ||
        typeof paired !== "boolean") {
      throw new Error("Invalid Board run");
    }
    const bytes = getSize(entry), wallNs = getWall(entry), cpuNs = getCPU(entry);
    const benchmarks = names.map(name => {
      const sizes = {}, buildTimes = {};
      for (const config of configs) {
        const label = name + "." + config;
        sizes[config] = bytes(label);
        buildTimes[config] = {wallNs: wallNs(label), cpuNs: cpuNs(label)};
      }
      return {name, sizes: {[measure]: sizes}, buildTimes};
    });
    reports.set(run.key, {run, sizeProtocol: paired, benchmarks});
    runs.push(run);
  }
  runs.sort((a, b) => b.llgoMainIndex - a.llgoMainIndex);
  if (runs.some((run, i) => i && runs[i - 1].llgoMainIndex === run.llgoMainIndex)) {
    throw new Error("Duplicate Board run order");
  }
  return {index: {benchmarkNames, runs}, reports};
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
