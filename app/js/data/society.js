// Demographics, Labour Wages, Energy & Climate, Health/Education, Release Calendar & Catalog.
// Loaded on demand for #/people, #/energy, and #/catalog.

export const AGE_COHORTS = [
  { group: '80+', total2024: 1883901, total2025: 1961402, menPct: 43.2, womenPct: 56.8 },
  { group: '70–79', total2024: 3507937, total2025: 3654035, menPct: 47.4, womenPct: 52.6 },
  { group: '60–69', total2024: 5153608, total2025: 5200235, menPct: 49.0, womenPct: 51.0 },
  { group: '50–59', total2024: 4934671, total2025: 4891236, menPct: 49.7, womenPct: 50.3 },
  { group: '40–49', total2024: 5324643, total2025: 5446459, menPct: 50.2, womenPct: 49.8 },
  { group: '30–39', total2024: 6074667, total2025: 6202460, menPct: 51.0, womenPct: 49.0 },
  { group: '20–29', total2024: 5729117, total2025: 5682549, menPct: 52.1, womenPct: 47.9 },
  { group: '10–19', total2024: 4534110, total2025: 4564606, menPct: 51.4, womenPct: 48.6 },
  { group: '0–9', total2024: 4019939, total2025: 4006000, menPct: 51.2, womenPct: 48.8 },
];

export const DEMOGRAPHIC_COMPONENTS = [
  { period: '2022/23', births: 352694, deaths: 333061, natural: 19633, immigrants: 468913, netNpr: 650239, netIntl: 1057443 },
  { period: '2023/24', births: 362014, deaths: 330185, natural: 31829, immigrants: 464344, netNpr: 703206, netIntl: 1108060 },
  { period: '2024/25', births: 369003, deaths: 331304, natural: 37699, immigrants: 435551, netNpr: 34305, netIntl: 408690 },
];

export const SECTOR_WAGES = [
  { sector: 'Utilities', wage2024: 52.85, wage2025: 55.90, weekly2025: 2186 },
  { sector: 'Mining, oil & gas', wage2024: 50.09, wage2025: 51.34, weekly2025: 2488 },
  { sector: 'Professional & tech', wage2024: 47.50, wage2025: 48.60, weekly2025: 1740 },
  { sector: 'Public administration', wage2024: 44.56, wage2025: 46.39, weekly2025: 1712 },
  { sector: 'Finance & insurance', wage2024: 42.80, wage2025: 44.24, weekly2025: 1762 },
  { sector: 'Construction', wage2024: 36.66, wage2025: 37.86, weekly2025: 1620 },
  { sector: 'All Industries Average', wage2024: 35.20, wage2025: 36.40, weekly2025: 1320 },
  { sector: 'Manufacturing', wage2024: 34.32, wage2025: 35.21, weekly2025: 1390 },
  { sector: 'Health care & social', wage2024: 33.44, wage2025: 34.81, weekly2025: 1193 },
  { sector: 'Wholesale & retail trade', wage2024: 27.10, wage2025: 27.59, weekly2025: 780 },
  { sector: 'Accommodation & food', wage2024: 20.58, wage2025: 20.98, weekly2025: 535 },
];

export const ELECTRICITY_MIX_2025 = [
  { source: 'Hydroelectricity', twh: 343.4, share: 54.9, clean: true, color: '#0E6F7A' },
  { source: 'Combustible fuels (Gas/Coal/Bio)', twh: 143.4, share: 22.9, clean: false, color: '#8C6D46' },
  { source: 'Nuclear', twh: 81.6, share: 13.1, clean: true, color: '#1C3D5A' },
  { source: 'Wind & Solar', twh: 56.5, share: 9.0, clean: true, color: '#24724A' },
];

export const GHG_TRAJECTORY = [
  { year: '1990', mt: 608 },
  { year: '2000', mt: 749 },
  { year: '2005', mt: 763 },
  { year: '2010', mt: 732 },
  { year: '2015', mt: 743 },
  { year: '2019', mt: 748 },
  { year: '2020', mt: 681 },
  { year: '2021', mt: 691 },
  { year: '2022', mt: 696 },
  { year: '2023', mt: 687 },
  { year: '2024', mt: 685 },
];

export const SOCIETY_BENCHMARKS = [
  { label: 'Health Spending (2026 Forecast)', value: '$10,398 / cap', detail: '$433B total · 12.8% of GDP (+4.8% YoY)', source: 'CIHI National Health Expenditure Trends · 2026' },
  { label: 'Active Physicians Supply', value: '2.41 / 1,000', detail: '241 per 100k (~100k physicians; +3.7% in 2025)', source: 'CIHI Supply, Distribution & Migration · 2025' },
  { label: 'Tertiary Education (Age 25–64)', value: '63.9%', detail: '#1 in G7 (OECD average: 42.7%)', source: 'OECD Education at a Glance / StatCan 37-10-0130 · 2024' },
  { label: 'R&D Intensity (GERD / GDP)', value: '1.8% GDP', detail: '2022: 1.8% · 2023: 1.9% · 2024: 1.8%', source: 'StatCan Table 27-10-0359-01 · 2024' },
];

export const RELEASE_CALENDAR_2026 = [
  { date: '2026-12-14', series: 'Consumer Price Index (Nov 2026)', agency: 'Statistics Canada', tableId: '18-10-0004-01', time: '8:30 a.m. ET', status: 'Scheduled' },
  { date: '2026-12-14', series: 'Monthly Survey of Manufacturing (Oct 2026)', agency: 'Statistics Canada', tableId: '16-10-0047-01', time: '8:30 a.m. ET', status: 'Scheduled' },
  { date: '2026-12-08', series: 'Canadian International Merchandise Trade (Oct 2026)', agency: 'Statistics Canada', tableId: '12-10-0011-01', time: '8:30 a.m. ET', status: 'Scheduled' },
  { date: '2026-11-16', series: 'Consumer Price Index (Oct 2026: +3.1% YoY)', agency: 'Statistics Canada', tableId: '18-10-0004-01', time: '8:30 a.m. ET', status: 'Published' },
  { date: '2026-11-13', series: 'Monthly Survey of Manufacturing (Sep 2026)', agency: 'Statistics Canada', tableId: '16-10-0047-01', time: '8:30 a.m. ET', status: 'Published' },
  { date: '2026-11-04', series: 'International Merchandise Trade (Sep 2026)', agency: 'Statistics Canada', tableId: '12-10-0011-01', time: '8:30 a.m. ET', status: 'Published' },
  { date: '2026-10-28', series: 'Policy Interest Rate Announcement (2.50%, +25 bps)', agency: 'Bank of Canada', tableId: 'BoC Policy', time: '9:45 a.m. ET', status: 'Published' },
  { date: '2026-09-23', series: 'Quarterly Population Estimates (Jul 1, 2026: 41.80M)', agency: 'Statistics Canada', tableId: '17-10-0009-01', time: '8:30 a.m. ET', status: 'Published' },
  { date: '2026-08-28', series: 'National Economic Accounts GDP (Q2 2026: +3.3% SAAR)', agency: 'Statistics Canada', tableId: '36-10-0104-01', time: '8:30 a.m. ET', status: 'Published' },
];

export const DATA_CATALOG = [
  { id: 'gdp-quarterly', domain: 'Economy', title: 'Gross domestic product, income & expenditure (quarterly)', latest: '+3.3% SAAR (Q2 2026)', source: 'Statistics Canada', tableId: '36-10-0104-01', year: '2026', datasetKey: 'gdp_quarterly' },
  { id: 'gdp-industry', domain: 'Economy', title: 'Real GDP at basic prices by NAICS industry (chained 2017$)', latest: '$2,332.9B (2025)', source: 'Statistics Canada', tableId: '36-10-0434-03', year: '2025', datasetKey: 'gdp_industry' },
  { id: 'gdp-provincial', domain: 'Regions', title: 'Provincial & territorial expenditure-based nominal GDP', latest: '$3,109.1B (2024)', source: 'Statistics Canada', tableId: '36-10-0222-01', year: '2024', datasetKey: 'regions' },
  { id: 'boc-rate', domain: 'Economy', title: 'Bank of Canada target for the overnight rate', latest: '2.50% (Oct 28, 2026)', source: 'Bank of Canada', tableId: 'BoC-V39079', year: '2026', datasetKey: 'boc_rate' },
  { id: 'merch-trade', domain: 'Economy', title: 'International merchandise trade, balance-of-payments basis', latest: '-$31.3B bal. (2025)', source: 'Statistics Canada', tableId: '12-10-0011-01', year: '2025', datasetKey: 'trade' },
  { id: 'cpi-monthly', domain: 'Prices', title: 'Consumer Price Index, monthly, 8 major components', latest: '+3.1% YoY (Oct 2026)', source: 'Statistics Canada', tableId: '18-10-0004-01', year: '2026', datasetKey: 'cpi_components' },
  { id: 'cpi-annual', domain: 'Prices', title: 'Consumer Price Index, annual average (2002=100)', latest: '164.2 (+2.1%, 2025)', source: 'Statistics Canada', tableId: '18-10-0005-01', year: '2025', datasetKey: 'cpi_annual' },
  { id: 'cpi-weights', domain: 'Prices', title: 'Consumer Price Index official basket weights', latest: 'Shelter 28.3% (2025)', source: 'Statistics Canada', tableId: '18-10-0007-01', year: '2025', datasetKey: 'cpi_components' },
  { id: 'pop-quarterly', domain: 'Population', title: 'Population estimates, quarterly (postcensal revised)', latest: '41,798,407 (Jul 2026)', source: 'Statistics Canada', tableId: '17-10-0009-01', year: '2026', datasetKey: 'regions' },
  { id: 'pop-age', domain: 'Population', title: 'Population estimates on July 1, by age cohort & gender', latest: 'Median 40.6 yrs (2025)', source: 'Statistics Canada', tableId: '17-10-0005-01', year: '2025', datasetKey: 'age_cohorts' },
  { id: 'pop-components', domain: 'Population', title: 'Components of demographic growth (births, deaths, migration)', latest: '+408.7k net intl (24/25)', source: 'Statistics Canada', tableId: '17-10-0008-01', year: '2025', datasetKey: 'demographics' },
  { id: 'lfs-main', domain: 'Labour', title: 'Labour Force Survey characteristics (seasonally adjusted)', latest: '6.7% unemp. (Oct 2026)', source: 'Statistics Canada', tableId: '14-10-0287-01', year: '2026', datasetKey: 'regions' },
  { id: 'lfs-wages', domain: 'Labour', title: 'Employee hourly wage rate & weekly earnings by NAICS', latest: '$36.40/hr avg (2025)', source: 'Statistics Canada', tableId: '14-10-0064-01', year: '2025', datasetKey: 'wages' },
  { id: 'cis-income', domain: 'Regions', title: 'Canadian Income Survey, median after-tax income by province', latest: '$74,200 (2023)', source: 'Statistics Canada', tableId: '11-10-0190-01', year: '2023', datasetKey: 'regions' },
  { id: 'cmhc-rent', domain: 'Housing', title: 'Purpose-built 2-bedroom apartment average rents (CMAs)', latest: '$1,550/mo (Oct 2025)', source: 'CMHC', tableId: 'CMHC-RMR-2025', year: '2025', datasetKey: 'cma_housing' },
  { id: 'elec-mix', domain: 'Energy', title: 'Monthly & annual electric power generation by source', latest: '625.2 TWh (2025)', source: 'Statistics Canada / CER', tableId: '25-10-0015-01', year: '2025', datasetKey: 'electricity' },
  { id: 'ghg-nir', domain: 'Energy', title: 'National Inventory Report greenhouse gas emissions', latest: '685 Mt CO2e (2024)', source: 'ECCC', tableId: 'ECCC-NIR-2026', year: '2024', datasetKey: 'ghg' },
  { id: 'health-nhex', domain: 'Society', title: 'National Health Expenditure Trends & physician supply', latest: '$10,398/cap (2026 est.)', source: 'CIHI', tableId: 'CIHI-NHEX-2026', year: '2026', datasetKey: 'society' },
];
