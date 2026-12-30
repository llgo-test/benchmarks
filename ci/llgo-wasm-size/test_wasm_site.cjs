const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

const site = path.join(__dirname, '../llgo-size/site');
const source = fs.readFileSync(path.join(site, 'wasm.js'), 'utf8');
const board = fs.readFileSync(path.join(site, 'board.js'), 'utf8');
function page(baseline, code = source, target = "wasip1", fetch = async () => ({status: 404})) {
  const elements = new Map();
  function element() {
    return {
      listeners: {}, addEventListener(event, callback) { this.listeners[event] = callback; },
      classList: { add() {}, remove() {} }, style: {}, value: '0',
      innerHTML: '', textContent: '', removeAttribute() {}, append(child) { this.child = child; },
    };
  }
  const context = vm.createContext({
    document: {
      body: { dataset: { wasmBaseline: baseline, wasmTarget: target } },
      createElement: element,
      querySelector(selector) {
        if (!elements.has(selector)) elements.set(selector, element());
        return elements.get(selector);
      },
    },
    fetch, URLSearchParams, AbortController, setTimeout, clearTimeout, location: {search: "?source=pages"},
  });
  vm.runInContext(board, context);
  const ready = vm.runInContext(code, context);
  return { run: code => vm.runInContext(code, context), context, elements, ready };
}

test('one unavailable Pages report leaves a gap and a working table; retry respects filters', async () => {
  const runs = ['new', 'middle', 'old'].map(key => ({key, path: key + '.json'}));
  const calls = [];
  let offline = true;
  const p = page('Go', source, 'wasip1', async (url, options) => {
    if (url === 'data/wasm/index.json') return {ok: true, json: async () => ({runs})};
    const key = runs.find(row => url.includes(row.path)).key;
    calls.push([key, options?.cache]);
    if (offline && key === 'middle') return {ok: false, status: 404};
    return {ok: true, json: async () => ({
      benchmarks: [{id: 'sample', command: 'sample', values: {Go: 100, LLGoNoLTO: 75}}],
    })};
  });
  await p.ready;
  const field = name => p.elements.get('#wasm-' + name);
  assert.match(field('size-grid').innerHTML, /100 B/);
  assert.match(field('size-grid').innerHTML, /middle.*unavailable/i);
  assert.match(field('geomean').innerHTML, /0\.750x/);
  assert.match(field('trend-chart').innerHTML, /new · 75\.0%/);
  assert.match(field('trend-chart').innerHTML, /old · 75\.0%/);
  assert.doesNotMatch(field('trend-chart').innerHTML, /middle ·| L /);
  assert.match(field('status').textContent, /1 report unavailable/);
  assert.equal(p.run("wasmState.runs.has('middle')"), false);
  assert.equal(calls.length, 3);

  field('commit-filter').value = 'middle';
  await field('commit-filter').listeners.input();
  field('application-select').value = 'sample';
  await field('application-select').listeners.change();
  offline = false;
  assert.equal(field('status').child.textContent, 'Retry');
  await field('status').child.listeners.click();
  assert.match(field('status').textContent, /^Pages · 3 revisions · 1 application$/);
  assert.match(field('trend-chart').innerHTML, /middle · 75\.0%/);
  assert.doesNotMatch(field('trend-chart').innerHTML, /Arithmetic mean/);
  assert.match(field('size-grid').innerHTML, /middle.*75 B/);
  assert.doesNotMatch(field('size-grid').innerHTML, /unavailable|>new<|>old</);
  assert.deepEqual(calls.slice(3), [['middle', 'reload']]);
});

test('a failed report outside the table keeps the latest 200 revisions aligned', async () => {
  const runs = Array.from({length: 220}, (_, i) => ({key: 'item' + i, path: 'item' + i + '.json'}));
  const p = page('Go', source, 'wasip1', async url => {
    if (url === 'data/wasm/index.json') return {ok: true, json: async () => ({runs})};
    if (url.includes('item99.json')) throw new Error('network error');
    return {ok: true, json: async () => ({benchmarks: [{id: 'sample', values: {Go: 100}}]})};
  });
  p.elements.get('#wasm-history-range').value = '200';
  await p.ready;
  assert.match(p.elements.get('#wasm-size-grid').innerHTML, /item0.*item7.*100 B/);
  const chart = p.elements.get('#wasm-trend-chart').innerHTML;
  assert.equal((chart.match(/class="history-point"/g) || []).length, 199);
  assert.equal((chart.match(/ M /g) || []).length, 2);
  assert.match(chart, /item199 ·.*item100 ·.*item98 ·.*item0 ·/);
  assert.doesNotMatch(chart, /item200 ·|item99 ·/);
  assert.match(p.elements.get('#wasm-status').textContent, /1 report unavailable/);
});

test('a malformed newest Pages report can be retried without losing the latest readable run', async () => {
  const runs = ['new', 'old'].map(key => ({key, path: key + '.json'}));
  let malformed = true;
  const p = page('TinyGo', source, 'js', async url => ({
    ok: true, json: async () => {
      if (url === 'data/wasm/index.json') return {runs};
      if (malformed && url.includes('new.json')) throw new SyntaxError('invalid report');
      return {benchmarks: [{id:'js', target:{goos:'js'}, values:{TinyGo:20, LLGoNoLTO:40}}]};
    },
  }));
  await p.ready;
  assert.equal(p.elements.get('#wasm-raw').href, 'data/old.json');
  assert.match(p.elements.get('#wasm-trend-chart').innerHTML, /old · 200\.0%/);
  malformed = false;
  await p.elements.get('#wasm-status').child.listeners.click();
  assert.equal(p.elements.get('#wasm-raw').href, 'data/new.json');
  assert.match(p.elements.get('#wasm-trend-chart').innerHTML, /new · 200\.0%/);
});

test('empty or structurally invalid WASM reports expose Retry without hiding valid rows', async () => {
  const runs = ['new', 'old'].map(key => ({key, path: key + '.json'}));
  for (const benchmarks of [[], [{}], [{id: 'broken'}]]) {
    const p = page('Go', source, 'wasip1', async url => ({
      ok: true, json: async () => url.endsWith('index.json') ? {runs} : url.includes('new.json')
        ? {benchmarks} : {benchmarks: [{id: 'ok', values: {Go: 100}}]},
    }));
    await p.ready;
    assert.equal(p.elements.get('#wasm-raw').href, 'data/old.json');
    assert.equal(p.elements.get('#wasm-status').child.textContent, 'Retry');
  }
});

test('failed WASM cells retain failure status and never rank as zero', () => {
  const p = page('Go');
  p.run('row = {values:{Go:100,LLGoNoLTO:null}, builds:{LLGoNoLTO:{status:"failed"}}}');
  assert.match(p.run('wasmCellHtml(row, "LLGoNoLTO")'), /Build failed/);
  assert.equal(p.run('wasmRank(row, "LLGoNoLTO")'), null);
});

test('native null measurements are gaps, including a missing Go baseline', () => {
  const p = page('Go', fs.readFileSync(path.join(site, 'app.js'), 'utf8'));
  p.run('row = {values:{Go:null,LLGoNoLTO:50},buildTimes:{Go:{cpuNs:null,wallNs:null}}}');
  for (const measure of ['size', 'wall', 'cpu']) {
    assert.ok(Number.isNaN(p.run(`measureValue(row, "Go", "${measure}")`)));
    assert.equal(p.run(`rankFor(row, "Go", "${measure}")`), null);
  }
  assert.equal(p.run('measureValue(row, "LLGoNoLTO", "size")'), 50);
});

for (const baseline of ['Go', 'TinyGo']) {
  test(`${baseline}: five distinct rank colors, ties and incomplete results`, () => {
    const p = page(baseline);
    p.run(`row = {values:{${baseline}:50,LLGoNoLTO:40,LLGoDeadcodeDrop:20,LLGoFullLTONoGlobalDCE:30,LLGoFullLTOGlobalDCE:10}}`);
    const ordered = ['LLGoFullLTOGlobalDCE', 'LLGoDeadcodeDrop', 'LLGoFullLTONoGlobalDCE', 'LLGoNoLTO', baseline];
    const tones = ['rank-best', 'rank-good', 'rank-mid', 'rank-slow', 'rank-worst'];
    ordered.forEach((compiler, index) => {
      assert.equal(p.run(`wasmRank(row, '${compiler}').tone`), tones[index]);
      assert.match(p.run(`wasmCellHtml(row, '${compiler}')`), new RegExp(`matrix-cell ${tones[index]}`));
    });
    p.run('row.values.LLGoDeadcodeDrop = 10');
    assert.equal(p.run('wasmRank(row, "LLGoDeadcodeDrop").tone'), 'rank-best');
    assert.match(p.run('wasmCellHtml(row, "LLGoDeadcodeDrop")'), /#1=/);
    p.run('row.values.LLGoDeadcodeDrop = null; row.values.LLGoNoLTO = null');
    assert.equal(p.run('wasmRank(row, "LLGoFullLTONoGlobalDCE").tone'), 'rank-mid');
    assert.equal(p.run('wasmRank(row, "LLGoNoLTO")'), null);
  });

  test(`${baseline}: independent baseline, legacy values, nulls and ranks`, () => {
    const p = page(baseline);
    assert.equal(p.run('wasmCompilers.length'), 5);
    assert.equal(p.run('wasmCompilers[0]'), baseline);
    assert.equal(p.run(`wasmCompilers.includes('${baseline === 'Go' ? 'TinyGo' : 'Go'}')`), false);
    assert.equal(p.run('wasmValue({values:{LLGo:42}}, "LLGoNoLTO")'), 42);
    assert.ok(Number.isNaN(p.run('wasmValue({values:{LLGo:42}}, "LLGoFullLTOGlobalDCE")')));
    for (const raw of ['null', 'undefined', '0', '-1', '"42"']) {
      assert.ok(Number.isNaN(p.run(`wasmValue({values:{TinyGo:${raw}}}, 'TinyGo')`)));
    }
    p.run('row = {values:{Go:1000,TinyGo:10,LLGoNoLTO:20,LLGoDeadcodeDrop:15,LLGoFullLTONoGlobalDCE:12,LLGoFullLTOGlobalDCE:5}}');
    const cell = p.run('wasmCellHtml(row, "LLGoNoLTO")');
    assert.match(cell, new RegExp(`vs ${baseline}`));
    assert.match(cell, new RegExp(baseline === 'Go' ? '-98.0%' : '\\+100.0%'));
    assert.equal(p.run('wasmRank(row, "LLGoNoLTO").rank'), baseline === 'Go' ? 4 : 5);
    p.run(`row.values.${baseline} = null`);
    assert.equal(p.run('wasmRank(row, "LLGoNoLTO")'), null);
    const missing = p.run('wasmCellHtml(row, "LLGoNoLTO")');
    assert.match(missing, /20 B/);
    assert.match(missing, /— vs/);
    assert.doesNotMatch(missing, /#\d|rank-best|rank-worst/);
  });

  test(`${baseline}: history ratios and gaps do not synthesize zero-byte data`, () => {
    const p = page(baseline);
    const row = values => ({benchmarks: [{id:'sample', values}]});
    p.context.documents = [row({Go:100, TinyGo:10, LLGo:20}), row({Go:null, TinyGo:null, LLGo:40}), row({Go:100,TinyGo:20,LLGoNoLTO:40})];
    p.context.runs = [{key:'a'}, {key:'b'}, {key:'c'}];
    p.run('wasmState.activeCompilers = new Set(["LLGoNoLTO"])');
    for (const id of ['sample', 'all']) {
      const html = p.run(`wasmChartHtml(documents, runs, "${id}")`);
      assert.match(html, new RegExp(`Size relative to ${baseline}`));
      assert.ok(html.includes(`a · ${baseline === 'Go' ? '20.0' : '200.0'}% of ${baseline} (n=1)`));
      assert.equal((html.match(/class="history-point"/g) || []).length, 2);
      assert.equal((html.match(/ M /g) || []).length, 2); // disconnected across the missing baseline
      assert.doesNotMatch(html, /NaN|Infinity|% difference/);
    }
    p.run('wasmState.activeCompilers = new Set(["LLGoFullLTOGlobalDCE"])');
    assert.match(p.run('wasmChartHtml(documents, runs, "sample")'), /No binary-size history/);
    assert.match(p.run('wasmChartHtml(documents, runs, "all")'), /No binary-size history/);
  });

  test(`${baseline}: All defaults to equally weighted size ratios per revision and mode`, async () => {
    const index = {runs: [{key:'new', path:'new.json'}, {key:'old', path:'old.json'}]};
    const latest = {benchmarks: [
      {id:'small', command:'small', values:{[baseline]:100, LLGoNoLTO:50, LLGoDeadcodeDrop:80}},
      {id:'large', command:'large', values:{[baseline]:1000, LLGoNoLTO:2000, LLGoDeadcodeDrop:null}},
      {id:'missing', command:'missing', values:{[baseline]:null, LLGoNoLTO:100}},
      {id:'js', target:{goos:'js'}, values:{[baseline]:100, LLGoNoLTO:100}},
    ]};
    const older = {benchmarks: [{id:'legacy', values:{[baseline]:200, LLGo:60}}]};
    const p = page(baseline, source, 'wasip1', async url => ({
      ok: true, json: async () => url === 'data/wasm/index.json' ? index : url.startsWith('data/new.json') ? latest : older,
    }));
    await p.ready;
    assert.equal(p.run('wasmState.activeApplication'), 'all');
    assert.match(p.elements.get('#wasm-application-select').innerHTML, /^<option value="all" selected>All<\/option><option value="small">/);
    const chart = p.elements.get('#wasm-trend-chart').innerHTML;
    assert.match(chart, /Arithmetic mean/);
    assert.ok(chart.includes(`${baseline} = 100%`));
    assert.ok(chart.includes(`new · 100.0% of ${baseline} (n=2)`));
    assert.ok(chart.includes(`new · 125.0% of ${baseline} (n=2)`));
    assert.ok(chart.includes(`new · 80.0% of ${baseline} (n=1)`));
    assert.ok(chart.includes(`old · 30.0% of ${baseline} (n=1)`));
    assert.match(p.elements.get('#wasm-geomean').innerHTML, /geometric mean .*1\.000x/);
    await p.run('wasmState.activeApplication = "large"; wasmRenderTrend()');
    const single = p.elements.get('#wasm-trend-chart').innerHTML;
    assert.ok(single.includes(`new · 200.0% of ${baseline} (n=1)`));
    assert.doesNotMatch(single, /Arithmetic mean|old ·/);
  });
}

test('small modules keep significant digits in the trend', () => {
  const p = page('Go');
  assert.equal(p.run("wasmTrendPercent(0.0234)"), "0.0234%");
  assert.equal(p.run("wasmTrendPercent(100)"), "100.0%");
});

test('all four WASM views show the latest 200 revisions above table controls', () => {
  for (const file of ['index.html', 'wasm-tinygo.html', 'js-wasm.html', 'js-wasm-tinygo.html']) {
    const html = fs.readFileSync(path.join(site, file), 'utf8');
    assert.match(html, /id="wasm-history-range">.*<option value="200" selected>/);
    assert.match(html, /id="wasm-trend-chart".*id="wasm-commit-filter".*id="wasm-size-grid"/s);
  }
});

test('all pages have four WASM links and correct active navigation', () => {
  for (const file of ['index.html','wasm-tinygo.html','js-wasm.html','js-wasm-tinygo.html','linux.html','linux-dwarf.html','performance.html','compatibility.html']) {
    const html = fs.readFileSync(path.join(site, file), 'utf8');
    assert.match(html, /href="index.html"[^>]*>WASI binary size \(vs\. Go\)/);
    assert.match(html, /href="wasm-tinygo.html"[^>]*>WASI binary size \(vs\. TinyGo\)/);
    assert.match(html, /href="js-wasm.html"/);
    assert.match(html, /href="js-wasm-tinygo.html"/);
    assert.match(html, /href="linux.html"/);
    assert.match(html, /href="linux-dwarf.html"/);
    assert.equal((html.match(/aria-current="page"/g) || []).length, 1);
  }
});

test('application toolchain metadata stays with its historical cell', () => {
  const p = page('Go');
  p.run('oldRow = {goVersion:"1.26.2",values:{Go:100}}; newRow = {goVersion:"1.27.0",values:{Go:120}}');
  assert.match(p.run('wasmCellHtml(oldRow, "Go")'), /Go toolchain 1\.26\.2/);
  assert.match(p.run('wasmCellHtml(newRow, "Go")'), /Go toolchain 1\.27\.0/);
  assert.doesNotMatch(p.run('wasmCellHtml({values:{Go:100}}, "Go")'), /Go toolchain/);
  const tiny = page('TinyGo');
  assert.match(tiny.run('wasmCellHtml({goVersion:"1.27.0",values:{TinyGo:null}}, "TinyGo")'), /Go toolchain 1\.27\.0/);
});


test('timeouts and runtime checks remain distinct from build size', () => {
  const p = page('Go');
  p.run('row = {values:{Go:100,LLGoNoLTO:null}, builds:{LLGoNoLTO:{status:"timeout"}}}');
  assert.match(p.run('wasmCellHtml(row, "LLGoNoLTO")'), /Build timed out/);
  assert.equal(p.run('wasmRank(row, "LLGoNoLTO")'), null);
  p.run('row.values.LLGoNoLTO = 80; row.validation = {LLGoNoLTO:{startup:{status:"failed"},functional:{status:"not_run"}}}');
  const cell = p.run('wasmCellHtml(row, "LLGoNoLTO")');
  assert.match(cell, /80 B/);
  assert.doesNotMatch(cell, /Startup:/);
  assert.doesNotMatch(cell, /TS compilation:/);
});

for (const target of ['wasip1', 'js']) {
  test(`${target}: target isolation includes legacy WASI history`, () => {
    const p = page('Go', source, target);
    p.run('data = {benchmarks:[{id:"old",values:{Go:100,LLGoNoLTO:50}}, {id:"wasi",target:{goos:"wasip1"},values:{Go:200,LLGoNoLTO:100}}, {id:"tsgo",target:{goos:"js"},values:{Go:300,LLGoNoLTO:400}}]}');
    assert.equal(p.run('JSON.stringify(wasmTargetRows(data).map(row => row.id))'), target === 'js' ? '["tsgo"]' : '["old","wasi"]');
    assert.equal(p.run('wasmBenchmarkMap(data).has("tsgo")'), target === 'js');
  });
}
