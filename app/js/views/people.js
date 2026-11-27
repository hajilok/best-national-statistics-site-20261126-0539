// Population, Demographics & Labour Force view (#/people) — Clean mobile-first KPI alignment,
// interactive Population Age Pyramid (Jul 2025 / Jul 2024), demographic components, and sector wages.

import { AGE_COHORTS, DEMOGRAPHIC_COMPONENTS, SECTOR_WAGES } from '../data/society.js';
import { escapeHtml } from '../charts.js';
import { renderHorizontalBars, renderPopulationPyramid } from '../charts-detail.js';
import { downloadCsv } from '../export.js';

export function renderPeoplePage(container) {
  let pyramidYear = '2025';
  let wageYear = '2025';

  function draw() {
    const pyrKey = pyramidYear === '2025' ? 'total2025' : 'total2024';
    const totalLabel = pyramidYear === '2025' ? '41.61M' : '41.16M';
    const peakLabel = pyramidYear === '2025' ? '6.20M' : '6.07M';
    const seniorShare = pyramidYear === '2025' ? '19.5%' : '19.0%';

    const wageBars = renderHorizontalBars({
      items: SECTOR_WAGES.map((s) => ({
        label: s.sector,
        value: wageYear === '2025' ? s.wage2025 : s.wage2024,
        highlight: s.sector === 'All Industries Average',
      })),
      maxVal: 60,
      width: 480,
      labelWidth: 162,
      barHeight: 18,
      gap: 6,
      colorFn: (d) => (d.highlight ? '#B83227' : '#0E6F7A'),
      valueFormat: (d) => `$${d.value.toFixed(2)}/hr`,
    });

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Population &amp; Labour Force</h1>
          <p>Age structure, migration rebalancing, employment &amp; NAICS hourly earnings.</p>
        </div>
        <div class="head-actions">
          <button class="btn" id="export-wages-csv" type="button">Export Wages CSV</button>
          <a class="btn" href="#/regions">By Province</a>
        </div>
      </div>

      <section class="kpi-grid" aria-label="Population and labour indicators">
        <div class="kpi-card" data-accent="navy">
          <div class="kpi-top"><span class="kpi-label">Population</span><span class="pill pill-pos">+0.5% YoY</span></div>
          <div class="kpi-row"><span class="kpi-val">41.80M</span></div>
          <div class="kpi-sub">Jul 1, 2026 postcensal est.</div>
          <div class="kpi-src">StatCan 17-10-0009 · Jul 2026</div>
        </div>
        <div class="kpi-card" data-accent="teal">
          <div class="kpi-top"><span class="kpi-label">Median Age</span><span class="pill pill-neu">Jul 2025</span></div>
          <div class="kpi-row"><span class="kpi-val">40.6 yrs</span></div>
          <div class="kpi-sub">Life exp. 82.2 yrs · TFR 1.26</div>
          <div class="kpi-src">StatCan 17-10-0005 · 2025</div>
        </div>
        <div class="kpi-card" data-accent="ochre">
          <div class="kpi-top"><span class="kpi-label">Unemp. Rate</span><span class="pill pill-warn">64.8% LF</span></div>
          <div class="kpi-row"><span class="kpi-val">6.7%</span></div>
          <div class="kpi-sub">Age 15+ SA · Youth 13.7%</div>
          <div class="kpi-src">StatCan 14-10-0287 · Oct 2026</div>
        </div>
        <div class="kpi-card" data-accent="red">
          <div class="kpi-top"><span class="kpi-label">Hourly Wage</span><span class="pill pill-pos">+3.4% YoY</span></div>
          <div class="kpi-row"><span class="kpi-val">$36.40</span></div>
          <div class="kpi-sub">Median full-time ~$1,320/wk</div>
          <div class="kpi-src">StatCan 14-10-0064 · 2025</div>
        </div>
      </section>

      <section class="grid-2">
        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Canada Population Age Pyramid (${pyramidYear})</h2>
              <p class="panel-desc">Millions of residents by 10-year age cohort and gender.</p>
            </div>
            <div class="seg-group" role="group" aria-label="Pyramid reference year">
              <button class="seg-btn" type="button" data-pyryear="2025" aria-pressed="${pyramidYear === '2025'}">Jul 2025</button>
              <button class="seg-btn" type="button" data-pyryear="2024" aria-pressed="${pyramidYear === '2024'}">Jul 2024</button>
            </div>
          </div>
          <div class="chart-box">${renderPopulationPyramid(AGE_COHORTS, pyrKey)}</div>
          <div class="mini-metrics">
            <div class="mini-box"><small>Total (Jul ${pyramidYear})</small><strong class="tabular">${totalLabel}</strong></div>
            <div class="mini-box"><small>Ages 30–39 Peak</small><strong class="tabular">${peakLabel}</strong></div>
            <div class="mini-box"><small>Share Age 65+</small><strong class="tabular">${seniorShare}</strong></div>
          </div>
          <div class="panel-foot">
            <span>Source: Statistics Canada Table 17-10-0005-01 (July 1 cohorts).</span>
          </div>
        </article>

        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Average Hourly Wages by Sector (${wageYear})</h2>
              <p class="panel-desc">Labour Force Survey employee hourly rates (CAD).</p>
            </div>
            <div class="seg-group" role="group" aria-label="Wage reference year">
              <button class="seg-btn" type="button" data-wageyear="2025" aria-pressed="${wageYear === '2025'}">2025</button>
              <button class="seg-btn" type="button" data-wageyear="2024" aria-pressed="${wageYear === '2024'}">2024</button>
            </div>
          </div>
          <div class="chart-box">${wageBars}</div>
          <div class="panel-foot">
            <span>Source: Statistics Canada Table 14-10-0064-01 (2024–2025 annual avg).</span>
          </div>
        </article>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Components of Demographic Growth (July 1 – June 30)</h2>
            <p class="panel-desc">Net non-permanent residents dropped from +703.2k (2023/24) to +34.3k (2024/25).</p>
          </div>
          <span class="code-chip">StatCan 17-10-0008-01</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Census Year</th>
                <th class="num">Births</th>
                <th class="num">Deaths</th>
                <th class="num">Natural Inc.</th>
                <th class="num">Immigrants</th>
                <th class="num">Net NPRs</th>
                <th class="num">Net Intl. Migration</th>
              </tr>
            </thead>
            <tbody>
              ${DEMOGRAPHIC_COMPONENTS.map(
                (d) => `<tr>
                <td><strong>${escapeHtml(d.period)}</strong></td>
                <td class="num">${d.births.toLocaleString('en-CA')}</td>
                <td class="num">${d.deaths.toLocaleString('en-CA')}</td>
                <td class="num">+${d.natural.toLocaleString('en-CA')}</td>
                <td class="num">${d.immigrants.toLocaleString('en-CA')}</td>
                <td class="num"><span class="pill ${d.netNpr < 100000 ? 'pill-neu' : 'pill-pos'}">+${d.netNpr.toLocaleString('en-CA')}</span></td>
                <td class="num"><strong>+${d.netIntl.toLocaleString('en-CA')}</strong></td>
              </tr>`,
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-pyryear]').forEach((b) =>
      b.addEventListener('click', () => {
        pyramidYear = b.dataset.pyryear;
        draw();
      }),
    );
    container.querySelectorAll('[data-wageyear]').forEach((b) =>
      b.addEventListener('click', () => {
        wageYear = b.dataset.wageyear;
        draw();
      }),
    );
    container.querySelector('#export-wages-csv')?.addEventListener('click', () => {
      downloadCsv('canada-sector-wages-2024-2025.csv', SECTOR_WAGES, 'Statistics Canada Table 14-10-0064-01 (CAD/hr)');
    });
  }

  draw();
}
