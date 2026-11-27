// Core national statistical indicators for initial overview paint (all figures with official source and year).

export const FLAGSHIP_KPIS = [
  { id: 'gdp', label: 'Real GDP Growth', value: '+3.3%', sub: 'Q2 2026 SAAR (+0.8% q/q)', delta: '+3.0 pp vs Q1', tone: 'pos', accent: 'teal', route: '#/economy', source: 'StatCan 36-10-0104 · Q2 2026', spark: [1.6, -4.8, 5.3, 4.7, 1.5, 2.0, 1.7, 3.3] },
  { id: 'cpi', label: 'CPI Inflation', value: '+3.1%', sub: '12-month All-Items YoY', delta: 'Flat vs Sep', tone: 'neg', accent: 'red', route: '#/economy', source: 'StatCan 18-10-0004 · Oct 2026', spark: [1.9, 0.7, 3.4, 6.8, 3.9, 2.4, 2.1, 3.1] },
  { id: 'unemp', label: 'Unemployment', value: '6.7%', sub: 'Age 15+ SA · Youth 13.7%', delta: '-0.1 pp vs 2025', tone: 'warn', accent: 'ochre', route: '#/people', source: 'StatCan 14-10-0287 · Oct 2026', spark: [5.7, 9.6, 7.5, 5.3, 5.4, 6.3, 6.8, 6.7] },
  { id: 'pop', label: 'Population', value: '41.80M', sub: '41,798,407 residents', delta: '+0.5% YoY', tone: 'pos', accent: 'navy', route: '#/people', source: 'StatCan 17-10-0009 · Jul 2026', spark: [37.6, 38.0, 38.4, 39.1, 40.3, 41.2, 41.6, 41.8] },
];

export const SECONDARY_KPIS = [
  { label: 'BoC Policy Rate', value: '2.50%', meta: '+25 bps · Bank of Canada · Oct 2026', route: '#/economy' },
  { label: 'Non-Emitting Grid', value: '80.2%', meta: '625.2 TWh · StatCan 25-10-0015 · 2025', route: '#/energy' },
  { label: 'National GHG', value: '685 Mt', meta: '-10.2% vs 2005 · ECCC NIR · 2024', route: '#/energy' },
  { label: 'Avg. 2-BR Rent', value: '$1,550/mo', meta: 'Canada avg · CMHC RMR · Oct 2025', route: '#/regions' },
];

export const MACRO_SERIES = {
  years: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026*'],
  cpi: FLAGSHIP_KPIS[1].spark,
  bocRate: [1.75, 0.25, 0.25, 4.25, 5.0, 3.25, 2.25, 2.5],
  realGdp: FLAGSHIP_KPIS[0].spark,
  unemp: FLAGSHIP_KPIS[2].spark,
};

export const PROVINCE_SUMMARY = [
  { code: 'YT', name: 'Yukon', col: 1, row: 1, gdpPerCap: 92815, rent: 1675, unemp: 4.2, clean: 82 },
  { code: 'NT', name: 'Northwest Territories', col: 2, row: 1, gdpPerCap: 117746, rent: 2109, unemp: 5.0, clean: 36 },
  { code: 'NU', name: 'Nunavut', col: 4, row: 1, gdpPerCap: 126214, rent: 3025, unemp: 10.3, clean: 2 },
  { code: 'NL', name: 'Newfoundland & Lab.', col: 7, row: 1, gdpPerCap: 76346, rent: 1194, unemp: 10.1, clean: 96 },
  { code: 'PE', name: 'Prince Edward Island', col: 8, row: 1, gdpPerCap: 60902, rent: 1331, unemp: 8.0, clean: 98 },
  { code: 'BC', name: 'British Columbia', col: 1, row: 2, gdpPerCap: 76491, rent: 2053, unemp: 6.2, clean: 97 },
  { code: 'AB', name: 'Alberta', col: 2, row: 2, gdpPerCap: 97102, rent: 1670, unemp: 7.2, clean: 25 },
  { code: 'SK', name: 'Saskatchewan', col: 3, row: 2, gdpPerCap: 88811, rent: 1451, unemp: 5.2, clean: 18 },
  { code: 'MB', name: 'Manitoba', col: 4, row: 2, gdpPerCap: 65077, rent: 1503, unemp: 5.9, clean: 98 },
  { code: 'ON', name: 'Ontario', col: 5, row: 2, gdpPerCap: 75068, rent: 1821, unemp: 7.7, clean: 88 },
  { code: 'QC', name: 'Quebec', col: 6, row: 2, gdpPerCap: 68526, rent: 1272, unemp: 5.6, clean: 99 },
  { code: 'NB', name: 'New Brunswick', col: 7, row: 2, gdpPerCap: 57311, rent: 1374, unemp: 7.1, clean: 62 },
  { code: 'NS', name: 'Nova Scotia', col: 8, row: 2, gdpPerCap: 60517, rent: 1710, unemp: 6.6, clean: 24 },
];

export const RECENT_RELEASES = [
  { date: 'Nov 16, 2026', badge: 'Published', tone: 'pos', title: 'Consumer Price Index (Oct 2026)', meta: '+3.1% YoY · StatCan 18-10-0004', route: '#/economy' },
  { date: 'Oct 28, 2026', badge: 'Published', tone: 'pos', title: 'BoC Policy Interest Rate', meta: '2.50% (+25 bps) · Bank of Canada', route: '#/economy' },
  { date: 'Dec 14, 2026', badge: 'Upcoming', tone: 'warn', title: 'Nov 2026 CPI & Manufacturing', meta: '8:30 a.m. ET · Full 2026 calendar', route: '#/catalog' },
];
