// Macroeconomic, CPI historical index, NAICS GDP, BoC rate, and Merchandise Trade datasets.
// Loaded on demand when visiting #/economy or #/catalog.

export const CPI_INDEX_ANNUAL = [
  { year: 1990, index: 78.4 },
  { year: 1995, index: 87.0 },
  { year: 2000, index: 95.4 },
  { year: 2005, index: 107.0 },
  { year: 2010, index: 116.5 },
  { year: 2015, index: 126.6 },
  { year: 2018, index: 133.4 },
  { year: 2019, index: 136.0 },
  { year: 2020, index: 137.0 },
  { year: 2021, index: 141.6 },
  { year: 2022, index: 151.2 },
  { year: 2023, index: 157.1 },
  { year: 2024, index: 160.9 },
  { year: 2025, index: 164.2 },
];

export const CPI_BASKET_COMPONENTS = [
  { id: 'shelter', name: 'Shelter', weight2025: 28.30, yoy2024: 5.7, yoy2025: 3.0, oct2026: 1.4 },
  { id: 'transport', name: 'Transportation', weight2025: 18.54, yoy2024: 1.6, yoy2025: 0.4, oct2026: 8.9 },
  { id: 'food', name: 'Food', weight2025: 16.93, yoy2024: 2.7, yoy2025: 3.2, oct2026: 2.4 },
  { id: 'household', name: 'Household ops & furnishings', weight2025: 12.80, yoy2024: -1.0, yoy2025: 1.8, oct2026: 0.1 },
  { id: 'recreation', name: 'Recreation & education', weight2025: 9.81, yoy2024: 0.5, yoy2025: 1.3, oct2026: 4.2 },
  { id: 'health', name: 'Health & personal care', weight2025: 5.40, yoy2024: 3.2, yoy2025: 2.5, oct2026: 2.1 },
  { id: 'clothing', name: 'Clothing & footwear', weight2025: 4.50, yoy2024: -3.2, yoy2025: 0.5, oct2026: 2.7 },
  { id: 'alcohol', name: 'Alcohol, tobacco & cannabis', weight2025: 3.73, yoy2024: 1.6, yoy2025: 1.2, oct2026: 1.6 },
];

export const QUARTERLY_GDP = [
  { period: 'Q1 2025', qoq: 0.7, saar: 2.9, realPerCap: 60175 },
  { period: 'Q2 2025', qoq: -0.4, saar: -1.0, realPerCap: 59993 },
  { period: 'Q3 2025', qoq: 0.6, saar: 2.4, realPerCap: 60208 },
  { period: 'Q4 2025', qoq: -0.2, saar: -0.6, realPerCap: 60169 },
  { period: 'Q1 2026', qoq: 0.1, saar: 0.3, realPerCap: 60368 },
  { period: 'Q2 2026', qoq: 0.8, saar: 3.3, realPerCap: 60944 },
];

export const GDP_BY_INDUSTRY = [
  { code: '53', name: 'Real estate, rental & leasing', gdp2024: 302.26, gdp2025: 307.64, share2025: 13.19 },
  { code: '31-33', name: 'Manufacturing', gdp2024: 205.87, gdp2025: 200.87, share2025: 8.61 },
  { code: '62', name: 'Health care & social assistance', gdp2024: 184.57, gdp2025: 189.32, share2025: 8.12 },
  { code: '52', name: 'Finance & insurance', gdp2024: 170.45, gdp2025: 177.36, share2025: 7.60 },
  { code: '23', name: 'Construction', gdp2024: 166.10, gdp2025: 169.73, share2025: 7.28 },
  { code: '54', name: 'Professional, scientific & tech', gdp2024: 168.49, gdp2025: 168.92, share2025: 7.24 },
  { code: '91', name: 'Public administration', gdp2024: 165.55, gdp2025: 167.43, share2025: 7.18 },
  { code: '44-45', name: 'Retail trade', gdp2024: 120.82, gdp2025: 124.18, share2025: 5.32 },
  { code: '21', name: 'Mining, oil & gas extraction', gdp2024: 115.37, gdp2025: 119.94, share2025: 5.14 },
  { code: '51', name: 'Information & cultural', gdp2024: 79.70, gdp2025: 80.99, share2025: 3.47 },
];

export const BOC_RATE_TIMELINE = [
  { label: 'Jan 20', rate: 1.75 },
  { label: 'Apr 20', rate: 0.25 },
  { label: 'Dec 21', rate: 0.25 },
  { label: 'Jul 22', rate: 2.50 },
  { label: 'Dec 22', rate: 4.25 },
  { label: 'Jul 23', rate: 5.00 },
  { label: 'Jun 24', rate: 4.75 },
  { label: 'Dec 24', rate: 3.25 },
  { label: 'Oct 25', rate: 2.25 },
  { label: 'Oct 26', rate: 2.50 },
];

export const MERCHANDISE_TRADE_2025 = {
  totals: { exportsB: 775.8, importsB: 807.1, balanceB: -31.3, source: 'StatCan Table 12-10-0011-01 (BOP, 2025, CAD B)' },
  partners: [
    { partner: 'United States', exports: 555.9, imports: 474.3, balance: 81.6, unit: 'CAD B', note: '71.7% of exports' },
    { partner: 'China', exports: 34.6, imports: 65.2, balance: -30.6, unit: 'CAD B', note: '+14.0% exports YoY' },
    { partner: 'United Kingdom', exports: 45.7, imports: 9.7, balance: 36.0, unit: 'CAD B est.', note: 'Bullion-led surplus (US$33.4B ex.)' },
    { partner: 'European Union (EU-27)', exports: 49.5, imports: 73.2, balance: -23.7, unit: 'CAD B est.', note: 'Eurostat €33.0B / €48.8B' },
    { partner: 'Japan', exports: 14.2, imports: 20.7, balance: -6.5, unit: 'CAD B est.', note: 'US$10.4B ex. / US$15.1B im.' },
  ],
};
