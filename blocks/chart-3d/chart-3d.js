/**
 * loads and decorates the chart-3d block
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

  const title = config.title || 'Continental Land Area';

  let data;
  try {
    data = config.data ? JSON.parse(config.data) : null;
  } catch {
    data = null;
  }

  if (!data) {
    data = {
      labels: ['Asia', 'Africa', 'N.America', 'S.America', 'Antarctica', 'Europe', 'Oceania'],
      series: [
        { name: 'Area (M km²)', color: '#4a90e2', values: [44.6, 30.4, 24.7, 17.8, 14.2, 10.5, 8.5] },
        { name: '% of Land', color: '#e24a90', values: [29.5, 20.4, 16.5, 12.0, 9.2, 6.7, 5.9] },
      ],
    };
  }

  block.innerHTML = `
    <div class="chart-3d-title">${title}</div>
    <div class="chart-3d-canvas-wrapper">
      <canvas class="chart-3d-canvas"></canvas>
    </div>
    <div class="chart-3d-legend"></div>
  `;

  const wrapper = block.querySelector('.chart-3d-canvas-wrapper');
  const canvas = block.querySelector('.chart-3d-canvas');
  await new Promise((r) => { requestAnimationFrame(r); });
  const W = wrapper.offsetWidth || 800;
  const H = Math.max(450, W * 0.55);
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;

  // eslint-disable-next-line import/no-unresolved
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.169/build/three.module.js');
  // eslint-disable-next-line import/no-unresolved
  const { OrbitControls } = await import('https://cdn.jsdelivr.net/npm/three@0.169/examples/jsm/controls/OrbitControls.js');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W, H);
  renderer.setClearColor(0x0f1117, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 1000);
  camera.position.set(12, 10, 18);
  camera.lookAt(0, 0, 0);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.5;
  controls.addEventListener('start', () => { controls.autoRotate = false; });

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
  dirLight.position.set(10, 20, 10);
  scene.add(dirLight);
  const fillLight = new THREE.DirectionalLight(0x4488ff, 0.3);
  fillLight.position.set(-10, 5, -10);
  scene.add(fillLight);

  // Grid floor
  const gridHelper = new THREE.GridHelper(20, 20, 0x334155, 0x1e293b);
  scene.add(gridHelper);

  // Bars
  const maxVal = Math.max(...data.series.flatMap((s) => s.values));
  const barW = 0.6;
  const groupGap = 0.3;
  const numLabels = data.labels.length;
  const numSeries = data.series.length;
  const groupW = numSeries * (barW + 0.1) + groupGap;
  const totalW = numLabels * groupW;
  const startX = -totalW / 2 + groupW / 2;

  data.labels.forEach((label, li) => {
    const groupX = startX + li * groupW;
    data.series.forEach((series, si) => {
      const val = series.values[li];
      const barH = (val / maxVal) * 8 + 0.05;
      const x = groupX + (si - (numSeries - 1) / 2) * (barW + 0.1);

      const geo = new THREE.BoxGeometry(barW, barH, barW);
      const color = new THREE.Color(series.color);
      const mat = new THREE.MeshPhongMaterial({
        color,
        emissive: color.clone().multiplyScalar(0.1),
        shininess: 60,
        transparent: true,
        opacity: 0.9,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, barH / 2, 0);
      scene.add(mesh);

      // Wireframe cap
      const edgesGeo = new THREE.EdgesGeometry(geo);
      const edgesMat = new THREE.LineBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 0.15,
      });
      const edges = new THREE.LineSegments(edgesGeo, edgesMat);
      edges.position.copy(mesh.position);
      scene.add(edges);
    });

    // X-axis label (canvas texture)
    const canvas2d = document.createElement('canvas');
    canvas2d.width = 256;
    canvas2d.height = 64;
    const ctx = canvas2d.getContext('2d');
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, 128, 44);
    const tex = new THREE.CanvasTexture(canvas2d);
    const spriteMat = new THREE.SpriteMaterial({ map: tex, transparent: true });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.position.set(groupX, -0.8, 0);
    sprite.scale.set(2.5, 0.625, 1);
    scene.add(sprite);
  });

  // Legend
  const legend = block.querySelector('.chart-3d-legend');
  legend.innerHTML = data.series.map((s) => `<span class="legend-item"><span class="legend-dot" style="background:${s.color}"></span>${s.name}</span>`).join('');

  // ResizeObserver
  const ro = new ResizeObserver(() => {
    const nW = wrapper.offsetWidth;
    const nH = Math.max(450, nW * 0.55);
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
