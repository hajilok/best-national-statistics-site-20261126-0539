// Overview cover page (#/) — 4+4 KPI hierarchy, interactive Macro Trajectory chart,
// live 13-province Canada tile map with readout, and verified 2026 release strip.

import { FLAGSHIP_KPIS, MACRO_SERIES, PROVINCE_SUMMARY, RECENT_RELEASES, SECONDARY_KPIS } from '../data/overview.js';
import { escapeHtml, renderMacroChart, renderSparkline, renderTileMap } from '../charts.js';

const SPARK_COLORS = { teal: '#0E6F7A', red: '#B83227', ochre: '#B57C18', navy: '#1A3B58' };
const fmtNum = (n) => n.toLocaleString('en-CA');

const MACRO_TABS = {
  cpi_boc: {
    label: 'CPI vs BoC', desc: 'Annual CPI YoY (%) vs. BoC rate (2026* = Oct)', source: 'StatCan 18-10-0004 · BoC-V39079 (2019–2026*)',
    legend: [['CPI YoY', '#B83227'], ['BoC Rate', '#0E6F7A']], yMin: 0, yMax: 8,
    stats: [['Oct 2026 CPI', '+3.1% YoY'], ['Policy Rate', '2.50% (+25 bps)'], ['Real Policy Rate', '-0.60 pp']],
    series: [
      { values: MACRO_SERIES.cpi, color: '#B83227', area: true, endLabel: 'CPI +3.1%', dy: -3, peak: { index: 3, text: 'Peak 6.8%' } },
      { values: MACRO_SERIES.bocRate, color: '#0E6F7A', dashed: true, endLabel: 'BoC 2.50%', dy: 9, peak: { index: 4, text: '5.00%' } },
    ],
  },
  gdp: {
    label: 'Real GDP', desc: 'Annual chained real GDP growth (2026* = Q2 SAAR)', source: 'StatCan 36-10-0104 & 36-10-0222',
    legend: [['Real GDP Growth (%)', '#0E6F7A']], yMin: -6, yMax: 6, zeroLine: true,
    stats: [['Q2 2026 Pace', '+3.3% SAAR'], ['2025 Nominal', '$3.25T CAD'], ['Real GDP/Cap', '$60,944 (Q2 26)']],
    series: [{ values: MACRO_SERIES.realGdp, color: '#0E6F7A', area: true, endLabel: '+3.3% SAAR', peak: { index: 2, text: '+5.3%' } }],
  },
  unemp: {
    label: 'Unemp.', desc: 'LFS unemployment rate, age 15+ (2026* = Oct)', source: 'StatCan 14-10-0327 & 14-10-0287',
    legend: [['Unemployment Rate (%)', '#B57C18']], yMin: 4, yMax: 11,
    stats: [['Oct 2026 Rate', '6.7% SA'], ['Youth (15–24)', '13.7%'], ['Avg Hourly Wage', '$36.40 (2025)']],
    series: [{ values: MACRO_SERIES.unemp, color: '#B57C18', area: true, endLabel: 'Oct 6.7%', peak: { index: 1, text: '9.6%' } }],
  },
};

const MAP_METRICS = {
  gdpPerCap: { key: 'gdpPerCap', label: 'GDP/cap', palette: 'teal', ca: 75300, source: 'StatCan 36-10-0222 (2024)', format: (v) => `$${Math.round(v / 1000)}k`, full: (v) => `$${fmtNum(v)}`, delta: (v) => `${v >= 75300 ? '+' : '-'}$${fmtNum(Math.abs(v - 75300))} vs CA` },
  rent: { key: 'rent', label: '2-BR Rent', palette: 'red', ca: 1550, source: 'CMHC RMR (Oct 2025)', format: (v) => `$${v}`, full: (v) => `$${fmtNum(v)}/mo`, delta: (v) => `${v >= 1550 ? '+' : '-'}$${Math.abs(v - 1550)} vs CA` },
  unemp: { key: 'unemp', label: 'Unemp.', palette: 'ochre', ca: 6.8, source: 'StatCan 14-10-0327 (2025)', format: (v) => `${v.toFixed(1)}%`, full: (v) => `${v.toFixed(1)}%`, delta: (v) => `${v >= 6.8 ? '+' : ''}${(v - 6.8).toFixed(1)} pp vs CA` },
  clean: { key: 'clean', label: 'Clean Grid', palette: 'green', ca: 80, source: 'CER / ECCC (2024)', format: (v) => `${v}%`, full: (v) => `${v}%`, delta: (v) => `${v >= 80 ? '+' : ''}${v - 80} pp vs CA` },
};

const renderSegGroup = (mapObj, attr, current) =>
  Object.entries(mapObj).map(([k, v]) => `<button class="seg-btn" type="button" data-${attr}="${k}" aria-pressed="${current === k}">${escapeHtml(v.label)}</button>`).join('');

export function renderOverviewPage(container) {
  let activeMacro = 'cpi_boc', activeMap = 'gdpPerCap', selectedCode = 'ON';

  function draw() {
    const macro = MACRO_TABS[activeMacro], mapMeta = MAP_METRICS[activeMap];
    const prov = PROVINCE_SUMMARY.find((p) => p.code === selectedCode) || PROVINCE_SUMMARY[9];
    const provStats = [
      ['GDP / Cap', `$${fmtNum(prov.gdpPerCap)}`],
      ['2-BR Rent', `$${fmtNum(prov.rent)}/mo`],
      ['Unemp.', `${prov.unemp.toFixed(1)}%`],
      ['Clean Grid', `${prov.clean}%`],
    ];

    container.innerHTML = `<div class="page-head">
      <div><h1>Canada National Statistical Overview</h1><p>Federal macroeconomic, price, demographic, and provincial indicators · Edition Nov 2026</p></div>
      <div class="head-actions"><a class="btn btn-primary" href="#/economy">Inflation Calculator</a><a class="btn" href="#/regions">13-Province Atlas</a><a class="btn" href="#/catalog">Data Catalog &rarr;</a></div>
    </div>
    <section class="kpi-grid">${FLAGSHIP_KPIS.map((k) => `<a class="kpi-card" href="${k.route}" data-accent="${k.accent}">
      <div class="kpi-top"><span class="kpi-label">${escapeHtml(k.label)}</span><span class="pill pill-${k.tone}">${escapeHtml(k.delta)}</span></div>
      <div class="kpi-row"><span class="kpi-val">${escapeHtml(k.value)}</span>${renderSparkline(k.spark, SPARK_COLORS[k.accent])}</div>
      <div class="kpi-sub">${escapeHtml(k.sub)}</div><div class="kpi-src">${escapeHtml(k.source)}</div>
    </a>`).join('')}</section>
    <section class="sec-strip">${SECONDARY_KPIS.map((s) => `<a class="sec-card" href="${s.route}">
      <div class="sec-top"><span class="sec-label">${escapeHtml(s.label)}</span><span class="sec-val">${escapeHtml(s.value)}</span></div>
      <div class="sec-meta">${escapeHtml(s.meta)}</div>
    </a>`).join('')}</section>
    <section class="grid-cover">
      <article class="panel">
        <div class="panel-head-row"><h2 class="panel-title">Macro Trajectory (2019–2026)</h2><div class="seg-group">${renderSegGroup(MACRO_TABS, 'macro', activeMacro)}</div></div>
        <p class="panel-desc">${escapeHtml(macro.desc)}</p>
        <div class="chart-legend">${macro.legend.map(([l, c]) => `<span class="legend-item"><span class="legend-dot" style="background:${c}"></span>${escapeHtml(l)}</span>`).join('')}</div>
        <div class="chart-box">${renderMacroChart({ labels: MACRO_SERIES.years, yMin: macro.yMin, yMax: macro.yMax, zeroLine: !!macro.zeroLine, series: macro.series })}</div>
        <div class="mini-metrics">${macro.stats.map(([l, v]) => `<div class="mini-box"><small>${escapeHtml(l)}</small><strong class="tabular">${escapeHtml(v)}</strong></div>`).join('')}</div>
        <div class="panel-foot"><span>${escapeHtml(macro.source)}</span><a href="#/economy">Calculators &rarr;</a></div>
      </article>
      <article class="panel">
        <div class="panel-head-row"><h2 class="panel-title">Provincial Map</h2><div class="seg-group">${renderSegGroup(MAP_METRICS, 'map', activeMap)}</div></div>
        <p class="panel-desc">All 13 provinces &amp; territories · click any tile to inspect vs. Canada.</p>
        <div class="chart-box">${renderTileMap(PROVINCE_SUMMARY, mapMeta, [selectedCode])}</div>
        <div class="prov-readout">
          <div class="prov-readout-head">
            <span><strong>${escapeHtml(prov.name)} (${prov.code})</strong> · ${escapeHtml(mapMeta.label)}: <strong style="color:var(--teal)">${escapeHtml(mapMeta.full(prov[mapMeta.key]))}</strong></span>
            <span class="pill pill-neu">${escapeHtml(mapMeta.delta(prov[mapMeta.key]))}</span>
          </div>
          <div class="prov-stats">${provStats.map(([l, v]) => `<div class="prov-stat"><small>${l}</small><strong class="tabular">${v}</strong></div>`).join('')}</div>
        </div>
        <div class="panel-foot"><span>${escapeHtml(mapMeta.source)} · CA: ${escapeHtml(mapMeta.full(mapMeta.ca))}</span><a href="#/regions">Full Atlas &rarr;</a></div>
      </article>
    </section>
    <section class="release-row">${RECENT_RELEASES.map((r) => `<a class="release-card${r.badge === 'Upcoming' ? ' upcoming' : ''}" href="${r.route}">
      <div class="release-head"><span>${escapeHtml(r.date)}</span><span class="pill pill-${r.tone}">${escapeHtml(r.badge)}</span></div>
      <div class="release-title">${escapeHtml(r.title)}</div><div class="release-meta">${escapeHtml(r.meta)}</div>
    </a>`).join('')}</section>`;

    container.querySelectorAll('[data-macro]').forEach((b) => b.addEventListener('click', () => { activeMacro = b.dataset.macro; draw(); }));
    container.querySelectorAll('[data-map]').forEach((b) => b.addEventListener('click', () => { activeMap = b.dataset.map; draw(); }));
    container.querySelectorAll('[data-region]').forEach((tile) => {
      const pick = () => { selectedCode = tile.dataset.region; draw(); };
      tile.addEventListener('click', pick);
      tile.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
  }

  draw();
}
