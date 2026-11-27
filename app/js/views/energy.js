// Energy, Climate, Health & Education view (#/energy) — 2025 Electricity Mix donut, provincial clean grid ranking,
// ECCC GHG trajectory vs. 2030 Paris target band, and CIHI / OECD social benchmarks.

import { ELECTRICITY_MIX_2025, GHG_TRAJECTORY, SOCIETY_BENCHMARKS } from '../data/society.js';
import { REGIONS } from '../data/regions.js';
import { escapeHtml, renderMacroChart } from '../charts.js';
import { renderDonutMix, renderHorizontalBars } from '../charts-detail.js';
import { downloadCsv } from '../export.js';

export function renderEnergyPage(container) {
  const ghgChart = renderMacroChart({
    labels: GHG_TRAJECTORY.map((g) => g.year),
    yMin: 380,
    yMax: 800,
    unit: 'Mt',
    height: 224,
    targetBand: { low: 420, high: 458, label: '2030 Target: 420–458 Mt (-40% to -45% vs 2005)' },
    series: [{ values: GHG_TRAJECTORY.map((g) => g.mt), color: '#1A3B58', area: true, endLabel: '2024: 685 Mt', peak: { index: 2, text: '2005: 763 Mt' } }],
  });

  const cleanSorted = [...REGIONS].sort((a, b) => b.cleanElec - a.cleanElec);
  const cleanBars = renderHorizontalBars({
    items: cleanSorted.map((r) => ({
      label: `${r.name} (${r.code})`,
      value: r.cleanElec,
      highlight: r.cleanElec >= 95,
    })),
    maxVal: 105,
    width: 480,
    labelWidth: 176,
    barHeight: 16,
    gap: 4,
    colorFn: (d) => (d.value >= 80 ? '#1D7A4F' : d.value >= 40 ? '#B57C18' : '#B83227'),
    valueFormat: (d) => `${d.value}%`,
  });

  container.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Energy, Climate, Health &amp; Education</h1>
        <p>Canada's clean electricity generation mix, national GHG trajectory vs. 2030 Paris targets, health expenditure, and education.</p>
      </div>
      <div class="head-actions">
        <button class="btn" id="export-ghg-csv" type="button">Export GHG CSV</button>
      </div>
    </div>

    <section class="kpi-grid">
      ${SOCIETY_BENCHMARKS.map(
        (b, i) => `<div class="kpi-card" data-accent="${['teal', 'navy', 'green', 'ochre'][i]}">
          <div class="kpi-top"><span class="kpi-label">${escapeHtml(b.label.split('(')[0].trim())}</span></div>
          <div class="kpi-row"><span class="kpi-val">${escapeHtml(b.value)}</span></div>
          <div class="kpi-sub">${escapeHtml(b.detail)}</div>
          <div class="kpi-src">${escapeHtml(b.source)}</div>
        </div>`,
      ).join('')}
    </section>

    <section class="grid-2">
      <article class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">National GHG Emissions Trajectory (1990–2024)</h2>
            <p class="panel-desc">2024 actual: <strong>685 Mt CO₂e</strong> (-10.2% below 2005 base of 763 Mt; excl. LULUCF).</p>
          </div>
          <span class="pill pill-pos">-10.2% vs 2005</span>
        </div>
        <div class="chart-box">${ghgChart}</div>
        <div class="panel-foot">
          <span>Source: Environment and Climate Change Canada (ECCC) National Inventory Report (2026).</span>
        </div>
      </article>

      <article class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Electricity Generation Mix (2025: 625.2 TWh)</h2>
            <p class="panel-desc">~80% non-emitting nationally (hydro 54.9%, nuclear 13.1%, wind/solar 9.0%, plus ~3% biomass).</p>
          </div>
          <span class="pill pill-pos">80.2% Clean</span>
        </div>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:8px">
          <div>${renderDonutMix(ELECTRICITY_MIX_2025, '625.2 TWh')}</div>
          <div style="flex:1;min-width:190px;display:grid;gap:6px;font-size:12px">
            ${ELECTRICITY_MIX_2025.map(
              (e) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                <span class="legend-item"><span class="legend-dot" style="background:${e.color}"></span>${escapeHtml(e.source)}</span>
                <strong class="tabular">${e.twh} TWh (${e.share}%)</strong>
              </div>`,
            ).join('')}
          </div>
        </div>
        <div class="panel-foot">
          <span>Source: Statistics Canada Table 25-10-0015-01 &amp; CER Energy Fact Book (2025).</span>
        </div>
      </article>
    </section>

    <section class="panel">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">Non-Emitting Electricity Share by Province &amp; Territory</h2>
          <p class="panel-desc">Hydro- and wind-rich grids (&gt;95% in QC, MB, PE, BC, NL) contrast with gas/coal/diesel jurisdictions.</p>
        </div>
        <span class="code-chip">CER / ECCC 2024</span>
      </div>
      <div class="chart-box">${cleanBars}</div>
    </section>
  `;

  container.querySelector('#export-ghg-csv')?.addEventListener('click', () => {
    downloadCsv('canada-ghg-emissions-1990-2024.csv', GHG_TRAJECTORY, 'ECCC National Inventory Report (Mt CO2e, excl. LULUCF)');
  });
}
