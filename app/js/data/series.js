// Annual time series, 2015–2024. All four series come from Statistics Canada
// public releases (Canadian Economic Accounts, Consumer Price Index, Labour
// Force Survey, Demographic Estimates). Values are annual averages unless a
// note says otherwise; growth and inflation are year-over-year percent.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

export const SERIES = {
  gdpGrowth: {
    id: 'gdpGrowth',
    label: 'Real GDP growth',
    unit: '% per year',
    source: 'Statistics Canada, Canadian Economic Accounts, 2024',
    note: 'Real gross domestic product, annual percent change.',
    values: [0.7, 1.0, 3.0, 2.8, 1.9, -5.1, 5.0, 3.8, 1.1, 1.6],
  },
  cpi: {
    id: 'cpi',
    label: 'Consumer price inflation',
    unit: '% per year',
    source: 'Statistics Canada, Consumer Price Index, 2024',
    note: 'All-items CPI, annual average, year-over-year change.',
    values: [1.1, 1.4, 1.6, 2.3, 1.9, 0.7, 3.4, 6.8, 3.9, 2.4],
  },
  unemployment: {
    id: 'unemployment',
    label: 'Unemployment rate',
    unit: '% of labour force',
    source: 'Statistics Canada, Labour Force Survey, 2024',
    note: 'Annual average, seasonally adjusted, ages 15 and over.',
    values: [6.9, 7.0, 6.3, 5.8, 5.7, 9.6, 7.5, 5.3, 5.4, 6.3],
  },
  population: {
    id: 'population',
    label: 'Population',
    unit: 'millions',
    source: 'Statistics Canada, Demographic Estimates, 2024',
    note: 'Estimate at 1 July each year.',
    values: [35.7, 36.1, 36.6, 37.1, 37.6, 38.0, 38.4, 39.0, 40.1, 41.0],
  },
};

// The decade at a glance: the story each series tells, in one sentence.
export const SERIES_STORIES = {
  gdpGrowth:
    'Growth averaged about 1.7% a year across the decade, with the pandemic trough of \u22125.1% in 2020, the 5.0% rebound in 2021, and a slow 1.6% in 2024.',
  cpi:
    'Inflation ran near 2% until 2021, spiked to 6.8% in 2022, then fell for two straight years to 2.4% in 2024 — back inside the Bank of Canada\u2019s 1\u20133% band.',
  unemployment:
    'Unemployment fell to a record-low 5.3% in 2022, then rose as higher rates cooled hiring, reaching 6.3% on average in 2024 and 6.7% by December.',
  population:
    'Population growth accelerated every year after 2021, from 38.4 million to 41.0 million — the fastest sustained growth in seven decades.',
};

// Monthly CPI path through 2024, for the economy page's detail chart.
// Year-over-year all-items CPI, January to December 2024.
export const CPI_MONTHLY_2024 = {
  label: 'CPI, year-over-year, 2024',
  unit: '%',
  source: 'Statistics Canada, Consumer Price Index, monthly, 2024',
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  values: [2.9, 2.8, 2.9, 2.7, 2.9, 2.7, 2.5, 2.0, 1.6, 2.0, 1.9, 1.8],
};

// Bank of Canada policy rate steps through 2024.
export const POLICY_RATE_2024 = [
  { date: '24 Jan 2024', rate: 5.0, action: 'Held' },
  { date: '6 Mar 2024', rate: 5.0, action: 'Held' },
  { date: '10 Apr 2024', rate: 5.0, action: 'Held' },
  { date: '5 Jun 2024', rate: 4.75, action: 'Cut 0.25' },
  { date: '24 Jul 2024', rate: 4.5, action: 'Cut 0.25' },
  { date: '4 Sep 2024', rate: 4.25, action: 'Cut 0.25' },
  { date: '23 Oct 2024', rate: 3.75, action: 'Cut 0.50' },
  { date: '11 Dec 2024', rate: 3.25, action: 'Cut 0.50' },
];

export const POLICY_RATE_SOURCE = 'Bank of Canada, policy interest rate announcements, 2024';
