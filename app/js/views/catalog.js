// Open Data Catalog, Live Data Preview, 2026 Release Calendar & Methodology (#/catalog).

import {
  AGE_COHORTS,
  DATA_CATALOG,
  DEMOGRAPHIC_COMPONENTS,
  ELECTRICITY_MIX_2025,
  GHG_TRAJECTORY,
  RELEASE_CALENDAR_2026,
  SECTOR_WAGES,
  SOCIETY_BENCHMARKS,
} from '../data/society.js';
import {
  BOC_RATE_TIMELINE,
  CPI_BASKET_COMPONENTS,
  CPI_INDEX_ANNUAL,
  GDP_BY_INDUSTRY,
  MERCHANDISE_TRADE_2025,
  QUARTERLY_GDP,
} from '../data/macro.js';
import { REGIONS, TOP_CMAS_HOUSING } from '../data/regions.js';
import { escapeHtml } from '../charts.js';
import { downloadCsv, downloadJson } from '../export.js';

const DOMAINS = ['All', 'Economy', 'Prices', 'Population', 'Labour', 'Regions', 'Housing', 'Energy', 'Society'];

const DATASETS = {
  gdp_quarterly: QUARTERLY_GDP,
  gdp_industry: GDP_BY_INDUSTRY,
  boc_rate: BOC_RATE_TIMELINE,
  trade: MERCHANDISE_TRADE_2025.partners,
  cpi_components: CPI_BASKET_COMPONENTS,
  cpi_annual: CPI_INDEX_ANNUAL,
  age_cohorts: AGE_COHORTS,
  demographics: DEMOGRAPHIC_COMPONENTS,
  wages: SECTOR_WAGES,
  regions: REGIONS,
  cma_housing: TOP_CMAS_HOUSING,
  electricity: ELECTRICITY_MIX_2025,
  ghg: GHG_TRAJECTORY,
  society: SOCIETY_BENCHMARKS,
};

export function renderCatalogPage(container) {
  let activeDomain = 'All';
  let query = '';
  let previewId = null;

  function draw() {
    const q = query.trim().toLowerCase();
    const filtered = DATA_CATALOG.filter((item) => {
      const domOk = activeDomain === 'All' || item.domain === activeDomain;
      const textOk = !q || `${item.title} ${item.tableId} ${item.source} ${item.domain}`.toLowerCase().includes(q);
      return domOk && textOk;
    });

    const previewEntry = previewId ? DATA_CATALOG.find((x) => x.id === previewId) : null;
    const previewRows = previewEntry ? (DATASETS[previewEntry.datasetKey] || []).slice(0, 6) : [];
    const previewCols = previewRows.length > 0 ? Object.keys(previewRows[0]).slice(0, 6) : [];

    container.innerHTML = `
      <div class="page-head">
        <div>
          <h1>Open Data Catalog, Release Calendar &amp; Methodology</h1>
          <p>Browse, preview, and download all 18 verified official Canadian statistical tables in CSV or JSON offline.</p>
        </div>
        <div class="head-actions">
          <button class="btn btn-primary" id="export-full-json" type="button">Download Full Portal JSON</button>
        </div>
      </div>

      <section class="panel" style="margin-bottom:10px">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Official Series Registry (${filtered.length} of ${DATA_CATALOG.length} tables)</h2>
            <p class="panel-desc">Filter by domain or search by Statistics Canada table number, title, or agency.</p>
          </div>
        </div>
        <div class="filter-bar">
          <label class="sr-only" for="catalog-filter">Filter tables</label>
          <input id="catalog-filter" type="search" value="${escapeHtml(query)}" placeholder="Filter by title, table ID (e.g. 18-10-0004), or agency…">
          <div class="seg-group" role="group" aria-label="Domain filter">
            ${DOMAINS.map(
              (d) => `<button class="seg-btn" type="button" data-domain="${d}" aria-pressed="${activeDomain === d}">${d}</button>`,
            ).join('')}
          </div>
        </div>
        ${
          previewEntry && previewRows.length > 0
            ? `<div class="prov-readout" style="margin-bottom:9px">
                <div class="prov-readout-head">
                  <span><strong>Preview: ${escapeHtml(previewEntry.title)}</strong> <span class="code-chip">${escapeHtml(previewEntry.tableId)}</span></span>
                  <button class="btn btn-sm" type="button" id="close-preview">Close</button>
                </div>
                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr>${previewCols.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>
                    <tbody>${previewRows.map((row) => `<tr>${previewCols.map((c) => `<td class="tabular">${escapeHtml(row[c])}</td>`).join('')}</tr>`).join('')}</tbody>
                  </table>
                </div>
              </div>`
            : ''
        }
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Domain</th><th>Series Title</th><th>Table ID</th><th>Latest Figure</th><th>Source &amp; Year</th><th class="num">Actions</th></tr>
            </thead>
            <tbody>
              ${filtered
                .map(
                  (item) => `<tr>
                  <td><span class="pill pill-neu">${escapeHtml(item.domain)}</span></td>
                  <td><strong>${escapeHtml(item.title)}</strong></td>
                  <td><span class="code-chip">${escapeHtml(item.tableId)}</span></td>
                  <td class="tabular">${escapeHtml(item.latest)}</td>
                  <td>${escapeHtml(item.source)} (${escapeHtml(item.year)})</td>
                  <td class="num" style="white-space:nowrap">
                    <button class="btn btn-sm" type="button" data-preview="${item.id}">Preview</button>
                    <button class="btn btn-sm" type="button" data-dl-csv="${item.id}">CSV</button>
                    <button class="btn btn-sm" type="button" data-dl-json="${item.id}">JSON</button>
                  </td>
                </tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="grid-2">
        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">2026 Official Release Calendar (8:30 a.m. ET)</h2>
              <p class="panel-desc">Major Statistics Canada releases in The Daily &amp; Bank of Canada announcements.</p>
            </div>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Date</th><th>Release</th><th>Table</th><th>Status</th></tr></thead>
              <tbody>
                ${RELEASE_CALENDAR_2026.map(
                  (r) => `<tr>
                  <td class="tabular" style="white-space:nowrap">${escapeHtml(r.date)}</td>
                  <td><strong>${escapeHtml(r.series)}</strong><br><small style="color:var(--muted)">${escapeHtml(r.agency)} · ${escapeHtml(r.time)}</small></td>
                  <td><span class="code-chip">${escapeHtml(r.tableId)}</span></td>
                  <td><span class="pill ${r.status === 'Scheduled' ? 'pill-warn' : 'pill-pos'}">${escapeHtml(r.status)}</span></td>
                </tr>`,
                ).join('')}
              </tbody>
            </table>
          </div>
        </article>

        <article class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Statistical Methodology &amp; Citation Standards</h2>
              <p class="panel-desc">Scope and conventions across all datasets in Boreal Ledger.</p>
            </div>
          </div>
          <div style="display:grid;gap:8px;font-size:12px;color:var(--ink-2)">
            <div><strong>National Accounts (GDP):</strong> Quarterly headline growth is seasonally adjusted at annual rates (SAAR) in chained 2017 Canadian dollars (36-10-0104-01); NAICS shares use basic-price chained 2017$ (36-10-0434-03).</div>
            <div><strong>Consumer Price Index (CPI):</strong> National and provincial indexes use 2002=100 (18-10-0004-01 &amp; 18-10-0005-01); territories track Whitehorse, Yellowknife, and Iqaluit. Basket weights reflect the 2025 link-month update (18-10-0007-01).</div>
            <div><strong>Demographics &amp; Labour:</strong> Population estimates reflect the Sept 23, 2026 postcensal revision (17-10-0009-01). Territorial LFS rates use 3-month moving averages; wages cite Table 14-10-0064-01 annual averages.</div>
            <div><strong>Housing &amp; Environment:</strong> Purpose-built 2-bedroom rents come from CMHC October 2025 Rental Market Reports; GHG totals follow ECCC National Inventory Report accounting (Mt CO₂e, excl. LULUCF).</div>
          </div>
        </article>
      </section>
    `;

    const input = container.querySelector('#catalog-filter');
    if (input) {
      input.addEventListener('input', () => {
        query = input.value;
        draw();
        const refocused = container.querySelector('#catalog-filter');
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(query.length, query.length);
        }
      });
    }
    container.querySelectorAll('[data-domain]').forEach((b) =>
      b.addEventListener('click', () => {
        activeDomain = b.dataset.domain;
        draw();
      }),
    );
    container.querySelectorAll('[data-preview]').forEach((b) =>
      b.addEventListener('click', () => {
        previewId = b.dataset.preview;
        draw();
      }),
    );
    container.querySelector('#close-preview')?.addEventListener('click', () => {
      previewId = null;
      draw();
    });
    container.querySelectorAll('[data-dl-csv]').forEach((b) =>
      b.addEventListener('click', () => {
        const entry = DATA_CATALOG.find((x) => x.id === b.dataset.dlCsv);
        if (entry) downloadCsv(`${entry.id}.csv`, DATASETS[entry.datasetKey], `${entry.source} ${entry.tableId} (${entry.year})`);
      }),
    );
    container.querySelectorAll('[data-dl-json]').forEach((b) =>
      b.addEventListener('click', () => {
        const entry = DATA_CATALOG.find((x) => x.id === b.dataset.dlJson);
        if (entry) downloadJson(`${entry.id}.json`, { metadata: entry, records: DATASETS[entry.datasetKey] });
      }),
    );
    container.querySelector('#export-full-json')?.addEventListener('click', () => {
      downloadJson('boreal-ledger-canada-2026.json', { catalog: DATA_CATALOG, datasets: DATASETS });
    });
  }

  draw();
}
