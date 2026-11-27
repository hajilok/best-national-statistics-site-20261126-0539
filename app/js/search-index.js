// Lazy-loaded search index for instant cross-domain series and jurisdiction lookup.

export const SEARCH_ENTRIES = [
  { title: 'Real GDP Growth & Quarterly Accounts', meta: 'StatCan 36-10-0104 · +3.3% SAAR (Q2 2026)', route: '#/economy', keys: 'gdp economy growth saar nominal' },
  { title: 'Canadian Dollar Purchasing Power Calculator', meta: 'StatCan 18-10-0005 · 1990–2025 (2002=100)', route: '#/economy', keys: 'cpi inflation purchasing power dollar calculator' },
  { title: 'Personal CPI Basket Simulator (Oct 2026)', meta: 'StatCan 18-10-0004/0007 · +3.1% YoY', route: '#/economy', keys: 'basket shelter food transport household inflation' },
  { title: 'Bank of Canada Policy Interest Rate', meta: '2.50% (+25 bps, Oct 28, 2026)', route: '#/economy', keys: 'interest rate bank of canada boc overnight' },
  { title: 'Real GDP by NAICS Industry Sector', meta: 'StatCan 36-10-0434 · $2,332.9B (2025)', route: '#/economy', keys: 'industry real estate manufacturing mining finance' },
  { title: 'International Merchandise Trade (BOP)', meta: 'StatCan 12-10-0011 · -$31.3B (2025)', route: '#/economy', keys: 'trade exports imports usa china uk eu japan' },
  { title: 'Population Estimates & Age Pyramid', meta: 'StatCan 17-10-0005/0009 · 41.80M (Jul 2026)', route: '#/people', keys: 'population demographics age pyramid median fertility immigration' },
  { title: 'Labour Force Survey & Sector Hourly Wages', meta: 'StatCan 14-10-0287/0064 · 6.7% · $36.40/hr', route: '#/people', keys: 'labour unemployment wages hourly youth vacancies' },
  { title: '13 Provinces & Territories Regional Atlas', meta: 'GDP/cap, Income, Rent, Clean Grid', route: '#/regions', keys: 'provinces territories ontario quebec alberta bc saskatchewan manitoba nova scotia yukon nunavut map' },
  { title: 'Top 6 CMA Housing Prices & CMHC 2-BR Rents', meta: 'CREA & CMHC Oct 2025 · Vancouver to Halifax', route: '#/regions', keys: 'housing rent home price toronto vancouver montreal calgary ottawa halifax cmhc' },
  { title: 'Electricity Generation Mix & Clean Grid', meta: 'StatCan 25-10-0015 · 625.2 TWh (80.2% clean)', route: '#/energy', keys: 'energy electricity hydro nuclear wind solar grid' },
  { title: 'National GHG Emissions vs. 2030 Target', meta: 'ECCC NIR · 685 Mt CO2e (2024)', route: '#/energy', keys: 'climate ghg emissions carbon paris target' },
  { title: 'Healthcare Spending, Education & R&D', meta: 'CIHI $10,398/cap · OECD 63.9% tertiary', route: '#/energy', keys: 'health doctors education university tertiary rd' },
  { title: 'Open Data Catalog, CSV/JSON & Release Calendar', meta: '18 Verified Tables · 2026 Schedule', route: '#/catalog', keys: 'catalog csv json download release calendar methodology' },
];

export function filterSearchEntries(query) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return SEARCH_ENTRIES.filter((entry) => `${entry.title} ${entry.meta} ${entry.keys}`.toLowerCase().includes(needle)).slice(0, 7);
}
