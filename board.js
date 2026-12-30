// Size reports span several datasets and publish the run catalog last.
// Performance reports fit in a single point and need no separate catalog.
function readBoardDatasets(track, suite, metrics) {
  return readBoardMetrics(track, suite, {runs: "rows", ...metrics});
}

async function readBoardMetrics(track, suite, metrics) {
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
    return await Promise.all(Object.entries(metrics).map(read));
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
}

async function readPagesIndex(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, {cache: "no-store", signal: controller.signal});
    if (response.status === 404) return {runs: []};
    if (!response.ok) throw new Error("Cannot load the run index (HTTP " + response.status + ")");
    const index = await response.json();
    if (!Array.isArray(index?.runs) || !index.runs.every(run => run?.key && run.path)) {
      throw new Error("Invalid run index");
    }
    return index;
  } finally {
    clearTimeout(timeout);
  }
}

function sizeSyncPending(index, reports) {
  return index.runs.some(item => {
    // Manual main builds outside the first-parent chain stay on Pages only.
    if (item.llgoMainIndex === null) return false;
    const report = reports.get(item.key);
    if (!report) return true;
    const {run, benchmarkCount} = report;
    // A cached Pages index can predate the Board report.
    if (index.generatedAt < run.createdAt) return false;
    // Independent WASM jobs can publish in either order. Within one attempt
    // prefer the merged report, even when the last job has an older timestamp.
    if (item.id === run.id && item.attempt === run.attempt && item.benchmarkCount > 0 &&
        benchmarkCount && item.benchmarkCount !== benchmarkCount) {
      return item.benchmarkCount > benchmarkCount;
    }
    return item.llgoMainIndex !== run.llgoMainIndex || item.id !== run.id ||
      item.attempt !== run.attempt || item.createdAt !== run.createdAt;
  });
}

async function loadSizeHistory(indexURL, loadBoard, onWidgetReady) {
  if (new URLSearchParams(location.search).get("source") === "pages") {
    return {source: "Pages", index: await readPagesIndex(indexURL)};
  }
  loadBoardWidget(onWidgetReady);
  const [board, pages] = await Promise.allSettled([loadBoard(), readPagesIndex(indexURL)]);
  if (board.status === "fulfilled") {
    if (pages.status === "rejected" || !sizeSyncPending(pages.value, board.value.reports)) {
      return {source: "Board", ...board.value};
    }
    return {source: "Pages (sync pending)", index: pages.value};
  }
  if (pages.status === "rejected") throw pages.reason;
  console.warn("Cannot load size history from Board, using Pages", board.reason);
  return {source: "Pages (Board unavailable)", index: pages.value};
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

// Board omits dots on dense lines. Mark the existing SVG vertices so gaps
// and point positions always follow the widget's paths.
function addBoardPointMarkers(host, selected, runCount, colors) {
  const root = host.firstElementChild?.shadowRoot;
  if (!root || runCount < 2) return;
  const measured = selected.reduce((n, item) => n + item.points.filter(Boolean).length, 0);
  if (!measured) return;

  // Keep the definitions outside the plot so they survive Board's resize redraws.
  const dots = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  dots.style.cssText = "position:absolute;width:0;height:0";
  dots.setAttribute("aria-hidden", "true");
  const rules = selected.map(({index}) =>
    `svg[role="slider"] > path[stroke="${colors[index]}"] { marker: url(#dot-${index}) }`);
  const markers = selected.map(({index}) => `
    <marker id="dot-${index}" markerUnits="userSpaceOnUse" markerWidth="6" markerHeight="6" refX="3" refY="3">
      <circle cx="3" cy="3" r="2" fill="${colors[index]}"/>
    </marker>`);
  // Use about a third of the point spacing for the radius. Disable markers
  // when Board draws every observation itself (cursor dots are nested in a g).
  dots.innerHTML = `<style>
    :host { container-type: inline-size }
    marker circle { r: clamp(1.25px, 34cqw / ${runCount - 1}, 2.2px) }
    ${rules.join("\n")}
    svg[role="slider"]:has(> circle:nth-of-type(${measured})) > path { marker: none }
  </style><defs>${markers.join("")}</defs>`;
  root.append(dots);
}
