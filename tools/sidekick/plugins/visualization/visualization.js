const PUBLIC_DATASETS = [
  {
    name: 'USGS Earthquakes (Live)',
    url: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson',
    type: 'geojson',
    hint: 'Real-time global earthquake data',
  },
  {
    name: 'World Bank Population',
    url: 'https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&per_page=300',
    type: 'json',
    hint: 'Country-level population by year',
  },
  {
    name: 'OpenAQ Air Quality',
    url: 'https://api.openaq.org/v2/measurements?limit=100',
    type: 'json',
    hint: 'Global air quality readings',
  },
  {
    name: 'COVID-19 Global (Johns Hopkins)',
    url: 'https://raw.githubusercontent.com/CSSEGISandData/COVID-19/master/csse_covid_19_data/csse_covid_19_time_series/time_series_covid19_confirmed_global.csv',
    type: 'csv',
    hint: 'Historical case counts by country',
  },
  {
    name: 'World Cities GeoJSON',
    url: 'https://raw.githubusercontent.com/datasets/world-cities/master/data/world-cities.csv',
    type: 'csv',
    hint: 'Major cities with population',
  },
];

const VIZ_TYPES = [
  { id: 'chart-2d', label: '2D Network Graph', desc: 'Force-directed layout, nodes & links. Great for relationships.' },
  { id: 'chart-3d', label: '3D Bar Chart', desc: 'Three.js bar chart with orbit controls. Great for comparisons.' },
  { id: 'chart-animated', label: '2D Animated Flow', desc: 'Canvas animation with streaming particles. Great for architectures.' },
  { id: 'globe', label: '3D Globe', desc: 'Animated globe with population bars and timeline.' },
];

function generateMarkup(type, dataUrl) {
  const rows = [
    `| ${type} | |`,
    '| --- | --- |',
    dataUrl ? `| data | ${dataUrl} |` : '| title | My Visualization |',
  ];

  return [
    `<!-- Block markup for ${type} -->`,
    '<!-- In DA Live, create a table with these rows: -->',
    '',
    `Block name: ${type}`,
    '',
    `Row 1: type = ${type.replace('chart-', '').replace('-', ' ')}`,
    dataUrl ? `Row 2: data = ${dataUrl}` : 'Row 2: title = My Visualization',
    '',
    '<!-- Or paste this table structure in DA: -->',
    ...rows,
  ].join('\n');
}

export default function init(event) {
  const sk = (event && event.target) || document.querySelector('helix-sidekick');
  if (!sk) return;

  let selectedType = null;
  let selectedData = null;

  const panel = document.createElement('div');
  panel.className = 'viz-plugin-panel';
  panel.innerHTML = `
    <style>
      .viz-plugin-panel { font-family: sans-serif; padding: 16px; background: #1a1f35; color: #e2e8f0; border-radius: 8px; max-width: 360px; }
      .viz-plugin-panel h3 { font-size: 1rem; margin: 0 0 12px; color: #fff; }
      .viz-plugin-panel .step { display: none; }
      .viz-plugin-panel .step.active { display: block; }
      .viz-type-card { cursor: pointer; border: 1px solid #334155; border-radius: 6px; padding: 10px; margin-bottom: 8px; transition: border-color 0.2s, background 0.2s; }
      .viz-type-card:hover { border-color: #4a90e2; background: #1e2844; }
      .viz-type-card.selected { border-color: #4a90e2; background: #1e2844; }
      .viz-type-card strong { font-size: 0.875rem; }
      .viz-type-card p { font-size: 0.75rem; color: #94a3b8; margin: 4px 0 0; }
      .dataset-item { cursor: pointer; padding: 8px; border-radius: 4px; font-size: 0.8rem; border: 1px solid #334155; margin-bottom: 6px; }
      .dataset-item:hover { background: #1e2844; }
      .dataset-item.selected { border-color: #4a90e2; background: #1e2844; }
      .viz-markup { font-family: monospace; font-size: 0.75rem; background: #0f1117; border: 1px solid #334155; border-radius: 4px; padding: 10px; white-space: pre; overflow-x: auto; }
      .viz-btn { display: inline-block; padding: 8px 16px; background: #4a90e2; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 0.875rem; margin-top: 10px; margin-right: 8px; }
      .viz-btn:hover { background: #357abd; }
      .viz-btn.secondary { background: #334155; }
      .viz-data-url { width: 100%; box-sizing: border-box; padding: 8px; background: #0f1117; border: 1px solid #334155; border-radius: 4px; color: #e2e8f0; font-size: 0.8rem; margin-top: 8px; }
    </style>
    <h3>Add Visualization</h3>

    <div class="step active" id="viz-step-1">
      <p style="font-size:0.8rem;color:#94a3b8;margin:0 0 12px;">Step 1 of 3: Choose a visualization type</p>
      ${VIZ_TYPES.map((t) => `
        <div class="viz-type-card" data-id="${t.id}">
          <strong>${t.label}</strong>
          <p>${t.desc}</p>
        </div>
      `).join('')}
      <button class="viz-btn" id="viz-next-1" disabled>Next</button>
    </div>

    <div class="step" id="viz-step-2">
      <p style="font-size:0.8rem;color:#94a3b8;margin:0 0 12px;">Step 2 of 3: Choose a data source</p>
      <div style="margin-bottom:10px;">
        <strong style="font-size:0.8rem;">Public Datasets</strong>
        ${PUBLIC_DATASETS.map((d, i) => `
          <div class="dataset-item" data-idx="${i}">
            <div>${d.name}</div>
            <div style="font-size:0.7rem;color:#64748b;">${d.hint}</div>
          </div>
        `).join('')}
      </div>
      <strong style="font-size:0.8rem;">Or paste a URL:</strong>
      <input type="url" class="viz-data-url" placeholder="https://..." />
      <br>
      <button class="viz-btn secondary" id="viz-back-2">Back</button>
      <button class="viz-btn" id="viz-next-2">Next</button>
    </div>

    <div class="step" id="viz-step-3">
      <p style="font-size:0.8rem;color:#94a3b8;margin:0 0 12px;">Step 3 of 3: Copy block markup to your DA document</p>
      <pre class="viz-markup" id="viz-markup-output"></pre>
      <button class="viz-btn" id="viz-copy">Copy</button>
      <button class="viz-btn secondary" id="viz-back-3">Back</button>
    </div>
  `;

  // Step 1 logic
  panel.querySelectorAll('.viz-type-card').forEach((card) => {
    card.addEventListener('click', () => {
      panel.querySelectorAll('.viz-type-card').forEach((c) => { c.classList.remove('selected'); });
      card.classList.add('selected');
      selectedType = card.dataset.id;
      panel.querySelector('#viz-next-1').disabled = false;
    });
  });

  panel.querySelector('#viz-next-1').addEventListener('click', () => {
    panel.querySelector('#viz-step-1').classList.remove('active');
    panel.querySelector('#viz-step-2').classList.add('active');
  });

  // Step 2 logic
  panel.querySelectorAll('.dataset-item').forEach((item) => {
    item.addEventListener('click', () => {
      panel.querySelectorAll('.dataset-item').forEach((d) => { d.classList.remove('selected'); });
      item.classList.add('selected');
      const ds = PUBLIC_DATASETS[parseInt(item.dataset.idx, 10)];
      selectedData = ds.url;
      panel.querySelector('.viz-data-url').value = ds.url;
    });
  });

  panel.querySelector('#viz-back-2').addEventListener('click', () => {
    panel.querySelector('#viz-step-2').classList.remove('active');
    panel.querySelector('#viz-step-1').classList.add('active');
  });

  panel.querySelector('#viz-next-2').addEventListener('click', () => {
    const url = panel.querySelector('.viz-data-url').value.trim();
    if (url) selectedData = url;
    const markup = generateMarkup(selectedType, selectedData);
    panel.querySelector('#viz-markup-output').textContent = markup;
    panel.querySelector('#viz-step-2').classList.remove('active');
    panel.querySelector('#viz-step-3').classList.add('active');
  });

  // Step 3 logic
  panel.querySelector('#viz-copy').addEventListener('click', async () => {
    const text = panel.querySelector('#viz-markup-output').textContent;
    await navigator.clipboard.writeText(text);
    panel.querySelector('#viz-copy').textContent = 'Copied!';
    setTimeout(() => { panel.querySelector('#viz-copy').textContent = 'Copy'; }, 2000);
  });

  panel.querySelector('#viz-back-3').addEventListener('click', () => {
    panel.querySelector('#viz-step-3').classList.remove('active');
    panel.querySelector('#viz-step-2').classList.add('active');
  });

  // Mount in sidekick — replace any existing panel
  const existing = (sk.shadowRoot && sk.shadowRoot.querySelector('.viz-plugin-panel'))
    || document.querySelector('.viz-plugin-panel');
  if (existing) existing.remove();

  const container = sk.shadowRoot || sk;
  container.appendChild(panel);
}
