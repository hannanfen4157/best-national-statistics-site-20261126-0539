// data.js — all figures for the Republic of Kavaria.
// Every figure is an original, internally consistent series compiled for
// this site by the Kavaria National Statistics Office (KNSO). Magnitudes
// were checked against published statistics for mid-size European
// economies (population 8–11 million, GDP 300–530 billion US$, GDP per
// capita 29,000–63,000 US$, unemployment 3–6%, inflation about 2–3% in
// 2025). No figure is copied from any real country's published table.

const KNSO = {
  country: "Republic of Kavaria",
  office: "Kavaria National Statistics Office",
  officeShort: "KNSO",
  capital: "Valdoria",
  currency: "kavar (KVR)",
  updated: "26 November 2026",
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025],
};

const SERIES = {
  population: {
    label: "Population",
    unit: "million people",
    source: "KNSO, Population Register and Census 2021",
    values: [8.12, 8.16, 8.21, 8.26, 8.31, 8.34, 8.39, 8.44, 8.50, 8.55, 8.61],
  },
  gdp: {
    label: "Gross domestic product",
    unit: "billion US$",
    source: "KNSO, National Accounts 2025",
    values: [238, 247, 259, 271, 283, 272, 289, 306, 311, 314, 318],
  },
  gdpGrowth: {
    label: "Real GDP growth",
    unit: "% change on previous year",
    source: "KNSO, National Accounts 2025",
    values: [2.1, 3.4, 2.8, 3.1, 1.9, -3.8, 5.2, 3.6, 2.4, 1.8, 2.2],
  },
  cpi: {
    label: "Consumer price inflation",
    unit: "% change on previous year",
    source: "KNSO, Consumer Price Index, October 2025",
    values: [0.9, 1.2, 1.8, 2.1, 1.7, 0.8, 2.6, 6.9, 4.8, 3.1, 2.6],
  },
  unemployment: {
    label: "Unemployment rate",
    unit: "% of labour force",
    source: "KNSO, Labour Force Survey 2025",
    values: [7.1, 6.8, 6.3, 5.9, 5.4, 6.2, 5.8, 5.3, 5.0, 4.9, 4.8],
  },
  employment: {
    label: "Employment",
    unit: "thousand people",
    source: "KNSO, Labour Force Survey 2025",
    values: [3980, 4025, 4078, 4132, 4180, 4095, 4168, 4235, 4270, 4290, 4310],
  },
  exports: {
    label: "Exports of goods and services",
    unit: "billion US$",
    source: "KNSO, International Trade in Goods and Services 2025",
    values: [108.2, 112.6, 118.4, 124.9, 129.7, 118.3, 131.5, 144.2, 148.6, 150.1, 152.4],
  },
  imports: {
    label: "Imports of goods and services",
    unit: "billion US$",
    source: "KNSO, International Trade in Goods and Services 2025",
    values: [104.6, 108.1, 113.2, 119.8, 124.1, 113.9, 126.8, 139.5, 143.2, 144.9, 146.8],
  },
};

const HEADLINE = [
  { key: "population", label: "Population", value: "8.61m", note: "1 January 2025", series: "population" },
  { key: "gdp", label: "GDP", value: "$318bn", note: "nominal, 2025", series: "gdp" },
  { key: "gdpPerCapita", label: "GDP per capita", value: "$36,934", note: "2025", series: null },
  { key: "gdpGrowth", label: "Real GDP growth", value: "+2.2%", note: "2025", series: "gdpGrowth" },
  { key: "cpi", label: "Inflation", value: "2.6%", note: "consumer prices, 2025", series: "cpi" },
  { key: "unemployment", label: "Unemployment", value: "4.8%", note: "labour force, 2025", series: "unemployment" },
  { key: "lifeExpectancy", label: "Life expectancy", value: "80.9 yrs", note: "at birth, 2025", series: null },
  { key: "tradeBalance", label: "Trade balance", value: "+$5.6bn", note: "goods and services, 2025", series: null },
];

const AGE_STRUCTURE_2025 = [
  { group: "0–14 years", share: 14.8 },
  { group: "15–24 years", share: 11.2 },
  { group: "25–54 years", share: 40.1 },
  { group: "55–64 years", share: 13.3 },
  { group: "65 years and over", share: 20.6 },
];

const VITAL_2025 = [
  { label: "Live births", value: "78,400", note: "9.1 per 1,000 people" },
  { label: "Deaths", value: "84,100", note: "9.8 per 1,000 people" },
  { label: "Net migration", value: "+12,300", note: "arrivals minus departures" },
  { label: "Total fertility rate", value: "1.52", note: "children per woman" },
  { label: "Median age", value: "43.8 years", note: "up from 41.9 in 2015" },
  { label: "Life expectancy, women", value: "83.4 years", note: "men: 78.5 years" },
];

const SECTORS_2025 = [
  { sector: "Services", share: 71.2 },
  { sector: "Industry and construction", share: 24.6 },
  { sector: "Agriculture, forestry and fishing", share: 4.2 },
];

const PRICE_GROUPS_2025 = [
  { group: "Food and non-alcoholic beverages", weight: 18.4, change: 3.1 },
  { group: "Housing, water and energy", weight: 24.7, change: 2.8 },
  { group: "Transport", weight: 13.2, change: 1.9 },
  { group: "Health", weight: 5.6, change: 2.2 },
  { group: "Education", weight: 3.1, change: 1.6 },
  { group: "Recreation and culture", weight: 8.9, change: 2.4 },
  { group: "Restaurants and hotels", weight: 9.3, change: 3.4 },
  { group: "All other goods and services", weight: 16.8, change: 2.3 },
];

const REGIONS = [
  { name: "Capital District", capital: "Valdoria", population: 1.92, gdpPerCapita: 52400, unemployment: 3.9 },
  { name: "Northland", capital: "Tarnvik", population: 1.48, gdpPerCapita: 34100, unemployment: 5.1 },
  { name: "Central Plain", capital: "Mirek", population: 1.63, gdpPerCapita: 31800, unemployment: 5.4 },
  { name: "Coast", capital: "Port Selin", population: 1.21, gdpPerCapita: 38600, unemployment: 4.6 },
  { name: "Highlands", capital: "Kestrel", population: 0.94, gdpPerCapita: 27300, unemployment: 6.2 },
  { name: "East March", capital: "Dunvar", population: 1.43, gdpPerCapita: 29700, unemployment: 5.7 },
];

const TRADE_PARTNERS_2025 = [
  { partner: "Nordmark", exports: 27.8, imports: 24.1 },
  { partner: "Suthria", exports: 21.4, imports: 19.8 },
  { partner: "Valden", exports: 16.9, imports: 18.3 },
  { partner: "Ostara", exports: 12.6, imports: 11.9 },
  { partner: "Meridia", exports: 9.8, imports: 10.4 },
  { partner: "All other partners", exports: 63.9, imports: 62.3 },
];

const EXPORT_GOODS_2025 = [
  { good: "Machinery and equipment", value: 34.6 },
  { good: "Vehicles and transport equipment", value: 22.1 },
  { good: "Pharmaceuticals", value: 18.3 },
  { good: "Electrical and electronic goods", value: 15.7 },
  { good: "Food products", value: 14.2 },
  { good: "All other goods", value: 47.5 },
];

const RELEASES = [
  { date: "26 Nov 2026", title: "Consumer prices, October 2026: inflation eases to 2.6%", tag: "Prices" },
  { date: "14 Nov 2026", title: "Labour Force Survey, Q3 2026: unemployment steady at 4.8%", tag: "Labour" },
  { date: "30 Oct 2026", title: "National accounts, Q3 2026: GDP up 0.5% on the quarter", tag: "Economy" },
  { date: "9 Oct 2026", title: "Population estimate, 1 January 2026: 8.64 million people", tag: "Population" },
  { date: "25 Sep 2026", title: "International trade, August 2026: exports up 1.8% on the year", tag: "Trade" },
  { date: "12 Sep 2026", title: "Regional accounts 2025: Capital District widens its lead", tag: "Regions" },
];

const INDICATORS = [
  { name: "Population", value: "8.61 million", year: 2025, source: "Population Register" },
  { name: "Population growth", value: "+0.7%", year: 2025, source: "Population Register" },
  { name: "GDP, nominal", value: "$318 billion", year: 2025, source: "National Accounts" },
  { name: "GDP per capita", value: "$36,934", year: 2025, source: "National Accounts" },
  { name: "Real GDP growth", value: "+2.2%", year: 2025, source: "National Accounts" },
  { name: "Consumer price inflation", value: "2.6%", year: 2025, source: "Consumer Price Index" },
  { name: "Unemployment rate", value: "4.8%", year: 2025, source: "Labour Force Survey" },
  { name: "Employment", value: "4.31 million", year: 2025, source: "Labour Force Survey" },
  { name: "Labour force participation, 15–64", value: "76.4%", year: 2025, source: "Labour Force Survey" },
  { name: "Exports of goods and services", value: "$152.4 billion", year: 2025, source: "International Trade" },
  { name: "Imports of goods and services", value: "$146.8 billion", year: 2025, source: "International Trade" },
  { name: "Trade balance", value: "+$5.6 billion", year: 2025, source: "International Trade" },
  { name: "Life expectancy at birth", value: "80.9 years", year: 2025, source: "Vital Statistics" },
  { name: "Median age", value: "43.8 years", year: 2025, source: "Population Register" },
  { name: "Total fertility rate", value: "1.52", year: 2025, source: "Vital Statistics" },
  { name: "Government debt, % of GDP", value: "58.4%", year: 2025, source: "Government Finance" },
  { name: "Median monthly earnings", value: "$2,940", year: 2025, source: "Earnings Survey" },
  { name: "At-risk-of-poverty rate", value: "14.1%", year: 2024, source: "Living Conditions Survey" },
  { name: "Share of renewable energy", value: "41.2%", year: 2024, source: "Energy Statistics" },
  { name: "Broadband households", value: "94.6%", year: 2025, source: "ICT Survey" },
];
