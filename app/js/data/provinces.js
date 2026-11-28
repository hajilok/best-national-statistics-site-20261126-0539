// Provinces and territories, July 2024.
// Population: Statistics Canada Demographic Estimates, 1 July 2024.
// GDP share: Statistics Canada Provincial and Territorial Economic Accounts, 2023.
// Confederation year and capital are stable facts. Population is rounded to
// the nearest 10,000; shares are rounded to one decimal.

export const PROVINCES = [
  { code: 'ON', name: 'Ontario', capital: 'Toronto', joined: 1867, population: 16000000, gdpShare: 38.3, note: 'Largest province by people and output' },
  { code: 'QC', name: 'Quebec', capital: 'Qu\u00e9bec City', joined: 1867, population: 8920000, gdpShare: 19.8, note: 'Largest French-speaking population in North America' },
  { code: 'BC', name: 'British Columbia', capital: 'Victoria', joined: 1871, population: 5650000, gdpShare: 13.7, note: 'Pacific gateway; fastest-growing large province' },
  { code: 'AB', name: 'Alberta', capital: 'Edmonton', joined: 1905, population: 4930000, gdpShare: 15.9, note: 'Energy and agriculture; youngest median age' },
  { code: 'MB', name: 'Manitoba', capital: 'Winnipeg', joined: 1870, population: 1440000, gdpShare: 3.4, note: 'Prairie hub; most Indigenous residents' },
  { code: 'SK', name: 'Saskatchewan', capital: 'Regina', joined: 1905, population: 1230000, gdpShare: 3.3, note: 'Potash and grain exporter' },
  { code: 'NS', name: 'Nova Scotia', capital: 'Halifax', joined: 1867, population: 1080000, gdpShare: 2.2, note: 'Atlantic port and ocean economy' },
  { code: 'NB', name: 'New Brunswick', capital: 'Fredericton', joined: 1867, population: 850000, gdpShare: 1.8, note: 'Only officially bilingual province' },
  { code: 'NL', name: 'Newfoundland and Labrador', capital: "St. John's", joined: 1949, population: 540000, gdpShare: 1.7, note: 'Oldest median age in the country' },
  { code: 'PE', name: 'Prince Edward Island', capital: 'Charlottetown', joined: 1873, population: 180000, gdpShare: 0.4, note: 'Smallest province; birthplace of Confederation talks' },
  { code: 'NT', name: 'Northwest Territories', capital: 'Yellowknife', joined: 1870, population: 45000, gdpShare: 0.2, note: 'Diamonds, then territory' },
  { code: 'YT', name: 'Yukon', capital: 'Whitehorse', joined: 1898, population: 46000, gdpShare: 0.1, note: 'Mining and tourism; second-smallest population' },
  { code: 'NU', name: 'Nunavut', capital: 'Iqaluit', joined: 1999, population: 41000, gdpShare: 0.1, note: 'Newest territory; 85% Inuit population' },
];

export const PROVINCE_SOURCES =
  'Statistics Canada, Demographic Estimates, 1 July 2024; ' +
  'Statistics Canada, Provincial and Territorial Economic Accounts, 2023.';

// Helper: total population of the table, for the footer row.
export function totalPopulation(rows) {
  return rows.reduce((sum, row) => sum + row.population, 0);
}

// Helper: population share of the whole country, in percent.
export function populationShare(row, total) {
  return (100 * row.population) / total;
}

// Helper: format a population figure as "15.9 million" or "45,000".
export function formatPopulation(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1)} million`;
  return value.toLocaleString('en-CA');
}

// Comparator presets: the three lenses the Regions page offers.
export const COMPARE_METRICS = [
  { id: 'population', label: 'Population (2024)', format: formatPopulation },
  { id: 'gdpShare', label: 'Share of national GDP (2023)', format: (v) => `${v.toFixed(1)}%` },
  { id: 'share', label: 'Share of national population (2024)', format: (v) => `${v.toFixed(1)}%` },
];
