const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const source = fs.readFileSync(path.join(__dirname, 'site/app.js'), 'utf8');

function page(measure = "withoutDwarf") {
  const elements = new Map();
  const context = vm.createContext({
    document: { body: { dataset: { linuxMeasure: measure } }, querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, {
        addEventListener() {}, classList: { add() {}, toggle() {} }, style: {},
        value: '0', innerHTML: '', textContent: '',
      });
      return elements.get(selector);
    } },
    fetch: async () => ({ ok: false }),
  });
  vm.runInContext(source.replace(/main\(\);\s*$/, ''), context);
  return { context, elements, run: code => vm.runInContext(code, context) };
}

test('historical totals join with-DWARF while missing paired measurements stay missing', () => {
  const p = page();
  p.run('old = {values: {Go: 900, LLGoNoLTO: 800}}');
  assert.equal(p.run("measureValue(old, 'Go', 'withDwarf')"), 900);
  assert.equal(p.run("rankFor(old, 'LLGoNoLTO', 'withDwarf').rank"), 1);
  assert.ok(Number.isNaN(p.run("measureValue(old, 'Go', 'withoutDwarf')")));
  assert.equal(p.run("rankFor(old, 'Go', 'withoutDwarf')"), null);
  p.run('old.sizes = null'); // compact historical trend records
  assert.equal(p.run("measureValue(old, 'Go', 'withDwarf')"), 900);
  p.run('paired = {values:{Go:900}, sizes:{withDwarf:{Go:900,LLGoNoLTO:1800},withoutDwarf:{Go:400,LLGoNoLTO:200}}}');
  assert.match(p.run("cellHtml(paired, 'LLGoNoLTO', 'withDwarf', 'a')"), /\+100\.0% vs Go/);
  assert.match(p.run("cellHtml(paired, 'LLGoNoLTO', 'withoutDwarf', 'a')"), /-50\.0% vs Go/);
  assert.equal(p.run("rankFor(paired, 'LLGoNoLTO', 'withoutDwarf').rank"), 1);
  p.run('paired.sizes.withoutDwarf.Go = null; paired.sizes.withDwarf.Go = null');
  assert.ok(Number.isNaN(p.run("measureValue(paired, 'Go', 'withDwarf')")));
  assert.doesNotMatch(p.run("cellHtml(paired, 'LLGoNoLTO', 'withoutDwarf', 'a')"), /vs Go/);
  assert.match(p.run("cellHtml(paired, 'Go', 'withoutDwarf', 'a')"), /missing/);
});

test('A/B comparisons include historical original sizes only in with-DWARF', () => {
  const p = page();
  p.run(`state.benchmarkNames = ['Hello']; state.selectedKeys = ['a', 'b'];
    a = {name:'Hello',values:{Go:999},sizes:{withDwarf:{Go:100},withoutDwarf:{Go:50}}};
    b = {name:'Hello',values:{Go:999},sizes:{withDwarf:{Go:200},withoutDwarf:{Go:40}}};`);
  assert.match(p.run("cellHtml(b, 'Go', 'withDwarf', 'b', a)"), /Δ A \+100\.0%/);
  assert.match(p.run("cellHtml(b, 'Go', 'withoutDwarf', 'b', a)"), /Δ A -20\.0%/);
  assert.equal(p.run("comparisonPairs({benchmarks:[{name:'Hello',values:{Go:999}}]}, {benchmarks:[b]}, 'withDwarf').length"), 1);
  assert.equal(p.run("comparisonPairs({benchmarks:[{name:'Hello',values:{Go:999}}]}, {benchmarks:[b]}, 'withoutDwarf').length"), 0);
});

test('with-DWARF trends include history while without-DWARF keeps historical gaps', () => {
  const p = page();
  p.run(`state.activeConfigs = new Set(['Go']);
    metas = [{key:'a'},{key:'old'},{key:'b'}];
    documents = [{benchmarks:[{name:'Hello',sizes:{withDwarf:{Go:100},withoutDwarf:{Go:50}}}]},
      {benchmarks:[{name:'Hello',values:{Go:999}}]},
      {benchmarks:[{name:'Hello',sizes:{withDwarf:{Go:200},withoutDwarf:{Go:40}}}]}];`);
  for (const metric of ['withDwarf', 'withoutDwarf']) {
    const chart = p.run(`chartBand(documents, metas, 'Hello', '${metric}', 'Size')`);
    assert.equal((chart.match(/class="history-point"/g) || []).length, metric === 'withDwarf' ? 3 : 2);
    assert.equal((chart.match(/ M /g) || []).length, metric === 'withDwarf' ? 1 : 2);
    assert.match(chart, /bytes/);
    assert.doesNotMatch(chart, /NaN|Infinity|wall time/);
  }
});

for (const measure of ['withoutDwarf', 'withDwarf']) {
  test(`${measure}: table, A/B summary and trend use only the page's size measure`, async () => {
    const p = page(measure);
    p.run(`state.index = {runs:[{key:'a'},{key:'b'}]};
      state.benchmarkNames = ['Hello']; state.activeBenchmark = 'Hello';
      state.activeConfigs = new Set(['Go']);
      state.comparisonMode = true; state.selectedKeys = ['a','b'];
      state.runs.set('a', Promise.resolve({benchmarks:[{name:'Hello',sizes:{withDwarf:{Go:100},withoutDwarf:{Go:50}}}]}));
      state.runs.set('b', Promise.resolve({benchmarks:[{name:'Hello',sizes:{withDwarf:{Go:200},withoutDwarf:{Go:40}}}]}));
      loadTrends = async () => null;`);
    await p.run('renderTables()');
    const table = p.elements.get('#size-grid').innerHTML;
    assert.match(table, measure === 'withDwarf' ? /200 B/ : /40 B/);
    assert.doesNotMatch(table, measure === 'withDwarf' ? /40 B/ : /200 B/);
    await p.run('renderComparisonSummary()');
    assert.equal(p.elements.get('#compare-size').textContent, measure === 'withDwarf' ? '+100.0%' : '-20.0%');
    await p.run('renderTrend()');
    const trend = p.elements.get('#trend-chart').innerHTML;
    assert.match(trend, measure === 'withDwarf' ? /Binary size · with DWARF/ : /Binary size · without DWARF/);
    assert.doesNotMatch(trend, measure === 'withDwarf' ? /Binary size · without DWARF/ : /Binary size · with DWARF/);
    assert.equal((trend.match(/class="chart-band"/g) || []).length, 2);
  });
}

const readSite = file => fs.readFileSync(path.join(__dirname, 'site', file), 'utf8');

test('Linux trends precede the commit controls and both comparison tables', () => {
  for (const file of ['linux.html', 'linux-dwarf.html']) {
    assert.match(readSite(file), /id="trend-chart".*id="commit-filter".*id="size-grid".*id="time-grid"/s, file);
  }
});

async function loadView(file, search, {missing = false, history, board, widget, trendsResponse, indexResponse} = {}) {
  const html = readSite(file);
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(match => match[1]);
  assert.equal(scripts[0], 'track.js');
  const elements = new Map(), requests = [], switches = [], external = [];
  function element(href) {
    return {
      href, value: '200', style: {}, classList: { add() {}, remove() {}, toggle() {} },
      getAttribute(key) { return this[key]; }, setAttribute(key, value) { this[key] = value; },
      removeAttribute(key) { delete this[key]; },
      listeners: {}, addEventListener(event, callback) { this.listeners[event] = callback; },
      append(link) { switches.push(link); },
      replaceChildren(...children) { this.children = children; },
    };
  }
  const links = [...html.matchAll(/href="([^"]+\.html)"/g)].map(match => element(match[1]));
  const raw = element(html.match(/href="(data\/[^"]+)"/)[1]);
  const nav = {
    querySelector: () => links.find(link => link.href === file),
    querySelectorAll: () => links, before() {},
  };
  const dataset = {
    linuxMeasure: html.match(/data-linux-measure="([^"]+)"/)?.[1],
    wasmBaseline: html.match(/data-wasm-baseline="([^"]+)"/)?.[1],
    wasmTarget: html.match(/data-wasm-target="([^"]+)"/)?.[1],
  };
  const document = {
    head: {append(script) { external.push(script); if (widget) script.onload(); }},
    title: file, body: { dataset }, createElement: () => element(), createElementNS: () => element(), querySelectorAll: () => [raw],
    querySelector(selector) {
      if (selector === '.site-nav') return nav;
      if (!elements.has(selector)) elements.set(selector, element());
      return elements.get(selector);
    },
  };
  const values = {Go: 1000000, TinyGo: 500000, LLGoNoLTO: 200, LLGoFullLTO: 400};
  const result = {benchmarks: [{name: 'sample', id: 'sample', target: {goos: dataset.wasmTarget}, values}]};
  const documents = history || {abc: result};
  const runs = Object.keys(documents).map(key => ({
    llgoMainIndex: null, ...documents[key].run, key, path: 'runs/' + key + '/results.json',
  }));
  const context = vm.createContext({
    document, location: {search, hash: ''}, URLSearchParams,
    window: {Board: widget}, AbortController, setTimeout, clearTimeout,
    async fetch(url, options) {
      requests.push(url);
      if (url.startsWith('https://')) {
        const data = board?.[new URL(url).pathname.split('.').pop()];
        if (!data || options.credentials !== 'omit') return {ok: false, status: 503};
        return {ok: true, json: async () => data};
      }
      if (missing) return {status: 404, ok: false};
      if (indexResponse && url.endsWith('index.json')) return indexResponse;
      if (url.includes('trends.json?')) {
        if (trendsResponse) return trendsResponse;
        return {ok: true, json: async () => ({runs: runs.map(({key}) => ({key, benchmarks: documents[key].benchmarks}))})};
      }
      const run = runs.find(meta => url.includes(meta.path));
      return {ok: true, json: async () => run ? documents[run.key] : {runs}};
    },
  });
  const evaluate = code => vm.runInContext(code, context);
  for (const script of scripts) await evaluate(readSite(script));
  return {elements, requests, switches, links, raw, dataset, evaluate, external};
}

test('Linux All averages valid Go ratios per mode and per metric, leaving gaps', () => {
  const p = page();
  p.run(`rows = [
    {name: 'small', values: {Go: 100, LLGoNoLTO: 200}},
    {name: 'large', values: {Go: 900, LLGoNoLTO: 450}},
    {name: 'zero', values: {Go: 0, LLGoNoLTO: 100}},
    {name: 'missing', values: {Go: 500, LLGoNoLTO: null}},
    {name: 'invalid', values: {Go: -1, LLGoNoLTO: -10}},
    {name: 'infinite', values: {Go: 100, LLGoNoLTO: Infinity}},
  ];`);
  const point = p.run("trendPoint(rows, 'all', 'LLGoNoLTO', 'withDwarf')");
  assert.deepEqual({...point}, {value: 125, count: 2, total: 6});
  assert.equal(p.run("trendPoint(rows, 'all', 'LLGoNoLTO', 'withoutDwarf')"), null);
  assert.equal(p.run("trendPoint(rows, 'all', 'LLGoNoLTO', 'wall')"), null);
  // Hiding Go leaves its measurements available as the denominator.
  p.run(`state.activeConfigs = new Set(['LLGoNoLTO']);
    metas = [{key: 'a'}, {key: 'b'}, {key: 'c'}];
    docs = [{benchmarks: rows}, {benchmarks: rows.slice(2)}, {benchmarks: rows}];`);
  const chart = p.run("chartBand(docs, metas, 'all', 'withDwarf', 'Size')");
  assert.equal((chart.match(/ M /g) || []).length, 2);
  assert.match(chart, /125\.0% of Go \(n=2\/6\)/);
  assert.match(chart, /Latest coverage · No LTO 2\/6/);
  assert.doesNotMatch(chart, /NaN|Infinity/);
});

test('both Linux pages default to All on main and dev and keep single cases absolute', async () => {
  const history = {abc: {benchmarks: [
    {name: 'small', sizes: {withoutDwarf: {Go: 100, LLGoNoLTO: 200}, withDwarf: {Go: 200, LLGoNoLTO: 300}},
      buildTimes: {Go: {wallNs: 1e9}, LLGoNoLTO: {wallNs: 3e9}}},
    {name: 'large', sizes: {withoutDwarf: {Go: 900, LLGoNoLTO: 450}, withDwarf: {Go: 1000, LLGoNoLTO: 2000}},
      buildTimes: {Go: {wallNs: 9e9}, LLGoNoLTO: {wallNs: 9e9}}},
  ]}};
  for (const file of ['linux.html', 'linux-dwarf.html']) {
    for (const search of ['', '?track=dev']) {
      const p = await loadView(file, search + (search ? '&' : '?') + 'source=pages', {history});
      assert.equal(p.evaluate('state.activeBenchmark'), 'all');
      assert.match(p.elements.get('#benchmark-select').innerHTML, /^<option value="all" selected>All<\/option>/);
      const chart = p.elements.get('#trend-chart');
      assert.match(p.elements.get('#status').textContent, /^Pages · Updated/);
      assert.equal((chart.innerHTML.match(/>Go = 100%</g) || []).length, 2);
      assert.match(chart.innerHTML, /100\.0% of Go \(n=2\/2\)/);
      assert.match(chart.innerHTML, file === 'linux.html' ? /125\.0% of Go/ : /175\.0% of Go/);
      assert.match(chart.innerHTML, /200\.0% of Go/);
      const table = p.elements.get('#size-grid').innerHTML;
      assert.doesNotMatch(table, />All</);
      await p.evaluate("state.activeBenchmark = 'small'; renderTrend()");
      assert.match(chart.innerHTML, file === 'linux.html' ? /200 B/ : /300 B/);
      assert.match(chart.innerHTML, /3\.00s/);
      assert.doesNotMatch(chart.innerHTML, /% of Go|Latest coverage/);
      assert.equal(p.elements.get('#size-grid').innerHTML, table);
    }
  }
});

const views = ['index.html', 'wasm-tinygo.html', 'js-wasm.html', 'js-wasm-tinygo.html',
  'linux.html', 'linux-dwarf.html', 'performance.html', 'compatibility.html'];

test('archive views keep navigation, raw files, run requests and trends on the selected track', async () => {
  for (const file of views) {
    for (const query of ['', '?track=dev']) {
      const archive = (query ? '&' : '?') + 'source=pages';
      const p = await loadView(file, query + archive);
      assert.equal(p.external.length, 0);
      const root = query ? 'newgen/data/' : 'data/';
      const branch = query ? 'dev' : 'main';
      assert.deepEqual(p.switches.map(link => link.textContent), ['main', 'dev']);
      assert.equal(p.dataset.track, branch);
      assert.ok(p.evaluate('document.title').endsWith(' · ' + branch));
      assert.equal(p.switches.find(link => link['aria-current']).href, file + query);
      assert.ok(p.links.every(link => link.href.endsWith('.html' + query)));
      assert.ok(p.raw.href.startsWith(root));
      assert.equal(p.requests[0], p.raw.href);
      assert.ok(p.requests.length >= 2 && p.requests.every(url => url.startsWith(root)));
      for (const element of p.elements.values()) {
        if (element.href) assert.ok(element.href.startsWith(root), element.href);
      }
      if (p.dataset.wasmBaseline) {
        const modes = Array.from(p.evaluate('wasmCompilers'));
        if (query) assert.deepEqual(modes, [p.dataset.wasmBaseline, 'LLGoNoLTO', 'LLGoFullLTO']);
        else assert.equal(modes.length, 5);
      }
      if (file.startsWith('linux')) {
        assert.ok(p.requests.some(url => url.startsWith(root + 'trends.json?')));
        if (query) {
          assert.deepEqual(Array.from(p.evaluate('configs')), ['Go', 'LLGoNoLTO', 'LLGoFullLTO']);
          assert.match(p.elements.get('#env-protocol').textContent, /Cold build \(-a\)/);
        } else assert.equal(p.evaluate('configs.length'), 6);
      }
    }
  }
});

test('old history links select the same data and use branch names for navigation', async () => {
  for (const [track, branch] of [['newgen', 'dev'], ['legacy', 'main'], ['main', 'main']]) {
    const p = await loadView('index.html', '?track=' + track + '&source=pages');
    assert.equal(p.dataset.track, branch);
    assert.equal(p.requests[0], (branch === 'dev' ? 'newgen/' : '') + 'data/wasm/index.json');
    assert.equal(p.switches.find(a => a['aria-current']).href, 'index.html' + (branch === 'dev' ? '?track=dev' : ''));
  }
});

for (const suite of ['performance', 'compatibility']) {
  test(suite + ': untagged results link to the LLGo commit and tags link to their release', async () => {
    const file = suite + '.html';
    const commit = '0123456789abcdef'.repeat(2) + '12345678';
    const tag = 'v2.0.0-pre.1+build';
    const history = {
      manual: {run: {llgoCommit: commit, sourceCommit: 'f'.repeat(40)}},
      tagged: {run: {llgoTag: tag, llgoCommit: commit}},
    };
    assert.match(readSite(file), /LLGo revision.*Tag or commit<select/s);
    for (const search of ['', '?track=dev']) {
      const p = await loadView(file, search, {history});
      const field = name => p.elements.get('#' + suite + '-' + name);
      assert.match(field('run').innerHTML, /value="manual">0123456789 · /);
      assert.ok(field('run').innerHTML.includes('value="tagged">' + tag + ' · '));
      assert.equal(field('release').innerHTML,
        '<a href="https://github.com/xgo-dev/llgo/commit/' + commit + '">0123456789</a>');
      assert.ok(field('status').textContent.endsWith(' · 0123456789'));
      await p.evaluate(suite + 'Render(' + suite + 'State.index.runs[1])');
      assert.equal(field('release').innerHTML,
        '<a href="https://github.com/xgo-dev/llgo/releases/tag/' + encodeURIComponent(tag) + '">' + tag + '</a>');
      assert.ok(field('status').textContent.endsWith(' · ' + tag));
      const empty = await loadView(file, search, {history: {}});
      assert.equal(empty.dataset.pending, 'true');
      assert.equal(empty.elements.get('#' + suite + '-status').textContent, 'No published results yet');
    }
  });

  test(suite + ': malformed revision metadata never produces unsafe links', async () => {
    const history = {
      invalid: {run: {llgoCommit: 'invalid" onclick="alert(1)', sourceCommit: 'a'.repeat(40)}},
      repository: {run: {llgoRepository: '../llgo', llgoCommit: 'b'.repeat(40)}},
      tag: {run: {llgoTag: '<unsafe>'}},
    };
    const p = await loadView(suite + '.html', '?track=dev', {history});
    const revision = p.elements.get('#' + suite + '-release');
    assert.equal(revision.innerHTML, '—');
    assert.doesNotMatch(p.elements.get('#' + suite + '-run').innerHTML, /<unsafe>|onclick/);
    await p.evaluate(suite + 'Render(' + suite + 'State.index.runs[1])');
    assert.equal(revision.innerHTML, 'bbbbbbbbbb');
    await p.evaluate(suite + 'Render(' + suite + 'State.index.runs[2])');
    assert.equal(revision.innerHTML, '&lt;unsafe&gt;');
  });
}

test('branch search follows LLGo even when the workflow ran on benchmarks main', async () => {
  for (const [file, state, filter] of [['index.html', 'wasmState', 'wasmFilteredRuns'], ['linux.html', 'state', 'filteredRuns']]) {
    const p = await loadView(file, '?track=dev&source=pages');
    p.evaluate(state + '.index.runs[0].ref = "main"');
    for (const [query, count] of [['dev', 1], ['main', 0]]) {
      p.evaluate(state + '.query = "' + query + '"');
      assert.equal(p.evaluate(filter + '().length'), count);
    }
  }
});

test('missing dev indexes show a pending view without reading main data', async () => {
  for (const file of views) {
    const p = await loadView(file, '?track=dev&source=pages', {missing: true});
    assert.deepEqual(p.requests, [p.raw.href]);
    assert.equal(p.dataset.pending, 'true');
  }
  const unknown = await loadView('index.html', '?track=unrecognized&source=pages');
  assert.equal(unknown.requests[0], 'data/wasm/index.json');
});

test('a JS-only tsgo revision leaves standard WASM results and target-specific links available', async () => {
  const row = (id, goos) => ({id, command: id, kind: 'test', target: {goos}, values: {Go: 100, LLGoNoLTO: 75}});
  const history = {
    latest: {benchmarks: [row('tsgo', 'js')]},
    standard: {benchmarks: [row('gcd', 'wasip1'), row('gcd-js', 'js')]},
  };
  for (let i = 0; i < 6; i++) history['older' + i] = history.standard;
  history.oldest = {benchmarks: [row('other', 'wasip1'), row('other-js', 'js')]};
  const wasi = await loadView('index.html', '?track=dev&source=pages', {history});
  const js = await loadView('js-wasm.html', '?track=dev&source=pages', {history});
  for (const [view, latest, ids] of [[wasi, 'standard', ['gcd', 'other']], [js, 'latest', ['tsgo', 'gcd-js', 'other-js']]]) {
    assert.deepEqual(Array.from(view.evaluate('wasmState.applications.map(row => row.id)')), ids);
    assert.equal(view.elements.get('#wasm-raw').href, 'newgen/data/runs/' + latest + '/results.json');
    assert.equal(view.elements.get('#wasm-tsv').href, 'newgen/data/runs/' + latest + '/sizes.tsv');
    assert.ok(view.elements.get('#wasm-llgo').textContent.startsWith(latest));
    assert.match(view.elements.get('#wasm-geomean').innerHTML, /0\.750x/);
    assert.equal(view.requests.length, 1 + Object.keys(history).length);
    for (const id of ids) {
      assert.ok(view.elements.get('#wasm-size-grid').innerHTML.includes('>' + id + '</span>'));
      assert.ok(view.elements.get('#wasm-application-select').innerHTML.includes('value="' + id + '"'));
    }
  }
  const awaiting = await loadView('index.html', '?track=dev&source=pages', {history: {latest: history.latest}});
  assert.equal(awaiting.dataset.pending, 'true');
});

test('small WASM measurements retain nonzero ratios and distinct signed deltas', async () => {
  const p = await loadView('index.html', '?track=dev');
  const table = p.elements.get('#wasm-size-grid').innerHTML;
  assert.match(table, /-99\.980% vs Go/);
  assert.match(table, /-99\.960% vs Go/);
  assert.match(p.elements.get('#wasm-geomean').innerHTML, /0\.000200x/);
  assert.equal(p.evaluate('wasmRatioLabel(0.25)'), '0.250x');
  assert.equal(p.evaluate('wasmRatioLabel(NaN)'), '—');
  assert.ok(Number.isNaN(p.evaluate('wasmValue({values:{LLGo:123}}, "LLGoNoLTO")')));
});

test('WASM build failures expose an escaped known issue without a size or rank', async () => {
  const p = await loadView('index.html', '?track=dev');
  const cell = p.evaluate(`wasmCellHtml({
    values: {Go: 100, LLGoNoLTO: null},
    builds: {LLGoNoLTO: {status: 'failed', knownIssue: 'NewGen runtime.Caller unavailable "test" <tag>'}}
  }, 'LLGoNoLTO')`);
  assert.match(cell, /title="runtime\.Caller unavailable &quot;test&quot; &lt;tag&gt;"/);
  assert.match(cell, /Build failed.*>runtime\.Caller unavailable/);
  assert.doesNotMatch(cell, /NewGen|<tag>|rank-number|0 B/);
});

test('All shows partial application coverage without relying on hover', async () => {
  const p = await loadView('index.html', '?track=dev');
  p.evaluate(`wasmState.activeApplication = "all";
    historyData = [{benchmarks: [
      {command: "small <demo>", values:{Go:100, LLGoNoLTO:10, LLGoFullLTO:5}},
      {command: "missing", values:{Go:null, LLGoNoLTO:40}},
      {command: "other", values:{Go:100, LLGoNoLTO:50}}
    ]}, {benchmarks: [{target:{goos:"js"}}]}]`);
  const note = p.evaluate('wasmCoverageNote(historyData)');
  assert.match(note, /no LTO 2\/3.*full LTO 1\/3/);
  assert.match(note, /small &lt;demo&gt;, other/);
  assert.equal(p.evaluate('wasmCoverageNote([])'), '');
  assert.equal(p.evaluate('wasmState.activeApplication = "small"; wasmCoverageNote(historyData)'), '');
});

function boardHistory(track) {
  const configs = track === 'dev' ? ['Go', 'LLGoNoLTO', 'LLGoFullLTO'] :
    ['Go', 'LLGoNoLTO', 'LLGoDeadcodeDrop', 'LLGoFullLTONoGlobalDCE', 'LLGoFullLTOGlobalDCE', 'LLGoFullLTOGlobalDCEPlugin'];
  const id = 'llgo.' + track + '.linux.';
  const catalog = ['a', 'b'].map((letter, i) => {
    const x = letter.repeat(40), order = 10 + i * 3;
    const run = {
      key: x, llgoCommit: x, llgoMainIndex: order, llgoTrack: track === 'dev' ? track : undefined,
      pullRequestUrl: 'https://github.com/xgo-dev/llgo/pull/' + (10 + i),
    };
    return {x, order, y: [1], meta: {run, names: ['Example'], paired: i === 1}};
  });
  const result = {runs: {id: id + 'runs', unit: 'rows', series: ['Benchmarks'], points: catalog}};
  for (const [metric, scale] of Object.entries({withdwarf: 100, withoutdwarf: 50, wall: 1e9, cpu: 2e9})) {
    const points = catalog.map(({x, order}, i) => ({
      x, order, y: configs.map((_, j) => metric === 'withoutdwarf' && !i ? null : (i + j + 1) * scale),
    }));
    const series = configs.map(mode => 'Example.' + mode);
    if (metric === 'wall') {
      series.reverse();
      for (const point of points.reverse()) point.y.reverse();
    }
    result[metric] = {id: id + metric, series, unit: scale >= 1e9 ? 'ns' : 'B', points};
  }
  return result;
}

test('Linux checks the Pages index once and shares four Board reads across widgets, matrices and A/B', async () => {
  for (const track of ['main', 'dev']) {
    for (const [file, metric] of [['linux.html', 'withoutdwarf'], ['linux-dwarf.html', 'withdwarf']]) {
      const charts = [];
      const widget = {render(host, data, options) { charts.push({host, data, options}); }};
      const search = track === 'main' ? '' : '?track=dev';
      const p = await loadView(file, search, {board: boardHistory(track), widget});
      assert.match(p.elements.get('#status').textContent, /^Board ·/);
      assert.equal(p.external.length, 1);
      assert.equal(p.external[0].src, 'https://board.xgo.dev/widget.js');
      assert.equal(p.external[0].crossOrigin, 'anonymous');
      assert.match(p.external[0].integrity, /^sha384-/);
      assert.deepEqual(p.requests, [...['runs', metric, 'wall', 'cpu'].map(suffix =>
        'https://board.xgo.dev/v1/datasets/llgo.' + track + '.linux.' + suffix + '?limit=0'), p.raw.href]);
      assert.equal(charts.length, 2);
      assert.equal(charts[0].data.series.length, track === 'dev' ? 3 : 6);
      assert.equal(p.evaluate('state.activeBenchmark'), 'all');
      assert.match(p.elements.get('#benchmark-select').innerHTML, /^<option value="all" selected>All<\/option>/);
      for (const chart of charts) {
        assert.equal(chart.data.unit, 'Go = 100%');
        assert.match(chart.data.title, /mean of ratios/);
        assert.equal(chart.options.formatValue(chart.data.points[1].y[1]), '150.0%');
        assert.equal(chart.data.points[1].meta.Samples, 'n=1/1');
      }
      assert.deepEqual(Array.from(charts[0].data.points, point => point.y[0]),
        metric === 'withdwarf' ? [100, 100] : [null, 100]);
      assert.deepEqual(Array.from(charts[1].data.points, point => point.y[0]), [100, 100]);
      assert.equal(charts[0].data.points[1].meta.PR, 'https://github.com/xgo-dev/llgo/pull/11');
      assert.match(p.elements.get('#size-grid').innerHTML, /rank-best.*#1<.*Go reference/);
      assert.match(p.elements.get('#time-grid').innerHTML, /2\.00s.*CPU 4\.00s/);
      await p.evaluate(`state.comparisonMode = true; state.activeConfigs.delete("Go");
        state.selectedKeys = ["a".repeat(40), "b".repeat(40)]; refreshAll()`);
      assert.equal(p.elements.get('#compare-size').textContent === '—', metric === 'withoutdwarf');
      assert.match(p.elements.get('#time-grid').innerHTML, /Δ A \+100\.0%/);
      assert.equal(charts[2].host, charts[0].host);
      assert.deepEqual(Array.from(charts[2].options.markers), ['a'.repeat(40), 'b'.repeat(40)]);
      assert.equal(charts[2].options.visible[0], 1);
      assert.equal(charts[2].data.points[1].y[1], 150);
      await p.evaluate("state.activeBenchmark = 'Example'; renderTrend()");
      assert.deepEqual(Array.from(charts[4].data.points, point => point.y[0]),
        metric === 'withdwarf' ? [100, 200] : [null, 100]);
      assert.deepEqual(Array.from(charts[5].data.points, point => point.y[0]), [1e9, 2e9]);
      assert.equal(charts[4].data.points[1].meta.Samples, undefined);
      assert.equal(charts[5].options.formatValue(2e9), '2.00s');
      assert.equal(p.requests.length, 5);
    }
  }
});

test('Linux adds matching SVG dots only for visible Board series and counts only measured values', async () => {
  const overlays = [];
  const widget = {render(host) {
    host.firstElementChild = {shadowRoot: {append(svg) { overlays.push(svg); }}};
  }};
  const p = await loadView('linux.html', '', {board: boardHistory('main'), widget});
  assert.equal(overlays.length, 2);
  assert.equal(overlays[0]['aria-hidden'], 'true');
  // The older commit has no stripped sizes, but both have wall times.
  assert.match(overlays[0].innerHTML, /circle:nth-of-type\(6\)/);
  assert.match(overlays[1].innerHTML, /circle:nth-of-type\(12\)/);
  await p.evaluate('state.activeConfigs = new Set(["LLGoNoLTO"]); renderTrend()');
  assert.equal(overlays.length, 4);
  for (const svg of overlays.slice(2)) {
    assert.equal((svg.innerHTML.match(/<marker /g) || []).length, 1);
    assert.match(svg.innerHTML, /path\[stroke="#7c3aed"\].*marker: url\(#dot-1\)/);
    assert.match(svg.innerHTML, /<circle .*fill="#7c3aed"/);
  }
});

test('Board All weights cases equally and reports separate size and time coverage for visible modes', async () => {
  const board = boardHistory('dev');
  for (const point of board.runs.points) {
    point.meta.names.push('Large');
    point.y = [2];
  }
  for (const metric of ['withoutdwarf', 'wall', 'cpu']) {
    const data = board[metric];
    data.series.push(...data.series.map(label => label.replace('Example.', 'Large.')));
    for (const point of data.points) point.y.push(null, null, null);
  }
  board.withoutdwarf.points[1].y = [100, 200, null, 900, 450, 1800];
  board.wall.points[0].y = [null, 3e9, 1e9, null, 9e9, 9e9]; // Reversed columns.
  const charts = [];
  const widget = {render(host, data) { charts.push(data); }};
  const p = await loadView('linux.html', '?track=dev', {board, widget});
  assert.deepEqual(Array.from(charts[0].points[1].y), [100, 125, 200]);
  assert.deepEqual(Array.from(charts[1].points[1].y), [100, 200, null]);
  assert.equal(charts[0].points[1].meta.Samples, 'Go 2/2 · No LTO 2/2 · Full LTO 1/2');
  assert.match(charts[0].unit, /Latest coverage · Full LTO 1\/2/);
  assert.match(charts[1].unit, /Latest coverage · Full LTO 0\/2/);
  await p.evaluate("state.activeConfigs.delete('LLGoFullLTO'); renderTrend()");
  assert.equal(charts[2].points[1].meta.Samples, 'n=2/2');
  assert.equal(charts[2].unit, 'Go = 100%');
});

test('new metric points wait for the catalog and a late widget reuses the loaded history', async () => {
  const board = boardHistory('main');
  board.runs.points.pop();
  const p = await loadView('linux-dwarf.html', '', {board});
  assert.equal(p.elements.get('#commit-count').textContent, '1 commit · page 1/1');
  assert.match(p.elements.get('#trend-chart').innerHTML, /history-point-link/);
  const drawn = p.evaluate(`new Promise(resolve => {
    window.Board = {render(host, data) { resolve(data.points.map(point => point.x)); }};
  })`);
  p.external[0].onload();
  assert.deepEqual(Array.from(await drawn), ['a'.repeat(40)]);
  assert.equal(p.requests.length, 5);
});

test('incomplete or inconsistent Board data falls back as a whole to the selected Pages archive', async () => {
  for (const breakData of [
    b => delete b.cpu,
    b => b.runs.points = [],
    b => b.runs.points[1].meta.run.llgoTrack = 'main',
    b => b.wall.points.pop(),
    b => b.wall.points[1].order++,
    b => b.cpu.points[1].y.pop(),
    b => b.cpu.points[0].y[0] = '0',
    b => b.withoutdwarf.series[0] = 'Example.Unknown',
  ]) {
    const board = boardHistory('dev');
    breakData(board);
    const p = await loadView('linux.html', '?track=dev', {board});
    assert.match(p.elements.get('#status').textContent, /Pages \(Board unavailable\)/);
    assert.ok(p.requests.slice(4).every(url => url.startsWith('newgen/data/')));
    assert.equal(p.evaluate('latestRun().key'), 'abc');
    assert.match(p.elements.get('#trend-chart').innerHTML, /chart-band/);
  }
});

test('Linux accepts legacy runs alongside versioned ones but never combines different reruns', async () => {
  const board = boardHistory('main');
  const latest = board.runs.points[1];
  for (const data of [board.withdwarf, board.wall, board.cpu, board.runs]) {
    const point = data.points.find(row => row.x === latest.x);
    point.meta = {...point.meta, revision: 'c'.repeat(64)};
    const p = await loadView('linux-dwarf.html', '', {board});
    const source = p.evaluate('state.source');
    assert.equal(source, data === board.runs ? 'Board' : 'Pages (Board unavailable)');
  }
  board.wall.points[0].meta.revision = 'd'.repeat(64);
  const mixed = await loadView('linux-dwarf.html', '', {board});
  assert.equal(mixed.evaluate('state.source'), 'Pages (Board unavailable)');
  for (const data of [board.withdwarf, board.wall, board.cpu, board.runs]) {
    data.points.find(row => row.x === latest.x).meta.revision = '';
  }
  const invalid = await loadView('linux-dwarf.html', '', {board});
  assert.equal(invalid.evaluate('state.source'), 'Pages (Board unavailable)');
});

test('a missing or broken widget keeps Board values and native charts, including historical dev links', async () => {
  for (const widget of [undefined, {render() { throw new Error('widget error'); }}]) {
    const p = await loadView('linux.html', '?track=newgen', {board: boardHistory('dev'), widget});
    assert.match(p.elements.get('#status').textContent, /^Board ·/);
    assert.ok(p.requests.slice(0, 4).every(url => url.includes('/llgo.dev.linux.')));
    assert.equal(p.requests[4], 'newgen/data/index.json');
    assert.match(p.elements.get('#trend-chart').innerHTML, /history-point-link/);
    assert.match(p.elements.get('#size-grid').innerHTML, /100 B/);
  }
});

test('a broken Pages trend file still plots the visible commits without a request per historical run', async () => {
  const history = Object.fromEntries(Array.from({length: 25}, (_, i) => ['sha' + i, {
    benchmarks: [{name: 'Example', sizes: {withoutDwarf: {Go: 100 + i}}, buildTimes: {Go: {wallNs: 1000 + i}}}],
  }]));
  for (const trendsResponse of [
    {ok: false, status: 404},
    {ok: true, json: async () => { throw new SyntaxError('truncated response'); }},
  ]) {
    const p = await loadView('linux.html', '', {history, trendsResponse});
    assert.match(p.elements.get('#status').textContent, /Pages \(Board unavailable\)/);
    // An index without benchmark names reads the first report to discover them.
    const trendRequest = p.requests.findIndex(url => url.includes('trends.json'));
    assert.ok(trendRequest >= 0 && trendRequest < p.requests.findIndex(url => url.includes('sha1/results.json')));
    assert.equal(p.requests.filter(url => url.includes('results.json')).length, 8);
    assert.equal(p.elements.get('#history-range').disabled, true);
    const chart = p.elements.get('#trend-chart').innerHTML;
    assert.match(chart, /only the current table page/);
    assert.equal((chart.match(/class="history-point"/g) || []).length, 16);
    assert.match(p.elements.get('#size-grid').innerHTML, /100 B/);
    await p.evaluate('state.page = 2; refreshAll()');
    assert.match(p.elements.get('#trend-chart').innerHTML, /100\.0% of Go/);
    await p.evaluate("state.activeBenchmark = 'Example'; renderTrend()");
    assert.match(p.elements.get('#trend-chart').innerHTML, /108 B/);
  }
});

function wasmBoardHistory(track) {
  const modes = track === 'dev' ? ['LLGoNoLTO', 'LLGoFullLTO'] :
    ['LLGoNoLTO', 'LLGoDeadcodeDrop', 'LLGoFullLTONoGlobalDCE', 'LLGoFullLTOGlobalDCE'];
  const prefix = 'llgo.' + track + '.wasm.';
  const row = (id, goos) => ({id, target: {goos}, command: id, kind: 'test', goVersion: '1.27.0'});
  const rows = [row('small', 'wasip1'), row('large', 'wasip1'), row('small-js', 'js'), row('tsgo', 'js')];
  const points = ['a', 'b'].map((letter, i) => {
    const x = letter.repeat(40), order = 10 + i * 3;
    const run = {key: x, llgoCommit: x, llgoMainIndex: order, llgoTrack: track,
      path: 'wasm/runs/' + x + '/results.json', llgoRepository: 'xgo-dev/llgo'};
    const apps = i ? [{...rows[3], builds: {LLGoNoLTO: {status: 'timeout'}}}] : rows;
    return {x, order, y: [apps.length], meta: {run, rows: apps, revision: letter.repeat(64)}};
  });
  const result = {runs: {id: prefix + 'runs', unit: 'rows', series: ['Benchmarks'], points}};
  function add(name, apps, configs, sizes) {
    const series = apps.flatMap(row => configs.map(c => row.id + '.' + c));
    result[name] = {id: prefix + name, unit: 'B', series, points: points.map(({x, order, meta}, i) =>
      ({x, order, meta: {revision: meta.revision}, y: series.map((_, j) => sizes[i][j] ?? null)}))};
  }
  add('baseline', rows, ['Go', 'TinyGo'], [[100, 50, 900, 450, 100, 50, 900, 450], [null, null, null, null, null, null, 300]]);
  // The target series need not follow the baseline, metric or catalog order.
  for (const [name, offset] of [['wasi', 0], ['js', 2]]) {
    const y = Array(modes.length * 2).fill(null);
    y[0] = 450;
    y[modes.length] = 200;
    y[modes.length + 1] = 150;
    add(name, rows.slice(offset, offset + 2).reverse(), modes, [y, []]);
    result[name].points.reverse();
  }
  return result;
}

for (const [file, fixture, state] of [
  ['linux.html', boardHistory, 'state'], ['index.html', wasmBoardHistory, 'wasmState'],
]) {
  test(file + ': compare every indexed SHA before choosing one source, including reruns and backfills', async () => {
    const board = fixture('dev');
    const history = {};
    for (const {x, meta} of board.runs.points.slice().reverse()) {
      Object.assign(meta.run, {id: '100', attempt: 1, createdAt: '2026-12-29T22:29:02.184359Z'});
      const row = {name: 'sample', id: 'sample', command: 'sample', target: {goos: 'wasip1'},
        values: {Go: 150, LLGoNoLTO: 123}, sizes: {withoutDwarf: {Go: 150, LLGoNoLTO: 123}}};
      history[x] = {run: {...meta.run, llgoTrack: 'newgen'}, benchmarks: [row]};
    }
    const read = () => loadView(file, '?track=dev', {board, history});
    const matched = await read();
    assert.equal(matched.evaluate(state + '.source'), 'Board');
    assert.deepEqual(matched.requests.filter(url => !url.startsWith('https://')), [matched.raw.href]);
    const older = history['a'.repeat(40)];
    for (const change of [{attempt: 2}, {id: '101'}, {llgoMainIndex: 9}, {createdAt: '2026-12-29T22:29:02.184360Z'}]) {
      const original = older.run;
      older.run = {...original, ...change};
      const rerun = await read();
      assert.equal(rerun.evaluate(state + '.source'), 'Pages (sync pending)');
      assert.equal(rerun.requests.filter(url => url === rerun.raw.href).length, 1);
      assert.ok(rerun.requests.some(url => url.startsWith('newgen/data/runs/')));
      older.run = original;
    }
    history['c'.repeat(40)] = {...older, run: {llgoMainIndex: 14}};
    const added = await read();
    assert.equal(added.evaluate(state + '.source'), 'Pages (sync pending)');
    assert.equal(added.evaluate(state + '.index.runs.length'), 3);
  });

  test(file + ': off-chain main runs and older or unavailable Pages indexes do not displace Board', async () => {
    const board = fixture('main');
    const tip = board.runs.points[1].meta.run;
    tip.createdAt = '2026-12-29T22:29:00Z';
    const cached = {...tip, path: 'old.json', createdAt: '2026-12-29T22:00:00Z'};
    for (const indexResponse of [
      {ok: true, json: async () => ({generatedAt: '2026-12-29T22:01:00Z', runs: [cached]})},
      {ok: true, json: async () => ({runs: [{key: 'manual', path: 'manual.json', llgoMainIndex: null}]})},
      {ok: false, status: 503}, {ok: false, status: 404}, {ok: true, json: async () => ({runs: [null]})},
    ]) {
      const p = await loadView(file, '', {board, indexResponse});
      assert.equal(p.evaluate(state + '.source'), 'Board');
      assert.deepEqual(p.requests.filter(url => !url.startsWith('https://')), [p.raw.href]);
    }
  });
}

test('a late WASM suite may have an earlier timestamp even within the same workflow attempt', async () => {
  const board = wasmBoardHistory('dev');
  const tip = board.runs.points[1].meta.run; // Only the tsgo job has reached Board.
  Object.assign(tip, {id: '52623882362', attempt: 1, createdAt: '2026-12-29T22:29:02.184359Z'});
  const history = {[tip.key]: {
    run: {...tip, createdAt: '2026-12-29T22:21:11.969564Z'},
    benchmarks: [{id: 'base64', command: 'base64', target: {goos: 'wasip1'}, values: {Go: 100, LLGoNoLTO: 74}}],
  }};
  const p = await loadView('index.html', '?track=dev', {board, history});
  assert.equal(p.evaluate('wasmState.source'), 'Pages (sync pending)');
  assert.equal(p.evaluate('wasmState.latest.key'), tip.key);
  assert.match(p.elements.get('#wasm-size-grid').innerHTML, /base64/);
});

test('a cached Pages index cannot replace a merged WASM run with the partial result', async () => {
  const board = wasmBoardHistory('dev');
  const merged = board.runs.points[0].meta.run;
  Object.assign(merged, {id: '52623882362', attempt: 1, createdAt: '2026-12-29T22:21:11.969564Z'});
  const partial = {...merged, benchmarkCount: 1, createdAt: '2026-12-29T22:29:02.184359Z'};
  const indexResponse = {ok: true, json: async () => ({runs: [partial]})};
  const p = await loadView('index.html', '?track=dev', {board, indexResponse});
  assert.equal(p.evaluate('wasmState.source'), 'Board');
  assert.equal(p.evaluate('wasmState.latest.key'), merged.key);
  const first = board.runs.points[1].meta.run;
  const history = {[first.key]: {
    run: {...first, benchmarkCount: 4}, benchmarks: board.runs.points[0].meta.rows.map(row => ({...row, values: {Go: 100}})),
  }};
  const restored = await loadView('index.html', '?track=dev', {board, history});
  assert.equal(restored.evaluate('wasmState.source'), 'Pages (sync pending)');
  assert.equal(restored.evaluate('wasmState.latest.key'), first.key);
});

test('all WASM views join three Board datasets, keep valid pairs and handle a tsgo-only tip', async () => {
  for (const track of ['main', 'dev']) {
    for (const file of views.slice(0, 4)) {
      const charts = [];
      const widget = {render(host, data, options) { charts.push({host, data, options}); }};
      const p = await loadView(file, track === 'dev' ? '?track=dev' : '', {board: wasmBoardHistory(track), widget});
      const js = file.startsWith('js-'), tiny = file.includes('tinygo'), name = tiny ? 'TinyGo' : 'Go';
      assert.match(p.elements.get('#wasm-status').textContent, /^Board · 2 revisions · 2 applications/);
      assert.deepEqual(p.requests, [...['runs', 'baseline', js ? 'js' : 'wasi'].map(suffix =>
        'https://board.xgo.dev/v1/datasets/llgo.' + track + '.wasm.' + suffix + '?limit=0'), p.raw.href]);
      assert.equal(p.external.length, 1);
      assert.match(p.external[0].integrity, /^sha384-/);
      const latest = (js ? 'b' : 'a').repeat(40);
      const root = track === 'dev' ? 'newgen/data/' : 'data/';
      assert.equal(p.elements.get('#wasm-raw').href, root + 'wasm/runs/' + latest + '/results.json');
      assert.match(p.elements.get('#wasm-application-select').innerHTML, /^<option value="all" selected>All/);
      const table = p.elements.get('#wasm-size-grid').innerHTML;
      assert.match(table, /Go toolchain 1\.27\.0/);
      if (js) assert.match(table, /Build timed out/);
      else {
        assert.doesNotMatch(table, /tsgo|Build timed out/);
        assert.ok(p.elements.get('#wasm-geomean').innerHTML.includes(tiny ? '2.000x' : '1.000x'));
      }
      const {data, options} = charts[0];
      assert.equal(data.unit, name + ' = 100%');
      assert.equal(data.series.length, track === 'dev' ? 3 : 5);
      assert.match(data.title, /Arithmetic mean/);
      assert.equal(options.formatValue(0.0234), '0.0234%');
      assert.deepEqual(Array.from(data.points[0].y.slice(0, 3)), tiny ? [100, 250, 300] : [100, 125, 150]);
      assert.match(data.points[0].meta.Samples, /no LTO 2/);
      assert.equal(data.points[1].meta.Commit, 'https://github.com/xgo-dev/llgo/commit/' + 'b'.repeat(40));
      assert.equal(data.points[1].y[0], js && !tiny ? 100 : null);
      assert.equal(data.points[1].meta.Status, js ? undefined : 'No WASI results published for this commit.');
      if (!js) assert.equal(data.points[1].meta.Samples, undefined);
      assert.equal(data.points[1].y[1], null);
      assert.match(p.evaluate('wasmDom.coverage.innerHTML'), js ? /no LTO 0\/1/ : /no LTO 2\/2/);
      await p.evaluate("wasmState.activeApplication = '" + (js ? 'small-js' : 'small') +
        "'; wasmState.activeCompilers.delete(wasmBaseline); wasmRenderTrend()");
      assert.equal(charts[1].host, charts[0].host);
      assert.equal(charts[1].options.visible[0], 1);
      assert.equal(charts[1].data.points[0].y[1], tiny ? 400 : 200);
      assert.equal(charts[1].data.points[0].meta.Samples, undefined);
      assert.equal(p.evaluate('wasmDom.coverage.hidden'), true);
      assert.equal(p.requests.length, 4);
    }
  }
});

test('WASM Board dots follow visible compiler colors and skip the missing WASI tip', async () => {
  const overlays = [];
  const widget = {render(host) {
    host.firstElementChild = {shadowRoot: {append(svg) { overlays.push(svg); }}};
  }};
  const p = await loadView('index.html', '?track=dev', {board: wasmBoardHistory('dev'), widget});
  assert.match(overlays[0].innerHTML, /circle:nth-of-type\(3\)/);
  await p.evaluate('wasmState.activeCompilers = new Set(["LLGoNoLTO"]); wasmRenderTrend()');
  assert.equal((overlays[1].innerHTML.match(/<marker /g) || []).length, 1);
  assert.match(overlays[1].innerHTML, /path\[stroke="#2457d6"\].*marker: url\(#dot-1\)/);
  assert.match(overlays[1].innerHTML, /circle:nth-of-type\(1\)/);
});

test('missing or inconsistent WASM metrics use one complete Pages snapshot', async () => {
  for (const breakData of [
    b => delete b.baseline,
    b => b.baseline.series[0] = 'small.Unknown',
    b => b.wasi.points.pop(),
    b => b.wasi.points[0].order++,
    b => b.wasi.points[0].meta.revision = 'c'.repeat(64),
    b => b.runs.points[0].meta.rows[0].target.goos = 'js',
    b => b.runs.points[0].meta.run.path = '../not-a-report',
    b => b.baseline.points[0].y[0] = 0,
  ]) {
    const board = wasmBoardHistory('dev');
    breakData(board);
    const p = await loadView('index.html', '?track=dev', {board});
    assert.match(p.elements.get('#wasm-status').textContent, /^Pages \(Board unavailable\)/);
    assert.ok(p.requests.slice(3).every(url => url.startsWith('newgen/data/')));
    assert.equal(p.evaluate('wasmState.latest.key'), 'abc');
    assert.match(p.elements.get('#wasm-trend-chart').innerHTML, /history-point/);
  }
});

test('WASM SVG retains Board ratios and commit links if widget loading or rendering fails', async () => {
  for (const widget of [undefined, {render() { throw new Error('widget failed'); }}]) {
    const board = wasmBoardHistory('dev');
    board.runs.points.pop(); // A metric can be published before its catalog entry.
    const p = await loadView('js-wasm.html', '?track=newgen', {board, widget});
    assert.match(p.elements.get('#wasm-status').textContent, /^Board · 1 revision ·/);
    const html = p.elements.get('#wasm-trend-chart').innerHTML;
    assert.match(html, /history-point-link.*125\.0% of Go \(n=2\)/);
    assert.match(html, /Latest application coverage/);
    assert.equal(p.requests.length, 4);
  }
});

function performanceFixture(track) {
  const cases = (name, go, llgo, full) => ({
    shortname: 'suite-' + name, suite: 'suite', case: name, benchmark: 'Same',
    values: {
      Go: {value: go, ci: '1%'},
      LLGo: {value: llgo, ci: '2%', delta: '~', deltaPercent: null, p: 'p=0.15 n=5'},
      LLGoFullLTO: {value: full, ci: '3%', delta: '-50%', deltaPercent: -50, p: 'p=0.008 n=5'},
    },
  });
  const sha = 'a'.repeat(40);
  const old = cases('Same%2Fsmall', 0.000001, 0.000002, 0.0000005);
  const large = cases('Same%2Flarge', 1, .5, .5);
  const points = [sha, 'v1.0.0-pre.1', 'v1.0.0'].map((key, i) => {
    const run = {key, id: String(10 + i), attempt: 1, llgoTrack: track, llgoRepository: 'xgo-dev/llgo',
      llgoTag: i ? key : '', llgoCommit: 'abc'[i].repeat(40), path: 'performance/runs/' + key + '/results.json',
      benchmarkEnvironment: {cpu: 'CPU ' + i}, goVersion: '1.26.2', llvmVersion: '23',
      createdAt: new Date(Date.UTC(2026, 9, 1 + i)).toISOString()};
    const benchmarks = i === 1 ? [large] : [old, large];
    return {x: key, order: Date.parse(run.createdAt) * 1000, y: [100, i === 1 ? 50 : 125, 50],
      meta: {run, benchmarks}};
  });
  const runtime = {id: 'llgo.' + track + '.performance.runtime', unit: '%',
    series: ['Go', 'LLGo', 'LLGo full LTO'], points};
  const history = Object.fromEntries(points.slice().reverse().map(point => [point.x, structuredClone(point.meta)]));
  return {board: {runtime}, history};
}

test('performance uses tagged and manual Board points for the chart, table and raw links', async () => {
  for (const track of ['main', 'dev']) {
    const charts = [];
    const widget = {render(host, data, options) { charts.push({host, data, options}); }};
    const {board, history} = performanceFixture(track);
    const p = await loadView('performance.html', '?track=' + track, {board, history, widget});
    const field = name => p.elements.get('#performance-' + name);
    const root = track === 'dev' ? 'newgen/data/' : 'data/';
    assert.deepEqual(p.requests, ['https://board.xgo.dev/v1/datasets/llgo.' + track +
      '.performance.runtime?limit=0', root + 'performance/index.json']);
    assert.equal(field('status').textContent, 'Board · 2 benchmarks · v1.0.0');
    assert.match(field('table').innerHTML, /p=0.15 n=5/);
    assert.ok(field('csv').href.startsWith(root + 'performance/runs/v1.0.0/benchstat.csv?'));
    assert.equal(p.external.length, 1);
    assert.match(p.external[0].integrity, /^sha384-/);
    const select = field('benchmark-select');
    assert.equal(select.value, 'all');
    assert.equal((select.innerHTML.match(/<option/g) || []).length, 3);
    const all = charts[0].data.points;
    assert.deepEqual(Array.from(all, point => point.y[1]), [125, 50, 125]);
    assert.match(all[0].meta.Commit, /\/commit\/a{40}$/);
    assert.match(all[1].meta.Release, /\/releases\/tag\/v1.0.0-pre.1$/);
    assert.equal(all[1].meta.Coverage, '1/2 cases');
    assert.equal(all[1].meta.CPU, 'CPU 1');
    assert.equal(all[1].meta.Go, '1.26.2');
    assert.equal(all[1].meta.LLVM, '23');
    select.value = 'suite-Same%2Fsmall';
    select.listeners.change();
    const single = charts.at(-1);
    assert.deepEqual(Array.from(single.data.points[1].y), [null, null, null]);
    assert.equal(single.options.formatValue(single.data.points[0].y[1]), '2 µs');
    assert.equal(field('status').textContent, 'Board · 2 benchmarks · v1.0.0');
    await p.evaluate('performanceRender(performanceState.index.runs[2])');
    assert.match(field('release').innerHTML, /\/commit\/a{40}/);
    assert.equal(p.requests.length, 2);
  }
});

test('performance uses one complete Pages snapshot for stale, invalid or unavailable Board history', async () => {
  for (const mutation of [
    d => d.points.pop(), d => d.points[0].meta.run.llgoTrack = 'main',
    d => d.points[0].meta.run.path = '../private', d => d.points[0].y[1] = 999,
    d => d.points[0].meta.benchmarks[0].values.Go.value = 0, d => d.series.reverse(),
    d => d.points[1].order += 1000, d => d.points[0].meta.benchmarks.push(d.points[0].meta.benchmarks[0]),
    d => d.points[0].meta.run.createdAt = '2025-01-01T00:00:00Z', d => d.points = [],
  ]) {
    const {board, history} = performanceFixture('dev');
    mutation(board.runtime);
    const p = await loadView('performance.html', '?track=dev', {board, history});
    assert.match(p.elements.get('#performance-status').textContent, /^Pages /);
    assert.equal(p.external.length, 0);
    assert.equal(p.requests.length, 5);
    assert.ok(p.requests.slice(1).every(url => url.startsWith('newgen/data/')));
    const chart = p.elements.get('#performance-trend-chart');
    assert.match(chart.innerHTML, /Time relative to Go/);
    const select = p.elements.get('#performance-benchmark-select');
    select.value = 'suite-Same%2Fsmall';
    select.listeners.change();
    assert.equal((chart.innerHTML.match(/ M /g) || []).length, 6);
    assert.doesNotMatch(chart.innerHTML, /NaN|Infinity| L /);
  }
});

test('performance chart survives a missing widget and a forced Pages source', async () => {
  for (const search of ['', '?source=pages']) {
    const {board, history} = performanceFixture('main');
    const p = await loadView('performance.html', search, {board, history});
    assert.equal(p.requests.some(url => url.startsWith('https://')), !search);
    assert.equal(p.elements.get('#performance-status').textContent.split(' ')[0], search ? 'Pages' : 'Board');
    assert.match(p.elements.get('#performance-trend-chart').innerHTML, /125.0%/);
  }
});
