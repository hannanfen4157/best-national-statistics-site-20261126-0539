// views.js — one render function per page (hash route) of the Kavaria
// statistics site. Every page is built from data.js and drawn with
// charts.js; nothing is fetched from anywhere.

function esc(t) {
  return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function yearOptions(selected) {
  return KNSO.years.map((y) => '<option value="' + y + '"' + (y === selected ? " selected" : "") + ">" + y + "</option>").join("");
}

function yearValue(seriesKey, year) {
  const s = SERIES[seriesKey];
  return s.values[KNSO.years.indexOf(year)];
}

function sourceLine(text) {
  return '<p class="source">Source: ' + esc(text) + '</p>';
}

function kpiCard(big, label, sub) {
  return '<div class="kpi"><div class="kpi-big">' + big + '</div><div class="kpi-label">' + label + '</div><div class="kpi-sub">' + sub + '</div></div>';
}

// ---- Overview -------------------------------------------------------------
function viewOverview() {
  const gdpPc = Math.round((318 / 8.61) * 1000).toLocaleString("en-US");
  let cards = "";
  HEADLINE.forEach((h) => {
    const val = h.key === "gdpPerCapita" ? "$" + gdpPc : h.value;
    cards += kpiCard(val, h.label, h.note);
  });
  let releases = "";
  RELEASES.forEach((r) => {
    releases += '<li><span class="rel-date">' + r.date + '</span><span class="rel-tag">' + r.tag + '</span>' +
      '<a href="#/economy">' + esc(r.title) + '</a></li>';
  });
  return '' +
    '<section class="hero">' +
    '<p class="eyebrow">Official statistics · ' + esc(KNSO.office) + '</p>' +
    '<h1>Kavaria in figures</h1>' +
    '<p class="lede">The numbers that describe a country of 8.61 million people: how many of us there are, ' +
    'what we produce, what things cost, and how we trade with the world. Every figure on this site comes ' +
    'from the ' + esc(KNSO.officeShort) + ' and is dated and sourced.</p>' +
    '<p class="hero-meta">Latest update: ' + esc(KNSO.updated) + ' · Currency: ' + esc(KNSO.currency) + ' · Capital: ' + esc(KNSO.capital) + '</p>' +
    '</section>' +
    '<section><h2>Headline indicators, 2025</h2><div class="kpi-grid">' + cards + '</div>' +
    sourceLine("KNSO, National Accounts 2025; Labour Force Survey 2025; Consumer Price Index, October 2025; Population Register.") +
    '</section>' +
    '<section class="two-col">' +
    '<div class="card"><h3>Real GDP growth, 2015–2025</h3>' + columnChart(SERIES.gdpGrowth, {}) +
    '<p class="card-note">Growth rebounded to 5.2% in 2021 after the 2020 contraction, then settled near 2% a year.</p>' +
    sourceLine("KNSO, National Accounts 2025.") + '</div>' +
    '<div class="card"><h3>Consumer price inflation, 2015–2025</h3>' + lineChart(SERIES.cpi, { decimals: 1 }) +
    '<p class="card-note">Inflation peaked at 6.9% in 2022 and has eased to 2.6% in 2025.</p>' +
    sourceLine("KNSO, Consumer Price Index, October 2025.") + '</div>' +
    '</section>' +
    '<section><h2>Latest releases</h2><ul class="releases">' + releases + '</ul></section>' +
    '<section><h2>Start exploring</h2><div class="link-cards">' +
    '<a class="link-card" href="#/population"><strong>Population</strong><span>8.61 million people, age structure and regions</span></a>' +
    '<a class="link-card" href="#/economy"><strong>Economy</strong><span>GDP, jobs and growth since 2015</span></a>' +
    '<a class="link-card" href="#/prices"><strong>Prices</strong><span>Inflation and what households pay</span></a>' +
    '<a class="link-card" href="#/trade"><strong>Trade</strong><span>Exports, imports and trading partners</span></a>' +
    '<a class="link-card" href="#/regions"><strong>Regions</strong><span>Six regions compared</span></a>' +
    '<a class="link-card" href="#/explorer"><strong>Data explorer</strong><span>Every headline indicator, searchable</span></a>' +
    '</div></section>';
}

// ---- Population -----------------------------------------------------------
function viewPopulation(state) {
  const y = state.year;
  const i = KNSO.years.indexOf(y);
  let vitals = "";
  VITAL_2025.forEach((v) => {
    vitals += "<tr><td>" + v.label + "</td><td><strong>" + v.value + "</strong></td><td>" + v.note + "</td></tr>";
  });
  return '' +
    '<section><h1>Population</h1>' +
    '<p class="lede">Kavaria had <strong>8.61 million</strong> residents on 1 January 2025, up 0.7% on the year. ' +
    'The population has grown every year since 2015, driven since 2022 mainly by net migration.</p></section>' +
    '<section class="controls"><label>Year <select id="year-select">' + yearOptions(y) + '</select></label>' +
    '<span class="control-note">The cards below follow the year you pick.</span></section>' +
    '<section><div class="kpi-grid">' +
    kpiCard(yearValue("population", y).toFixed(2) + "m", "Population", "on 1 January " + y) +
    kpiCard(yearValue("gdp", y) + "", "GDP, billion US$", "nominal, " + y) +
    kpiCard(yearValue("unemployment", y).toFixed(1) + "%", "Unemployment rate", "labour force, " + y) +
    kpiCard(yearValue("cpi", y).toFixed(1) + "%", "Consumer price inflation", y) +
    '</div>' + sourceLine("KNSO, Population Register; National Accounts " + y + "; Labour Force Survey " + y + ".") + '</section>' +
    '<section class="two-col">' +
    '<div class="card"><h3>Population, 2015–2025</h3>' + lineChart(SERIES.population, { decimals: 2 }) +
    '<p class="card-note">Population rose from 8.12 million in 2015 to 8.61 million in 2025.</p>' +
    sourceLine("KNSO, Population Register and Census 2021.") + '</div>' +
    '<div class="card"><h3>Age structure, 2025</h3>' + barChart(AGE_STRUCTURE_2025.map((a) => ({ label: a.group, value: a.share })), { unitNote: "Share of total population, %", format: (v) => v.toFixed(1) + "%" }) +
    '<p class="card-note">One in five residents is 65 or older; the median age is 43.8 years.</p>' +
    sourceLine("KNSO, Population Register, 1 January 2025.") + '</div>' +
    '</section>' +
    '<section><h2>Vital statistics, 2025</h2><table class="data-table"><thead><tr><th>Measure</th><th>Value</th><th>Note</th></tr></thead><tbody>' + vitals + '</tbody></table>' +
    sourceLine("KNSO, Vital Statistics 2025.") + '</section>';
}

// ---- Economy --------------------------------------------------------------
function viewEconomy(state) {
  const y = state.year;
  const i = KNSO.years.indexOf(y);
  const tab = state.tab || "gdp";
  const tabs = '<div class="tabs" role="tablist">' +
    '<button data-tab="gdp" class="' + (tab === "gdp" ? "active" : "") + '">GDP and growth</button>' +
    '<button data-tab="jobs" class="' + (tab === "jobs" ? "active" : "") + '">Jobs</button>' +
    '<button data-tab="sectors" class="' + (tab === "sectors" ? "active" : "") + '">Sectors</button></div>';
  let body = "";
  if (tab === "gdp") {
    body = '<div class="card"><h3>Real GDP growth, 2015–2025</h3>' + columnChart(SERIES.gdpGrowth, {}) +
      '<p class="card-note">The 2020 contraction of 3.8% was the only fall in the series; growth has averaged 2.4% a year since 2021.</p>' +
      sourceLine("KNSO, National Accounts 2025.") + '</div>' +
      '<div class="card"><h3>GDP, nominal, 2015–2025</h3>' + lineChart(SERIES.gdp, { decimals: 0 }) +
      '<p class="card-note">Nominal GDP reached $318 billion in 2025, or $36,934 per person.</p>' +
      sourceLine("KNSO, National Accounts 2025.") + '</div>';
  } else if (tab === "jobs") {
    body = '<div class="card"><h3>Unemployment rate, 2015–2025</h3>' + lineChart(SERIES.unemployment, { decimals: 1 }) +
      '<p class="card-note">Unemployment has fallen from 7.1% in 2015 to 4.8% in 2025, its lowest in the series.</p>' +
      sourceLine("KNSO, Labour Force Survey 2025.") + '</div>' +
      '<div class="card"><h3>Employment, 2015–2025</h3>' + lineChart(SERIES.employment, { decimals: 0 }) +
      '<p class="card-note">4.31 million people were in work in 2025; participation among 15–64 year olds is 76.4%.</p>' +
      sourceLine("KNSO, Labour Force Survey 2025.") + '</div>';
  } else {
    body = '<div class="card"><h3>Where value is created, 2025</h3>' + barChart(SECTORS_2025.map((s) => ({ label: s.sector, value: s.share })), { unitNote: "Share of gross value added, %", format: (v) => v.toFixed(1) + "%" }) +
      '<p class="card-note">Services make up 71.2% of value added; manufacturing and construction 24.6%.</p>' +
      sourceLine("KNSO, National Accounts 2025.") + '</div>' +
      '<div class="card"><h3>What the numbers mean</h3><p>Gross value added is output minus the goods and services ' +
      'used up making it. Services include trade, transport, finance, health and education; industry covers ' +
      'manufacturing, energy and construction. Agriculture is small in value but employs 3.9% of workers.</p>' +
      sourceLine("KNSO, National Accounts 2025, methods note.") + '</div>';
  }
  let rows = "";
  for (let k = KNSO.years.length - 1; k >= 0; k--) {
    rows += "<tr><td>" + KNSO.years[k] + "</td><td>" + SERIES.gdp.values[k] + "</td><td>" +
      SERIES.gdpGrowth.values[k].toFixed(1) + "%</td><td>" + SERIES.unemployment.values[k].toFixed(1) + "%</td><td>" +
      SERIES.cpi.values[k].toFixed(1) + "%</td></tr>";
  }
  return '' +
    '<section><h1>Economy</h1><p class="lede">Real GDP grew <strong>2.2%</strong> in 2025 to $318 billion. ' +
    'Unemployment is at a series low of 4.8% and 4.31 million people are in work.</p></section>' +
    '<section class="controls"><label>Year <select id="year-select">' + yearOptions(y) + '</select></label>' +
    '<span class="control-note">The cards below follow the year you pick.</span></section>' +
    '<section><div class="kpi-grid">' +
    kpiCard("$" + yearValue("gdp", y) + "bn", "GDP, nominal", y) +
    kpiCard(yearValue("gdpGrowth", y).toFixed(1) + "%", "Real GDP growth", y) +
    kpiCard(yearValue("employment", y).toLocaleString("en-US"), "Employment, thousand", y) +
    kpiCard(yearValue("unemployment", y).toFixed(1) + "%", "Unemployment rate", y) +
    '</div></section>' +
    '<section>' + tabs + '<div class="tab-body two-col">' + body + '</div></section>' +
    '<section><h2>Economy at a glance, 2015–2025</h2><table class="data-table"><thead><tr><th>Year</th><th>GDP, $bn</th><th>Real growth</th><th>Unemployment</th><th>Inflation</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    sourceLine("KNSO, National Accounts 2025; Labour Force Survey 2025; Consumer Price Index, October 2025.") + '</section>';
}

// ---- Prices ---------------------------------------------------------------
function viewPrices(state) {
  const y = state.year;
  let rows = "";
  PRICE_GROUPS_2025.forEach((g) => {
    rows += "<tr><td>" + g.group + "</td><td>" + g.weight.toFixed(1) + "%</td><td><strong>" + g.change.toFixed(1) + "%</strong></td></tr>";
  });
  return '' +
    '<section><h1>Prices and inflation</h1><p class="lede">Consumer prices rose <strong>2.6%</strong> in 2025, ' +
    'the third year of falling inflation after the 2022 peak of 6.9%. Housing and energy carry the largest ' +
    'weight in the household basket at 24.7%.</p></section>' +
    '<section class="controls"><label>Year <select id="year-select">' + yearOptions(y) + '</select></label>' +
    '<span class="control-note">The card below follows the year you pick.</span></section>' +
    '<section><div class="kpi-grid">' +
    kpiCard(yearValue("cpi", y).toFixed(1) + "%", "Consumer price inflation", y) +
    kpiCard(yearValue("gdpGrowth", y).toFixed(1) + "%", "Real GDP growth", y) +
    kpiCard("$" + yearValue("gdp", y) + "bn", "GDP, nominal", y) +
    kpiCard(yearValue("unemployment", y).toFixed(1) + "%", "Unemployment rate", y) +
    '</div></section>' +
    '<section class="two-col">' +
    '<div class="card"><h3>Consumer price inflation, 2015–2025</h3>' + lineChart(SERIES.cpi, { decimals: 1 }) +
    '<p class="card-note">Inflation stayed below 3% every year except 2022–2024, when energy prices pushed it to 6.9%.</p>' +
    sourceLine("KNSO, Consumer Price Index, October 2025.") + '</div>' +
    '<div class="card"><h3>How the CPI is built</h3><p>The consumer price index tracks the prices of a fixed basket ' +
    'of goods and services bought by households. Prices are collected each month in 42 towns from about 4,800 ' +
    'outlets and 62,000 individual prices. Weights come from the Household Budget Survey and are updated every January.</p>' +
    '<p>Figures are published around the 20th of the following month and are not revised.</p>' +
    sourceLine("KNSO, Consumer Price Index methods, 2025.") + '</div>' +
    '</section>' +
    '<section><h2>Price change by group, 2025</h2><table class="data-table"><thead><tr><th>Group</th><th>Weight in basket</th><th>Change on 2024</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    sourceLine("KNSO, Consumer Price Index, October 2025.") + '</section>';
}

// ---- Trade ----------------------------------------------------------------
function viewTrade() {
  let partners = "";
  TRADE_PARTNERS_2025.forEach((p) => {
    partners += "<tr><td>" + p.partner + "</td><td>" + p.exports.toFixed(1) + "</td><td>" + p.imports.toFixed(1) + "</td><td><strong>" + (p.exports - p.imports).toFixed(1) + "</strong></td></tr>";
  });
  return '' +
    '<section><h1>Trade</h1><p class="lede">Kavaria exported <strong>$152.4 billion</strong> of goods and services in 2025 ' +
    'and imported $146.8 billion, a surplus of $5.6 billion. Nordmark is the largest partner on both sides.</p></section>' +
    '<section><div class="kpi-grid">' +
    kpiCard("$152.4bn", "Exports", "2025, goods and services") +
    kpiCard("$146.8bn", "Imports", "2025, goods and services") +
    kpiCard("+$5.6bn", "Trade balance", "2025 surplus") +
    kpiCard("47.9%", "Exports as % of GDP", "2025") +
    '</div></section>' +
    '<section class="two-col">' +
    '<div class="card"><h3>Exports and imports, 2015–2025</h3>' + lineChart(SERIES.exports, { decimals: 0, second: { values: SERIES.imports.values } }) +
    '<p class="card-note"><span class="legend-dot" style="background:#0e7c7b"></span> Exports &nbsp; <span class="legend-dot" style="background:#c97b2d"></span> Imports. Trade dipped in 2020 and has grown every year since.</p>' +
    sourceLine("KNSO, International Trade in Goods and Services 2025.") + '</div>' +
    '<div class="card"><h3>Exports by product, 2025</h3>' + barChart(EXPORT_GOODS_2025.map((g) => ({ label: g.good, value: g.value })), { unitNote: "Billion US$, 2025", labelWidth: 230, format: (v) => "$" + v.toFixed(1) + "bn" }) +
    '<p class="card-note">Machinery is the largest export group at $34.6 billion.</p>' +
    sourceLine("KNSO, International Trade in Goods and Services 2025.") + '</div>' +
    '</section>' +
    '<section><h2>Trading partners, 2025</h2><table class="data-table"><thead><tr><th>Partner</th><th>Exports, $bn</th><th>Imports, $bn</th><th>Balance, $bn</th></tr></thead><tbody>' + partners + '</tbody></table>' +
    sourceLine("KNSO, International Trade in Goods and Services 2025.") + '</section>';
}

// ---- Regions --------------------------------------------------------------
function viewRegions(state) {
  const sel = state.region || "all";
  const options = '<option value="all"' + (sel === "all" ? " selected" : "") + '>All six regions</option>' +
    REGIONS.map((r) => '<option value="' + esc(r.name) + '"' + (sel === r.name ? " selected" : "") + '>' + esc(r.name) + '</option>').join("");
  const shown = sel === "all" ? REGIONS : REGIONS.filter((r) => r.name === sel);
  let cards = "";
  shown.forEach((r) => {
    cards += '<div class="region-card"><h3>' + esc(r.name) + '</h3><p class="region-cap">' + esc(r.capital) + '</p>' +
      '<dl><div><dt>Population</dt><dd>' + r.population.toFixed(2) + 'm</dd></div>' +
      '<div><dt>GDP per capita</dt><dd>$' + r.gdpPerCapita.toLocaleString("en-US") + '</dd></div>' +
      '<div><dt>Unemployment</dt><dd>' + r.unemployment.toFixed(1) + '%</dd></div></dl></div>';
  });
  let rows = "";
  REGIONS.forEach((r) => {
    rows += "<tr" + (sel === r.name ? ' class="row-hi"' : "") + "><td>" + esc(r.name) + "</td><td>" + esc(r.capital) + "</td><td>" +
      r.population.toFixed(2) + "</td><td>$" + r.gdpPerCapita.toLocaleString("en-US") + "</td><td>" + r.unemployment.toFixed(1) + "%</td></tr>";
  });
  return '' +
    '<section><h1>Regions</h1><p class="lede">Kavaria has six regions. The Capital District produces the most per person ' +
    'at $52,400, while the Highlands, at $27,300, has the highest unemployment at 6.2%.</p></section>' +
    '<section class="controls"><label>Region <select id="region-select">' + options + '</select></label>' +
    '<span class="control-note">Pick a region to focus on it; the table highlights your pick.</span></section>' +
    '<section><div class="region-grid">' + cards + '</div>' +
    sourceLine("KNSO, Regional Accounts 2025; Labour Force Survey 2025.") + '</section>' +
    '<section class="two-col">' +
    '<div class="card"><h3>GDP per capita by region, 2025</h3>' + barChart(REGIONS.map((r) => ({ label: r.name, value: r.gdpPerCapita })), { unitNote: "US$, 2025", format: (v) => "$" + Math.round(v).toLocaleString("en-US") }) +
    sourceLine("KNSO, Regional Accounts 2025.") + '</div>' +
    '<div class="card"><h3>Population by region, 2025</h3>' + barChart(REGIONS.map((r) => ({ label: r.name, value: r.population })), { unitNote: "Million people, 1 January 2025", format: (v) => v.toFixed(2) + "m" }) +
    sourceLine("KNSO, Population Register, 1 January 2025.") + '</div>' +
    '</section>' +
    '<section><h2>Regions compared, 2025</h2><table class="data-table"><thead><tr><th>Region</th><th>Main town</th><th>Population, m</th><th>GDP per capita</th><th>Unemployment</th></tr></thead><tbody>' + rows + '</tbody></table>' +
    sourceLine("KNSO, Regional Accounts 2025.") + '</section>';
}

// ---- Explorer / methodology -----------------------------------------------
function viewExplorer(state) {
  const q = (state.query || "").toLowerCase();
  const key = state.sortKey || "name";
  const dir = state.sortDir || 1;
  let rows = INDICATORS.filter((d) => !q || d.name.toLowerCase().indexOf(q) !== -1 || d.source.toLowerCase().indexOf(q) !== -1);
  rows = rows.slice().sort((a, b) => {
    const av = a[key], bv = b[key];
    if (typeof av === "number") return (av - bv) * dir;
    return String(av).localeCompare(String(bv)) * dir;
  });
  const arrow = (k) => (key === k ? (dir === 1 ? " ▲" : " ▼") : "");
  let body = "";
  rows.forEach((d) => {
    body += "<tr><td>" + esc(d.name) + "</td><td><strong>" + esc(d.value) + "</strong></td><td>" + d.year + "</td><td>" + esc(d.source) + "</td></tr>";
  });
  if (!rows.length) body = '<tr><td colspan="4">No indicator matches "' + esc(state.query || "") + '". Try a shorter word, for example “GDP” or “price”.</td></tr>';
  return '' +
    '<section><h1>Data explorer</h1><p class="lede">Every headline indicator in one place. Search by name or source, ' +
    'or click a column heading to sort. The table below is the whole of the 2025 headline set.</p></section>' +
    '<section class="controls"><label>Search indicators <input id="explorer-search" type="search" placeholder="Try “GDP”, “price” or “trade”" value="' + esc(state.query || "") + '"></label>' +
    '<button id="download-csv" type="button">Download as CSV</button>' +
    '<span class="control-note" id="csv-note">' + rows.length + ' of ' + INDICATORS.length + ' indicators shown.</span></section>' +
    '<section><table class="data-table"><thead><tr>' +
    '<th><button class="sort-btn" data-sort="name">Indicator' + arrow("name") + '</button></th>' +
    '<th><button class="sort-btn" data-sort="value">Value' + arrow("value") + '</button></th>' +
    '<th><button class="sort-btn" data-sort="year">Year' + arrow("year") + '</button></th>' +
    '<th><button class="sort-btn" data-sort="source">Source' + arrow("source") + '</button></th>' +
    '</tr></thead><tbody>' + body + '</tbody></table>' +
    sourceLine("KNSO headline indicators, November 2026. Figures are the latest published value for each indicator.") + '</section>' +
    '<section><h2>Methodology</h2><div class="card"><h3>How the figures are made</h3>' +
    '<p><strong>National accounts.</strong> GDP is compiled from production, expenditure and income data, in current ' +
    'prices and in chained 2020 prices, and published quarterly about 60 days after the quarter ends.</p>' +
    '<p><strong>Population.</strong> The register counts everyone resident on 1 January, updated from births, deaths ' +
    'and migration records; the last full census was in 2021.</p>' +
    '<p><strong>Prices.</strong> The consumer price index follows a fixed basket of household goods and services, ' +
    'priced monthly in 42 towns; weights are refreshed each January from the Household Budget Survey.</p>' +
    '<p><strong>Labour.</strong> The Labour Force Survey interviews 18,000 households a quarter; unemployment follows ' +
    'the international definition of people without work, available for work and looking for work.</p>' +
    '<p><strong>Trade.</strong> Goods trade comes from customs declarations; services trade from business surveys ' +
    'and administrative records. Partner figures are on a country-of-destination basis.</p>' +
    '<p><strong>Revisions.</strong> Figures are revised when better data arrive; each release names what changed. ' +
    'The figures on this site are the latest vintage, November 2026.</p>' +
    sourceLine("KNSO, Quality and Methods, November 2026.") + '</div></section>' +
    '<section><h2>About this site</h2><p>The ' + esc(KNSO.office) + ' is the country’s official statistics ' +
    'office. It publishes the figures on this site free of charge for anyone to use, with the source named. ' +
    'Questions about a figure: write to the KNSO information desk, Statistics House, 14 Market Square, Valdoria.</p></section>';
}
