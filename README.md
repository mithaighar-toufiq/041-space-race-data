# #041 Space Race Data — Intermediate

Interactive timeline and analysis of 24 landmark space missions (1957–2024) from an embedded sample dataset.

## Features
- Search plus country/agency, decade and mission-type filters
- Live statistics: missions shown, crewed count, crew seats, countries, time span
- Clickable chronological timeline with a detail panel
- Missions-per-decade bar chart computed from the filtered set
- Favourite missions persisted in `localStorage`; empty state for no matches

## How to run
Open `index.html` in any browser. Works from `file://`, fully offline.

## Tech
Single self-contained HTML file, inline CSS/JS, inline SVG logo, `localStorage` only. No CDN or external assets.

## Honest limits
- **Curated sample dataset**, not a complete launch record: 24 famous missions with simplified fields (year, country/agency, type, crew). Statistics describe this sample, not all of spaceflight history.
- No live launch data is fetched.

Built by MITHAIGHAR TOUFIQ
