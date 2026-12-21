# UT Campus Heat Mapping, Shade and Walkability

[Interactive map](https://robert-z-lehr.github.io/UT-Campus-Heat-Mapping-Shade-and-Walkability/map.html) · [Study overview](https://robert-z-lehr.github.io/UT-Campus-Heat-Mapping-Shade-and-Walkability/) · [Figures and session table](https://robert-z-lehr.github.io/UT-Campus-Heat-Mapping-Shade-and-Walkability/visuals.html#session-table) · [Study limitations](https://robert-z-lehr.github.io/UT-Campus-Heat-Mapping-Shade-and-Walkability/report.html)

The September 2026 field campaign retained 49 sessions at UT Austin. Two lack coordinates. They contribute to the table and overall statistics. The map shows 47 markers. Of all 49 sessions, 47 have a known sun or shade classification. Those two sets of 47 differ.

## Which file do I need?

Open **map.html** to use the map. Keep the website folder together. Internet access is needed for Leaflet and street tiles. GitHub Pages serves the HTML pages directly.

| File | Purpose |
| --- | --- |
| index.html | Homepage that opens at the site address |
| map.html | Map page and its layout |
| visuals.html | Four plots, searchable results and excluded sessions |
| report.html | Short methods and limitations summary |
| style.css | Shared fonts, colors and page layout |
| session-metric-scatter.webp | One point per session for each of ten measurements |
| within-session-lineplots.webp | How readings change during a session |
| globe-vs-air-scatter.webp | Globe versus air temperatures by instrument and combined |
| three-dimensional-scatter.webp | Air temperature, globe temperature and wind speed together |
| README.md | This guide, shown on GitHub |

## Inside heat-map/

| File | When to use it |
| --- | --- |
| README.md | Follow the instructions to refresh the data |
| build.py | Convert notebook output tables into the website dataset |
| campaign.js | Generated measurements and statistics for one field campaign. Rebuild instead of editing |
| check.js | Test counts and recalculate five statistics per measurement |
| map.js | Change markers, legend or map behavior |
| map.css | Change marker popup appearance |
| charts.js | Change the three small comparison charts inside a popup |
| table.js | Change the searchable table and linked row highlighting |
| table.css | Style the figures and results table |
| summary.js | Supply totals and means to the homepage and report |

The four WebP files are compressed images. The interactive charts are drawn separately by JavaScript. Only the website belongs in this public repository. Keep source records and reviews in the restricted research folder.

[Maintenance instructions](heat-map/README.md)
