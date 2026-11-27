// Verified sub-national statistics for all 13 Canadian provinces & territories + Top 6 CMAs.
// Sources: StatCan Tables 17-10-0009-01, 36-10-0222-01, 14-10-0327-01, 11-10-0190-01,
// 18-10-0005-01, 13-10-0114-01/0140-01; CMHC Oct 2025; CREA 2025; CER/ECCC 2024.

export const CANADA_BENCHMARK = {
  code: 'CA',
  name: 'Canada',
  pop2025: 41608982,
  popGrowth: 1.11,
  gdpB2024: 3109.1,
  gdpPerCap2024: 75300,
  unemp2025: 6.8,
  medianIncome2023: 74200,
  cpi2025: 2.1,
  homePrice: 682000,
  rent2br2025: 1550,
  cleanElec: 80,
  lifeExp: 81.5,
};

export const REGIONS = [
  { code: 'BC', name: 'British Columbia', col: 1, row: 2, pop2025: 5675145, popGrowth: 0.79, gdpB2024: 430.7, gdpPerCap2024: 76491, unemp2025: 6.2, medianIncome2023: 73900, cpi2025: 2.1, homePrice: 960000, rent2br2025: 2053, cleanElec: 97, elecSource: 'Hydro (~89%)', lifeExp: 82.6 },
  { code: 'AB', name: 'Alberta', col: 2, row: 2, pop2025: 4992264, popGrowth: 2.79, gdpB2024: 471.6, gdpPerCap2024: 97102, unemp2025: 7.2, medianIncome2023: 88500, cpi2025: 2.0, homePrice: 515000, rent2br2025: 1670, cleanElec: 25, elecSource: 'Natural gas (~68%)', lifeExp: 81.1 },
  { code: 'SK', name: 'Saskatchewan', col: 3, row: 2, pop2025: 1259969, popGrowth: 1.56, gdpB2024: 110.2, gdpPerCap2024: 88811, unemp2025: 5.2, medianIncome2023: 72800, cpi2025: 2.1, homePrice: 360000, rent2br2025: 1451, cleanElec: 18, elecSource: 'Gas & coal (~85%)', lifeExp: 79.1 },
  { code: 'MB', name: 'Manitoba', col: 4, row: 2, pop2025: 1501489, popGrowth: 1.25, gdpB2024: 96.5, gdpPerCap2024: 65077, unemp2025: 5.9, medianIncome2023: 70100, cpi2025: 2.7, homePrice: 398000, rent2br2025: 1503, cleanElec: 98, elecSource: 'Hydro (~98%)', lifeExp: 79.3 },
  { code: 'ON', name: 'Ontario', col: 5, row: 2, pop2025: 16164310, popGrowth: 1.10, gdpB2024: 1200.2, gdpPerCap2024: 75068, unemp2025: 7.7, medianIncome2023: 78600, cpi2025: 1.9, homePrice: 840000, rent2br2025: 1821, cleanElec: 88, elecSource: 'Nuclear (~53%) & Hydro', lifeExp: 82.4 },
  { code: 'QC', name: 'Quebec', col: 6, row: 2, pop2025: 9045956, popGrowth: 0.50, gdpB2024: 616.8, gdpPerCap2024: 68526, unemp2025: 5.6, medianIncome2023: 66800, cpi2025: 2.4, homePrice: 540000, rent2br2025: 1272, cleanElec: 99, elecSource: 'Hydro (~94%) & Wind', lifeExp: 82.6 },
  { code: 'NB', name: 'New Brunswick', col: 7, row: 2, pop2025: 866335, popGrowth: 1.19, gdpB2024: 49.1, gdpPerCap2024: 57311, unemp2025: 7.1, medianIncome2023: 62700, cpi2025: 1.7, homePrice: 335000, rent2br2025: 1374, cleanElec: 62, elecSource: 'Nuclear & Hydro', lifeExp: 80.2 },
  { code: 'NS', name: 'Nova Scotia', col: 8, row: 2, pop2025: 1095157, popGrowth: 1.44, gdpB2024: 65.3, gdpPerCap2024: 60517, unemp2025: 6.6, medianIncome2023: 62900, cpi2025: 2.1, homePrice: 448000, rent2br2025: 1710, cleanElec: 24, elecSource: 'Coal, Gas & Wind', lifeExp: 80.4 },
  { code: 'PE', name: 'Prince Edward Island', col: 8, row: 1, pop2025: 181594, popGrowth: 1.52, gdpB2024: 10.9, gdpPerCap2024: 60902, unemp2025: 8.0, medianIncome2023: 64500, cpi2025: 1.4, homePrice: 380000, rent2br2025: 1331, cleanElec: 98, elecSource: 'Wind (~95% local)', lifeExp: 80.9 },
  { code: 'NL', name: 'Newfoundland & Labrador', col: 7, row: 1, pop2025: 550202, popGrowth: 0.65, gdpB2024: 41.7, gdpPerCap2024: 76346, unemp2025: 10.1, medianIncome2023: 65700, cpi2025: 1.4, homePrice: 338000, rent2br2025: 1194, cleanElec: 96, elecSource: 'Hydro (~96%)', lifeExp: 79.2 },
  { code: 'YT', name: 'Yukon', col: 1, row: 1, pop2025: 48150, popGrowth: 1.57, gdpB2024: 4.4, gdpPerCap2024: 92815, unemp2025: 4.2, medianIncome2023: 84500, cpi2025: 3.2, homePrice: 699000, rent2br2025: 1675, cleanElec: 82, elecSource: 'Hydro (~78%)', lifeExp: 81.4 },
  { code: 'NT', name: 'Northwest Territories', col: 2, row: 1, pop2025: 45777, popGrowth: 1.78, gdpB2024: 5.3, gdpPerCap2024: 117746, unemp2025: 5.0, medianIncome2023: 102100, cpi2025: 2.3, homePrice: 542075, rent2br2025: 2109, cleanElec: 36, elecSource: 'Diesel/Gas & Hydro', lifeExp: 79.1 },
  { code: 'NU', name: 'Nunavut', col: 4, row: 1, pop2025: 41833, popGrowth: 1.54, gdpB2024: 5.2, gdpPerCap2024: 126214, unemp2025: 10.3, medianIncome2023: 90800, cpi2025: 0.8, homePrice: 570000, rent2br2025: 3025, cleanElec: 2, elecSource: 'Diesel microgrids', lifeExp: 70.8 },
];

export const REGION_METRICS = [
  { key: 'gdpPerCap2024', label: 'GDP per Capita', unit: 'CAD', format: (v) => `$${Math.round(v / 1000)}k`, full: (v) => `$${v.toLocaleString('en-CA')}`, source: 'StatCan Table 36-10-0222-01 (2024)', palette: 'teal' },
  { key: 'rent2br2025', label: '2-BR Rent', unit: 'CAD/mo', format: (v) => `$${v.toLocaleString('en-CA')}`, full: (v) => `$${v.toLocaleString('en-CA')}/mo`, source: 'CMHC Rental Market Report (Oct 2025)', palette: 'red' },
  { key: 'homePrice', label: 'Home Price', unit: 'CAD', format: (v) => `$${Math.round(v / 1000)}k`, full: (v) => `$${v.toLocaleString('en-CA')}`, source: 'CREA / Local Boards (2024–2025)', palette: 'red' },
  { key: 'medianIncome2023', label: 'Median Income', unit: 'CAD', format: (v) => `$${Math.round(v / 1000)}k`, full: (v) => `$${v.toLocaleString('en-CA')}`, source: 'StatCan CIS Table 11-10-0190-01 (2023)', palette: 'teal' },
  { key: 'unemp2025', label: 'Unemployment', unit: '%', format: (v) => `${v.toFixed(1)}%`, full: (v) => `${v.toFixed(1)}%`, source: 'StatCan LFS Table 14-10-0327-01 (2025)', palette: 'ochre' },
  { key: 'cleanElec', label: 'Clean Grid %', unit: '%', format: (v) => `${v}%`, full: (v) => `${v}%`, source: 'CER / ECCC Energy Profiles (2024)', palette: 'green' },
  { key: 'popGrowth', label: 'Pop. Growth', unit: '%', format: (v) => `+${v.toFixed(2)}%`, full: (v) => `+${v.toFixed(2)}% YoY`, source: 'StatCan Table 17-10-0009-01 (Jul 2024–25)', palette: 'navy' },
  { key: 'lifeExp', label: 'Life Expectancy', unit: 'yrs', format: (v) => `${v.toFixed(1)}`, full: (v) => `${v.toFixed(1)} yrs`, source: 'StatCan 13-10-0114/0140 (2021–2023)', palette: 'teal' },
];

export const TOP_CMAS_HOUSING = [
  { cma: 'Vancouver', hpi2025: 1140000, rent2024: 2311, rent2025: 2363, source: 'REBGV / CMHC Oct 2025' },
  { cma: 'Toronto (GTA)', hpi2025: 962300, rent2024: 1979, rent2025: 2046, source: 'TRREB / CMHC Oct 2025' },
  { cma: 'Ottawa', hpi2025: 658943, rent2024: 1863, rent2025: 1926, source: 'OREB / CMHC Oct 2025' },
  { cma: 'Halifax', hpi2025: 602079, rent2024: 1712, rent2025: 1826, source: 'NSAR / CMHC Oct 2025' },
  { cma: 'Montreal', hpi2025: 573300, rent2024: 1256, rent2025: 1346, source: 'QPAREB / CMHC Oct 2025' },
  { cma: 'Calgary', hpi2025: 571600, rent2024: 1835, rent2025: 1914, source: 'CREB / CMHC Oct 2025' },
];
