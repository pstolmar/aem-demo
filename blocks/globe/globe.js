// [name, lat, lng, pop1920, pop1950, pop1970, pop1990, pop2010, pop2020] (pop in millions)
const CITY_DATA = [
  ['Tokyo', 35.68, 139.69, 3.7, 6.3, 11.4, 25.0, 36.7, 37.4],
  ['Delhi', 28.61, 77.21, 0.9, 1.4, 3.6, 8.2, 21.9, 32.9],
  ['Shanghai', 31.23, 121.47, 2.6, 5.3, 6.9, 13.5, 20.2, 27.8],
  ['Sao Paulo', -23.55, -46.63, 0.6, 2.3, 8.1, 14.8, 20.3, 22.0],
  ['Mexico City', 19.43, -99.13, 1.0, 3.0, 8.6, 15.1, 20.1, 21.7],
  ['Cairo', 30.06, 31.25, 1.0, 2.5, 5.6, 10.0, 17.1, 21.3],
  ['Mumbai', 19.07, 72.88, 1.2, 2.9, 5.8, 12.4, 18.4, 20.7],
  ['Beijing', 39.91, 116.39, 0.8, 1.7, 4.4, 7.9, 15.0, 20.5],
  ['Dhaka', 23.72, 90.41, 0.1, 0.4, 1.5, 6.6, 14.5, 21.0],
  ['Osaka', 34.69, 135.50, 2.2, 3.8, 7.6, 10.5, 11.3, 19.1],
  ['New York', 40.71, -74.01, 5.6, 7.9, 9.1, 10.7, 13.1, 18.8],
  ['Karachi', 24.86, 67.01, 0.4, 1.1, 3.1, 7.1, 12.1, 16.1],
  ['Buenos Aires', -34.61, -58.38, 1.7, 5.2, 7.9, 10.5, 13.6, 15.2],
  ['Chongqing', 29.57, 106.55, 0.6, 1.0, 2.4, 5.5, 11.4, 15.9],
  ['Istanbul', 41.01, 28.95, 1.0, 1.3, 3.0, 6.5, 12.8, 15.2],
  ['Kolkata', 22.57, 88.36, 1.5, 4.4, 7.4, 10.9, 14.1, 14.9],
  ['Manila', 14.60, 120.98, 0.5, 1.5, 3.5, 7.8, 12.9, 14.4],
  ['Lagos', 6.45, 3.38, 0.1, 0.3, 1.4, 4.8, 11.5, 14.8],
  ['Rio de Janeiro', -22.91, -43.17, 1.2, 3.0, 6.9, 10.5, 12.0, 13.4],
  ['Tianjin', 39.14, 117.18, 0.9, 2.2, 4.6, 8.8, 11.8, 15.6],
  ['Kinshasa', -4.32, 15.32, 0.1, 0.2, 1.3, 3.6, 9.0, 14.3],
  ['Guangzhou', 23.12, 113.25, 0.9, 1.2, 2.9, 4.8, 10.8, 16.1],
  ['Los Angeles', 34.05, -118.25, 0.6, 2.0, 4.0, 7.5, 11.8, 13.2],
  ['Moscow', 55.75, 37.62, 1.0, 5.4, 7.1, 9.0, 11.5, 12.5],
  ['Shenzhen', 22.55, 114.07, 0.0, 0.1, 0.2, 1.1, 10.7, 13.4],
  ['Lahore', 31.55, 74.34, 0.5, 0.9, 2.1, 4.0, 8.7, 13.1],
  ['Bangalore', 12.97, 77.59, 0.3, 0.8, 1.7, 4.1, 8.5, 12.8],
  ['Paris', 48.85, 2.35, 2.9, 5.4, 8.2, 9.3, 10.5, 11.1],
  ['Jakarta', -6.21, 106.85, 0.4, 1.5, 3.9, 8.2, 9.6, 11.0],
  ['London', 51.51, -0.12, 6.6, 8.2, 7.5, 7.9, 9.7, 10.3],
  ['Lima', -12.05, -77.04, 0.5, 1.1, 3.2, 6.5, 9.7, 11.0],
  ['Seoul', 37.57, 126.98, 0.3, 1.4, 5.4, 10.6, 9.8, 10.0],
  ['Nagoya', 35.18, 136.91, 0.6, 1.0, 2.0, 3.2, 3.3, 9.5],
  ['Bogota', 4.71, -74.07, 0.4, 0.7, 2.5, 4.9, 8.4, 10.4],
  ['Chicago', 41.88, -87.63, 2.7, 3.6, 4.5, 5.3, 7.3, 8.9],
  ['Tehran', 35.69, 51.39, 0.3, 1.5, 4.0, 6.8, 7.9, 9.3],
  ['Johannesburg', -26.20, 28.04, 0.2, 0.9, 1.5, 3.5, 7.6, 6.5],
  ['Wuhan', 30.59, 114.30, 0.8, 1.0, 2.5, 3.7, 7.3, 11.2],
  ['Taipei', 25.04, 121.56, 0.3, 0.8, 2.0, 5.0, 6.9, 7.0],
  ['Nairobi', -1.29, 36.82, 0.1, 0.2, 0.6, 1.8, 4.4, 5.1],
  ['Berlin', 52.52, 13.40, 3.8, 3.3, 3.0, 3.0, 3.5, 3.7],
  ['Sydney', -33.87, 151.21, 0.9, 1.7, 2.8, 3.7, 4.6, 5.3],
  ['Toronto', 43.65, -79.38, 0.5, 1.1, 2.6, 3.9, 5.6, 6.4],
  ['Yangon', 16.87, 96.17, 0.3, 0.8, 2.1, 3.0, 4.8, 5.2],
  ['Accra', 5.56, -0.20, 0.1, 0.2, 0.7, 1.6, 3.3, 4.2],
  ['Addis Ababa', 9.03, 38.74, 0.1, 0.4, 1.1, 1.8, 3.7, 5.0],
  ['Casablanca', 33.59, -7.62, 0.3, 0.7, 1.6, 3.0, 3.7, 4.0],
  ['Kuala Lumpur', 3.14, 101.69, 0.1, 0.3, 0.8, 1.5, 1.6, 2.1],
  ['Riyadh', 24.69, 46.72, 0.1, 0.1, 0.7, 1.8, 5.4, 7.6],
  ['Dubai', 25.20, 55.27, 0.0, 0.0, 0.2, 0.5, 2.0, 3.3],
];

function interpolatePop(city, year) {
  // city data has values at [1920, 1950, 1970, 1990, 2010, 2020]
  const knots = [
    [1920, city[3]],
    [1950, city[4]],
    [1970, city[5]],
    [1990, city[6]],
    [2010, city[7]],
    [2020, city[8]],
  ];
  for (let i = 0; i < knots.length - 1; i += 1) {
    const [y0, v0] = knots[i];
    const [y1, v1] = knots[i + 1];
    if (year >= y0 && year <= y1) {
      const t = (year - y0) / (y1 - y0);
      return v0 + (v1 - v0) * t;
    }
  }
  return year < 1920 ? knots[0][1] : knots[knots.length - 1][1];
}

/**
 * loads and decorates the globe block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  const rows = [...block.querySelectorAll(':scope > div')];
  const config = {};
  rows.forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');
    if (cells.length >= 2) {
      const key = cells[0].textContent.trim().toLowerCase();
      config[key] = cells[1].textContent.trim();
    }
  });

  const yearStart = parseInt(config['year-start'], 10) || 1920;
  const yearEnd = parseInt(config['year-end'], 10) || 2020;
  const autoSpin = config['auto-spin'] !== 'false';

  block.innerHTML = `
    <div class="globe-title">World Population 1920-2020</div>
    <div class="globe-wrapper">
      <canvas class="globe-canvas"></canvas>
      <div class="globe-overlay">
        <div class="globe-year-display">1920</div>
        <div class="globe-controls">
          <button class="globe-btn globe-play" aria-label="Play/Pause">&#9654;</button>
          <input type="range" class="globe-slider" min="${yearStart}" max="${yearEnd}" step="1" value="${yearStart}">
          <span class="globe-year-label">${yearStart}</span>
        </div>
      </div>
    </div>
    <div class="globe-legend">
      <span>Population (millions):</span>
      <span class="globe-legend-bar" style="background:linear-gradient(to right,#1a4a8a,#4a90e2,#fbbf24,#ef4444)"></span>
      <span>0</span><span>10</span><span>25+</span>
    </div>
  `;

  const canvas = block.querySelector('.globe-canvas');
  const slider = block.querySelector('.globe-slider');
  const yearLabel = block.querySelector('.globe-year-label');
  const yearDisplay = block.querySelector('.globe-year-display');
  const playBtn = block.querySelector('.globe-play');
  const wrapper = block.querySelector('.globe-wrapper');

  await new Promise((r) => { requestAnimationFrame(r); });
  const W = wrapper.offsetWidth || 800;
  const H = Math.max(500, W * 0.65);
  canvas.width = W * devicePixelRatio;
  canvas.height = H * devicePixelRatio;
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;

  // eslint-disable-next-line import/no-unresolved
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.169/build/three.module.js');
  // eslint-disable-next-line import/no-unresolved
  const { OrbitControls } = await import('https://cdn.jsdelivr.net/npm/three@0.169/examples/jsm/controls/OrbitControls.js');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W, H);
  renderer.setClearColor(0x020408);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
  camera.position.set(0, 0, 2.8);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.minDistance = 1.5;
  controls.maxDistance = 6;

  // Stars
  const starGeo = new THREE.BufferGeometry();
  const starPositions = new Float32Array(3000);
  for (let i = 0; i < 3000; i += 3) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 50 + Math.random() * 50;
    starPositions[i] = r * Math.sin(phi) * Math.cos(theta);
    starPositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
    starPositions[i + 2] = r * Math.cos(phi);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.15,
    transparent: true,
    opacity: 0.6,
  })));

  // Globe group — globe mesh and all bars are children, so rotating the group
  // rotates everything together without recalculating bar positions each frame.
  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  // Globe sphere
  const globeGeo = new THREE.SphereGeometry(1, 64, 64);

  // Try to load earth texture, fallback to solid material
  let globeMat;
  const textureUrl = 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Blue_Marble_2002.png/1024px-Blue_Marble_2002.png';
  const loader = new THREE.TextureLoader();
  const earthTex = await new Promise((resolve) => {
    loader.load(textureUrl, resolve, undefined, () => resolve(null));
  });

  if (earthTex) {
    globeMat = new THREE.MeshPhongMaterial({
      map: earthTex,
      specular: new THREE.Color(0x111111),
      shininess: 10,
    });
  } else {
    globeMat = new THREE.MeshPhongMaterial({ color: 0x1a4a8a, emissive: 0x0a1a3a, shininess: 10 });
  }

  const globe = new THREE.Mesh(globeGeo, globeMat);
  globeGroup.add(globe);

  // Atmosphere
  const atmGeo = new THREE.SphereGeometry(1.02, 32, 32);
  const atmMat = new THREE.MeshPhongMaterial({
    color: 0x4488ff,
    transparent: true,
    opacity: 0.08,
    side: THREE.FrontSide,
  });
  globeGroup.add(new THREE.Mesh(atmGeo, atmMat));

  // Lighting
  scene.add(new THREE.AmbientLight(0x333355, 1.0));
  const sunLight = new THREE.DirectionalLight(0xffffff, 2.0);
  sunLight.position.set(5, 3, 5);
  scene.add(sunLight);

  // Helper: lat/lng to 3D position on unit sphere
  function latLngTo3D(lat, lng, r) {
    const phi = ((90 - lat) * Math.PI) / 180;
    const theta = ((lng + 180) * Math.PI) / 180;
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta),
    );
  }

  // Color scale for population
  function lerp(a, b, t) { return a + (b - a) * t; }

  function popColor(pop, maxPop) {
    const t = Math.min(1, pop / maxPop);
    const rv = Math.round(lerp(30, 239, t));
    const gv = Math.round(lerp(74, 68, t));
    const bv = Math.round(lerp(138, 68, t));
    return new THREE.Color(rv / 255, gv / 255, bv / 255);
  }

  // Create bar meshes — added to globeGroup so they rotate with the globe
  const barMeshes = [];
  const MAX_POP = 40; // max ~40M for normalisation

  CITY_DATA.forEach((city) => {
    const pos = latLngTo3D(city[1], city[2], 1.0);
    const barGeo = new THREE.CylinderGeometry(0.012, 0.018, 1, 6);
    barGeo.translate(0, 0.5, 0); // pivot at base
    const barMat = new THREE.MeshPhongMaterial({
      color: 0x4a90e2,
      emissive: 0x1a3a6a,
      shininess: 80,
    });
    const bar = new THREE.Mesh(barGeo, barMat);

    // Orient bar to point radially outward from globe surface
    bar.position.copy(pos);
    bar.lookAt(pos.clone().multiplyScalar(2));
    bar.rotateX(Math.PI / 2);

    // Add to globeGroup — not scene directly — so auto-spin works correctly
    globeGroup.add(bar);
    barMeshes.push({ bar, city, mat: barMat });
  });

  // Current year state
  let currentYear = yearStart;
  let isPlaying = false;
  let playInterval;
  let isInteracting = false;

  function updateBars(year) {
    const maxPop = Math.max(...CITY_DATA.map((c) => interpolatePop(c, year)));
    barMeshes.forEach(({ bar, city, mat }) => {
      const pop = interpolatePop(city, year);
      const barH = Math.max(0.005, (pop / MAX_POP) * 0.45);
      bar.scale.y = barH;
      mat.color.copy(popColor(pop, maxPop));
      mat.emissive.copy(popColor(pop, maxPop)).multiplyScalar(0.3);
    });
  }

  updateBars(yearStart);

  function setYear(year) {
    currentYear = Math.round(year);
    slider.value = currentYear;
    yearLabel.textContent = currentYear;
    yearDisplay.textContent = currentYear;
    updateBars(currentYear);
  }

  slider.addEventListener('input', () => { setYear(parseInt(slider.value, 10)); });

  playBtn.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playBtn.innerHTML = isPlaying ? '&#9646;&#9646;' : '&#9654;';
    if (isPlaying) {
      playInterval = setInterval(() => {
        const next = currentYear + 1;
        if (next > yearEnd) { setYear(yearStart); } else { setYear(next); }
      }, 80);
    } else {
      clearInterval(playInterval);
    }
  });

  // Stop auto-spin when user interacts with OrbitControls
  controls.addEventListener('start', () => { isInteracting = true; });
  controls.addEventListener('end', () => {
    setTimeout(() => { isInteracting = false; }, 2000);
  });

  // Resize
  const ro = new ResizeObserver(() => {
    const nW = wrapper.offsetWidth;
    const nH = Math.max(500, nW * 0.65);
    renderer.setSize(nW, nH);
    camera.aspect = nW / nH;
    camera.updateProjectionMatrix();
  });
  ro.observe(wrapper);

  // Animation loop — stop when off-screen
  let rafId;
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const loop = () => {
        // Rotate entire globeGroup (globe + bars together)
        if (autoSpin && !isInteracting) {
          globeGroup.rotation.y += 0.002;
        }
        controls.update();
        renderer.render(scene, camera);
        rafId = requestAnimationFrame(loop);
      };
      loop();
    } else {
      cancelAnimationFrame(rafId);
    }
  }, { threshold: 0.1 });
  io.observe(canvas);
}
