// Overview page: the eight headline indicators, the decade's story in two
// charts, and the "at a glance" reading list. First thing a visitor sees.

import { KEY_INDICATORS, AT_A_GLANCE, CONTEXT_CARDS } from '../data/indicators.js';
import { YEARS, SERIES, SERIES_STORIES } from '../data/series.js';
import { lineChart, sparkline, escapeHtml } from '../charts.js';

const SPARK_COLOURS = {
  population: '#2f6b4f',
  gdpGrowth: '#2f6b4f',
  cpi: '#b4552d',
  unemployment: '#2a7f8e',
  policyRate: '#8a6d1b',
  housingStarts: '#4c6b8a',
};

function indicatorCard(item) {
  const spark = item.series && SERIES[item.series]
    ? sparkline({ values: SERIES[item.series].values, color: SPARK_COLOURS[item.series] || '#2f6b4f' })
    : '';
  return `<article class="stat-card">
    <p class="label">${escapeHtml(item.label)}</p>
    <p class="value">${escapeHtml(item.value)} <small>${escapeHtml(item.unit)}</small></p>
    ${spark}
    <p class="delta ${item.direction}">${escapeHtml(item.change)}</p>
    <p class="note">${escapeHtml(item.note)}</p>
    <p class="src"><b>Source:</b> ${escapeHtml(item.source)}</p>
  </article>`;
}

export function renderOverviewPage(root) {
  const cards = KEY_INDICATORS.map(indicatorCard).join('');
  const glance = AT_A_GLANCE.map((g) => `<li>${escapeHtml(g.text)} <span class="src">(${escapeHtml(g.source)})</span></li>`).join('');
  const context = CONTEXT_CARDS.map((c) => `<div class="panel"><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.body)}</p><p class="src"><b>Source:</b> ${escapeHtml(c.source)}</p></div>`).join('');

  root.innerHTML = `
    <p class="page-kicker">Canada &middot; December 2024 edition</p>
    <h1 class="page-title">Canada in twelve numbers</h1>
    <p class="page-lede">The figures a visitor most often comes looking for, each with its source
    and year — and, where the decade tells the story, a ten-year sparkline under
    the number. Population passed <strong>41 million</strong> in 2024, inflation is back inside the
    Bank of Canada&rsquo;s target band, and the policy rate has fallen from 5.00% to 3.25% in a year.</p>
    <hr class="rule">
    <div class="card-grid">${cards}</div>
    <p class="src">All twelve indicators: Statistics Canada, the Bank of Canada, IRCC and CMHC, 2023&ndash;2024. See <a href="#/sources">Sources &amp; methods</a> for the tables behind each figure.</p>

    <section class="panel">
      <h2>The decade in two charts</h2>
      <div class="two-col">
        <div>
          <h3>Real GDP growth, 2015&ndash;2024</h3>
          <div class="figure">${lineChart({ labels: YEARS.map(String), values: SERIES.gdpGrowth.values, unit: '%', color: '#2f6b4f' })}</div>
          <p class="fig-cap">${escapeHtml(SERIES_STORIES.gdpGrowth)}</p>
          <p class="src"><b>Source:</b> ${escapeHtml(SERIES.gdpGrowth.source)}</p>
        </div>
        <div>
          <h3>Consumer price inflation, 2015&ndash;2024</h3>
          <div class="figure">${lineChart({ labels: YEARS.map(String), values: SERIES.cpi.values, unit: '%', color: '#b4552d' })}</div>
          <p class="fig-cap">${escapeHtml(SERIES_STORIES.cpi)}</p>
          <p class="src"><b>Source:</b> ${escapeHtml(SERIES.cpi.source)}</p>
        </div>
      </div>
    </section>

    <section class="panel">
      <h2>At a glance</h2>
      <ul class="fact-list">${glance}</ul>
    </section>

    <div class="two-col">
      ${context}
    </div>

    <section class="panel">
      <h2>Where to go next</h2>
      <p><a href="#/decade"><strong>The decade</strong></a> — six charts, ten years each, on one screen: growth, prices, jobs, population, rates and housing. <a href="#/economy"><strong>Economy</strong></a> — growth, prices, the Bank of Canada&rsquo;s cuts, and an inflation calculator that reprices any amount from 2015 to 2024. <a href="#/people"><strong>People</strong></a> — who lives here, how old the country is, and where newcomers come from. <a href="#/regions"><strong>Regions</strong></a> — every province and territory, side by side, with a comparator that puts any two head to head.</p>
    </section>`;
}
