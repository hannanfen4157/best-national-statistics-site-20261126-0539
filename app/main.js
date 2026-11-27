// main.js — routing and controls for the Kavaria statistics site.
// Hash routes: #/ overview, #/population, #/economy, #/prices, #/trade,
// #/regions, #/explorer. State (year, tab, region, search, sort) lives here
// and every control re-renders the current page.

const state = {
  route: "overview",
  year: 2025,
  tab: "gdp",
  region: "all",
  query: "",
  sortKey: "name",
  sortDir: 1,
};

const ROUTES = {
  overview: viewOverview,
  population: viewPopulation,
  economy: viewEconomy,
  prices: viewPrices,
  trade: viewTrade,
  regions: viewRegions,
  explorer: viewExplorer,
};

const ROUTE_TITLES = {
  overview: "Kavaria in figures",
  population: "Population",
  economy: "Economy",
  prices: "Prices and inflation",
  trade: "Trade",
  regions: "Regions",
  explorer: "Data explorer",
};

function currentRoute() {
  const hash = window.location.hash || "#/";
  const name = hash.replace(/^#\/?/, "").split("/")[0];
  return ROUTES[name] ? name : "overview";
}

function render() {
  state.route = currentRoute();
  const view = document.getElementById("view");
  view.innerHTML = ROUTES[state.route](state);
  document.title = ROUTE_TITLES[state.route] + " — Kavaria National Statistics Office";
  document.querySelectorAll(".main-nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("data-nav") === state.route);
  });
  window.scrollTo(0, 0);
}

function wireControls() {
  const view = document.getElementById("view");
  view.addEventListener("change", (e) => {
    if (e.target.id === "year-select") {
      state.year = parseInt(e.target.value, 10);
      render();
    }
    if (e.target.id === "region-select") {
      state.region = e.target.value;
      render();
    }
  });
  view.addEventListener("input", (e) => {
    if (e.target.id === "explorer-search") {
      state.query = e.target.value;
      render();
      const box = document.getElementById("explorer-search");
      if (box) {
        box.focus();
        box.setSelectionRange(box.value.length, box.value.length);
      }
    }
  });
  view.addEventListener("click", (e) => {
    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) {
      state.tab = tabBtn.getAttribute("data-tab");
      render();
      return;
    }
    const sortBtn = e.target.closest("[data-sort]");
    if (sortBtn) {
      const key = sortBtn.getAttribute("data-sort");
      if (state.sortKey === key) {
        state.sortDir = -state.sortDir;
      } else {
        state.sortKey = key;
        state.sortDir = 1;
      }
      render();
      return;
    }
    if (e.target.id === "download-csv") {
      downloadCsv();
    }
  });
}

function downloadCsv() {
  const q = state.query.toLowerCase();
  const rows = INDICATORS.filter((d) => !q || d.name.toLowerCase().indexOf(q) !== -1 || d.source.toLowerCase().indexOf(q) !== -1);
  let csv = "Indicator,Value,Year,Source\n";
  rows.forEach((d) => {
    csv += '"' + d.name.replace(/"/g, '""') + '","' + d.value + '",' + d.year + ',"' + d.source + '"\n';
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "kavaria-headline-indicators.csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  const note = document.getElementById("csv-note");
  if (note) note.textContent = "Downloaded " + rows.length + " indicators as CSV.";
}

window.addEventListener("hashchange", render);
wireControls();
render();
