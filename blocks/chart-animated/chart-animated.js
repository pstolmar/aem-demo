/**
 * loads and decorates the chart-animated block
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

  const title = config.title || 'Architecture Data Flow';
  const speed = parseFloat(config.speed) || 1;

  // Default architecture flow data
  const flowData = {
    nodes: [
      {
        id: 'Client', x: 0.08, y: 0.5, color: '#60a5fa', size: 38,
      },
      {
        id: 'CDN', x: 0.25, y: 0.25, color: '#a78bfa', size: 32,
      },
      {
        id: 'Edge', x: 0.42, y: 0.5, color: '#34d399', size: 36,
      },
      {
        id: 'API', x: 0.60, y: 0.35, color: '#fbbf24', size: 34,
      },
      {
        id: 'Auth', x: 0.60, y: 0.65, color: '#f87171', size: 30,
      },
      {
        id: 'DB', x: 0.78, y: 0.22, color: '#06b6d4', size: 32,
      },
      {
        id: 'Cache', x: 0.78, y: 0.48, color: '#f472b6', size: 30,
      },
      {
        id: 'Queue', x: 0.78, y: 0.74, color: '#fb923c', size: 30,
      },
      {
        id: 'Worker', x: 0.92, y: 0.61, color: '#a3e635', size: 28,
      },
    ],
    edges: [
      {
        from: 'Client', to: 'CDN', color: '#a78bfa', flow: 4, label: 'HTTPS',
      },
      {
        from: 'Client', to: 'Edge', color: '#60a5fa', flow: 6, label: 'WebSocket',
      },
      {
        from: 'CDN', to: 'Edge', color: '#a78bfa', flow: 3, label: 'cached',
      },
      {
        from: 'Edge', to: 'API', color: '#34d399', flow: 5, label: 'REST',
      },
      {
        from: 'Edge', to: 'Auth', color: '#f87171', flow: 3, label: 'JWT',
      },
      {
        from: 'Auth', to: 'API', color: '#f87171', flow: 2, label: 'token',
      },
      {
        from: 'API', to: 'DB', color: '#06b6d4', flow: 4, label: 'SQL',
      },
      {
        from: 'API', to: 'Cache', color: '#f472b6', flow: 5, label: 'GET/SET',
      },
      {
        from: 'API', to: 'Queue', color: '#fb923c', flow: 3, label: 'publish',
      },
      {
        from: 'Queue', to: 'Worker', color: '#fb923c', flow: 3, label: 'consume',
      },
      {
        from: 'Cache', to: 'DB', color: '#06b6d4', flow: 1, label: 'miss',
      },
    ],
  };

  block.innerHTML = `
    <div class="chart-animated-title">${title}</div>
    <canvas class="chart-animated-canvas"></canvas>
  `;

  const canvas = block.querySelector('.chart-animated-canvas');
  await new Promise((r) => { requestAnimationFrame(r); });
  const W = block.offsetWidth || 900;
  const H = Math.max(420, W * 0.48);
  canvas.width = W * devicePixelRatio;
  canvas.height = H * devicePixelRatio;
  canvas.style.width = `${W}px`;
  canvas.style.height = `${H}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(devicePixelRatio, devicePixelRatio);

  // Resolve node positions
  const nodes = flowData.nodes.map((n) => ({
    ...n,
    px: n.x * W,
    py: n.y * H,
  }));

  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  // Particles state
  const particles = [];
  flowData.edges.forEach((edge) => {
    for (let i = 0; i < edge.flow; i += 1) {
      particles.push({
        edge,
        t: i / edge.flow, // stagger start
        speed: (0.003 + Math.random() * 0.002) * speed,
        size: 3 + Math.random() * 2,
        alpha: 0.7 + Math.random() * 0.3,
      });
    }
  });

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);

    // Background
    const bg = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, W * 0.7);
    bg.addColorStop(0, '#1a1f35');
    bg.addColorStop(1, '#0a0d18');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Draw edges
    flowData.edges.forEach((edge) => {
      const src = nodeMap[edge.from];
      const dst = nodeMap[edge.to];
      ctx.beginPath();
      ctx.moveTo(src.px, src.py);
      // Curved edge
      const mx = (src.px + dst.px) / 2 - (dst.py - src.py) * 0.15;
      const my = (src.py + dst.py) / 2 + (dst.px - src.px) * 0.15;
      ctx.quadraticCurveTo(mx, my, dst.px, dst.py);
      ctx.strokeStyle = `${edge.color}30`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Edge label
      ctx.fillStyle = `${edge.color}80`;
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(edge.label || '', mx, my - 6);
    });

    // Draw particles
    particles.forEach((p) => {
      p.t += p.speed;
      if (p.t > 1) p.t -= 1;

      const src = nodeMap[p.edge.from];
      const dst = nodeMap[p.edge.to];
      const mx = (src.px + dst.px) / 2 - (dst.py - src.py) * 0.15;
      const my = (src.py + dst.py) / 2 + (dst.px - src.px) * 0.15;

      // Quadratic bezier position
      const { t } = p;
      const x = (1 - t) * (1 - t) * src.px + 2 * (1 - t) * t * mx + t * t * dst.px;
      const y = (1 - t) * (1 - t) * src.py + 2 * (1 - t) * t * my + t * t * dst.py;

      const grd = ctx.createRadialGradient(x, y, 0, x, y, p.size * 2);
      grd.addColorStop(0, `${p.edge.color}ff`);
      grd.addColorStop(1, `${p.edge.color}00`);
      ctx.beginPath();
      ctx.arc(x, y, p.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
    });

    // Draw nodes
    nodes.forEach((n) => {
      // Glow
      const glow = ctx.createRadialGradient(n.px, n.py, 0, n.px, n.py, n.size * 2.5);
      glow.addColorStop(0, `${n.color}40`);
      glow.addColorStop(1, `${n.color}00`);
      ctx.beginPath();
      ctx.arc(n.px, n.py, n.size * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Node circle
      ctx.beginPath();
      ctx.arc(n.px, n.py, n.size, 0, Math.PI * 2);
      ctx.fillStyle = '#0f1117';
      ctx.fill();
      ctx.strokeStyle = n.color;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Node label
      ctx.fillStyle = '#e2e8f0';
      ctx.font = `bold ${Math.round(n.size * 0.45)}px sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(n.id, n.px, n.py + n.size + 14);

      ctx.textBaseline = 'alphabetic';
    });
  }

  // RAF loop with IntersectionObserver pause
  let rafId;
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const loop = () => { drawFrame(); rafId = requestAnimationFrame(loop); };
      loop();
    } else {
      cancelAnimationFrame(rafId);
    }
  }, { threshold: 0.1 });
  io.observe(canvas);

  // Resize
  const ro = new ResizeObserver(() => {
    const nW = block.offsetWidth;
    const nH = Math.max(420, nW * 0.48);
    canvas.width = nW * devicePixelRatio;
    canvas.height = nH * devicePixelRatio;
    canvas.style.width = `${nW}px`;
    canvas.style.height = `${nH}px`;
    ctx.scale(devicePixelRatio, devicePixelRatio);
    nodes.forEach((n) => {
      n.px = n.x * nW;
      n.py = n.y * nH;
    });
  });
  ro.observe(block);
}
