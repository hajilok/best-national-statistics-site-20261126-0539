// Application router with literal dynamic import() code splitting, '/' keyboard search, and shot-ready hook.

import { renderOverviewPage } from './views/overview.js';
import { escapeHtml } from './charts.js';

const viewContainer = document.getElementById('view');
const navLinks = [...document.querySelectorAll('#primary-nav a[data-route]')];
const searchBox = document.getElementById('search-box');
const searchInput = document.getElementById('global-search');
const searchPopover = document.getElementById('search-popover');
const mobileSearchBtn = document.getElementById('mobile-search-btn');

const ROUTE_TITLES = {
  overview: 'Boreal Ledger — National Statistics Observatory of Canada',
  economy: 'Economy, Prices & Monetary Policy | Boreal Ledger',
  people: 'Population, Demographics & Labour | Boreal Ledger',
  regions: 'Provinces, Territories & Housing Atlas | Boreal Ledger',
  energy: 'Energy, Climate, Health & Education | Boreal Ledger',
  catalog: 'Open Data Catalog & Release Calendar | Boreal Ledger',
};

const ROUTE_LOADERS = {
  economy: () => import('./views/economy.js').then((m) => m.renderEconomyPage),
  people: () => import('./views/people.js').then((m) => m.renderPeoplePage),
  regions: () => import('./views/regions.js').then((m) => m.renderRegionsPage),
  energy: () => import('./views/energy.js').then((m) => m.renderEnergyPage),
  catalog: () => import('./views/catalog.js').then((m) => m.renderCatalogPage),
};

let renderSequence = 0;
let searchIndexPromise = null;

function parseHashRoute() {
  const slug = location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  return Object.hasOwn(ROUTE_LOADERS, slug) ? slug : 'overview';
}

export async function renderCurrentRoute() {
  const token = ++renderSequence;
  window.__shotReady = false;
  const route = parseHashRoute();
  for (const link of navLinks) {
    if (link.dataset.route === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.title = ROUTE_TITLES[route];

  if (route === 'overview') {
    renderOverviewPage(viewContainer);
  } else {
    const [{ ensureDetailStyles }, renderView] = await Promise.all([
      import('./detail-styles.js'),
      ROUTE_LOADERS[route](),
    ]);
    if (token !== renderSequence) return;
    ensureDetailStyles();
    renderView(viewContainer);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

export function bindGlobalSearch() {
  if (!searchInput || !searchPopover) return;
  async function updateResults() {
    const query = searchInput.value.trim();
    if (!query) {
      searchPopover.hidden = true;
      searchPopover.innerHTML = '';
      return;
    }
    if (!searchIndexPromise) searchIndexPromise = import('./search-index.js');
    const { filterSearchEntries } = await searchIndexPromise;
    const matches = filterSearchEntries(query);
    searchPopover.innerHTML = matches.length
      ? matches.map((h) => `<a class="search-hit" href="${h.route}"><strong>${escapeHtml(h.title)}</strong><small>${escapeHtml(h.meta)}</small></a>`).join('')
      : '<div class="search-hit"><strong>No matching series</strong><small>Try GDP, CPI, Alberta, GHG</small></div>';
    searchPopover.hidden = false;
  }

  searchInput.addEventListener('input', () => void updateResults());
  searchInput.addEventListener('focus', () => { if (searchInput.value.trim()) void updateResults(); });
  searchPopover.addEventListener('click', () => { searchPopover.hidden = true; searchInput.value = ''; searchBox?.classList.remove('open'); });
  document.addEventListener('click', (e) => { if (!searchBox?.contains(e.target) && e.target !== mobileSearchBtn) searchPopover.hidden = true; });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'SELECT') {
      e.preventDefault();
      searchBox?.classList.add('open');
      searchInput.focus();
    }
  });
  mobileSearchBtn?.addEventListener('click', () => {
    searchBox?.classList.toggle('open');
    if (searchBox?.classList.contains('open')) searchInput.focus();
  });
}

bindGlobalSearch();
window.addEventListener('hashchange', () => void renderCurrentRoute());
void renderCurrentRoute();
