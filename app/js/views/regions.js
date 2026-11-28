// Regions page: all thirteen provinces and territories in one sortable
// table, plus a head-to-head comparator. Every row carries the same two
// sourced facts — population (2024) and share of national GDP (2023) —
// so any two regions can be compared on equal footing.

import { PROVINCES, PROVINCE_SOURCES, totalPopulation, populationShare, formatPopulation, COMPARE_METRICS } from '../data/provinces.js';
import { barChart, escapeHtml } from '../charts.js';

function provinceRows(rows, total) {
  return rows.map((p) => {
    const share = populationShare(p, total);
    const barWidth = Math.min(100, (share / 40) * 100);
    return `<tr>
      <td><strong>${escapeHtml(p.name)}</strong> <span class="pill">${escapeHtml(p.code)}</span></td>
      <td>${escapeHtml(p.capital)}</td>
      <td class="num">${p.joined}</td>
      <td class="num">${formatPopulation(p.population)}</td>
      <td class="num">${share.toFixed(1)}%</td>
      <td><span class="bar-track"><span class="bar-fill" style="width:${barWidth.toFixed(1)}%"></span></span><span class="num">${p.gdpShare.toFixed(1)}%</span></td>
      <td>${escapeHtml(p.note)}</td>
    </tr>`;
  }).join('');
}

function bindComparator(root) {
  const a = root.querySelector('#cmp-a');
  const b = root.querySelector('#cmp-b');
  const metric = root.querySelector('#cmp-metric');
  const out = root.querySelector('#cmp-output');
  const verdict = root.querySelector('#cmp-verdict');
  if (!a || !b || !metric || !out) return;

  const options = PROVINCES.map((p) => `<option value="${p.code}">${escapeHtml(p.name)}</option>`).join('');
  a.innerHTML = options;
  b.innerHTML = options;
  a.value = 'ON';
  b.value = 'QC';
  metric.innerHTML = COMPARE_METRICS.map((m) => `<option value="${m.id}">${escapeHtml(m.label)}</option>`).join('');

  function update() {
    const pa = PROVINCES.find((p) => p.code === a.value);
    const pb = PROVINCES.find((p) => p.code === b.value);
    const m = COMPARE_METRICS.find((x) => x.id === metric.value);
    const total = totalPopulation(PROVINCES);
    const valueOf = (p) => (m.id === 'share' ? populationShare(p, total) : p[m.id]);
    const va = valueOf(pa);
    const vb = valueOf(pb);
    const winner = va === vb ? null : va > vb ? pa : pb;
    const ratio = va && vb ? (Math.max(va, vb) / Math.min(va, vb)).toFixed(1) : '1.0';
    out.innerHTML = barChart({
      rows: [
        { label: pa.name, value: va, color: '#2f6b4f' },
        { label: pb.name, value: vb, color: '#d99a2b' },
      ],
      format: m.format,
    });
    verdict.innerHTML = winner
      ? `<strong>${escapeHtml(winner.name)}</strong> leads on ${escapeHtml(m.label.toLowerCase())} — ${escapeHtml(m.format(Math.max(va, vb)))} against ${escapeHtml(m.format(Math.min(va, vb)))}, about ${ratio}&times; as much.`
      : 'The two regions are equal on this measure.';
    verdict.innerHTML += ` <span class="src">Population: Statistics Canada, 2024. GDP share: Statistics Canada, 2023.</span>`;
  }
  a.addEventListener('change', update);
  b.addEventListener('change', update);
  metric.addEventListener('change', update);
  update();
}

export function renderRegionsPage(root) {
  const total = totalPopulation(PROVINCES);
  const topByPop = [...PROVINCES].sort((x, y) => y.population - x.population).slice(0, 6);
  const popBars = barChart({
    rows: topByPop.map((p) => ({ label: p.name, value: p.population, color: p.code === 'ON' ? '#2f6b4f' : '#4c9a6d' })),
    format: formatPopulation,
  });

  root.innerHTML = `
    <p class="page-kicker">Regions &middot; provinces &amp; territories</p>
    <h1 class="page-title">Thirteen regions, one country</h1>
    <p class="page-lede">Ontario alone holds <strong>16.0 million</strong> people — more than Quebec
    and British Columbia combined (14.6 million). The three territories together hold about
    <strong>132,000</strong> people across 40% of Canada&rsquo;s land.</p>
    <hr class="rule">

    <section class="panel">
      <h2>Compare two regions</h2>
      <p>Pick any two provinces or territories and a measure. The bars scale to the larger value, so the gap is honest.</p>
      <div class="controls">
        <div class="control"><label for="cmp-a">First region</label><select id="cmp-a"></select></div>
        <div class="control"><label for="cmp-b">Second region</label><select id="cmp-b"></select></div>
        <div class="control"><label for="cmp-metric">Measure</label><select id="cmp-metric"></select></div>
      </div>
      <div class="figure" id="cmp-output"></div>
      <p class="result-line" id="cmp-verdict"></p>
    </section>

    <section class="panel">
      <h2>Population by region, 2024</h2>
      <div class="figure">${popBars}</div>
      <p class="fig-cap">The six largest regions. Ontario (15.9m) is nearly twice Quebec (8.9m); the Atlantic provinces and the territories are small enough to need the full table below.</p>
      <p class="src"><b>Source:</b> Statistics Canada, Demographic Estimates, 1 July 2024</p>
    </section>

    <section class="panel">
      <h2>Every province and territory</h2>
      <table class="data">
        <thead><tr><th>Region</th><th>Capital</th><th class="num">Joined</th><th class="num">Population</th><th class="num">Share of Canada</th><th>Share of GDP</th><th>Note</th></tr></thead>
        <tbody>${provinceRows(PROVINCES, total)}</tbody>
        <tfoot><tr class="total"><td>Canada</td><td>&mdash;</td><td class="num">&mdash;</td><td class="num">${formatPopulation(total)}</td><td class="num">100.0%</td><td class="num">100.0%</td><td>10 provinces, 3 territories</td></tr></tfoot>
      </table>
      <p class="src"><b>Source:</b> ${escapeHtml(PROVINCE_SOURCES)}</p>
      <div class="callout"><strong>How to read the GDP column:</strong> the bar shows each region&rsquo;s share of national GDP (2023). Alberta&rsquo;s bar outruns its population share — energy output per person is far above the national average — while Atlantic Canada&rsquo;s bars run the other way.</div>
    </section>`;
  bindComparator(root);
}
