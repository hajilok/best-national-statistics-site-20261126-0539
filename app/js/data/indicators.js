// Key national indicators for the Overview page.
// Every figure carries its source and reference year, as the observatory's
// house rule requires. Values are Statistics Canada / Bank of Canada public
// releases, rounded for display. "change" is the movement against the
// previous year (or previous quarter where noted).

export const KEY_INDICATORS = [
  {
    id: 'population',
    series: 'population',
    label: 'Population',
    value: '41.0',
    unit: 'million',
    change: '+1.8% a year',
    direction: 'up',
    note: 'Estimate, 1 July 2024',
    source: 'Statistics Canada, Demographic Estimates, 2024',
  },
  {
    id: 'gdp',
    series: 'gdpGrowth',
    label: 'Nominal GDP',
    value: 'C$3.08',
    unit: 'trillion',
    change: '+1.6% real growth in 2024',
    direction: 'up',
    note: 'Canadian Economic Accounts, 2024',
    source: 'Statistics Canada, Canadian Economic Accounts, 2024',
  },
  {
    id: 'cpi',
    series: 'cpi',
    label: 'Consumer inflation',
    value: '2.4',
    unit: '% a year',
    change: 'down from 3.9% in 2023',
    direction: 'down',
    note: 'CPI annual average, 2024',
    source: 'Statistics Canada, Consumer Price Index, 2024',
  },
  {
    id: 'unemployment',
    series: 'unemployment',
    label: 'Unemployment rate',
    value: '6.7',
    unit: '%',
    change: 'up from 5.8% in Dec 2023',
    direction: 'down',
    note: 'Labour Force Survey, December 2024',
    source: 'Statistics Canada, Labour Force Survey, Dec 2024',
  },
  {
    id: 'policy-rate',
    series: 'policyRate',
    label: 'Bank of Canada rate',
    value: '3.25',
    unit: '%',
    change: 'cut from 5.00% at the start of 2024',
    direction: 'down',
    note: 'Policy interest rate, 11 Dec 2024',
    source: 'Bank of Canada, policy rate announcement, Dec 2024',
  },
  {
    id: 'life-expectancy',
    label: 'Life expectancy',
    value: '81.6',
    unit: 'years',
    change: 'up from 81.3 in 2022',
    direction: 'up',
    note: 'At birth, both sexes, 2023',
    source: 'Statistics Canada, Deaths / life tables, 2023',
  },
  {
    id: 'median-age',
    label: 'Median age',
    value: '41.6',
    unit: 'years',
    change: 'oldest median age on record',
    direction: 'flat',
    note: 'Estimate, 1 July 2024',
    source: 'Statistics Canada, Demographic Estimates, 2024',
  },
  {
    id: 'trade-us',
    label: 'Exports to the U.S.',
    value: '76',
    unit: '% of exports',
    change: 'largest trading partner by far',
    direction: 'flat',
    note: 'Merchandise trade, 2024',
    source: 'Statistics Canada, Canadian International Merchandise Trade, 2024',
  },
  {
    id: 'immigration',
    label: 'New permanent residents',
    value: '484,000',
    unit: 'admitted in 2024',
    change: 'near the 485,000 federal target',
    direction: 'up',
    note: 'Permanent residents admitted, 2024',
    source: 'Immigration, Refugees and Citizenship Canada, 2024',
  },
  {
    id: 'housing-starts',
    label: 'Housing starts',
    value: '245,000',
    unit: 'homes started',
    series: 'housingStarts',
    change: 'up from 241,000 in 2023',
    direction: 'up',
    note: 'Housing starts, all areas, 2024',
    source: 'Canada Mortgage and Housing Corporation, 2024',
  },
  {
    id: 'employment',
    label: 'Employment',
    value: '20.6',
    unit: 'million employed',
    change: '+1.0% on December 2023',
    direction: 'up',
    note: 'Labour Force Survey, December 2024',
    source: 'Statistics Canada, Labour Force Survey, Dec 2024',
  },
  {
    id: 'household-debt',
    label: 'Household debt',
    value: '179',
    unit: '% of disposable income',
    change: 'down from 182% in late 2023',
    direction: 'down',
    note: 'Household credit-market debt, Q3 2024',
    source: 'Statistics Canada, National balance sheet accounts, 2024',
  },
];

// What a visitor usually comes looking for: one line each, with the figure,
// the year and where it came from. These feed the "At a glance" list.
export const AT_A_GLANCE = [
  {
    text: 'Canada passed 41 million people in 2024, growing 1.8% in a year — the fastest growth since the 1950s, driven almost entirely by immigration.',
    source: 'Statistics Canada, Demographic Estimates, 2024',
  },
  {
    text: 'Real GDP grew 1.6% in 2024 while inflation cooled to 2.4%, back inside the Bank of Canada\u2019s 1\u20133% control range for the first time since 2021.',
    source: 'Statistics Canada, Canadian Economic Accounts & CPI, 2024',
  },
  {
    text: 'The labour market loosened through 2024: unemployment reached 6.7% in December, and the Bank of Canada cut its policy rate five times, from 5.00% to 3.25%.',
    source: 'Statistics Canada, Labour Force Survey, Dec 2024; Bank of Canada, 2024',
  },
  {
    text: 'Ontario holds 39% of the population and about 38% of GDP; the three territories together hold 0.3% of the people across 40% of the land.',
    source: 'Statistics Canada, Demographic Estimates & Provincial Accounts, 2024',
  },
  {
    text: 'Canada admitted about 484,000 permanent residents in 2024, near the federal target of 485,000.',
    source: 'Immigration, Refugees and Citizenship Canada, 2024',
  },
];

// Big-picture context cards shown under the indicator grid.
export const CONTEXT_CARDS = [
  {
    title: 'A country still growing fast',
    body: 'Population growth of 1.8% in 2024 is roughly triple the pace of a decade ago. Almost all of it came from net migration: natural increase (births minus deaths) added only about 63,000 people.',
    source: 'Statistics Canada, Demographic Estimates, 2024',
  },
  {
    title: 'Inflation back in range, rates falling',
    body: 'Annual CPI inflation averaged 2.4% in 2024 after 3.9% in 2023 and 6.8% in 2022. The Bank of Canada responded with five cuts, taking the policy rate from 5.00% in January to 3.25% in December.',
    source: 'Statistics Canada CPI, 2024; Bank of Canada, 2024',
  },
  {
    title: 'A services economy that trades south',
    body: 'Services produce about 71% of GDP. On the trade side, roughly three quarters of merchandise exports go to the United States, and about 62% of imports come from there.',
    source: 'Statistics Canada, Canadian Economic Accounts & Merchandise Trade, 2024',
  },
];
