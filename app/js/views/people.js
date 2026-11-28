// People page: who lives in Canada, how the population is changing, and
// where newcomers come from. Charts: population growth 2015–2024 and the
// age structure, plus the immigration story in plain numbers.

import { YEARS, SERIES, SERIES_STORIES } from '../data/series.js';
import { lineChart, donutChart, escapeHtml } from '../charts.js';

// Age structure, 2024 (Statistics Canada, Demographic Estimates).
// Shares of the total population by broad age band.
const AGE_BANDS = [
  { label: '0–14 years', value: 15.9, color: '#2f6b4f' },
  { label: '15–24 years', value: 12.3, color: '#4c9a6d' },
  { label: '25–54 years', value: 42.1, color: '#d99a2b' },
  { label: '55–64 years', value: 13.6, color: '#2a7f8e' },
  { label: '65+ years', value: 16.1, color: '#b4552d' },
];

// Where population growth came from in 2024: natural increase vs migration.
const GROWTH_SPLIT = [
  { label: 'Net migration', value: 96.5, color: '#2f6b4f' },
  { label: 'Natural increase', value: 3.5, color: '#d99a2b' },
];

const DEMOGRAPHIC_FACTS = [
  {
    title: 'The fastest growth in seventy years',
    body: 'The population grew 1.8% in 2024 — about 744,000 people. Of that growth, 96.5% came from net migration and only 3.5% from births minus deaths.',
    source: 'Statistics Canada, Demographic Estimates, 2024',
  },
  {
    title: 'An ageing country, but slowly',
    body: 'Median age reached 41.6 years in 2024, the highest on record. One in six Canadians is now 65 or older (16.1%), while children under 15 are 15.9% of the population.',
    source: 'Statistics Canada, Demographic Estimates, 2024',
  },
  {
    title: 'Immigration near target',
    body: 'Canada admitted about 484,000 permanent residents in 2024, close to the federal target of 485,000. Temporary residents — students and workers — grew faster still, and now number over 2.8 million.',
    source: 'Immigration, Refugees and Citizenship Canada, 2024; Statistics Canada, 2024',
  },
  {
    title: 'Mostly urban, mostly near the border',
    body: 'About 81% of Canadians live in urban areas, and roughly two in three live within 100 km of the United States border. Toronto (6.7 million), Montreal (4.4 million) and Vancouver (2.9 million) are the three largest metropolitan areas.',
    source: 'Statistics Canada, Census of Population, 2021; Demographic Estimates, 2024',
  },
];

export function renderPeoplePage(root) {
  const popChart = lineChart({
    labels: YEARS.map(String),
    values: SERIES.population.values,
    unit: 'm',
    color: '#2f6b4f',
  });
  const facts = DEMOGRAPHIC_FACTS.map((f) => `<div class="panel"><h3>${escapeHtml(f.title)}</h3><p>${escapeHtml(f.body)}</p><p class="src"><b>Source:</b> ${escapeHtml(f.source)}</p></div>`).join('');

  root.innerHTML = `
    <p class="page-kicker">People &middot; population &amp; demography</p>
    <h1 class="page-title">41 million people, still growing fast</h1>
    <p class="page-lede">Canada passed 41 million people in 2024. Growth is almost entirely
    migration-driven, the country keeps getting older, and four out of five
    Canadians live in a city.</p>
    <hr class="rule">

    <div class="card-grid three">
      <article class="stat-card">
        <p class="label">Population</p>
        <p class="value">41.0 <small>million</small></p>
        <p class="delta up">+1.8% in 2024</p>
        <p class="src"><b>Source:</b> Statistics Canada, Demographic Estimates, 2024</p>
      </article>
      <article class="stat-card">
        <p class="label">Median age</p>
        <p class="value">41.6 <small>years</small></p>
        <p class="delta flat">Highest on record</p>
        <p class="src"><b>Source:</b> Statistics Canada, Demographic Estimates, 2024</p>
      </article>
      <article class="stat-card">
        <p class="label">Life expectancy</p>
        <p class="value">81.6 <small>years</small></p>
        <p class="delta up">Up from 81.3 in 2022</p>
        <p class="src"><b>Source:</b> Statistics Canada, Deaths / life tables, 2023</p>
      </article>
    </div>

    <section class="panel">
      <h2>Population, 2015&ndash;2024</h2>
      <div class="figure">${popChart}</div>
      <p class="fig-cap">${escapeHtml(SERIES_STORIES.population)}</p>
      <p class="src"><b>Source:</b> ${escapeHtml(SERIES.population.source)}</p>
    </section>

    <div class="two-col">
      <section class="panel">
        <h2>Age structure, 2024</h2>
        ${donutChart({ parts: AGE_BANDS, centre: '41.6 yrs' })}
        <p class="fig-cap">Share of the population by age band. The working-age band (25&ndash;54) is the largest single group at 42.1%.</p>
        <p class="src"><b>Source:</b> Statistics Canada, Demographic Estimates, 2024</p>
      </section>
      <section class="panel">
        <h2>Where growth came from, 2024</h2>
        ${donutChart({ parts: GROWTH_SPLIT, centre: '744k' })}
        <p class="fig-cap">Net migration supplied 96.5% of 2024&rsquo;s growth; natural increase (births minus deaths) supplied the remaining 3.5% — about 63,000 people.</p>
        <p class="src"><b>Source:</b> Statistics Canada, Demographic Estimates, 2024</p>
      </section>
    </div>

    <div class="two-col">
      ${facts}
    </div>`;
}
