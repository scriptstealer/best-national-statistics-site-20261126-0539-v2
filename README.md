# Indonesia in Motion — What Changed, 2020–2024

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/scriptstealer/best-national-statistics-site-20261126-0539-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/scriptstealer/best-national-statistics-site-20261126-0539-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original, independent national statistics site for **Indonesia** — told as
change, not snapshots. A rework of the earlier entry "Nusantara Data": same
real published figures, a genuinely different site. Where v1 was a
section-by-section dashboard, this one is built around one question — *what
changed, and how fast?* — and every part of it answers that question a
different way.

## What it is

- **Change Explorer** — pick any of 22 indicators and any two years
  (2020–2024): start and end values, absolute change, % change, average per
  year, a verdict sentence with the indicator's rank among all 22 in that
  window, and a line chart with the two years marked.
- **Biggest Movers** — all 22 indicators ranked by % change (or absolute
  change) 2020 → 2024. Tap a row to load it into the Explorer.
- **Three Acts** — the story in three turning points: 2020 the shock, 2022
  the rebound, 2024 the new normal, each with the indicators that moved most
  in that year.
- **Head to Head** — compare any two indicators on one chart, both indexed to
  2020 = 100, with a full year-by-year table underneath.
- **All Numbers** — every indicator, 2020 vs 2024, change and % change, in a
  sortable, searchable table.

Figures come from BPS — Statistics Indonesia, the World Bank and the Ministry
of Health; each indicator names its own source. Change figures are computed
live from the stored values, so the ranking, the explorer and the table can
never disagree. A % change is never printed off a negative base (2020 GDP
growth was −2.07%): those cells show "—" and the verdict says why.

## How to run it

No build step, no network. Serve `app/` with any static server:

```sh
cd app
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a desktop browser or on a phone.
Charts are drawn on canvas by the site's own code (`app/app.js`); the figures
live in `app/data.js`, the design in `app/style.css`. If `data.js` cannot be
loaded, the site falls back to a small built-in figures set in
`app/fallback.js` and says so on screen instead of rendering empty.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
