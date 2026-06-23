# Visualization Platform — Design Spec
_2026-06-23 · pstolmar/aem-demo_

## What We're Building

4 visualization blocks + a homepage showcasing them + a Sidekick Visualization plugin.

### Blocks

| Block | Type | Library | Config keys |
|-------|------|---------|-------------|
| `chart-2d` | 2D static — D3.js force-directed network | lazy CDN | `type`, `data`, `title` |
| `chart-3d` | 3D static — Three.js with OrbitControls | lazy CDN | `type`, `data`, `title` |
| `chart-animated` | 2D animated — Canvas/RAF particle flow | inline | `type`, `speed`, `data` |
| `globe` | 3D animated globe — Three.js, population bars, timeline | lazy CDN | `data`, `year-start`, `year-end`, `auto-spin` |

### Homepage (`drafts/index.html`)

Static draft page with one instance of each block, showing:
- 2D: Force-directed technology dependency graph (~30 nodes, labeled, colored by category)
- 3D: Rotating bar chart comparing continents, OrbitControls active
- Animated: Packet-flow network animation (nodes + flowing particles)
- Globe: Population bars on globe, 1920–2020 timeline, slow auto-spin

### Sidekick Visualization Plugin (`tools/sidekick/plugins/visualization.js`)

Loaded from Sidekick when user activates "Visualization" panel. Steps the user through:
1. Pick viz type (2D Static / 3D Static / 2D Animated / 3D Globe)
2. Pick data source (Inline table / JSON URL / CSV URL / Public dataset)
   - Suggests: USGS Earthquake Feed, OpenAQ, World Bank Population, UN DESA, OpenStreetMap GeoJSON
3. Generates the block markup to insert into the DA document

## Block Specs

### `blocks/chart-2d/` — D3.js Force Network

**Initial block structure** (what author writes in DA):
```
| chart-2d         |           |
|------------------|-----------|
| type             | force     |
| title            | My Graph  |
| data             | [JSON or path to .json] |
```

**What it renders:**
- SVG force-directed graph with physics simulation
- Nodes colored by `group`, sized by `value`
- Animated settling, then static
- Zoom/pan via SVG transforms
- Tooltip on hover

**Data format:**
```json
{
  "nodes": [{"id": "A", "group": 1, "value": 10}],
  "links": [{"source": "A", "target": "B", "value": 1}]
}
```

**Default data (inline):** 30-node technology ecosystem graph showing relationships between: Languages (JS, Python, Go, Rust), Frameworks (React, Vue, Svelte, Next.js, Deno), Databases (Postgres, Redis, MongoDB, SQLite), Clouds (AWS, GCP, Azure), Tools (Docker, K8s, Git, GitHub)

**D3 loading:** `import('https://cdn.jsdelivr.net/npm/d3@7/+esm')` — loaded lazily in `decorate()`.

**CSS:** Scoped to `.chart-2d`. Responsive height (min 400px). Dark/light mode via CSS custom props.

---

### `blocks/chart-3d/` — Three.js 3D Bar Chart

**Initial block structure:**
```
| chart-3d         |              |
|------------------|--------------|
| type             | bar          |
| title            | My 3D Chart  |
| data             | [JSON or path] |
```

**What it renders:**
- 3D bar chart with gradient materials
- OrbitControls: rotate, zoom, pan
- Auto-rotate slow spin (stops on user interaction)
- Axis labels in world space (always facing camera)
- Ambient + directional lighting

**Data format:**
```json
{
  "labels": ["Jan", "Feb", "Mar"],
  "series": [
    {"name": "Sales", "color": "#4a90e2", "values": [100, 120, 90]},
    {"name": "Costs", "color": "#e24a4a", "values": [80, 70, 95]}
  ]
}
```

**Default data:** Continental land area comparison (7 continents, 2 series: land area vs % of world)

**Three.js loading:** 
```js
const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.169/build/three.module.js');
const { OrbitControls } = await import('https://cdn.jsdelivr.net/npm/three@0.169/examples/jsm/controls/OrbitControls.js');
```

---

### `blocks/chart-animated/` — Canvas 2D Animated Flow

**Initial block structure:**
```
| chart-animated   |             |
|------------------|-------------|
| type             | flow        |
| speed            | 1           |
| nodes            | [JSON or inline] |
```

**What it renders:**
- Canvas element, full block width
- Nodes (circles with labels) connected by edges
- Animated particles flow along edges (representing data/traffic)
- Particles loop continuously with slight alpha fade
- `requestAnimationFrame` loop — pauses when off-screen (IntersectionObserver)

**Node/edge format:**
```json
{
  "nodes": [{"id": "API", "x": 0.2, "y": 0.5, "color": "#4ade80", "size": 40}],
  "edges": [{"from": "API", "to": "DB", "color": "#60a5fa", "flow": 3}]
}
```

**Default data:** Architecture diagram: Client → CDN → Edge → API → Database/Cache/Queue

**Performance:** No external libraries. Pure Canvas 2D. Pauses when not in viewport.

---

### `blocks/globe/` — Three.js Animated Globe

**Initial block structure:**
```
| globe            |              |
|------------------|--------------|
| year-start       | 1920         |
| year-end         | 2020         |
| auto-spin        | true         |
| speed            | 1            |
```

**What it renders:**
- Realistic globe (sphere with Earth texture from `https://unpkg.com/three-globe`)
  - Actually: use Three.js with a NASA Blue Marble texture served from a public CDN
  - Atmosphere glow shader
- Population bars: 3D box geometry cylinders at city lat/lng, height = population / max_population
- Cities: ~50 major world cities (hardcoded lat/lng, population data 1920-2020 at decade intervals)
- Timeline: slider + play/pause, animates decade by decade with interpolation
- Auto-spin: slow Y-axis rotation, stops on pointer down, resumes on pointer up after 2s
- OrbitControls: orbit (drag), zoom (scroll)
- Labels: city names fade in on hover

**Population data (inline JSON in JS):**
50 cities with populations at: 1920, 1930, 1940, 1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020
Cities: NYC, LA, Chicago, London, Paris, Berlin, Tokyo, Shanghai, Beijing, Mumbai, Delhi, Cairo, Lagos, São Paulo, Buenos Aires, Mexico City, Moscow, Istanbul, Seoul, Osaka, Dhaka, Karachi, Kinshasa, Jakarta, Manila, Lima, Bogotá, Lahore, Bangalore, Nairobi + 20 more

**Three.js loading (lazy):**
```js
const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.169/build/three.module.js');
const { OrbitControls } = await import('https://cdn.jsdelivr.net/npm/three@0.169/examples/jsm/controls/OrbitControls.js');
```

**Globe texture:** Use NASA Blue Marble from `https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Blue_Marble_2002.png/1024px-Blue_Marble_2002.png` (fallback: solid blue-green sphere)

---

## Homepage Draft (`drafts/index.html`)

Static HTML served via `aem up --html-folder drafts`. Structure:
```html
<main>
  <div class="section">
    <h1>Visualization Dashboard</h1>
    <p>Interactive data visualizations powered by EDS custom blocks.</p>
  </div>
  <div class="section">
    <h2>2D Network Graph</h2>
    <div class="chart-2d block" ...>...</div>
  </div>
  <div class="section">
    <h2>3D Bar Chart</h2>
    <div class="chart-3d block" ...>...</div>
  </div>
  <div class="section">
    <h2>Animated Flow</h2>
    <div class="chart-animated block" ...>...</div>
  </div>
  <div class="section">
    <h2>World Population Globe</h2>
    <div class="globe block" ...>...</div>
  </div>
</main>
```

Follow AEM markup conventions: `data-block-name`, block as div with class name matching block dir.

---

## Sidekick Visualization Plugin

`tools/sidekick/plugins/visualization/visualization.js`

A panel that opens in the Sidekick when activated. Pure vanilla JS + CSS.

### Flow
1. **Step 1 — Choose type:** Cards for 4 viz types with preview thumbnails (SVG inline icons)
2. **Step 2 — Choose data:** 
   - Inline (paste JSON)
   - URL (type endpoint)
   - Public dataset (pick from list)
     - USGS Earthquakes: `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson`
     - World Bank Population: `https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json`
     - OpenAQ Air Quality: `https://api.openaq.org/v1/measurements`
     - JHU COVID Data: (archived CSV)
     - World Cities GeoJSON: public Gist
3. **Step 3 — Preview + Insert:** Shows a minimal text preview of the block markup, "Copy to clipboard" + "Insert into page" (if Quick Edit is active)

### Plugin registration
The plugin registers itself in `tools/sidekick/sidekick.js` as an additional custom event handler.

---

## Files to Create

| File | Description |
|------|-------------|
| `blocks/chart-2d/chart-2d.js` | D3 force network |
| `blocks/chart-2d/chart-2d.css` | Scoped styles |
| `blocks/chart-3d/chart-3d.js` | Three.js bar chart |
| `blocks/chart-3d/chart-3d.css` | Scoped styles |
| `blocks/chart-animated/chart-animated.js` | Canvas flow animation |
| `blocks/chart-animated/chart-animated.css` | Scoped styles |
| `blocks/globe/globe.js` | Three.js population globe |
| `blocks/globe/globe.css` | Scoped styles |
| `drafts/index.html` | Homepage with all 4 blocks |
| `tools/sidekick/plugins/visualization/visualization.js` | Sidekick plugin |
| `tools/sidekick/plugins/visualization/visualization.css` | Plugin styles |
