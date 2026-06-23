# Pokémon Fragment Map — Design Spec
_2026-06-23 · pstolmar/aem-demo_

## What We're Building

A high-performance map page showing 200+ fake Pokémon "Content Fragments" scattered around Budapest Castle. Features:
- Leaflet.js map with 3 tile styles
- Moving focus circle with radius dimming
- Click 2 fragments → Haversine distance + sidebar info
- Target: 100 Lighthouse score on `/pokemon-map` page

## Architecture

- EDS block: `blocks/pokemon-map/pokemon-map.js` + `.css`
- Draft page: `drafts/pokemon-map.html`
- Data: `blocks/pokemon-map/pokemon-data.js` — 200+ fragments as inline JS (no fetch on hot path)
- Leaflet loaded lazily after LCP

### Why inline data (not a fetch)?
Getting to 100 Lighthouse means no blocking fetches before LCP. The 200 fragment records are ~40KB of JSON, fine to inline in a JS module. Leaflet (~42KB gz) loads lazily.

## Map Tile Providers

```js
const TILE_LAYERS = {
  street: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '© OpenStreetMap contributors',
    label: 'Street'
  },
  voyager: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '© CARTO',
    label: '3D-ish'  // CartoDB Voyager — elevated, stylized look
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '© Esri',
    label: 'Satellite'
  }
};
```

## Budapest Castle Center

```js
const CENTER = { lat: 47.4960, lng: 19.0398 }; // Budapest Castle Hill
const DEFAULT_ZOOM = 15;
const DEFAULT_RADIUS_KM = 0.5; // 500m initial radius
```

## Pokémon Data

200 entries from Gen 1–2 Pokédex. Each fragment:
```js
{
  id: 1,
  name: 'Pikachu',
  type: 'Electric',
  hp: 35,
  attack: 55,
  defense: 40,
  lat: 47.4960 + (Math.random() - 0.5) * 0.03,  // ±1.5km
  lng: 19.0398 + (Math.random() - 0.5) * 0.045, // ±1.5km (lng degrees wider at this lat)
  rarity: 'Common' | 'Uncommon' | 'Rare' | 'Legendary',
  description: 'Found near the castle walls...'
}
```

Coordinates seeded deterministically (not Math.random() at runtime — hardcoded values so they're consistent). Use a pre-generated set of 200+ lat/lng pairs clustered around Castle Hill.

## Haversine Distance

```js
function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth radius km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2
    + Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180)
    * Math.sin(dLng/2)**2;
  return R * 2 * Math.asin(Math.sqrt(a));
}
```

## Interaction Model

### Map markers
- All 200+ markers rendered as custom DivIcon (SVG Pokéball icon, colored by type)
- Markers use Leaflet's `MarkerClusterGroup` if clusters overlap at zoom < 14
  - Actually: skip MarkerCluster (extra dep, LH penalty) — use CSS dot markers, lazy-loaded

### Focus circle
- Draggable Leaflet circle (L.circle) centered at map center initially
- Radius slider: 100m – 2000m
- Fragments OUTSIDE radius: marker opacity → 0.2 (CSS class `out-of-range`)
- Fragments INSIDE radius: full opacity, clickable
- On map pan: circle stays at viewport center? NO — circle is a map object, pans with map. User drags it.

### Fragment selection
- Click 1st fragment → highlight (yellow ring), populate sidebar "Fragment A"
- Click 2nd fragment → highlight (orange ring), populate sidebar "Fragment B" + calculate distance
- Click already-selected → deselect
- Click elsewhere on map → clear both selections

### Sidebar
```
┌─────────────────────────────┐
│ [Fragment A]                │
│ Name: Pikachu              │
│ Type: Electric  HP: 35     │
│ Coords: 47.4960, 19.0398   │
│ Rarity: Common             │
│                            │
│ [Fragment B]                │
│ Name: Gengar               │
│ Type: Ghost     HP: 60     │
│ Coords: 47.4981, 19.0421   │
│ Rarity: Rare               │
│                            │
│ Distance: 312.4 m          │
└─────────────────────────────┘
```

### Map style switcher
3 buttons in map controls: Street / 3D-ish / Satellite. Active = highlighted.

## Layout

```
┌─────────────────────────────────────────────────┐
│ Map Controls: [Street] [3D-ish] [Satellite]     │
│ Radius: ─────●─── 500m                         │
├───────────────────────────────┬─────────────────┤
│                               │                 │
│   LEAFLET MAP                 │   SIDEBAR       │
│   (fills remaining height)    │   (scrollable)  │
│                               │                 │
└───────────────────────────────┴─────────────────┘
```

## Lighthouse 100 Strategy

| Concern | Solution |
|---------|----------|
| Render-blocking CSS | Leaflet CSS loaded via JS after LCP |
| Large JS | Leaflet loaded lazily (IntersectionObserver when map container visible) |
| LCP element | `<h1>Pokémon Map — Budapest Castle</h1>` above map, renders immediately |
| Layout shift (CLS=0) | Map container has fixed `height: calc(100vh - 180px)`, no shifts |
| Image optimization | Marker icons are inline SVG (no img files) |
| No external blocking fonts | Reuse site Roboto font (already loaded) |
| Accessibility | Map has `role="region"` + `aria-label`, sidebar has live region |

## Block Structure

**`blocks/pokemon-map/pokemon-map.js`** exports `decorate(block)`:
1. Render static shell HTML (map container + sidebar + controls) — fast, no library needed
2. Set `height` on map container explicitly
3. `requestIdleCallback` → load Leaflet CSS + JS → init map
4. Load pokemon-data.js (already parsed, no fetch)
5. Add markers, circle, event listeners
6. Wire radius slider, tile switcher, selection

**`blocks/pokemon-map/pokemon-map.css`**
- Scoped to `.pokemon-map`
- Map container: `height: calc(100vh - 200px); min-height: 400px`
- Sidebar: fixed width 280px, scrollable
- Marker dot: 12px circle, colored by type
- `.out-of-range`: `opacity: 0.2; pointer-events: none`
- Selected A: yellow box-shadow; Selected B: orange box-shadow

## Draft Page (`drafts/pokemon-map.html`)

Minimal EDS-structured HTML:
```html
<main>
  <div class="section">
    <h1>Pokémon Map — Budapest Castle</h1>
    <p>200+ Pokémon fragments discovered around the castle. Click two to measure distance.</p>
    <div class="pokemon-map block" data-block-name="pokemon-map">
      <div><div><!-- block triggers decorate() --></div></div>
    </div>
  </div>
</main>
```

## Files to Create

| File | Description |
|------|-------------|
| `blocks/pokemon-map/pokemon-map.js` | Block JS — map, markers, interactions |
| `blocks/pokemon-map/pokemon-map.css` | Block CSS — layout, markers, sidebar |
| `blocks/pokemon-map/pokemon-data.js` | 200+ Pokémon fragments (exported const) |
| `drafts/pokemon-map.html` | Draft page for local dev testing |
