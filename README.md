# Kavaria in figures — National Statistics Site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/hannanfen4157/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/hannanfen4157/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

The official statistics site of the fictional Republic of Kavaria, published by its
Kavaria National Statistics Office (KNSO). A static site — plain files under `app/`,
no build step, no network request of any kind — that works on a desktop and on a phone.

## What it covers

- **Overview** — headline indicators for 2025, GDP growth and inflation charts, latest releases
- **Population** — 8.61 million people, age structure, vital statistics, year selector
- **Economy** — GDP and growth, jobs, sectors, with tabs and a year selector
- **Prices** — consumer price inflation 2015–2025 and price change by spending group
- **Trade** — exports and imports, trading partners, exports by product
- **Regions** — six regions compared, with a region filter
- **Data explorer** — every headline indicator in a searchable, sortable table, with CSV download and a methodology section

Every figure is dated and sourced to a KNSO release. Figures are original, internally
consistent series for the fictional country; their magnitudes were checked against
published statistics for mid-size European economies (population 8–11 million,
GDP 300–530 billion US$, GDP per capita 29,000–63,000 US$, unemployment 3–6%,
inflation about 2–3% in 2025). No figure, name or text is copied from any real
country's statistics site.

## How it is built

- `app/index.html` — the page shell and navigation
- `app/style.css` — the whole look: navy header, warm paper background, responsive layout
- `app/data.js` — every figure, in one place, with its source
- `app/charts.js` — small SVG line, bar and column chart builders (no library)
- `app/views.js` — one render function per page (hash route)
- `app/main.js` — routing, year/tab/region/search/sort controls, CSV download
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to the output
  directory and writes `dossier.json` with `buildDossier` from
  `vendor/makefun-frontend.ts` (the kit's copy, unchanged)

## Run it

Serve `app/` with any static server and open `index.html`, for example:

```
cd app && python3 -m http.server 8123
```

Then open `http://localhost:8123/` in a browser. The hand-in program runs as:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

It is deterministic: two runs write byte-identical `dossier.json`.

## License

MIT — see `LICENSE`.
