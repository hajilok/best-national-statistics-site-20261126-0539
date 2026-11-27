// Provinces, Territories & Housing Atlas view (#/regions) — 8-metric 13-jurisdiction choropleth map,
// Top 6 CMA housing benchmarks, dual-bar side-by-side comparator with affordability ratios, and sortable matrix.

import { CANADA_BENCHMARK, REGIONS, REGION_METRICS, TOP_CMAS_HOUSING } from '../data/regions.js';
import { computeAffordability } from '../calculators.js';
import { escapeHtml, renderTileMap } from '../charts.js';
import { renderHorizontalBars } from '../charts-detail.js';
import { downloadCsv } from '../export.js';

export function renderRegionsPage(container) {
  let metricKey = 'gdpPerCap2024';
  let provA = 'ON';
  let provB = 'AB';
  let clickSlot = 'A';
  let sortKey = 'pop2025';
  let sortDir = -1;

  function draw() {
    const metric = REGION_METRICS.find((m) => m.key === metricKey) || REGION_METRICS[0];
    const regA = REGIONS.find((r) => r.code === provA) || REGIONS[4];
    const regB = REGIONS.find((r) => r.code === provB) || REGIONS[1];
    const affA = computeAffordability(regA);
    const affB = computeAffordability(regB);
    const affCA = computeAffordability(CANADA_BENCHMARK);

    const byMetric = [...REGIONS].sort((a, b) => b[metric.key] - a[metric.key]);
    const highest = byMetric[0];
    const lowest = byMetric[byMetric.length - 1];

    const sorted = [...REGIONS].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      return typeof av === 'string' ? av.localeCompare(bv) * sortDir : (av - bv) * sortDir;
    });

    const opts = (sel) =>
      REGIONS.map((r) => `<option value="${r.code}"${r.code === sel ? ' selected' : ''}>${escapeHtml(r.name)} (${r.code})</option>`).join('');

    const cmaBars = renderHorizontalBars({
      items: TOP_CMAS_HOUSING.map((c) => ({
        label: `${c.cma.replace(' (GTA)', '')} ($${c.rent2025.toLocaleString('en-CA')}/mo)`,
        value: c.hpi2025 / 1000,
        highlight: c.hpi2025 >= 900000,
      })),
      maxVal: 1220,
      width: 492,
      labelWidth: 168,
      barHeight: 16,
      gap: 4,
      colorFn: (d) => (d.value >= 900 ? '#B83227' : '#0E6F7A'),
      valueFormat: (d) => `$${Math.round(d.value)}k`,
    });

    const compareSpecs = [
      { label: 'GDP / Capita (2024)', a: regA.gdpPerCap2024, b: regB.gdpPerCap2024, ca: '$75,300', max: 130000, fmt: (v) => `$${v.toLocaleString('en-CA')}` },
      { label: 'Median After-Tax Income', a: regA.medianIncome2023, b: regB.medianIncome2023, ca: '$74,200', max: 105000, fmt: (v) => `$${v.toLocaleString('en-CA')}` },
      { label: '2-BR Avg. Rent (CMHC Oct 25)', a: regA.rent2br2025, b: regB.rent2br2025, ca: '$1,550/mo', max: 3100, fmt: (v) => `$${v.toLocaleString('en-CA')}/mo` },
      { label: 'Avg. Home Price (2025)', a: regA.homePrice, b: regB.homePrice, ca: '$682k', max: 1000000, fmt: (v) => `$${Math.round(v / 1000)}k` },
      { label: 'Home Price / Income Ratio', a: affA.priceToIncome, b: affB.priceToIncome, ca: `${affCA.priceToIncome.toFixed(1)}x`, max: 14, fmt: (v) => `${v.toFixed(1)}x` },
      { label: 'Annual Rent / Income Share', a: affA.rentToIncomePct, b: affB.rentToIncomePct, ca: `${affCA.rentToIncomePct.toFixed(1)}%`, max: 42, fmt: (v) => `${v.toFixed(1)}%` },
      { label: 'Unemployment Rate (2025)', a: regA.unemp2025, b: regB.unemp2025, ca: '6.8%', max: 11, fmt: (v) => `${v.toFixed(1)}%` },
      { label: 'Non-Emitting Grid Share', a: regA.cleanElec, b: regB.cleanElec, ca: '80%', max: 100, fmt: (v) => `${v}%` },
      { label: 'Life Expectancy (2021–23)', a: regA.lifeExp, b: regB.lifeExp, ca: '81.5 yrs', max: 85, fmt: (v) => `${v.toFixed(1)} yrs` },
    ];

    const arrow = (k) => (sortKey === k ? (sortDir === -1 ? ' ↓' : ' ↑') : '');

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Provinces, Territories &amp; Housing Atlas</h1>
          <p>Sub-national benchmarks across all 13 jurisdictions plus Canada's top 6 metropolitan housing markets.</p>
        </div>
        <div class="head-actions">
          <button class="btn btn-primary" id="export-regions-csv" type="button">Export 13 Jurisdictions CSV</button>
        </div>
      </div>

      <div class="metric-tabs" role="group" aria-label="Select choropleth metric">
        ${REGION_METRICS.map(
          (m) => `<button class="metric-tab" type="button" data-metric="${m.key}" aria-pressed="${metricKey === m.key}">${escapeHtml(m.label)}</button>`,
        ).join('')}
      </div>

      <section class="grid-atlas">
        <div style="display:flex;flex-direction:column;gap:9px">
          <article class="panel">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">Choropleth Tile Map &mdash; ${escapeHtml(metric.label)}</h2>
                <p class="panel-desc">Click a tile to load Slot ${clickSlot} (comparing <strong>${regA.code}</strong> vs <strong>${regB.code}</strong>).</p>
              </div>
              <div class="seg-group" role="group" aria-label="Tile click slot">
                <button class="seg-btn" type="button" data-slot="A" aria-pressed="${clickSlot === 'A'}">Click &rarr; A</button>
                <button class="seg-btn" type="button" data-slot="B" aria-pressed="${clickSlot === 'B'}">Click &rarr; B</button>
              </div>
            </div>
            <div class="chart-box">${renderTileMap(REGIONS, metric, [provA, provB])}</div>
            <div class="mini-metrics">
              <div class="mini-box"><small>Canada Average</small><strong class="tabular">${escapeHtml(metric.full(CANADA_BENCHMARK[metric.key]))}</strong></div>
              <div class="mini-box"><small>Highest (${highest.code})</small><strong class="tabular" style="color:var(--teal)">${escapeHtml(metric.full(highest[metric.key]))}</strong></div>
              <div class="mini-box"><small>Lowest (${lowest.code})</small><strong class="tabular" style="color:var(--green)">${escapeHtml(metric.full(lowest[metric.key]))}</strong></div>
            </div>
            <div class="panel-foot">
              <span>${escapeHtml(metric.source)}</span>
              <span>All 13 provinces &amp; territories</span>
            </div>
          </article>

          <article class="panel">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">Top 6 CMA Home Prices &amp; Oct 2025 Rents</h2>
                <p class="panel-desc">CREA/Board benchmark home price (bars) &amp; CMHC 2-BR rent (labels).</p>
              </div>
              <span class="code-chip">CREA · CMHC Oct 2025</span>
            </div>
            <div class="chart-box">${cmaBars}</div>
            <div class="panel-foot">
              <span>Sources: CREA/Local Boards (2025) &amp; CMHC Rental Market Report (Oct 2025).</span>
            </div>
          </article>
        </div>

        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Side-by-Side Comparator</h2>
              <p class="panel-desc">Direct provincial comparison (Teal = A · Spruce = B) with housing affordability.</p>
            </div>
          </div>
          <div class="compare-head">
            <div class="field"><label class="sr-only" for="sel-a">Jurisdiction A</label><select id="sel-a">${opts(provA)}</select></div>
            <button class="btn btn-sm" id="swap-provs" type="button" aria-label="Swap jurisdictions">&harr;</button>
            <div class="field"><label class="sr-only" for="sel-b">Jurisdiction B</label><select id="sel-b">${opts(provB)}</select></div>
          </div>
          <div class="compare-bars">
            ${compareSpecs
              .map(
                (s) => `<div class="cbar-item">
                <div class="cbar-meta">
                  <span style="color:var(--ink-2);font-weight:600">${escapeHtml(s.label)}</span>
                  <span class="tabular" style="color:var(--muted)">CA: ${escapeHtml(s.ca)}</span>
                </div>
                <div class="cbar-vals tabular">
                  <span style="color:var(--teal)">${regA.code}: ${escapeHtml(s.fmt(s.a))}</span>
                  <span style="color:var(--green)">${regB.code}: ${escapeHtml(s.fmt(s.b))}</span>
                </div>
                <div class="cbar-tracks">
                  <div class="cbar-track"><div class="cbar-fill" style="width:${Math.min(100, (s.a / s.max) * 100).toFixed(0)}%;background:var(--teal)"></div></div>
                  <div class="cbar-track"><div class="cbar-fill" style="width:${Math.min(100, (s.b / s.max) * 100).toFixed(0)}%;background:var(--green)"></div></div>
                </div>
              </div>`,
              )
              .join('')}
          </div>
          <div class="panel-foot">
            <span>Grid: ${regA.code} ${escapeHtml(regA.elecSource)} · ${regB.code} ${escapeHtml(regB.elecSource)}</span>
          </div>
        </article>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">All 13 Provinces &amp; Territories &mdash; Sortable Matrix</h2>
            <p class="panel-desc">Click any column header to sort; Canada national benchmark pinned at top.</p>
          </div>
          <span class="code-chip">StatCan · CMHC · CREA · CER</span>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th class="sortable" data-sort="name">Jurisdiction${arrow('name')}</th>
                <th class="num sortable" data-sort="pop2025">Pop (2025)${arrow('pop2025')}</th>
                <th class="num sortable" data-sort="gdpPerCap2024">GDP / Cap${arrow('gdpPerCap2024')}</th>
                <th class="num sortable" data-sort="medianIncome2023">Med. Income${arrow('medianIncome2023')}</th>
                <th class="num sortable" data-sort="rent2br2025">2-BR Rent${arrow('rent2br2025')}</th>
                <th class="num sortable" data-sort="homePrice">Home Price${arrow('homePrice')}</th>
                <th class="num sortable" data-sort="unemp2025">Unemp.${arrow('unemp2025')}</th>
                <th class="num sortable" data-sort="cleanElec">Clean Grid${arrow('cleanElec')}</th>
                <th class="num sortable" data-sort="lifeExp">Life Exp.${arrow('lifeExp')}</th>
              </tr>
            </thead>
            <tbody>
              <tr class="row-pinned">
                <td>Canada <span class="code-chip">CA</span></td>
                <td class="num">41.61M</td>
                <td class="num">$75,300</td>
                <td class="num">$74,200</td>
                <td class="num">$1,550</td>
                <td class="num">$682k</td>
                <td class="num">6.8%</td>
                <td class="num">80%</td>
                <td class="num">81.5</td>
              </tr>
              ${sorted
                .map(
                  (r) => `<tr data-pick="${r.code}" style="cursor:pointer">
                  <td><strong>${escapeHtml(r.name)}</strong> <span class="code-chip">${r.code}</span></td>
                  <td class="num">${r.pop2025 >= 1e6 ? `${(r.pop2025 / 1e6).toFixed(2)}M` : `${Math.round(r.pop2025 / 1e3)}k`}</td>
                  <td class="num">$${r.gdpPerCap2024.toLocaleString('en-CA')}</td>
                  <td class="num">$${r.medianIncome2023.toLocaleString('en-CA')}</td>
                  <td class="num">$${r.rent2br2025.toLocaleString('en-CA')}</td>
                  <td class="num">$${Math.round(r.homePrice / 1000)}k</td>
                  <td class="num">${r.unemp2025.toFixed(1)}%</td>
                  <td class="num">${r.cleanElec}%</td>
                  <td class="num">${r.lifeExp.toFixed(1)}</td>
                </tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-metric]').forEach((b) =>
      b.addEventListener('click', () => {
        metricKey = b.dataset.metric;
        draw();
      }),
    );
    container.querySelectorAll('[data-slot]').forEach((b) =>
      b.addEventListener('click', () => {
        clickSlot = b.dataset.slot;
        draw();
      }),
    );
    container.querySelectorAll('[data-region]').forEach((tile) => {
      const pick = () => {
        if (clickSlot === 'A') provA = tile.dataset.region;
        else provB = tile.dataset.region;
        draw();
      };
      tile.addEventListener('click', pick);
      tile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick();
        }
      });
    });
    container.querySelectorAll('[data-pick]').forEach((row) =>
      row.addEventListener('click', () => {
        provA = row.dataset.pick;
        draw();
      }),
    );
    container.querySelector('#sel-a')?.addEventListener('change', (e) => {
      provA = e.target.value;
      draw();
    });
    container.querySelector('#sel-b')?.addEventListener('change', (e) => {
      provB = e.target.value;
      draw();
    });
    container.querySelector('#swap-provs')?.addEventListener('click', () => {
      [provA, provB] = [provB, provA];
      draw();
    });
    container.querySelectorAll('[data-sort]').forEach((th) =>
      th.addEventListener('click', () => {
        const k = th.dataset.sort;
        if (sortKey === k) sortDir = -sortDir;
        else {
          sortKey = k;
          sortDir = -1;
        }
        draw();
      }),
    );
    container.querySelector('#export-regions-csv')?.addEventListener('click', () => {
      downloadCsv('canada-13-jurisdictions-2025.csv', REGIONS, 'StatCan 17-10-0009/36-10-0222/14-10-0327/11-10-0190; CMHC Oct 2025; CER');
    });
  }

  draw();
}
