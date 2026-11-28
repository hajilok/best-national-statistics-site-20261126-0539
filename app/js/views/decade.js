// Decade page: the whole 2015–2024 story in six charts on one screen —
// the page a visitor opens when they want the trend, not just the latest
// number. Every chart carries its one-line story and its source.

import { YEARS, SERIES, SERIES_STORIES } from '../data/series.js';
import { lineChart, escapeHtml } from '../charts.js';

const DECADE_CHARTS = [
  { key: 'gdpGrowth', color: '#2f6b4f', unit: '%' },
  { key: 'cpi', color: '#b4552d', unit: '%' },
  { key: 'unemployment', color: '#2a7f8e', unit: '%' },
  { key: 'population', color: '#2f6b4f', unit: '' },
  { key: 'policyRate', color: '#8a6d1b', unit: '%' },
  { key: 'housingStarts', color: '#4c6b8a', unit: '' },
];

// One-line story per chart, sized to fit two lines in a mini panel.
const DECADE_BLURBS = {
  gdpGrowth: 'Averaged ~1.7% a year: \u22125.1% in 2020, +5.0% in 2021, +1.6% in 2024.',
  cpi: 'Near 2% until 2021, spiked to 6.8% in 2022, back to 2.4% in 2024.',
  unemployment: 'Record-low 5.3% in 2022, then 6.3% in 2024 as rates cooled hiring.',
  population: '38.4m to 41.0m after 2021 — fastest sustained growth in 70 years.',
  policyRate: '0.25% to 5.00% in fifteen months, then five cuts in 2024 to 3.25%.',
  housingStarts: 'Record 271,000 in 2021; above 240,000 every year since, 245,000 in 2024.',
};

function miniChart(entry) {
  const series = SERIES[entry.key];
  return `<section class="panel mini-chart">
    <h3>${escapeHtml(series.label)}, 2015&ndash;2024</h3>
    <div class="figure">${lineChart({ labels: YEARS.map(String), values: series.values, unit: entry.unit, width: 360, height: 92, color: entry.color })}</div>
    <p class="fig-cap">${escapeHtml(DECADE_BLURBS[entry.key])}</p>
    <p class="src"><b>Source:</b> ${escapeHtml(series.source)}</p>
  </section>`;
}

export function renderDecadePage(root) {
  const charts = DECADE_CHARTS.map(miniChart).join('');
  root.innerHTML = `
    <p class="page-kicker">The decade &middot; 2015&ndash;2024</p>
    <h1 class="page-title">The decade in six charts</h1>
    <p class="page-lede">Six series, ten years each, one screen.</p>
    <hr class="rule">
    <div class="chart-grid">${charts}</div>
    <p class="src">All six series: Statistics Canada, the Bank of Canada and CMHC public
    releases, 2015&ndash;2024. See <a href="#/sources">Sources &amp; methods</a> for the
    tables behind each figure.</p>`;
}
