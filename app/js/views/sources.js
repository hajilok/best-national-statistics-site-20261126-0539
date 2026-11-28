// Sources page: the full catalogue behind every figure, the methods note,
// and the release calendar. This is the page the observatory's "every figure
// with its source and year" rule is audited against.

import { SOURCE_CATALOGUE, METHODS, RELEASE_CALENDAR, CATALOGUE_NOTE } from '../data/sources.js';
import { escapeHtml } from '../charts.js';

export function renderSourcesPage(root) {
  const catalogue = SOURCE_CATALOGUE.map((s) => `<li>
    <span class="s-name">${escapeHtml(s.publisher)} — ${escapeHtml(s.release)}</span><br>
    <span class="s-meta">${escapeHtml(s.cadence)} &middot; ${escapeHtml(s.covers)}</span><br>
    <span class="s-meta">Used on this site for: ${escapeHtml(s.usedFor)}</span>
  </li>`).join('');
  const methods = METHODS.map((m) => `<div class="panel"><h3>${escapeHtml(m.title)}</h3><p>${escapeHtml(m.body)}</p></div>`).join('');
  const calendar = RELEASE_CALENDAR.map((r) => `<tr><td>${escapeHtml(r.date)}</td><td>${escapeHtml(r.release)}</td><td>${escapeHtml(r.publisher)}</td></tr>`).join('');

  root.innerHTML = `
    <p class="page-kicker">Sources &amp; methods</p>
    <h1 class="page-title">Where every number comes from</h1>
    <p class="page-lede">Ten public releases power this whole site — nine from Statistics Canada and
    the Bank of Canada, one from Immigration, Refugees and Citizenship Canada.
    Nothing here comes from a leak, a scrape or an unpublished table.</p>
    <hr class="rule">

    <section class="panel">
      <h2>Source catalogue</h2>
      <ul class="source-list">${catalogue}</ul>
      <p class="src">${escapeHtml(CATALOGUE_NOTE)}</p>
    </section>

    <div class="two-col">
      ${methods}
    </div>

    <section class="panel">
      <h2>Release calendar — winter 2024&ndash;25</h2>
      <p>The next releases that will move the numbers on this site. The observatory updates each page when its source release lands; the edition line in the masthead carries the date of the latest update.</p>
      <table class="data">
        <thead><tr><th>Date</th><th>Release</th><th>Publisher</th></tr></thead>
        <tbody>${calendar}</tbody>
      </table>
      <p class="src"><b>Source:</b> Statistics Canada release calendar and Bank of Canada schedule, December 2024.</p>
      <div class="callout"><strong>Corrections:</strong> when a publisher revises a figure, the observatory updates the figure and notes the revision on this page. The 2024 figures shown here use the latest vintage available in December 2024.</div>
    </section>`;
}
