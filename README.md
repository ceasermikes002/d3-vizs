# D3 Visualization Gallery

A plain HTML/CSS/JS project showcasing multiple D3.js visualizations, each on its own page/route. No build tooling required.

## Project Structure

```
.
├── index.html
├── styles/
│   └── main.css
├── scripts/
│   ├── main.js
│   ├── streamgraph.js
│   ├── connected-scatter.js
│   ├── force-directed.js
│   ├── chord.js
│   └── sunburst.js   # now renders a Treemap
├── data/
│   └── driving.csv
├── streamgraph.html
├── connected-scatter.html
├── force-directed.html
├── chord.html
├── sunburst.html      # Treemap page
└── about.html
```

## Visualizations

- Streamgraph (`streamgraph.html`): Animated stacked area chart using randomly generated “bump” layers.
- Connected Scatter (`connected-scatter.html`): Miles per person vs. gasoline price over years; animated path, markers, and labels.
- Force-Directed Graph (`force-directed.html`): Network layout with link, charge, and collision forces; nodes are draggable.
- Chord Diagram (`chord.html`): Relationships represented as arcs (groups) and ribbons (flows) from a square matrix.
- Treemap (`sunburst.html`): Hierarchical categories sized by value using nested rectangles.

Each page includes an explanation section describing the chart’s purpose and how it works.

## Getting Started

- Open `index.html` in a browser to navigate the gallery.
- For pages that load data (`connected-scatter.html`), use a local web server:
  - Python: `python -m http.server 8000` then visit `http://localhost:8000/`
  - Node (serve installed): `npx serve .`
  - Any static HTTP server will work.

## Dependencies

- D3 v7 via CDN is included in each visualization page.
- The project is fully client-side; no bundlers or frameworks required.

## Data

- `data/driving.csv` is used by the connected scatter plot. The CSV includes `year`, `miles`, `gas`, `side` fields.
- You can replace it with your own dataset; keep header names consistent or adjust the code where data is parsed.

## Adding a New Visualization

1. Create a new page: `your-chart.html` with a navbar and a `.viz-container` section.
2. Include D3 v7 `<script>` from the CDN.
3. Add a script file under `scripts/` (e.g., `your-chart.js`) and load it from the page.
4. Implement your chart inside `DOMContentLoaded`, rendering into the page’s container.
5. Add an explanation section describing what the chart shows, how to read it, and key implementation details.
6. Link the new page from `index.html` via a card.

## Styling

- Global styles live in `styles/main.css`.
- `viz-container` provides a dark background and centered layout; SVGs are responsive by default.

## Notes

- Keep visualizations self-contained: each page loads its own script and optional data.
- Prefer linear scales, axes with gridlines, and clear labels for readability.
- Avoid blocking UI updates during transitions; use D3 transitions for smooth animations.
