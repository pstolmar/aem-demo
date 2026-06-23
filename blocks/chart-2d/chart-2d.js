/**
 * loads and decorates the chart-2d block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  // 1. Extract config from rows
  const rows = [...block.querySelectorAll(':scope > div')];
  const config = {};
  rows.forEach((row) => {
    const cells = row.querySelectorAll(':scope > div');
    if (cells.length >= 2) {
      const key = cells[0].textContent.trim().toLowerCase();
      config[key] = cells[1].textContent.trim();
    }
  });

  const title = config.title || 'Technology Ecosystem';

  // 2. Parse inline JSON data or use default
  let data;
  try {
    data = config.data ? JSON.parse(config.data) : null;
  } catch {
    data = null;
  }

  if (!data) {
    // Default: rich technology dependency graph
    data = {
      nodes: [
        // Languages
        { id: 'JavaScript', group: 1, value: 18 },
        { id: 'TypeScript', group: 1, value: 14 },
        { id: 'Python', group: 1, value: 16 },
        { id: 'Go', group: 1, value: 10 },
        { id: 'Rust', group: 1, value: 8 },
        { id: 'Java', group: 1, value: 12 },
        // Frameworks
        { id: 'React', group: 2, value: 14 },
        { id: 'Vue', group: 2, value: 10 },
        { id: 'Svelte', group: 2, value: 7 },
        { id: 'Next.js', group: 2, value: 12 },
        { id: 'Deno', group: 2, value: 6 },
        { id: 'FastAPI', group: 2, value: 9 },
        { id: 'Spring', group: 2, value: 10 },
        // Databases
        { id: 'PostgreSQL', group: 3, value: 12 },
        { id: 'Redis', group: 3, value: 10 },
        { id: 'MongoDB', group: 3, value: 9 },
        { id: 'SQLite', group: 3, value: 7 },
        { id: 'ClickHouse', group: 3, value: 7 },
        // Cloud/Infra
        { id: 'AWS', group: 4, value: 16 },
        { id: 'GCP', group: 4, value: 12 },
        { id: 'Azure', group: 4, value: 12 },
        { id: 'Cloudflare', group: 4, value: 9 },
        // Tools
        { id: 'Docker', group: 5, value: 13 },
        { id: 'Kubernetes', group: 5, value: 11 },
        { id: 'GitHub', group: 5, value: 13 },
        { id: 'Terraform', group: 5, value: 9 },
        { id: 'Prometheus', group: 5, value: 8 },
        // Standards
        { id: 'GraphQL', group: 6, value: 9 },
        { id: 'REST', group: 6, value: 11 },
        { id: 'gRPC', group: 6, value: 7 },
      ],
      links: [
        { source: 'TypeScript', target: 'JavaScript', value: 3 },
        { source: 'React', target: 'JavaScript', value: 3 },
        { source: 'Vue', target: 'JavaScript', value: 3 },
        { source: 'Svelte', target: 'JavaScript', value: 3 },
        { source: 'Next.js', target: 'React', value: 3 },
        { source: 'Next.js', target: 'TypeScript', value: 2 },
        { source: 'Deno', target: 'TypeScript', value: 2 },
        { source: 'FastAPI', target: 'Python', value: 3 },
        { source: 'Spring', target: 'Java', value: 3 },
        { source: 'PostgreSQL', target: 'AWS', value: 2 },
        { source: 'PostgreSQL', target: 'GCP', value: 2 },
        { source: 'Redis', target: 'AWS', value: 2 },
        { source: 'MongoDB', target: 'AWS', value: 2 },
        { source: 'MongoDB', target: 'Azure', value: 2 },
        { source: 'Docker', target: 'Kubernetes', value: 3 },
        { source: 'Kubernetes', target: 'AWS', value: 2 },
        { source: 'Kubernetes', target: 'GCP', value: 2 },
        { source: 'Kubernetes', target: 'Azure', value: 2 },
        { source: 'Terraform', target: 'AWS', value: 2 },
        { source: 'Terraform', target: 'GCP', value: 2 },
        { source: 'Terraform', target: 'Azure', value: 2 },
        { source: 'GitHub', target: 'Docker', value: 2 },
        { source: 'GitHub', target: 'Terraform', value: 2 },
        { source: 'GraphQL', target: 'React', value: 2 },
        { source: 'GraphQL', target: 'JavaScript', value: 2 },
        { source: 'REST', target: 'FastAPI', value: 2 },
        { source: 'REST', target: 'Spring', value: 2 },
        { source: 'gRPC', target: 'Go', value: 2 },
        { source: 'gRPC', target: 'Rust', value: 2 },
        { source: 'Prometheus', target: 'Kubernetes', value: 2 },
        { source: 'Cloudflare', target: 'JavaScript', value: 2 },
        { source: 'ClickHouse', target: 'Go', value: 2 },
        { source: 'ClickHouse', target: 'Python', value: 2 },
      ],
    };
  }

  // 3. Build container
  block.innerHTML = `
    <div class="chart-2d-title">${title}</div>
    <div class="chart-2d-container">
      <svg class="chart-2d-svg"></svg>
    </div>
    <div class="chart-2d-legend"></div>
    <div class="chart-2d-tooltip" style="opacity:0"></div>
  `;

  const container = block.querySelector('.chart-2d-container');
  const svg = block.querySelector('.chart-2d-svg');
  const tooltip = block.querySelector('.chart-2d-tooltip');

  // 4. Wait for container to be sized
  await new Promise((r) => { requestAnimationFrame(r); });
  const width = container.offsetWidth || 800;
  const height = Math.max(500, width * 0.6);

  // 5. Load D3
  // eslint-disable-next-line import/no-unresolved
  const d3 = await import('https://cdn.jsdelivr.net/npm/d3@7/+esm');

  // 6. Set up SVG
  const svgEl = d3.select(svg)
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', [0, 0, width, height]);

  // Add zoom behavior
  const svgGroup = svgEl.append('g');
  svgEl.call(d3.zoom()
    .extent([[0, 0], [width, height]])
    .scaleExtent([0.3, 4])
    .on('zoom', (event) => { svgGroup.attr('transform', event.transform); }));

  const groupColors = ['#4a90e2', '#e24a90', '#4ae290', '#e2904a', '#904ae2', '#e2e24a'];

  // 7. Force simulation
  const simulation = d3.forceSimulation(data.nodes)
    .force('link', d3.forceLink(data.links).id((d) => d.id).distance(80).strength(0.5))
    .force('charge', d3.forceManyBody().strength(-300))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('collision', d3.forceCollide().radius((d) => Math.sqrt(d.value) * 5 + 15));

  // 8. Draw links
  const link = svgGroup.append('g').attr('class', 'links')
    .selectAll('line')
    .data(data.links)
    .join('line')
    .attr('stroke', '#ffffff20')
    .attr('stroke-width', (d) => Math.sqrt(d.value));

  // 9. Draw nodes
  const node = svgGroup.append('g').attr('class', 'nodes')
    .selectAll('g')
    .data(data.nodes)
    .join('g')
    .call(d3.drag()
      .on('start', (event, d) => {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event, d) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event, d) => {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      }));

  node.append('circle')
    .attr('r', (d) => Math.sqrt(d.value) * 4 + 6)
    .attr('fill', (d) => groupColors[(d.group - 1) % groupColors.length])
    .attr('fill-opacity', 0.85)
    .attr('stroke', '#ffffff40')
    .attr('stroke-width', 1.5);

  node.append('text')
    .attr('dy', '0.31em')
    .attr('text-anchor', 'middle')
    .attr('font-size', (d) => Math.min(11, Math.sqrt(d.value) * 2 + 5))
    .attr('fill', '#fff')
    .attr('pointer-events', 'none')
    .text((d) => d.id);

  // Tooltip
  node.on('mouseover', (_event, d) => {
    tooltip.style.opacity = '1';
    tooltip.innerHTML = `<strong>${d.id}</strong><br>Group ${d.group} &middot; Weight ${d.value}`;
  })
    .on('mousemove', (event) => {
      const rect = block.getBoundingClientRect();
      tooltip.style.left = `${event.clientX - rect.left + 12}px`;
      tooltip.style.top = `${event.clientY - rect.top - 28}px`;
    })
    .on('mouseout', () => { tooltip.style.opacity = '0'; });

  // 10. Legend — use grp to avoid shadowing outer svgGroup
  const groups = {
    1: 'Languages', 2: 'Frameworks', 3: 'Databases', 4: 'Cloud', 5: 'Tools', 6: 'Protocols',
  };
  const legend = block.querySelector('.chart-2d-legend');
  legend.innerHTML = Object.entries(groups).map(([grp, label]) => `<span class="legend-item"><span class="legend-dot" style="background:${groupColors[grp - 1]}"></span>${label}</span>`).join('');

  // 11. Tick
  simulation.on('tick', () => {
    link
      .attr('x1', (d) => d.source.x)
      .attr('y1', (d) => d.source.y)
      .attr('x2', (d) => d.target.x)
      .attr('y2', (d) => d.target.y);
    node.attr('transform', (d) => `translate(${d.x},${d.y})`);
  });
}
