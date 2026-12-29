const dataRoot = document.body.dataset.dataRoot || "data/";
const performanceState = {
  index: null,
  source: "Pages",
  runs: new Map(),
};

const performanceDom = {
  status: document.querySelector("#performance-status"),
  release: document.querySelector("#performance-release"),
  go: document.querySelector("#performance-go"),
  environment: document.querySelector("#performance-environment"),
  protocol: document.querySelector("#performance-protocol"),
  run: document.querySelector("#performance-run"),
  meta: document.querySelector("#performance-meta"),
  workflow: document.querySelector("#performance-workflow"),
  text: document.querySelector("#performance-text"),
  csv: document.querySelector("#performance-csv"),
  table: document.querySelector("#performance-table"),
};

function performanceEscape(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
  });
}

function performanceDate(value) {
  if (!value) return "unknown time";
  return new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}

function performanceSeconds(value) {
  const seconds = Number(value);
  if (!Number.isFinite(seconds)) return "—";
  const absolute = Math.abs(seconds);
  if (absolute < 1e-6) return (seconds * 1e9).toFixed(2).replace(/\.00$/, "") + " ns";
  if (absolute < 1e-3) return (seconds * 1e6).toFixed(2).replace(/\.00$/, "") + " µs";
  if (absolute < 1) return (seconds * 1e3).toFixed(2).replace(/\.00$/, "") + " ms";
  return seconds.toFixed(3).replace(/\.000$/, "") + " s";
}

function performanceDeltaClass(measurement) {
  const delta = Number(measurement && measurement.deltaPercent);
  if (!Number.isFinite(delta)) return "flat";
  return delta < 0 ? "good" : delta > 0 ? "bad" : "flat";
}

function performanceMeasurement(measurement) {
  if (!measurement) return '<span class="missing">—</span>';
  return "<strong>" + performanceEscape(performanceSeconds(measurement.value)) + "</strong>" +
    '<span class="secondary-value">± ' + performanceEscape(measurement.ci || "—") + "</span>";
}

function performanceDelta(measurement) {
  if (!measurement) return '<span class="missing">—</span>';
  return '<strong class="' + performanceDeltaClass(measurement) + '">' +
    performanceEscape(measurement.delta || "—") + "</strong>" +
    '<span class="secondary-value">' + performanceEscape(measurement.p || "") + "</span>";
}

function performanceSafeUrl(value) {
  const url = String(value || "");
  return /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/(?:actions\/runs\/[0-9]+|releases\/tag\/.+|commit\/[0-9a-fA-F]{40})$/.test(url) ? url : "";
}

function performanceSetLink(element, href) {
  if (!href) {
    element.hidden = true;
    element.removeAttribute("href");
    return;
  }
  element.hidden = false;
  element.href = href;
}

function performanceRunUrl(meta, path) {
  const version = [meta.id || meta.key, meta.attempt || 1, meta.createdAt || ""].join("-");
  return dataRoot + path + "?v=" + encodeURIComponent(version);
}

async function performanceLoadRun(meta) {
  if (!performanceState.runs.has(meta.key)) {
    performanceState.runs.set(meta.key, (async function () {
      const response = await fetch(performanceRunUrl(meta, meta.path));
      if (!response.ok) throw new Error("Cannot load " + meta.path);
      return response.json();
    })());
  }
  return performanceState.runs.get(meta.key);
}

function performanceRenderTable(document) {
  const groups = [];
  const groupsBySuite = new Map();

  (document.benchmarks || []).forEach(function (entry) {
    const suite = entry.suite || "Other";
    if (!groupsBySuite.has(suite)) {
      const group = { suite: suite, entries: [] };
      groupsBySuite.set(suite, group);
      groups.push(group);
    }
    groupsBySuite.get(suite).entries.push(entry);
  });

  const bodies = groups.map(function (group) {
    const rows = group.entries.map(function (entry) {
      const values = entry.values || {};
      return "<tr>" +
        '<th class="performance-benchmark-cell" scope="row"><span class="performance-case-name">' +
        performanceEscape(entry.case || entry.benchmark) + "</span></th>" +
        "<td>" + performanceMeasurement(values.Go) + "</td>" +
        "<td>" + performanceMeasurement(values.LLGo) + "</td>" +
        '<td class="performance-delta">' + performanceDelta(values.LLGo) + "</td>" +
        "<td>" + performanceMeasurement(values.LLGoFullLTO) + "</td>" +
        '<td class="performance-delta">' + performanceDelta(values.LLGoFullLTO) + "</td>" +
        "</tr>";
    }).join("");

    return '<tbody class="performance-suite-group">' +
      '<tr class="performance-suite-heading"><th colspan="6" scope="rowgroup">' +
      '<span class="performance-suite-name">' + performanceEscape(group.suite) + "</span>" +
      '<span class="performance-suite-count">' + group.entries.length + (group.entries.length === 1 ? " case" : " cases") + "</span>" +
      "</th></tr>" + rows + "</tbody>";
  }).join("");

  performanceDom.table.innerHTML =
    "<thead><tr>" +
      '<th class="performance-benchmark-cell" rowspan="2">Benchmark</th>' +
      '<th rowspan="2">Go<br><span>sec/op</span></th>' +
      '<th colspan="2">LLGo</th>' +
      '<th colspan="2">LLGo full LTO</th>' +
    "</tr><tr>" +
      "<th>sec/op</th><th>vs Go</th><th>sec/op</th><th>vs Go</th>" +
    "</tr></thead>" + bodies;
}

async function performanceRender(meta) {
  performanceDom.status.classList.remove("error");
  performanceDom.status.textContent = "Loading " + llgoRevision(meta).label + "…";
  performanceState.selection = meta.key;
  const document = await performanceLoadRun(meta);
  if (performanceState.selection !== meta.key) return;
  const run = document.run || {};
  const environment = run.benchmarkEnvironment || {};
  const revision = llgoRevision(run, meta);
  performanceDom.release.innerHTML = revision.href
    ? '<a href="' + performanceEscape(revision.href) + '">' + performanceEscape(revision.label) + "</a>"
    : performanceEscape(revision.label);
  performanceDom.go.textContent = run.goVersion ? "Go " + run.goVersion : "—";
  performanceDom.environment.textContent = [environment.cpu, [environment.goos, environment.goarch].filter(Boolean).join("/")].filter(Boolean).join(" · ") || "—";
  performanceDom.protocol.textContent = (run.repetitions || 10) + " samples per configuration";
  performanceDom.meta.textContent = "Published " + performanceDate(run.createdAt);

  const basePath = meta.path.slice(0, meta.path.lastIndexOf("/") + 1);
  performanceSetLink(performanceDom.workflow, performanceSafeUrl(run.workflowUrl));
  performanceSetLink(performanceDom.text, performanceRunUrl(meta, basePath + "benchstat.txt"));
  performanceSetLink(performanceDom.csv, performanceRunUrl(meta, basePath + "benchstat.csv"));
  performanceRenderTable(document);
  performanceDom.status.textContent = performanceState.source + " · " + (document.benchmarks || []).length + " benchmarks · " + revision.label;
}

const performanceConfigs = ["Go", "LLGo", "LLGoFullLTO"];
const performanceSeries = ["Go", "LLGo", "LLGo full LTO"];

// One vote per case, independent of how long a single iteration takes.
function performanceRatios(benchmarks) {
  const sums = [0, 0, 0];
  let count = 0;
  for (const row of benchmarks) {
    const values = performanceConfigs.map(key => row.values?.[key]?.value);
    if (!values.every(value => Number.isFinite(value) && value > 0)) continue;
    values.forEach((value, i) => { sums[i] += value / values[0]; });
    count++;
  }
  return {count, y: sums.map(sum => count ? sum / count * 100 : null)};
}

function performanceValidRow(row) {
  return [row.shortname, row.suite, row.case, row.benchmark].every(v => typeof v === "string" && v) &&
    performanceConfigs.every(key => {
      const m = row.values?.[key];
      return Number.isFinite(m?.value) && m.value > 0 && typeof m.ci === "string" &&
        (key === "Go" || (typeof m.p === "string" && typeof m.delta === "string" &&
          (m.deltaPercent === null || Number.isFinite(m.deltaPercent))));
    });
}

async function performanceBoard(track) {
  const [data] = await readBoardMetrics(track, "performance", {runtime: "%"});
  if (data.series.length !== 3 || !performanceSeries.every((s, i) => s === data.series[i])) {
    throw new Error("Invalid performance series");
  }
  const reports = new Map();
  let order = 0;
  for (const point of data.points) {
    const {x, y, meta} = point;
    const {run, benchmarks} = meta;
    if (typeof run.createdAt !== "string" || typeof run.llgoTag !== "string" ||
        typeof run.id !== "string" || !Number.isSafeInteger(run.attempt) || run.attempt < 1 ||
        typeof x !== "string" || !/^[a-zA-Z0-9][a-zA-Z0-9._+-]{0,511}$/.test(x) || x.includes("..") ||
        reports.has(x) || x !== run.key || x !== (run.llgoTag || run.llgoCommit) ||
        run.llgoTrack !== track || !/^[a-f0-9]{40}$/.test(run.llgoCommit) ||
        run.path !== "performance/runs/" + x + "/results.json" ||
        !Number.isSafeInteger(point.order) || point.order <= order ||
        Math.floor(point.order / 1000) !== Date.parse(run.createdAt) ||
        !Array.isArray(benchmarks) || !benchmarks.length || !benchmarks.every(performanceValidRow) ||
        new Set(benchmarks.map(row => row.shortname)).size !== benchmarks.length) {
      throw new Error("Invalid Board performance report");
    }
    const ratios = performanceRatios(benchmarks).y;
    if (!Array.isArray(y) || y.length !== 3 || !y.every((value, i) =>
      Number.isFinite(value) && value > 0 && Number.isFinite(ratios[i]) &&
      Math.abs(value - ratios[i]) <= 1e-10 * ratios[i])) {
      throw new Error("Inconsistent performance averages");
    }
    order = point.order;
    reports.set(x, meta);
  }
  return reports;
}

async function performanceIndex() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(dataRoot + "performance/index.json", {cache: "no-store", signal: controller.signal});
    if (response.status === 404) return {runs: []};
    if (!response.ok) throw new Error("Cannot load the run index (HTTP " + response.status + ")");
    const index = await response.json();
    if (!Array.isArray(index.runs)) throw new Error("Invalid performance index");
    return index;
  } finally {
    clearTimeout(timeout);
  }
}

async function performanceHistory() {
  if (new URLSearchParams(location.search).get("source") === "pages") {
    performanceState.index = await performanceIndex();
    return;
  }
  // Release uploads can finish before the publisher runs. Use one complete
  // source and do not silently hide a new release or a late corrected report.
  const [board, pages] = await Promise.allSettled([
    performanceBoard(document.body.dataset.track), performanceIndex(),
  ]);
  if (board.status === "fulfilled") {
    const reports = board.value;
    const newer = pages.value?.runs?.some(item => {
      const match = reports.get(item.key);
      return !match || item.createdAt > match.run.createdAt;
    });
    if (!newer) {
      performanceState.source = "Board";
      performanceState.index = {runs: Array.from(reports.values(), report => report.run).reverse()};
      performanceState.runs = reports;
      return;
    }
  }
  if (pages.status === "rejected") throw pages.reason;
  performanceState.index = pages.value;
  performanceState.source = board.status === "rejected" ? "Pages (Board unavailable)" : "Pages (sync pending)";
}

async function performanceStart() {
  try {
    await performanceHistory();
    const runs = performanceState.index.runs || [];
    if (!runs.length) {
      document.body.dataset.pending = "true";
      performanceDom.status.textContent = "No published results yet";
      return;
    }
    performanceDom.run.innerHTML = runs.map(function (run) {
      const label = llgoRevision(run).label + " · " + performanceDate(run.createdAt);
      return '<option value="' + performanceEscape(run.key) + '">' + performanceEscape(label) + "</option>";
    }).join("");
    performanceDom.run.addEventListener("change", function () {
      const selected = runs.find(function (run) { return run.key === performanceDom.run.value; });
      performanceRender(selected).catch(error => {
        if (performanceState.selection === selected.key) performanceFail(error);
      });
    });
    await performanceRender(runs[0]);
    // The selected table and native downloads stay usable even if an older
    // Pages report cannot be retrieved or the chart fails to initialize.
    try {
      const reports = await Promise.all(runs.map(async run => {
        const report = await performanceLoadRun(run);
        return {...report, run: {...report.run, ...run}};
      }));
      performanceTrend(reports, performanceState.source === "Board");
    } catch (error) {
      console.warn("Cannot load performance history", error);
      document.querySelector("#performance-trend-chart").textContent = "Cannot load performance history";
    }
  } catch (error) {
    performanceFail(error);
  }
}

function performanceFail(error) {
  performanceDom.status.classList.add("error");
  performanceDom.status.textContent = error && error.message ? error.message : "Cannot load performance results";
}

// Feed the same oldest-first points to the pinned widget and the Pages fallback.
function performanceTrend(reports, useWidget) {
  const host = document.querySelector("#performance-trend-chart");
  const select = document.querySelector("#performance-benchmark-select");
  const range = document.querySelector("#performance-history-range");
  const filter = document.querySelector("#performance-compiler-filter");
  const configs = performanceConfigs;
  const series = performanceSeries;
  const colors = ["#64748b", "#2457d6", "#7c3aed"];
  const active = new Set(configs);
  const names = new Map();
  for (const report of reports) {
    for (const row of report.benchmarks || []) {
      if (row.shortname && !names.has(row.shortname)) {
        names.set(row.shortname, [row.suite, row.case || row.benchmark].filter(Boolean).join(" · ") || row.shortname);
      }
    }
  }
  if (!names.size) {
    host.textContent = "No performance measurements available.";
    return;
  }
  select.innerHTML = '<option value="all" selected>All</option>' + Array.from(names, ([key, label]) =>
    '<option value="' + performanceEscape(key) + '">' + performanceEscape(label) + '</option>').join("");
  select.value = "all";
  filter.innerHTML = configs.map((key, i) =>
    '<button type="button" class="choice-button config-choice active" aria-pressed="true" data-compiler="' +
    key + '" style="--series:' + colors[i] + '">' + series[i] + '</button>').join("");

  function median(row, key) {
    const value = row?.values?.[key]?.value;
    return Number.isFinite(value) && value > 0 ? value : null;
  }

  let widget, svgWidth;
  function render() {
    const all = select.value === "all";
    const points = reports.slice(0, Number(range.value) || reports.length).reverse().map(({run, benchmarks = []}) => {
      const revision = llgoRevision(run);
      const meta = {Date: performanceDate(run.createdAt)};
      if (revision.href) meta[run.llgoTag ? "Release" : "Commit"] = revision.href;
      const cpu = run.benchmarkEnvironment?.cpu;
      if (typeof cpu === "string" && cpu.trim()) meta.CPU = cpu.trim();
      if (run.goVersion) meta.Go = run.goVersion;
      if (run.llvmVersion) meta.LLVM = run.llvmVersion;
      if (all) {
        const {count, y} = performanceRatios(benchmarks);
        meta.Coverage = count + "/" + names.size + " cases";
        return {x: run.key, y, meta};
      }
      const row = benchmarks.find(item => item.shortname === select.value);
      if (!row) meta.Status = "Case not measured";
      const y = configs.map(key => median(row, key));
      return {x: run.key, y, meta};
    });
    const data = {
      title: all ? "Mean of per-case time ratios" : names.get(select.value),
      unit: all ? "Go = 100%" : "Median time per operation", points, series,
    };
    const visible = configs.map((_, i) => i).filter(i => active.has(configs[i]));
    const options = {
      visible, colors, formatValue: all ? value => value.toFixed(1) + "%" : performanceSeconds,
      formatX: key => /^[a-f0-9]{40}$/.test(key) ? key.slice(0, 10) : key,
    };
    if (widget) {
      try {
        widget.render(host, data, options);
        const selected = visible.map(index => ({index, points: points.map(point => point.y[index])}));
        addBoardPointMarkers(host, selected, points.length, colors);
        return;
      } catch (error) {
        console.warn("Cannot render Board widget, using SVG", error);
        widget = null;
      }
    }
    svgWidth = host.clientWidth;
    host.innerHTML = performanceTrendSvg(data, options, svgWidth);
  }

  select.addEventListener("change", render);
  range.addEventListener("change", render);
  filter.addEventListener("click", event => {
    const button = event.target.closest("button[data-compiler]");
    if (!button) return;
    const key = button.dataset.compiler;
    if (active.has(key)) active.delete(key);
    else active.add(key);
    button.classList.toggle("active", active.has(key));
    button.setAttribute("aria-pressed", active.has(key));
    render();
  });
  render();
  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => {
      if (!widget && host.clientWidth !== svgWidth) render();
    }).observe(host);
  }
  if (useWidget) loadBoardWidget(board => { widget = board; render(); });
}

function performanceTrendSvg({title, unit, points, series}, {visible, colors, formatValue, formatX}, width) {
  const values = points.flatMap(p => visible.map(i => p.y[i])).filter(Number.isFinite);
  if (!values.length) return '<div class="empty-state">No measurements for this selection.</div>';
  const w = Math.max(230, (width || 1080) - 26);
  const low = Math.min(...values), high = Math.max(...values);
  const pad = (high - low || high) * .08;
  const min = Math.max(0, low - pad), max = high + pad;
  const last = points.length - 1;
  const x = i => 72 + (w - 86) * (last ? i / last : .5);
  const y = v => 15 + (max - v) / (max - min) * 180;
  const link = (point, content) => {
    const href = point.meta.Release || point.meta.Commit;
    return href ? '<a class="chart-commit-link history-point-link" href="' + performanceEscape(href) + '">' + content + '</a>' : content;
  };
  const parts = [];
  for (let i = 0; i <= 4; i++) {
    const py = 15 + i * 45;
    const label = formatValue(max - i * (max - min) / 4);
    parts.push(`<line class="chart-grid-line" x1="72" y1="${py}" x2="${w - 14}" y2="${py}"/>
      <text class="chart-axis-label" x="65" y="${py + 3}" text-anchor="end">${label}</text>`);
  }
  const ticks = Math.min(last, Math.max(1, Math.floor((w - 86) / 96)));
  for (let t = 0; t <= ticks; t++) {
    const i = ticks ? Math.round(last * t / ticks) : 0;
    const anchor = ticks && !t ? "start" : ticks && t === ticks ? "end" : "middle";
    parts.push(link(points[i], `<text class="chart-axis-label" x="${x(i)}" y="215" text-anchor="${anchor}">${performanceEscape(formatX(points[i].x))}</text>`));
  }
  for (const index of visible) {
    let path = "", move = true;
    const dots = [];
    points.forEach((point, i) => {
      const value = point.y[index];
      if (!Number.isFinite(value)) { move = true; return; }
      path += (move ? " M " : " L ") + x(i) + " " + y(value);
      move = false;
      const {Coverage, CPU, Go, LLVM} = point.meta;
      const label = [series[index], point.x, formatValue(value), Coverage, CPU, Go && "Go " + Go,
        LLVM && "LLVM " + LLVM].filter(Boolean).join(" · ");
      dots.push(link(point, `<circle class="history-point" fill="${colors[index]}" cx="${x(i)}" cy="${y(value)}" r="3"><title>${performanceEscape(label)}</title></circle>`));
    });
    if (path) parts.push(`<path class="history-series" stroke="${colors[index]}" d="${path}"/>`, ...dots);
  }
  const label = unit === "Go = 100%" ? "Time relative to Go" : unit;
  return `<div class="chart-title"><span>${performanceEscape(title)}</span><span>${unit}</span></div>
    <svg viewBox="0 0 ${w} 230" role="img" aria-label="${label}">${parts.join("")}</svg>`;
}

performanceStart();
