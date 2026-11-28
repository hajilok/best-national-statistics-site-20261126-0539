// Boreal Ledger router: hash routes, one module per section, lazy-loaded
// after the first paint. Sets window.__shotReady so a screenshot run can
// tell when a view has finished rendering.

import { renderOverviewPage } from './views/overview.js';

const mount = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.mainnav a[data-route]')];

const PAGE_TITLES = {
  overview: 'Boreal Ledger — National Statistics Observatory of Canada',
  decade: 'The Decade in Six Charts | Boreal Ledger',
  economy: 'Economy, Prices & Money | Boreal Ledger',
  people: 'People & Population | Boreal Ledger',
  regions: 'Provinces & Territories | Boreal Ledger',
  sources: 'Sources & Methods | Boreal Ledger',
};

const PAGE_RENDERERS = {
  decade: () => import('./views/decade.js').then((m) => m.renderDecadePage),
  economy: () => import('./views/economy.js').then((m) => m.renderEconomyPage),
  people: () => import('./views/people.js').then((m) => m.renderPeoplePage),
  regions: () => import('./views/regions.js').then((m) => m.renderRegionsPage),
  sources: () => import('./views/sources.js').then((m) => m.renderSourcesPage),
};

let latestRender = 0;

function currentRoute() {
  const slug = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  return Object.hasOwn(PAGE_RENDERERS, slug) ? slug : 'overview';
}

function markNav(route) {
  for (const link of navLinks) {
    if (link.dataset.route === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

export async function showRoute() {
  const stamp = ++latestRender;
  window.__shotReady = false;
  const route = currentRoute();
  markNav(route);
  document.title = PAGE_TITLES[route];
  try {
    if (route === 'overview') {
      renderOverviewPage(mount);
    } else {
      const render = await PAGE_RENDERERS[route]();
      if (stamp !== latestRender) return;
      render(mount);
    }
  } catch (error) {
    mount.innerHTML = `<section class="panel"><h2>This section did not load</h2>
      <p>The ${route} page failed to render (${String(error.message || error)}). The other sections are still available from the navigation above.</p></section>`;
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', () => void showRoute());
void showRoute();
