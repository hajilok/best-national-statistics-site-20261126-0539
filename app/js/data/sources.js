// Source catalogue, methods and release calendar for the Sources page.
// Every entry names the publisher, the table or release, how often it is
// updated, and what this observatory takes from it. No figure on the site
// comes from anywhere else.

export const SOURCE_CATALOGUE = [
  {
    publisher: 'Statistics Canada',
    release: 'Demographic Estimates (table 17-10-0009-01)',
    cadence: 'Quarterly',
    covers: 'Population by province, age and sex; births, deaths, migration.',
    usedFor: 'Population, median age, provincial populations, growth.',
  },
  {
    publisher: 'Statistics Canada',
    release: 'Canadian Economic Accounts (table 36-10-0104-01)',
    cadence: 'Quarterly',
    covers: 'GDP by expenditure and industry, in current and chained dollars.',
    usedFor: 'Nominal GDP, real GDP growth, GDP per capita.',
  },
  {
    publisher: 'Statistics Canada',
    release: 'Consumer Price Index (table 18-10-0004-01)',
    cadence: 'Monthly',
    covers: 'All-items CPI and the Bank of Canada\u2019s core measures, by province and major component.',
    usedFor: 'Inflation, the inflation calculator, monthly CPI path.',
  },
  {
    publisher: 'Statistics Canada',
    release: 'Labour Force Survey (table 14-10-0327-01)',
    cadence: 'Monthly',
    covers: 'Employment, unemployment and participation by province, age and industry.',
    usedFor: 'Unemployment rate, jobs, participation.',
  },
  {
    publisher: 'Statistics Canada',
    release: 'Provincial and Territorial Economic Accounts',
    cadence: 'Annual',
    covers: 'GDP and GDP per capita by province and territory.',
    usedFor: 'Provincial share of national GDP.',
  },
  {
    publisher: 'Statistics Canada',
    release: 'Deaths and life tables (table 13-10-0114-01)',
    cadence: 'Annual',
    covers: 'Life expectancy at birth and at 65, by sex and province.',
    usedFor: 'Life expectancy, 81.6 years in 2023.',
  },
  {
    publisher: 'Bank of Canada',
    release: 'Policy interest rate announcements',
    cadence: 'Eight fixed dates a year',
    covers: 'The overnight rate target and the Monetary Policy Report.',
    usedFor: 'Policy rate path through 2024, 5.00% to 3.25%.',
  },
  {
    publisher: 'Immigration, Refugees and Citizenship Canada',
    release: 'Permanent residents admitted, annual',
    cadence: 'Annual',
    covers: 'Admissions by category and province of destination.',
    usedFor: 'About 484,000 permanent residents in 2024.',
  },
  {
    publisher: 'Statistics Canada',
    release: 'Canadian International Merchandise Trade',
    cadence: 'Monthly',
    covers: 'Exports and imports by product and trading partner.',
    usedFor: '76% of exports go to the United States.',
  },
  {
    publisher: 'Statistics Canada',
    release: 'Census of Population, 2021',
    cadence: 'Every five years',
    covers: 'Dwellings, households, language, Indigenous identity, immigration.',
    usedFor: 'Structural facts: household size, languages, urban share.',
  },
];

// How the observatory handles the numbers: the methods note.
export const METHODS = [
  {
    title: 'Rounding',
    body: 'Figures are rounded for display: populations to the nearest 10,000, rates to one decimal place, money to two significant decimals. Rounding never changes a ranking or a chart shape; the underlying values are the published ones.',
  },
  {
    title: 'Reference years',
    body: 'Every figure carries the year it describes, not the year it was published. A 2024 figure published in early 2025 is labelled 2024. Where a release revises history, the latest vintage is used and the revision is noted.',
  },
  {
    title: 'Seasonal adjustment',
    body: 'Monthly series (CPI, unemployment, trade) are shown seasonally adjusted where Statistics Canada publishes them that way; annual averages are unadjusted means of the twelve months.',
  },
  {
    title: 'What is not here',
    body: 'This observatory does not forecast, does not seasonally adjust a series Statistics Canada does not adjust, and does not mix vintages inside one chart. Anything estimated rather than published is labelled "estimate".',
  },
];

// The next releases a reader might wait for. Dates are the publishers'
// announced schedules for the winter of 2024\u201325.
export const RELEASE_CALENDAR = [
  { date: '7 Jan 2025', release: 'Labour Force Survey, December 2024', publisher: 'Statistics Canada' },
  { date: '21 Jan 2025', release: 'Consumer Price Index, December 2024', publisher: 'Statistics Canada' },
  { date: '29 Jan 2025', release: 'Policy rate decision', publisher: 'Bank of Canada' },
  { date: '28 Feb 2025', release: 'GDP by industry, December 2024; Q4 GDP', publisher: 'Statistics Canada' },
  { date: '19 Mar 2025', release: 'Population estimates, Q4 2024', publisher: 'Statistics Canada' },
  { date: '12 Mar 2025', release: 'Policy rate decision and Monetary Policy Report', publisher: 'Bank of Canada' },
];

export const CATALOGUE_NOTE =
  'All ten sources above are public releases. Nothing on this site comes from a leak, a scrape of a paywalled database, or an unpublished table.';
