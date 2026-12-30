const dataRoot = document.body.dataset.dataRoot || "data/";
const wasmTarget = document.body.dataset.wasmTarget === "js" ? "js" : "wasip1";
function wasmTargetRows(data) {
  return ((data && data.benchmarks) || []).filter(row => ((row.target || {}).goos || "wasip1") === wasmTarget);
}
const wasmBaseline = document.body.dataset.wasmBaseline === "TinyGo" ? "TinyGo" : "Go";
const wasmBranch = document.body.dataset.track || "main";
const wasmModes = wasmBranch === "dev"
  ? ["LLGoNoLTO", "LLGoFullLTO"]
  : ["LLGoNoLTO", "LLGoDeadcodeDrop", "LLGoFullLTONoGlobalDCE", "LLGoFullLTOGlobalDCE"];
const wasmCompilers = [wasmBaseline, ...wasmModes];
const wasmLabels = {
  Go: "Go", TinyGo: "TinyGo", LLGoNoLTO: "LLGo · no LTO",
  LLGoFullLTO: "LLGo · full LTO",
  LLGoDeadcodeDrop: "LLGo · deadcode drop",
  LLGoFullLTONoGlobalDCE: "LLGo · full LTO (GlobalDCE off)",
  LLGoFullLTOGlobalDCE: "LLGo · full LTO + GlobalDCE",
};
const wasmState = {
  index: null,
  source: "Pages",
  widget: null,
  latest: null,
  runs: new Map(),
  unavailable: new Set(),
  panelErrors: new Set(),
  applications: [],
  activeApplication: "all",
  activeCompilers: new Set(wasmCompilers),
  page: 1,
  pageSize: 8,
  query: "",
};

const wasmCompilerColors = ["#64748b", "#2457d6", "#7c3aed", "#d97706", "#059669"];
const wasmDom = {
  geomean: document.querySelector("#wasm-geomean"),
  status: document.querySelector("#wasm-status"),
  sizeGrid: document.querySelector("#wasm-size-grid"),
  filter: document.querySelector("#wasm-commit-filter"),
  pageSize: document.querySelector("#wasm-page-size"),
  commitCount: document.querySelector("#wasm-commit-count"),
  pagination: document.querySelector("#wasm-pagination"),
  historyRange: document.querySelector("#wasm-history-range"),
  applicationSelect: document.querySelector("#wasm-application-select"),
  compilerFilter: document.querySelector("#wasm-compiler-filter"),
  trendChart: document.querySelector("#wasm-trend-chart"),
  runner: document.querySelector("#wasm-runner"),
  toolchains: document.querySelector("#wasm-toolchains"),
  llgo: document.querySelector("#wasm-llgo"),
  protocol: document.querySelector("#wasm-protocol"),
  workflow: document.querySelector("#wasm-workflow"),
  raw: document.querySelector("#wasm-raw"),
  tsv: document.querySelector("#wasm-tsv"),
};

function wasmEscape(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
  });
}

function wasmFormatBytes(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "—";
  const units = ["B", "KiB", "MiB", "GiB"];
  let scaled = Math.abs(number);
  let unit = 0;
  while (scaled >= 1024 && unit < units.length - 1) {
    scaled /= 1024;
    unit++;
  }
  return (number < 0 ? "-" : "") + scaled.toFixed(unit ? 3 : 0) + " " + units[unit];
}

function wasmPercent(value) {
  if (!Number.isFinite(value)) return "—";
  // Keep two significant digits of the remaining size near a 100% reduction.
  const digits = value > -100 && value < -99.9 ? 1 - Math.floor(Math.log10(100 + value)) : 1;
  return (value > 0 ? "+" : "") + value.toFixed(digits) + "%";
}

function wasmRatioLabel(ratio) {
  if (!Number.isFinite(ratio)) return "—";
  return (ratio < 0.001 ? ratio.toPrecision(3) : ratio.toFixed(3)) + "x";
}

function wasmPercentDelta(value, baseline) {
  const current = Number(value);
  const reference = Number(baseline);
  if (!Number.isFinite(current) || !Number.isFinite(reference) || reference === 0) return NaN;
  return (current / reference - 1) * 100;
}

function wasmDeltaClass(value) {
  return value > 0 ? "bad" : value < 0 ? "good" : "flat";
}

function wasmShortSha(value) {
  return value ? String(value).slice(0, 10) : "—";
}

function wasmDate(value, short) {
  if (!value) return "unknown";
  const options = short ? { month: "short", day: "numeric", year: "2-digit" } : { dateStyle: "medium", timeStyle: "short" };
  return new Date(value).toLocaleString(undefined, options);
}

function wasmSafeUrl(value) {
  const url = String(value || "");
  return /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/(actions\/runs\/[0-9]+|commit\/[0-9a-fA-F]{40})$/.test(url) ? url : "";
}

function wasmSetLink(element, href) {
  if (href) {
    element.href = href;
    element.hidden = false;
  } else {
    element.removeAttribute("href");
    element.hidden = true;
  }
}

function wasmCommitUrl(run) {
  const repository = String(run.llgoRepository || "");
  const commit = String(run.llgoCommit || "");
  return wasmSafeUrl("https://github.com/" + repository + "/commit/" + commit);
}

function wasmCommitLabel(run) {
  return wasmShortSha(run.llgoCommit || run.key);
}

function wasmRunAsset(run) {
  const version = [run.id || run.key, run.attempt || 1, run.createdAt || ""].map(String).join("-");
  return dataRoot + run.path + "?v=" + encodeURIComponent(version);
}

async function wasmLoadRun(run, options) {
  if (!run || wasmState.unavailable.has(run.key)) return null;
  if (!wasmState.runs.has(run.key)) {
    wasmState.runs.set(run.key, (async function () {
      const response = await fetch(wasmRunAsset(run), options);
      if (!response.ok) throw new Error("Could not load " + run.path + " (HTTP " + response.status + ")");
      const report = await response.json();
      if (!Array.isArray(report?.benchmarks) || !report.benchmarks.length ||
          report.benchmarks.some(row => !(row?.id || row?.command) || !row.values ||
            typeof row.values !== "object" || Array.isArray(row.values))) {
        throw new Error("Invalid WASM report");
      }
      return report;
    })().catch(error => {
      // Share a single gap across the table and trend until an explicit retry.
      wasmState.runs.delete(run.key);
      wasmState.unavailable.add(run.key);
      console.warn("Cannot load WASM report", run.key, error);
      return null;
    }));
  }
  return wasmState.runs.get(run.key);
}

function wasmBenchmarkMap(documentData) {
  return new Map(wasmTargetRows(documentData).map(function (benchmark) {
    return [benchmark.id || benchmark.command, benchmark];
  }));
}

// Standard and tsgo results publish independently. A revision can contain
// only JS rows, and its application list may be incomplete on either target.
async function wasmLatestForTarget(runs) {
  for (const run of runs) {
    if (wasmTargetRows(await wasmLoadRun(run)).length) return run;
  }
  return null;
}

function wasmMergeApplications(documents) {
  const known = new Set(wasmState.applications.map(row => row.id || row.command));
  const added = [];
  for (const data of documents) {
    for (const row of wasmTargetRows(data)) {
      const id = row.id || row.command;
      if (!id || known.has(id)) continue;
      known.add(id);
      wasmState.applications.push(row);
      const label = [row.command || id, row.kind].filter(Boolean).join(" · ");
      added.push('<option value="' + wasmEscape(id) + '">' + wasmEscape(label) + "</option>");
    }
  }
  if (!added.length) return false;
  wasmDom.applicationSelect.innerHTML += added.join("");
  wasmDom.applicationSelect.value = wasmState.activeApplication;
  wasmRenderStatus();
  return true;
}

function wasmValue(benchmark, compiler) {
  if (!benchmark || !benchmark.values) return NaN;
  const values = benchmark.values;
  // Schema v1 stored only LLGo -Oz. Do not invent historical LTO results.
  const value = wasmBranch === "main" && compiler === "LLGoNoLTO" && !Object.hasOwn(values, compiler) ? values.LLGo : values[compiler];
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : NaN;
}

function wasmFilteredRuns() {
  const query = wasmState.query.trim().toLowerCase();
  const runs = (wasmState.index && wasmState.index.runs) || [];
  if (!query) return runs;
  return runs.filter(function (run) {
    return [run.llgoCommit, run.sourceCommit, wasmBranch, run.createdAt, run.llgoCommittedAt, run.key]
      .some(function (value) { return String(value || "").toLowerCase().includes(query); });
  });
}

function wasmCurrentPageRuns() {
  const runs = wasmFilteredRuns();
  const pageCount = Math.max(1, Math.ceil(runs.length / wasmState.pageSize));
  wasmState.page = Math.min(Math.max(1, wasmState.page), pageCount);
  const start = (wasmState.page - 1) * wasmState.pageSize;
  return runs.slice(start, start + wasmState.pageSize);
}

function wasmPageNumbers(page, pageCount) {
  const values = new Set([1, pageCount, page - 1, page, page + 1]);
  return Array.from(values).filter(function (value) { return value >= 1 && value <= pageCount; }).sort(function (a, b) { return a - b; });
}

function wasmRenderPagination() {
  const runs = wasmFilteredRuns();
  const pageCount = Math.max(1, Math.ceil(runs.length / wasmState.pageSize));
  wasmState.page = Math.min(wasmState.page, pageCount);
  wasmDom.commitCount.textContent = runs.length + " commit" + (runs.length === 1 ? "" : "s") + " · page " + wasmState.page + "/" + pageCount;
  const numbers = wasmPageNumbers(wasmState.page, pageCount);
  let previous = 0;
  const buttons = ['<button type="button" data-page="' + (wasmState.page - 1) + '"' + (wasmState.page === 1 ? " disabled" : "") + '>←</button>'];
  numbers.forEach(function (page) {
    if (previous && page - previous > 1) buttons.push('<span class="page-gap">…</span>');
    buttons.push('<button type="button" data-page="' + page + '" class="' + (page === wasmState.page ? "active" : "") + '">' + page + "</button>");
    previous = page;
  });
  buttons.push('<button type="button" data-page="' + (wasmState.page + 1) + '"' + (wasmState.page === pageCount ? " disabled" : "") + '>→</button>');
  wasmDom.pagination.innerHTML = buttons.join("");
}

function wasmHeaderHtml(run) {
  const label = "<code>" + wasmEscape(wasmCommitLabel(run)) + "</code>";
  const url = wasmCommitUrl(run);
  const commit = url ? '<a class="commit-link" href="' + wasmEscape(url) + '" title="Open LLGo commit">' + label + "</a>" : label;
  const date = wasmState.unavailable.has(run.key) ? "Report unavailable" : wasmDate(run.llgoCommittedAt || run.createdAt, true);
  return '<th class="commit-header"><div class="commit-header-content">' + commit + '<span class="commit-date">' + wasmEscape(date) + "</span></div></th>";
}

function wasmRank(benchmark, compiler) {
  const value = wasmValue(benchmark, compiler);
  if (!Number.isFinite(value) || !Number.isFinite(wasmValue(benchmark, wasmBaseline))) return null;
  const values = wasmCompilers.map(function (name) { return wasmValue(benchmark, name); }).filter(Number.isFinite);
  const unique = Array.from(new Set(values)).sort(function (a, b) { return a - b; });
  const rank = unique.indexOf(value) + 1;
  const ties = values.filter(function (candidate) { return candidate === value; }).length;
  const position = unique.length <= 1 ? 0 : (rank - 1) / (unique.length - 1);
  let tone = "rank-mid";
  if (rank === 1) tone = "rank-best";
  else if (rank === unique.length) tone = "rank-worst";
  else if (position <= .34) tone = "rank-good";
  else if (position >= .67) tone = "rank-slow";
  return { rank: rank, ties: ties, tone: tone };
}

function wasmCellHtml(benchmark, compiler) {
  const value = wasmValue(benchmark, compiler);
  const toolchain = compiler === wasmBaseline && benchmark && benchmark.goVersion
    ? '<span class="secondary-value">Go toolchain ' + wasmEscape(benchmark.goVersion) + '</span>' : '';
  if (!Number.isFinite(value)) {
    const build = benchmark && benchmark.builds && benchmark.builds[compiler];
    const failure = build && ["failed", "timeout"].includes(build.status) ? '<span class="secondary-value">' + (build.status === "timeout" ? "Build timed out" : "Build failed") + "</span>" : "";
    // Older reports included a compiler generation in this diagnostic.
    const issue = build && build.knownIssue ? wasmEscape(String(build.knownIssue).replace(/^NewGen /, "")) : "";
    const reason = issue ? '<span class="secondary-value" style="white-space: normal; overflow-wrap: anywhere">' + issue + "</span>" : "";
    return '<td class="matrix-cell missing"' + (issue ? ' title="' + issue + '"' : "") + '>—' + failure + reason + toolchain + '</td>';
  }
  const rank = wasmRank(benchmark, compiler);
  const baselineValue = wasmValue(benchmark, wasmBaseline);
  const delta = compiler === wasmBaseline ? 0 : wasmPercentDelta(value, baselineValue);
  const context = compiler === wasmBaseline
    ? '<span class="comparison-context flat">' + wasmBaseline + ' reference</span>'
    : '<span class="comparison-context ' + wasmDeltaClass(delta) + '">' + wasmPercent(delta) + " vs " + wasmBaseline + "</span>";
  return '<td class="matrix-cell ' + (rank ? rank.tone : '') + '"><span class="rank-number">' + (rank ? '#' + rank.rank + (rank.ties > 1 ? '=' : '') : '—') + "</span><strong>" + wasmFormatBytes(value) + '</strong><span class="secondary-value">' + value.toLocaleString() + " B</span>" + context + toolchain + "</td>";
}

// A slow request for a previous range or filter must not replace the current
// view. Keep unrelated panels usable if a renderer itself fails.
function wasmPanel(name, render) {
  let version = 0;
  return async function () {
    if (!wasmState.latest) return;
    const request = ++version;
    try {
      await render(() => request === version);
      if (request === version) wasmState.panelErrors.delete(name);
    } catch (error) {
      if (request !== version) return;
      wasmState.panelErrors.add(name);
      console.warn("Cannot render WASM " + name, error);
    }
    if (request === version) wasmRenderStatus();
  };
}

const wasmRenderTable = wasmPanel("table", async function (current) {
  wasmRenderPagination();
  const runs = wasmCurrentPageRuns();
  const documents = await Promise.all(runs.map(run => wasmLoadRun(run)));
  if (!current()) return;
  wasmMergeApplications(documents);
  const maps = documents.map(wasmBenchmarkMap);
  const head = '<thead><tr><th class="matrix-label-cell">Application / compiler</th>' + runs.map(wasmHeaderHtml).join("") + "</tr></thead>";
  const rows = [];
  wasmState.applications.forEach(function (application) {
    wasmCompilers.forEach(function (compiler, compilerIndex) {
      const name = compilerIndex === 0 ? '<span class="benchmark-name">' + wasmEscape(application.command) + "</span>" : "";
      const source = compilerIndex === 0 ? '<span class="wasm-source-name">' + wasmEscape((application.provenance || application.kind || "") + " · " + ((application.target || {}).goos || "wasip1") + "/wasm") + "</span>" : "";
      const configClass = compilerIndex === 0 ? "config-name" : "config-name config-continuation";
      const label = '<th class="matrix-label-cell" aria-label="' + wasmEscape(application.command + " · " + wasmLabels[compiler]) + '">' + name + '<span class="' + configClass + '">' + wasmEscape(wasmLabels[compiler]) + "</span>" + source + "</th>";
      const cells = maps.map(function (map) { return wasmCellHtml(map.get(application.id || application.command), compiler); }).join("");
      rows.push('<tr class="' + (compilerIndex === 0 ? "benchmark-group-start" : "") + '">' + label + cells + "</tr>");
    });
  });
  wasmDom.sizeGrid.style.minWidth = (200 + runs.length * 132) + "px";
  wasmDom.sizeGrid.innerHTML = head + "<tbody>" + (rows.length ? rows.join("") : '<tr><td class="empty-state">No WASM application data.</td></tr>') + "</tbody>";
});

function wasmChartRuns() {
  const limit = Number(wasmDom.historyRange.value);
  const newest = limit > 0 ? wasmState.index.runs.slice(0, limit) : wasmState.index.runs.slice();
  return newest.reverse();
}

function wasmSizeRatios(rows, compiler) {
  return rows.map(function (row) {
    return wasmValue(row, compiler) / wasmValue(row, wasmBaseline);
  }).filter(function (ratio) { return Number.isFinite(ratio) && ratio > 0; });
}

function wasmTrendPoint(rows, compiler) {
  const ratios = wasmSizeRatios(rows, compiler);
  if (!ratios.length) return null;
  const mean = ratios.reduce(function (sum, ratio) { return sum + ratio; }, 0) / ratios.length;
  return { percent: mean * 100, count: ratios.length };
}

function wasmTrendPercent(value) {
  // Very small modules can be below 0.05% of the baseline.
  return (value > 0 && value < 1 ? value.toPrecision(3) : value.toFixed(1)) + "%";
}

// Keep the widget and the native SVG on the same per-application ratios.
function wasmSeries(documents, applicationId) {
  const rowsByRun = documents.map(function (data) {
    const rows = wasmTargetRows(data);
    return applicationId === "all" ? rows : rows.filter(row => (row.id || row.command) === applicationId);
  });
  return wasmCompilers.map(function (compiler, index) {
    return {compiler, index, points: rowsByRun.map(rows => wasmTrendPoint(rows, compiler))};
  });
}

function wasmCaption(applicationId) {
  return applicationId === "all" ? "Arithmetic mean of application size ratios" : "Application size ratio";
}

function wasmChartHtml(documents, runs, applicationId) {
  const width = 1120;
  const height = 265;
  const margin = { top: 17, right: 18, bottom: 32, left: 80 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const series = wasmSeries(documents, applicationId).filter(item => wasmState.activeCompilers.has(item.compiler));
  const finite = series.flatMap(item => item.points.filter(Boolean).map(point => point.percent));
  if (!finite.length) return '<div class="chart-band"><div class="empty-state">No binary-size history for this application and compiler selection.</div></div>';
  let minimum = Math.min.apply(null, finite);
  let maximum = Math.max.apply(null, finite);
  const padding = (maximum - minimum || Math.abs(maximum) * .1 || 1) * .09;
  minimum = Math.max(0, minimum - padding);
  maximum += padding;
  const x = function (index) { return margin.left + (runs.length <= 1 ? plotWidth / 2 : index * plotWidth / (runs.length - 1)); };
  const y = function (value) { return margin.top + (maximum - value) * plotHeight / (maximum - minimum); };
  const parts = [];
  for (let tick = 0; tick <= 4; tick++) {
    const value = maximum - (maximum - minimum) * tick / 4;
    const py = margin.top + plotHeight * tick / 4;
    parts.push('<line class="chart-grid-line" x1="' + margin.left + '" y1="' + py + '" x2="' + (width - margin.right) + '" y2="' + py + '"></line>');
    parts.push('<text class="chart-axis-label" x="' + (margin.left - 8) + '" y="' + (py + 3) + '" text-anchor="end">' + wasmTrendPercent(value) + "</text>");
  }
  const labelStep = Math.max(1, Math.ceil(runs.length / 8));
  runs.forEach(function (run, index) {
    if (index % labelStep !== 0 && index !== runs.length - 1) return;
    const text = '<text class="chart-axis-label" x="' + x(index) + '" y="' + (height - 9) + '" text-anchor="middle">' + wasmEscape(wasmCommitLabel(run).slice(0, 7)) + "</text>";
    const url = wasmCommitUrl(run);
    parts.push(url ? '<a class="chart-commit-link" href="' + wasmEscape(url) + '">' + text + "</a>" : text);
  });
  series.forEach(function (item) {
    const color = wasmCompilerColors[wasmCompilers.indexOf(item.compiler)];
    let path = "";
    let drawing = false;
    item.points.forEach(function (point, index) {
      if (!point) { drawing = false; return; }
      path += (drawing ? " L " : " M ") + x(index).toFixed(2) + " " + y(point.percent).toFixed(2);
      drawing = true;
    });
    parts.push('<path class="history-series" stroke="' + color + '" d="' + path + '"></path>');
    item.points.forEach(function (point, index) {
      if (!point) return;
      const title = wasmEscape(wasmLabels[item.compiler] + " · " + wasmCommitLabel(runs[index]) + " · " + wasmTrendPercent(point.percent) + " of " + wasmBaseline + " (n=" + point.count + ")");
      const circle = '<circle class="history-point" fill="' + color + '" cx="' + x(index) + '" cy="' + y(point.percent) + '" r="3"><title>' + title + "</title></circle>";
      const url = wasmCommitUrl(runs[index]);
      parts.push(url ? '<a class="history-point-link" href="' + wasmEscape(url) + '">' + circle + "</a>" : circle);
    });
  });
  const caption = wasmCaption(applicationId);
  return '<div class="chart-band"><div class="chart-title"><span>' + caption + '</span><span>' + wasmBaseline + ' = 100%</span></div><svg viewBox="0 0 ' + width + " " + height + '" role="img" aria-label="Size relative to ' + wasmBaseline + '">' + parts.join("") + "</svg></div>";
}

// Do not imply that small, successful samples represent the entire suite.
// Report coverage separately for each mode, including missing baseline pairs.
function wasmCoverageNote(documents) {
  if (wasmState.activeApplication !== "all") return "";
  const latest = documents.findLast(data => wasmTargetRows(data).length);
  const rows = wasmTargetRows(latest);
  const modes = wasmModes.filter(mode => wasmState.activeCompilers.has(mode));
  if (!rows.length || !modes.length) return "";
  const pairs = modes.map(mode => rows.filter(row =>
    Number.isFinite(wasmValue(row, wasmBaseline)) && Number.isFinite(wasmValue(row, mode))));
  if (pairs.every(group => group.length === rows.length)) return "";
  const counts = pairs.map((group, i) => wasmLabels[modes[i]] + " " + group.length + "/" + rows.length);
  const samples = [...new Set(pairs.flat())];
  const names = samples.length && samples.length <= 4 ? " (" + samples.map(row => row.command || row.id).join(", ") + ")" : "";
  return '<p class="wasm-coverage">' + wasmEscape("Latest application coverage · " + counts.join(" · ") + names) + '</p>';
}

function wasmRenderBoard(documents, runs) {
  // Reuse the host across filter changes so Board can release its observer.
  if (!wasmDom.boardBand) {
    wasmDom.coverage = document.createElement("div");
    wasmDom.boardBand = document.createElement("div");
    wasmDom.boardBand.className = "chart-band";
    wasmDom.trendChart.replaceChildren(wasmDom.coverage, wasmDom.boardBand);
  }
  wasmDom.coverage.innerHTML = wasmCoverageNote(documents);
  wasmDom.coverage.hidden = !wasmDom.coverage.innerHTML;
  const application = wasmState.activeApplication;
  const series = wasmSeries(documents, application);
  const selected = series.filter(item => wasmState.activeCompilers.has(item.compiler));
  const points = runs.map((run, i) => {
    const meta = {Date: wasmDate(run.llgoCommittedAt || run.createdAt)};
    const url = wasmCommitUrl(run);
    if (url) meta.Commit = url;
    if (!wasmTargetRows(documents[i]).length) {
      // The independent tsgo job can publish before the WASI suite.
      const target = wasmTarget === "js" ? "JS/WASM" : "WASI";
      meta.Status = "No " + target + " results published for this commit.";
    } else if (application === "all" && selected.length) {
      const counts = selected.map(item => item.points[i]?.count || 0);
      meta.Samples = new Set(counts).size === 1 ? "n=" + counts[0] :
        selected.map((item, j) => wasmLabels[item.compiler] + " " + counts[j]).join(" · ");
    }
    return {x: run.key, y: series.map(item => item.points[i]?.percent ?? null), meta};
  });
  wasmState.widget.render(wasmDom.boardBand, {
    title: wasmCaption(application), unit: wasmBaseline + " = 100%",
    series: wasmCompilers.map(compiler => wasmLabels[compiler]), points,
  }, {
    colors: wasmCompilerColors, visible: selected.map(item => item.index),
    formatValue: wasmTrendPercent, formatX: sha => sha.slice(0, 7),
  });
  addBoardPointMarkers(wasmDom.boardBand, selected, points.length, wasmCompilerColors);
}

const wasmRenderTrend = wasmPanel("chart", async function (current) {
  const runs = wasmChartRuns();
  const documents = await Promise.all(runs.map(run => wasmLoadRun(run)));
  if (!current()) return;
  // Trends run oldest first. Prefer newer metadata for newly discovered rows.
  if (wasmMergeApplications(documents.slice().reverse())) await wasmRenderTable();
  if (!current()) return;
  if (wasmState.source === "Board" && wasmState.widget) {
    try {
      wasmRenderBoard(documents, runs);
      return;
    } catch (error) {
      wasmState.widget = null;
      console.warn("Cannot render Board widget, using SVG", error);
    }
  }
  const legend = wasmCompilers.filter(function (compiler) { return wasmState.activeCompilers.has(compiler); }).map(function (compiler) {
    const color = wasmCompilerColors[wasmCompilers.indexOf(compiler)];
    return '<span class="history-legend-item"><i style="--series:' + color + '"></i>' + wasmEscape(wasmLabels[compiler]) + "</span>";
  }).join("");
  wasmDom.trendChart.innerHTML = wasmCoverageNote(documents) + wasmChartHtml(documents, runs, wasmState.activeApplication) + '<div class="history-legend">' + legend + "</div>";
});

function wasmRenderCompilerFilter() {
  wasmDom.compilerFilter.innerHTML = wasmCompilers.map(function (compiler, index) {
    return '<button type="button" class="choice-button config-choice ' + (wasmState.activeCompilers.has(compiler) ? "active" : "") + '" data-compiler="' + compiler + '" style="--series:' + wasmCompilerColors[index] + '">' + wasmEscape(wasmLabels[compiler]) + "</button>";
  }).join("");
}

function wasmNormalizeRunner(run) {
  let image = run.runnerImage || "Ubuntu 24.04";
  image = String(image).replace(/^ubuntu(\d{2})$/i, "Ubuntu $1.04");
  const arch = String(run.runnerArch || "x86_64").replace(/^X64$/i, "x86_64");
  return image + " · " + arch;
}

const wasmRenderEnvironment = wasmPanel("environment", async function () {
  const latest = wasmState.latest;
  const documentData = await wasmLoadRun(latest);
  const run = documentData.run || {};
  wasmDom.geomean.innerHTML = '<span>Latest revision · geometric mean vs ' + wasmBaseline + '</span>' + wasmModes.map(function (mode) {
    const ratios = wasmSizeRatios(wasmTargetRows(documentData), mode);
    const ratio = ratios.length ? Math.exp(ratios.reduce(function (sum, value) { return sum + Math.log(value); }, 0) / ratios.length) : NaN;
    return '<span>' + wasmEscape(wasmLabels[mode]) + ': <strong>' + wasmRatioLabel(ratio) + '</strong> (n=' + ratios.length + ')</span>';
  }).join('');
  wasmDom.runner.textContent = wasmNormalizeRunner(run);
  wasmDom.toolchains.textContent = "Go default " + (run.goVersion || latest.goVersion || "—") + " · TinyGo " + (run.tinygoVersion || latest.tinygoVersion || "—") + " · LLVM " + (run.llvmVersion || latest.llvmVersion || "—");
  wasmDom.llgo.textContent = wasmCommitLabel(latest) + " · " + (run.llgoRepository || latest.llgoRepository || "unknown");
  wasmDom.protocol.textContent = wasmTarget + "/wasm · final .wasm bytes" + (wasmTarget === "js" ? " (JS glue excluded)" : "");
  const rawPath = dataRoot + latest.path;
  wasmSetLink(wasmDom.workflow, wasmSafeUrl(run.workflowUrl || latest.workflowUrl));
  wasmSetLink(wasmDom.raw, rawPath);
  wasmSetLink(wasmDom.tsv, rawPath.replace(/results\.json$/, "sizes.tsv"));
});

function wasmRenderStatus() {
  wasmDom.status.classList.remove("error");
  const n = wasmState.index.runs.length;
  const count = wasmState.applications.length;
  wasmDom.status.textContent = wasmState.source + " · " + n + (n === 1 ? " revision" : " revisions") + " · " + count + (count === 1 ? " application" : " applications");
  const missing = wasmState.unavailable.size;
  const warnings = Array.from(wasmState.panelErrors);
  if (missing) warnings.push(missing + (missing === 1 ? " report" : " reports"));
  if (!warnings.length) return;
  wasmDom.status.classList.add("error");
  wasmDom.status.textContent += " · " + warnings.join(", ") + " unavailable";
  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "choice-button";
  retry.textContent = "Retry";
  retry.addEventListener("click", async () => {
    retry.disabled = true;
    const failed = wasmState.index.runs.filter(run => wasmState.unavailable.has(run.key));
    wasmState.unavailable.clear();
    // Bypass cached HTTP errors without downloading successful reports again.
    await Promise.all(failed.map(run => wasmLoadRun(run, {cache: "reload"})));
    await wasmInitialize();
  });
  wasmDom.status.append(retry);
}

function wasmRenderEmpty(message) {
  wasmDom.status.classList.add("error");
  wasmDom.status.textContent = "No published data";
  wasmDom.sizeGrid.innerHTML = '<tbody><tr><td class="empty-state">' + wasmEscape(message) + "</td></tr></tbody>";
  wasmDom.trendChart.innerHTML = '<div class="empty-state">' + wasmEscape(message) + "</div>";
}

async function wasmLoadHistory() {
  const {source, index, reports} = await loadSizeHistory(dataRoot + "wasm/index.json",
    () => loadWasmBoard(wasmBranch, wasmTarget, wasmModes), widget => {
      wasmState.widget = widget;
      if (wasmState.source === "Board" && wasmState.latest) wasmRenderTrend();
    });
  wasmState.source = source;
  wasmState.index = index;
  if (reports) wasmState.runs = reports;
}

async function wasmInitialize() {
  try {
    if (!wasmState.index) await wasmLoadHistory();
    wasmState.latest = await wasmLatestForTarget(wasmState.index.runs || []);
    if (!wasmState.latest) {
      if (wasmState.unavailable.size) return wasmRenderStatus();
      document.body.dataset.pending = "true";
      wasmDom.status.textContent = "No published results yet";
      return;
    }
    if (!wasmState.applications.length) wasmDom.applicationSelect.innerHTML = '<option value="all" selected>All</option>';
    wasmMergeApplications([await wasmLoadRun(wasmState.latest)]);
    wasmRenderCompilerFilter();
    await Promise.all([wasmRenderTable(), wasmRenderTrend(), wasmRenderEnvironment()]);
  } catch (error) {
    wasmRenderEmpty(error.message || String(error));
  }
}

wasmDom.filter.addEventListener("input", function () {
  wasmState.query = wasmDom.filter.value;
  wasmState.page = 1;
  return wasmRenderTable();
});

wasmDom.pageSize.addEventListener("change", function () {
  wasmState.pageSize = Number(wasmDom.pageSize.value);
  wasmState.page = 1;
  return wasmRenderTable();
});

wasmDom.pagination.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-page]");
  if (!button || button.disabled) return;
  wasmState.page = Number(button.dataset.page);
  return wasmRenderTable();
});

wasmDom.historyRange.addEventListener("change", wasmRenderTrend);

wasmDom.applicationSelect.addEventListener("change", function () {
  wasmState.activeApplication = wasmDom.applicationSelect.value;
  return wasmRenderTrend();
});

wasmDom.compilerFilter.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-compiler]");
  if (!button) return;
  const compiler = button.dataset.compiler;
  if (wasmState.activeCompilers.has(compiler)) wasmState.activeCompilers.delete(compiler);
  else wasmState.activeCompilers.add(compiler);
  wasmRenderCompilerFilter();
  return wasmRenderTrend();
});

wasmInitialize();
