// Economy, Prices & Monetary Policy view (#/economy) — Dual interactive inflation calculators,
// NAICS industry GDP (2025/2024), Bank of Canada stepped policy rate, quarterly GDP & 2025 trade.

import {
  BOC_RATE_TIMELINE,
  CPI_BASKET_COMPONENTS,
  CPI_INDEX_ANNUAL,
  GDP_BY_INDUSTRY,
  MERCHANDISE_TRADE_2025,
  QUARTERLY_GDP,
} from '../data/macro.js';
import { computeHouseholdInflation, computePurchasingPower } from '../calculators.js';
import { escapeHtml, renderMacroChart } from '../charts.js';
import { renderHorizontalBars, renderSteppedRateChart } from '../charts-detail.js';
import { downloadCsv } from '../export.js';

const PRESETS = {
  official: { label: 'Official', weights: { shelter: 28.3, transport: 18.5, food: 16.9, household: 12.8, recreation: 9.8, health: 5.4, clothing: 4.5, alcohol: 3.7 } },
  renter: { label: 'Urban Renter', weights: { shelter: 42, transport: 12, food: 19, household: 9, recreation: 8, health: 4, clothing: 4, alcohol: 2 } },
  commuter: { label: 'Commuter', weights: { shelter: 24, transport: 32, food: 16, household: 10, recreation: 7, health: 4, clothing: 4, alcohol: 3 } },
  retiree: { label: 'Retiree', weights: { shelter: 29, transport: 11, food: 21, household: 13, recreation: 9, health: 12, clothing: 3, alcohol: 2 } },
};

const SHORT_NAMES = {
  shelter: 'Shelter',
  transport: 'Transportation',
  food: 'Food',
  household: 'Household ops',
  recreation: 'Recreation & ed.',
  health: 'Health & care',
  clothing: 'Clothing & wear',
  alcohol: 'Alcohol & tobacco',
};

export function renderEconomyPage(container) {
  let amount = 1000;
  let startYear = 2015;
  let endYear = 2025;
  let industryYear = '2025';
  let activePreset = 'official';
  let customWeights = { ...PRESETS.official.weights };

  function draw() {
    const power = computePurchasingPower(amount, startYear, endYear, CPI_INDEX_ANNUAL);
    const household = computeHouseholdInflation(CPI_BASKET_COMPONENTS, customWeights);
    const lossPct = power ? (1 - power.startIndex / power.endIndex) * 100 : 0;

    const yearOptions = CPI_INDEX_ANNUAL.map((r) => `<option value="${r.year}">${r.year} (${r.index.toFixed(1)})</option>`).join('');

    const cpiCurve = renderMacroChart({
      labels: CPI_INDEX_ANNUAL.filter((_, i) => i % 2 === 0 || i === CPI_INDEX_ANNUAL.length - 1).map((r) => String(r.year)),
      yMin: 70,
      yMax: 170,
      unit: '',
      height: 114,
      series: [{ values: CPI_INDEX_ANNUAL.filter((_, i) => i % 2 === 0 || i === CPI_INDEX_ANNUAL.length - 1).map((r) => r.index), color: '#0E6F7A', area: true, endLabel: '2025: 164.2' }],
    });

    const totalAllInd = industryYear === '2025' ? 2332.88 : 2294.94;
    const top8Industries = GDP_BY_INDUSTRY.slice(0, 8);
    const industryBars = renderHorizontalBars({
      items: top8Industries.map((g) => {
        const val = industryYear === '2025' ? g.gdp2025 : g.gdp2024;
        return {
          label: g.name.replace(', rental & leasing', ' & leasing').replace(' & social assistance', ' & social').replace(', scientific & tech', ' & tech'),
          value: val,
          share: industryYear === '2025' ? g.share2025 : (val / totalAllInd) * 100,
          highlight: g.code === '53' || g.code === '31-33',
        };
      }),
      maxVal: 330,
      width: 480,
      labelWidth: 148,
      barHeight: 16,
      gap: 4,
      colorFn: (_, i) => (i === 0 ? '#0E6F7A' : i === 1 ? '#B83227' : '#1A3B58'),
      valueFormat: (d) => `$${Math.round(d.value)}B (${d.share.toFixed(1)}%)`,
    });

    const totalWeight = Object.values(customWeights).reduce((acc, v) => acc + Number(v), 0) || 1;

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Economy, Prices &amp; Monetary Policy</h1>
          <p>Interactive inflation calculators, chained-dollar NAICS GDP, Bank of Canada policy rate, and 2025 merchandise trade.</p>
        </div>
        <div class="head-actions">
          <span class="pill pill-pos">GDP +3.3% SAAR</span>
          <span class="pill pill-neg">CPI +3.1%</span>
          <span class="pill pill-neu">BoC 2.50%</span>
          <button class="btn" id="export-industry-csv" type="button">Export GDP CSV</button>
        </div>
      </div>

      <section class="grid-2">
        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Canadian Dollar Purchasing Power Calculator</h2>
              <p class="panel-desc">Adjust CAD across 1990–2025 using official All-Items annual CPI (2002 = 100).</p>
            </div>
            <span class="code-chip">StatCan 18-10-0005-01</span>
          </div>
          <div class="calc-inputs">
            <div class="field"><label for="calc-amount">Amount (CAD)</label><input id="calc-amount" type="number" min="1" max="10000000" step="50" value="${amount}"></div>
            <div class="field"><label for="calc-start">From Year</label><select id="calc-start">${yearOptions}</select></div>
            <div class="field"><label for="calc-end">To Year</label><select id="calc-end">${yearOptions}</select></div>
          </div>
          <div class="calc-banner" id="power-banner">
            ${
              power
                ? `<div class="calc-big">$${power.amount.toLocaleString('en-CA')} (${power.startYear}) &rarr; <span style="color:var(--teal)">$${power.adjusted.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> (${power.endYear})</div>
                  <div class="calc-note">Cumulative: <strong style="color:var(--red)">${power.cumulativePct >= 0 ? '+' : ''}${power.cumulativePct.toFixed(1)}%</strong> · Annualized: <strong>${power.annualizedPct.toFixed(2)}%/yr</strong> · Dollar purchasing power: <strong>${lossPct >= 0 ? '-' : '+'}${Math.abs(lossPct).toFixed(1)}%</strong></div>`
                : ''
            }
          </div>
          <div class="chart-box">${cpiCurve}</div>
          <div class="panel-foot">
            <span>Base 2002 = 100 · Annual average CPI</span>
            <span>2025 Index: 164.2 (+2.1% YoY)</span>
          </div>
        </article>

        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Personal CPI Basket Simulator (Oct 2026)</h2>
              <p class="panel-desc">Customize household spending shares against Oct 2026 12-month component inflation.</p>
            </div>
            <span class="code-chip">StatCan 18-10-0004 / 0007</span>
          </div>
          <div class="seg-group" style="margin-bottom:7px" role="group" aria-label="Household basket preset">
            ${Object.entries(PRESETS)
              .map(([k, p]) => `<button class="seg-btn" type="button" data-preset="${k}" aria-pressed="${activePreset === k}">${escapeHtml(p.label)}</button>`)
              .join('')}
          </div>
          <div class="calc-banner" id="basket-banner">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <div class="calc-big"><span style="color:var(--teal)">+${household.personalRate.toFixed(2)}%</span> <span style="font-size:12px;font-weight:600;color:var(--ink-2)">weighted basket (All-Items: +3.1%)</span></div>
              <span class="pill ${household.diffPp > 0.15 ? 'pill-neg' : 'pill-pos'}">${household.diffPp >= 0 ? '+' : ''}${household.diffPp.toFixed(2)} pp vs CA</span>
            </div>
          </div>
          <div class="slider-grid">
            ${CPI_BASKET_COMPONENTS.map((c) => {
              const normPct = (Number(customWeights[c.id]) / totalWeight) * 100;
              const rateColor = c.oct2026 >= 4 ? 'var(--red)' : c.oct2026 <= 1.5 ? 'var(--green)' : 'var(--ink)';
              return `<div class="slider-item">
                <strong>${escapeHtml(SHORT_NAMES[c.id] || c.name)}</strong>
                <input type="range" min="0" max="60" step="0.5" value="${customWeights[c.id]}" data-weight="${c.id}" aria-label="${escapeHtml(c.name)} share">
                <span class="tabular" data-pct="${c.id}" style="text-align:right;color:var(--muted)">${normPct.toFixed(1)}%</span>
                <span class="tabular" style="text-align:right;font-weight:700;color:${rateColor}">+${c.oct2026.toFixed(1)}%</span>
              </div>`;
            }).join('')}
          </div>
          <div class="panel-foot">
            <span>Weights auto-normalize to 100%</span>
            <span>Oct 2026 Official All-Items: +3.1% YoY</span>
          </div>
        </article>
      </section>

      <section class="grid-2">
        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Real GDP by Major NAICS Industry (${industryYear})</h2>
              <p class="panel-desc">Top 8 industries at basic prices · Chained 2017 CAD billions (Total: $${totalAllInd.toLocaleString('en-CA', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}B).</p>
            </div>
            <div class="seg-group" role="group" aria-label="Industry GDP year">
              <button class="seg-btn" type="button" data-indyear="2025" aria-pressed="${industryYear === '2025'}">2025</button>
              <button class="seg-btn" type="button" data-indyear="2024" aria-pressed="${industryYear === '2024'}">2024</button>
            </div>
          </div>
          <div class="chart-box">${industryBars}</div>
          <div class="panel-foot">
            <span>Source: Statistics Canada Table 36-10-0434-03 (Chained 2017$, SAAR).</span>
          </div>
        </article>

        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Bank of Canada Policy Rate (2020–Oct 2026)</h2>
              <p class="panel-desc">Overnight target rate cycle · First hike in 3 years (+25 bps on Oct 28, 2026).</p>
            </div>
            <span class="code-chip">BoC-V39079</span>
          </div>
          <div class="chart-box">${renderSteppedRateChart(BOC_RATE_TIMELINE, 162)}</div>
          <div class="panel-foot">
            <span>Source: Bank of Canada Policy Interest Rate Schedule · Q2 2026 GDP/cap: $60,944</span>
          </div>
        </article>
      </section>

      <section class="grid-2">
        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Quarterly Real GDP &amp; Real GDP per Capita</h2>
              <p class="panel-desc">Seasonally adjusted quarter-over-quarter &amp; annualized pace (chained 2017 CAD).</p>
            </div>
            <span class="code-chip">36-10-0104 / 0706</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Quarter</th><th class="num">q/q %</th><th class="num">Annualized (SAAR)</th><th class="num">Real GDP / Capita</th></tr></thead>
              <tbody>
                ${QUARTERLY_GDP.map(
                  (q) => `<tr>
                  <td><strong>${escapeHtml(q.period)}</strong></td>
                  <td class="num">${q.qoq >= 0 ? '+' : ''}${q.qoq.toFixed(1)}%</td>
                  <td class="num"><span class="pill ${q.saar >= 0 ? 'pill-pos' : 'pill-neg'}">${q.saar >= 0 ? '+' : ''}${q.saar.toFixed(1)}%</span></td>
                  <td class="num">$${q.realPerCap.toLocaleString('en-CA')}</td>
                </tr>`,
                ).join('')}
              </tbody>
            </table>
          </div>
        </article>

        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">2025 Merchandise Trade by Major Partner</h2>
              <p class="panel-desc">Total BOP exports $775.8B vs. imports $807.1B (-$31.3B deficit).</p>
            </div>
            <span class="code-chip">StatCan 12-10-0011-01</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Partner</th><th class="num">Exports</th><th class="num">Imports</th><th class="num">Balance</th><th>Note</th></tr></thead>
              <tbody>
                ${MERCHANDISE_TRADE_2025.partners
                  .map(
                    (p) => `<tr>
                    <td><strong>${escapeHtml(p.partner)}</strong></td>
                    <td class="num">$${p.exports.toFixed(1)}B</td>
                    <td class="num">$${p.imports.toFixed(1)}B</td>
                    <td class="num"><span class="pill ${p.balance >= 0 ? 'pill-pos' : 'pill-neg'}">${p.balance >= 0 ? '+' : ''}$${p.balance.toFixed(1)}B</span></td>
                    <td><small style="color:var(--muted)">${escapeHtml(p.note)}</small></td>
                  </tr>`,
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    `;

    function updatePowerInPlace() {
      const p = computePurchasingPower(amount, startYear, endYear, CPI_INDEX_ANNUAL);
      const banner = container.querySelector('#power-banner');
      if (!p || !banner) return;
      const loss = (1 - p.startIndex / p.endIndex) * 100;
      banner.innerHTML = `<div class="calc-big">$${p.amount.toLocaleString('en-CA')} (${p.startYear}) &rarr; <span style="color:var(--teal)">$${p.adjusted.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> (${p.endYear})</div>
        <div class="calc-note">Cumulative: <strong style="color:var(--red)">${p.cumulativePct >= 0 ? '+' : ''}${p.cumulativePct.toFixed(1)}%</strong> · Annualized: <strong>${p.annualizedPct.toFixed(2)}%/yr</strong> · Dollar purchasing power: <strong>${loss >= 0 ? '-' : '+'}${Math.abs(loss).toFixed(1)}%</strong></div>`;
    }

    function updateBasketInPlace() {
      const h = computeHouseholdInflation(CPI_BASKET_COMPONENTS, customWeights);
      const sumW = Object.values(customWeights).reduce((acc, v) => acc + Number(v), 0) || 1;
      const banner = container.querySelector('#basket-banner');
      if (banner) {
        banner.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div class="calc-big"><span style="color:var(--teal)">+${h.personalRate.toFixed(2)}%</span> <span style="font-size:12px;font-weight:600;color:var(--ink-2)">weighted basket (All-Items: +3.1%)</span></div>
          <span class="pill ${h.diffPp > 0.15 ? 'pill-neg' : 'pill-pos'}">${h.diffPp >= 0 ? '+' : ''}${h.diffPp.toFixed(2)} pp vs CA</span>
        </div>`;
      }
      for (const c of CPI_BASKET_COMPONENTS) {
        const el = container.querySelector(`[data-pct="${c.id}"]`);
        if (el) el.textContent = `${((Number(customWeights[c.id]) / sumW) * 100).toFixed(1)}%`;
      }
      container.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', String(activePreset === b.dataset.preset)));
    }

    const startSel = container.querySelector('#calc-start');
    const endSel = container.querySelector('#calc-end');
    if (startSel) {
      startSel.value = String(startYear);
      startSel.addEventListener('change', () => {
        startYear = Number(startSel.value);
        updatePowerInPlace();
      });
    }
    if (endSel) {
      endSel.value = String(endYear);
      endSel.addEventListener('change', () => {
        endYear = Number(endSel.value);
        updatePowerInPlace();
      });
    }
    container.querySelector('#calc-amount')?.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isFinite(val) && val > 0) {
        amount = val;
        updatePowerInPlace();
      }
    });
    container.querySelectorAll('[data-preset]').forEach((b) =>
      b.addEventListener('click', () => {
        activePreset = b.dataset.preset;
        customWeights = { ...PRESETS[activePreset].weights };
        container.querySelectorAll('[data-weight]').forEach((inp) => {
          inp.value = String(customWeights[inp.dataset.weight]);
        });
        updateBasketInPlace();
      }),
    );
    container.querySelectorAll('[data-weight]').forEach((inp) =>
      inp.addEventListener('input', () => {
        customWeights[inp.dataset.weight] = Number(inp.value);
        activePreset = 'custom';
        updateBasketInPlace();
      }),
    );
    container.querySelectorAll('[data-indyear]').forEach((b) =>
      b.addEventListener('click', () => {
        industryYear = b.dataset.indyear;
        draw();
      }),
    );
    container.querySelector('#export-industry-csv')?.addEventListener('click', () => {
      downloadCsv('canada-gdp-by-industry-2024-2025.csv', GDP_BY_INDUSTRY, 'Statistics Canada Table 36-10-0434-03 (Chained 2017 CAD B)');
    });
  }

  draw();
}
