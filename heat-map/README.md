# Interactive campus map

Open ../map.html with the surrounding folder intact. Leaflet and OpenStreetMap tiles need internet access. JavaScript reads the local campaign file directly, so a server is optional.

## Refresh the data

1. Run Campus_Heat_Research.ipynb from the research folder through the extended table export. Keep the raw files and both reviews together.
2. From the website root, run `python3 heat-map/build.py ../Research/outputs` or substitute your outputs directory. Python 3.9+ is sufficient for the exporter.
3. Run `node heat-map/check.js` for the September 2026 reference checks. Review the checks before changing campaigns.
4. Open map.html, compare the three charts to the table, follow a popup link and filter by instrument. Upload changed website files with paths intact. Keep the research folder private.

## Responsibilities

- build.py matches session_summary.csv and extended_session_table.csv by session_name. It uses the notebook's reviewed exposure, including overrides. Never hand-edit campaign.js.
- map.js places markers and draws the legend. map.css styles the original popup.
- charts.js defines which metrics appear and draws each SVG. Each observation on these charts is one session mean. The band uses sample SD across all sessions.
- table.js renders all exported metrics and highlights a linked session. Summary rows retain the full cohort during searches.

The September 11, 14, 15 and 16 campaign excludes device 3080884 and October comparisons. The September 11 11:27:25 and September 15 11:48:09 sessions lack coordinates. Both contribute to overall statistics. Run `python3 ../Research/export_figures.py` after section 7e to update the four WebP plots. The export script is in the restricted Box package.
- summary.js populates the overview and report pages. Keep master_inventory.csv alongside the two session exports for the campaign totals.
