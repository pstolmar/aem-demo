import { POKEMON_FRAGMENTS } from './pokemon-data.js';

const CENTER = { lat: 47.4960, lng: 19.0398 };
const DEFAULT_ZOOM = 15;

const TILE_LAYERS = {
  street: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors',
    label: 'Street',
  },
  voyager: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com">CARTO</a>',
    label: '3D-ish',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; <a href="https://esri.com">Esri</a>',
    label: 'Satellite',
  },
};

const TYPE_COLORS = {
  Grass: '#4ade80',
  Fire: '#f87171',
  Water: '#60a5fa',
  Electric: '#fbbf24',
  Ghost: '#a78bfa',
  Dragon: '#818cf8',
  Psychic: '#f472b6',
  Ice: '#67e8f9',
  Rock: '#a8a29e',
  Ground: '#d97706',
  Poison: '#c084fc',
  Flying: '#93c5fd',
  Bug: '#86efac',
  Normal: '#d1d5db',
  Fighting: '#fb923c',
  Steel: '#94a3b8',
};

function haversine(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLng = (lng2 - lng1) * (Math.PI / 180);
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180))
    * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.asin(Math.sqrt(a));
}

function formatDistance(km) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(2)} km`;
}

function createMarkerIcon(pokemon, selected) {
  const color = TYPE_COLORS[pokemon.type] || '#94a3b8';
  let ring = 'transparent';
  if (selected === 'A') ring = '#fbbf24';
  else if (selected === 'B') ring = '#fb923c';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" fill="${color}" fill-opacity="0.85" stroke="${ring}" stroke-width="${selected ? 3 : 1.5}"/>
    <line x1="2" y1="12" x2="22" y2="12" stroke="#fff" stroke-width="1.5" stroke-opacity="0.6"/>
    <circle cx="12" cy="12" r="3" fill="#fff" fill-opacity="0.9"/>
  </svg>`;
}

function renderSidebarFragment(label, fragment, distance) {
  if (!fragment) {
    return `<div class="pokemon-map-fragment pokemon-map-fragment-empty">
      <span class="pokemon-map-fragment-label">${label}</span>
      <p>Click a fragment to select it</p>
    </div>`;
  }
  const color = TYPE_COLORS[fragment.type] || '#94a3b8';
  const rarityClass = fragment.rarity.toLowerCase();
  return `<div class="pokemon-map-fragment pokemon-map-fragment-filled">
    <span class="pokemon-map-fragment-label" style="background:${label === 'A' ? '#fbbf24' : '#fb923c'}">${label}</span>
    <div class="pokemon-map-fragment-header">
      <span class="pokemon-map-name">${fragment.name}</span>
      <span class="pokemon-map-type" style="background:${color}20;color:${color};border:1px solid ${color}40">${fragment.type}</span>
    </div>
    <div class="pokemon-map-rarity pokemon-map-rarity-${rarityClass}">${fragment.rarity}</div>
    <div class="pokemon-map-stats">
      <span>HP <strong>${fragment.hp}</strong></span>
      <span>ATK <strong>${fragment.attack}</strong></span>
      <span>DEF <strong>${fragment.defense}</strong></span>
    </div>
    <p class="pokemon-map-desc">${fragment.description}</p>
    <div class="pokemon-map-coords">${fragment.lat.toFixed(4)}°N, ${fragment.lng.toFixed(4)}°E</div>
  </div>
  ${distance !== null ? `<div class="pokemon-map-distance">Distance: <strong>${formatDistance(distance)}</strong></div>` : ''}`;
}

export default async function decorate(block) {
  // Build static shell immediately (fast LCP)
  block.innerHTML = `
    <div class="pokemon-map-toolbar" role="toolbar" aria-label="Map controls">
      <div class="pokemon-map-tile-btns">
        <button class="pokemon-map-tile-btn active" data-tile="street">Street</button>
        <button class="pokemon-map-tile-btn" data-tile="voyager">3D-ish</button>
        <button class="pokemon-map-tile-btn" data-tile="satellite">Satellite</button>
      </div>
      <label class="pokemon-map-radius-label">
        Radius: <output class="pokemon-map-radius-val">500m</output>
        <input type="range" class="pokemon-map-radius-slider" min="100" max="2000" step="50" value="500" aria-label="Focus radius">
      </label>
    </div>
    <div class="pokemon-map-body">
      <div class="pokemon-map-container" role="region" aria-label="Pokémon fragment map"></div>
      <aside class="pokemon-map-sidebar" aria-live="polite">
        <h3 class="pokemon-map-sidebar-title">Pokémon Fragments</h3>
        <div class="pokemon-map-sidebar-fragments">
          <div id="pokemon-frag-a"></div>
          <div id="pokemon-frag-b"></div>
        </div>
        <div class="pokemon-map-count">
          <span class="pokemon-map-count-visible">—</span> fragments in range
        </div>
      </aside>
    </div>
  `;

  const mapContainer = block.querySelector('.pokemon-map-container');
  const radiusSlider = block.querySelector('.pokemon-map-radius-slider');
  const radiusVal = block.querySelector('.pokemon-map-radius-val');
  const tileBtns = block.querySelectorAll('.pokemon-map-tile-btn');
  const fragA = block.querySelector('#pokemon-frag-a');
  const fragB = block.querySelector('#pokemon-frag-b');
  const countEl = block.querySelector('.pokemon-map-count-visible');

  let selectedA = null;
  let selectedB = null;
  let currentRadiusKm = 0.5;
  const markers = [];
  let map = null;
  let tileLayer = null;
  let focusCircle = null;
  let circleLat = CENTER.lat;
  let circleLng = CENTER.lng;

  function updateSidebar() {
    const dist = selectedA && selectedB
      ? haversine(selectedA.lat, selectedA.lng, selectedB.lat, selectedB.lng)
      : null;
    fragA.innerHTML = renderSidebarFragment('A', selectedA, null);
    fragB.innerHTML = renderSidebarFragment('B', selectedB, dist);
  }

  function updateRangeVisibility() {
    let inRange = 0;
    markers.forEach(({ pokemon, markerEl }) => {
      const dist = haversine(pokemon.lat, pokemon.lng, circleLat, circleLng);
      const inside = dist <= currentRadiusKm;
      if (inside) {
        inRange += 1;
        markerEl.classList.remove('out-of-range');
      } else {
        markerEl.classList.add('out-of-range');
      }
    });
    countEl.textContent = inRange;
  }

  function refreshAllMarkerIcons() {
    const { L } = window;
    if (!L) return;
    markers.forEach(({ pokemon, marker }) => {
      let sel = null;
      if (selectedA && selectedA.id === pokemon.id) sel = 'A';
      else if (selectedB && selectedB.id === pokemon.id) sel = 'B';
      marker.setIcon(L.divIcon({
        html: createMarkerIcon(pokemon, sel),
        className: '',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      }));
    });
  }

  // Load Leaflet lazily when map container is visible
  const io = new IntersectionObserver(async (entries) => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();

    // Load Leaflet CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(link);

    // Load Leaflet JS
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });

    const { L } = window;

    // Init map
    map = L.map(mapContainer, {
      center: [CENTER.lat, CENTER.lng],
      zoom: DEFAULT_ZOOM,
      zoomControl: true,
    });

    tileLayer = L.tileLayer(TILE_LAYERS.street.url, {
      attribution: TILE_LAYERS.street.attribution,
      maxZoom: 19,
    }).addTo(map);

    // Focus circle
    focusCircle = L.circle([CENTER.lat, CENTER.lng], {
      radius: currentRadiusKm * 1000,
      color: '#4a90e2',
      fillColor: '#4a90e2',
      fillOpacity: 0.05,
      weight: 2,
      dashArray: '6 4',
    }).addTo(map);

    // Make circle draggable via map mousedown near circle center
    let draggingCircle = false;
    map.on('mousedown', (e) => {
      const center = focusCircle.getLatLng();
      const dist = map.distance(e.latlng, center);
      if (dist < currentRadiusKm * 1000 * 0.3) {
        draggingCircle = true;
        map.dragging.disable();
      }
    });
    map.on('mousemove', (e) => {
      if (!draggingCircle) return;
      circleLat = e.latlng.lat;
      circleLng = e.latlng.lng;
      focusCircle.setLatLng([circleLat, circleLng]);
      updateRangeVisibility();
    });
    map.on('mouseup', () => {
      if (draggingCircle) {
        draggingCircle = false;
        map.dragging.enable();
      }
    });

    // Add markers
    POKEMON_FRAGMENTS.forEach((pokemon) => {
      const icon = L.divIcon({
        html: createMarkerIcon(pokemon, null),
        className: '',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });
      const marker = L.marker([pokemon.lat, pokemon.lng], { icon })
        .addTo(map)
        .bindTooltip(pokemon.name, { direction: 'top', offset: [0, -12] });

      marker.on('click', () => {
        if (!selectedA) {
          selectedA = pokemon;
        } else if (!selectedB && selectedA.id !== pokemon.id) {
          selectedB = pokemon;
        } else if (selectedA && selectedA.id === pokemon.id) {
          selectedA = selectedB;
          selectedB = null;
        } else if (selectedB && selectedB.id === pokemon.id) {
          selectedB = null;
        } else {
          selectedB = pokemon;
        }
        refreshAllMarkerIcons();
        updateSidebar();
      });

      markers.push({ pokemon, marker, markerEl: document.createElement('div') });
    });

    // Wait for markers to render, then grab real elements
    setTimeout(() => {
      markers.forEach((m) => {
        const el = m.marker.getElement();
        if (el) m.markerEl = el;
      });
      updateRangeVisibility();
    }, 100);

    updateSidebar();
    countEl.textContent = POKEMON_FRAGMENTS.length;
  }, { threshold: 0.01 });

  io.observe(mapContainer);

  // Radius slider
  radiusSlider.addEventListener('input', () => {
    currentRadiusKm = parseInt(radiusSlider.value, 10) / 1000;
    const val = parseInt(radiusSlider.value, 10);
    radiusVal.textContent = val >= 1000
      ? `${(val / 1000).toFixed(1)} km`
      : `${val} m`;
    if (focusCircle) focusCircle.setRadius(currentRadiusKm * 1000);
    updateRangeVisibility();
  });

  // Tile switcher
  tileBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!map) return;
      tileBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cfg = TILE_LAYERS[btn.dataset.tile];
      if (!cfg) return;
      tileLayer.remove();
      tileLayer = window.L.tileLayer(cfg.url, {
        attribution: cfg.attribution,
        maxZoom: 19,
      }).addTo(map);
    });
  });
}
