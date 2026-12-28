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

async function loadView(file, search, {missing = false, history} = {}) {
  const html = readSite(file);
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(match => match[1]);
  assert.equal(scripts[0], 'track.js');
  const elements = new Map(), requests = [], switches = [];
  function element(href) {
    return {
      href, value: '200', style: {}, classList: { add() {}, remove() {}, toggle() {} },
      getAttribute(key) { return this[key]; }, setAttribute(key, value) { this[key] = value; },
      removeAttribute(key) { delete this[key]; }, addEventListener() {},
      append(link) { switches.push(link); },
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
    title: file, body: { dataset }, createElement: () => element(), querySelectorAll: () => [raw],
    querySelector(selector) {
      if (selector === '.site-nav') return nav;
      if (!elements.has(selector)) elements.set(selector, element());
      return elements.get(selector);
    },
  };
  const values = {Go: 1000000, TinyGo: 500000, LLGoNoLTO: 200, LLGoFullLTO: 400};
  const result = {benchmarks: [{name: 'sample', id: 'sample', target: {goos: dataset.wasmTarget}, values}]};
  const documents = history || {abc: result};
  const runs = Object.keys(documents).map(key => ({...documents[key].run, key, path: 'runs/' + key + '/results.json'}));
  const context = vm.createContext({
    document, location: {search, hash: ''}, URLSearchParams,
    async fetch(url) {
      requests.push(url);
      if (missing) return {status: 404, ok: false};
      if (url.includes('trends.json?')) {
        return {ok: true, json: async () => ({runs: runs.map(({key}) => ({key, benchmarks: documents[key].benchmarks}))})};
      }
      const run = runs.find(meta => url.includes(meta.path));
      return {ok: true, json: async () => run ? documents[run.key] : {runs}};
    },
  });
  const evaluate = code => vm.runInContext(code, context);
  for (const script of scripts) await evaluate(readSite(script));
  return {elements, requests, switches, links, raw, dataset, evaluate};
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
      const p = await loadView(file, search, {history});
      assert.equal(p.evaluate('state.activeBenchmark'), 'all');
      assert.match(p.elements.get('#benchmark-select').innerHTML, /^<option value="all" selected>All<\/option>/);
      const chart = p.elements.get('#trend-chart');
      assert.match(p.elements.get('#status').textContent, /^Updated/);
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

test('all views keep navigation, raw files, run requests and trends on the selected track', async () => {
  for (const file of views) {
    for (const query of ['', '?track=dev']) {
      const p = await loadView(file, query);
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
    const p = await loadView('index.html', '?track=' + track);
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
    const p = await loadView(file, '?track=dev');
    p.evaluate(state + '.index.runs[0].ref = "main"');
    for (const [query, count] of [['dev', 1], ['main', 0]]) {
      p.evaluate(state + '.query = "' + query + '"');
      assert.equal(p.evaluate(filter + '().length'), count);
    }
  }
});

test('missing dev indexes show a pending view without reading main data', async () => {
  for (const file of views) {
    const p = await loadView(file, '?track=dev', {missing: true});
    assert.deepEqual(p.requests, [p.raw.href]);
    assert.equal(p.dataset.pending, 'true');
  }
  const unknown = await loadView('index.html', '?track=unrecognized');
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
  const wasi = await loadView('index.html', '?track=dev', {history});
  const js = await loadView('js-wasm.html', '?track=dev', {history});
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
  const awaiting = await loadView('index.html', '?track=dev', {history: {latest: history.latest}});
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
