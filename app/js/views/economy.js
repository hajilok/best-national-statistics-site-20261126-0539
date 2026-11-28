// Economy page: growth, prices and money — the monthly CPI path through
// 2024, the Bank of Canada's five cuts, and a working inflation calculator
// that reprices any amount across 2015–2024 using the annual CPI series.

import { YEARS, SERIES, SERIES_STORIES, CPI_MONTHLY_2024, POLICY_RATE_2024, POLICY_RATE_SOURCE } from '../data/series.js';
import { lineChart, escapeHtml } from '../charts.js';

// Cumulative CPI factor: $1 in `fromYear` is worth this many dollars in
// `toYear`, from the annual CPI series (2015 = 100 by construction).
function cpiFactor(fromYear, toYear) {
  const cpi = SERIES.cpi.values;
  const start = YEARS.indexOf(fromYear);
  const end = YEARS.indexOf(toYear);
  if (start < 0 || end < 0) return null;
  let factor = 1;
  const lo = Math.min(start, end);
  const hi = Math.max(start, end);
  for (let i = lo + 1; i <= hi; i += 1) factor *= 1 + cpi[i] / 100;
  return start <= end ? factor : 1 / factor;
}

function bindCalculator(root) {
  const amount = root.querySelector('#calc-amount');
  const from = root.querySelector('#calc-from');
  const to = root.querySelector('#calc-to');
  const out = root.querySelector('#calc-result');
  const note = root.querySelector('#calc-note');
  if (!amount || !from || !to || !out) return;

  const yearOptions = YEARS.map((y) => `<option value="${y}">${y}</option>`).join('');
  from.innerHTML = yearOptions;
  to.innerHTML = yearOptions;
  from.value = '2015';
  to.value = '2024';

  function update() {
    const dollars = Number.parseFloat(amount.value);
    const fromYear = Number.parseInt(from.value, 10);
    const toYear = Number.parseInt(to.value, 10);
    if (!Number.isFinite(dollars) || dollars <= 0) {
      out.innerHTML = 'Enter an amount above $0 to see its value in another year.';
      note.textContent = '';
      return;
    }
    const factor = cpiFactor(fromYear, toYear);
    if (factor === null) return;
    const converted = dollars * factor;
    const direction = fromYear < toYear ? 'in ' + toYear + ' dollars' : 'in ' + toYear + ' dollars';
    out.innerHTML = `<strong>$${converted.toLocaleString('en-CA', { maximumFractionDigits: 2 })}</strong> ${direction} — prices ${fromYear < toYear ? 'rose' : 'were lower'} by ${Math.abs((factor - 1) * 100).toFixed(1)}% between ${fromYear} and ${toYear}.`;
    note.textContent = `Uses the annual average all-items CPI (Statistics Canada, 2015–2024). A dollar in ${fromYear} buys what $${factor.toFixed(3)} buys in ${toYear}.`;
  }
  amount.addEventListener('input', update);
  from.addEventListener('change', update);
  to.addEventListener('change', update);
  update();
}

export function renderEconomyPage(root) {
  const monthly = lineChart({
    labels: CPI_MONTHLY_2024.months,
    values: CPI_MONTHLY_2024.values,
    unit: '%',
    color: '#b4552d',
  });
  const growth = lineChart({
    labels: YEARS.map(String),
    values: SERIES.gdpGrowth.values,
    unit: '%',
    color: '#2f6b4f',
  });
  const jobless = lineChart({
    labels: YEARS.map(String),
    values: SERIES.unemployment.values,
    unit: '%',
    color: '#2a7f8e',
  });
  const rateRows = POLICY_RATE_2024.map((r) => `<tr><td>${escapeHtml(r.date)}</td><td class="num">${r.rate.toFixed(2)}%</td><td>${escapeHtml(r.action)}</td></tr>`).join('');

  root.innerHTML = `
    <p class="page-kicker">Economy &middot; prices &amp; money</p>
    <h1 class="page-title">Growth, prices and the cost of money</h1>
    <p class="page-lede">2024 was the year inflation came back down. Prices rose <strong>2.4%</strong> on
    average, real GDP grew <strong>1.6%</strong>, and the Bank of Canada cut its policy rate five
    times — from 5.00% in January to 3.25% in December.</p>
    <hr class="rule">

    <section class="panel">
      <h2>Inflation through 2024, month by month</h2>
      <div class="figure">${monthly}</div>
      <p class="fig-cap">Year-over-year all-items CPI. Inflation peaked at 2.9% in the spring, fell to 1.6% in September — its lowest since early 2021 — and ended the year at 1.8%.</p>
      <p class="src"><b>Source:</b> ${escapeHtml(CPI_MONTHLY_2024.source)}</p>
    </section>

    <div class="two-col">
      <section class="panel">
        <h2>Real GDP growth</h2>
        <div class="figure">${growth}</div>
        <p class="fig-cap">${escapeHtml(SERIES_STORIES.gdpGrowth)}</p>
        <p class="src"><b>Source:</b> ${escapeHtml(SERIES.gdpGrowth.source)}</p>
      </section>
      <section class="panel">
        <h2>Unemployment</h2>
        <div class="figure">${jobless}</div>
        <p class="fig-cap">${escapeHtml(SERIES_STORIES.unemployment)}</p>
        <p class="src"><b>Source:</b> ${escapeHtml(SERIES.unemployment.source)}</p>
      </section>
    </div>

    <section class="panel">
      <h2>Inflation calculator</h2>
      <p>What would a sum from one year be worth in another? The calculator uses the annual average all-items CPI, 2015&ndash;2024.</p>
      <div class="controls">
        <div class="control"><label for="calc-amount">Amount (C$)</label><input id="calc-amount" type="number" min="0" step="1" value="100"></div>
        <div class="control"><label for="calc-from">From year</label><select id="calc-from"></select></div>
        <div class="control"><label for="calc-to">To year</label><select id="calc-to"></select></div>
      </div>
      <p class="result-line" id="calc-result"></p>
      <p class="src" id="calc-note"></p>
      <div class="callout"><strong>Reading it:</strong> $100 in 2015 became about $124 by 2024 — prices rose roughly 24% across the decade, with more than half of that in 2021&ndash;2023 alone.</div>
    </section>

    <section class="panel">
      <h2>Bank of Canada: five cuts in 2024</h2>
      <p>After holding at 5.00% for the first half of the year, the Bank cut at every meeting from June onward — two of them by half a point — as inflation fell back inside its 1&ndash;3% control range.</p>
      <table class="data">
        <thead><tr><th>Date</th><th class="num">Policy rate</th><th>Decision</th></tr></thead>
        <tbody>${rateRows}</tbody>
      </table>
      <p class="src"><b>Source:</b> ${escapeHtml(POLICY_RATE_SOURCE)}</p>
    </section>`;
  bindCalculator(root);
}
