# Authoring Infrastructure — Design Spec
_2026-06-23 · pstolmar/aem-demo_

## What We're Building

Three capabilities for the DA Live authoring surface:

1. **Quick Edit / Canvas** — in-context text/asset editing at `https://da.live/canvas#/pstolmar/aem-demo/*`
2. **DA Block Library** — browse and insert standard + custom blocks from within DA Live
3. **AEM RDE Asset Browsing** — browse `author-p138879-e1741192.adobeaemcloud.com` assets from DA (requires out-of-repo config)

## Reference Implementation

Author Kit: `https://github.com/aemsites/author-kit`

## Quick Edit

### How it works
- URL param `?quick-edit` triggers in-context editing
- Sidekick `custom:quick-edit` event also triggers it
- The module is loaded from `da.live/nx/public/plugins/quick-edit/quick-edit.js`
- Edits existing content — NOT structural (no add/move blocks)

### Repo changes

**`scripts/scripts.js`** — two changes:
1. Change `async function loadPage()` → `export async function loadPage()`
2. Add IIFE at end of file:
```js
(function da() {
  const { searchParams } = new URL(window.location.href);
  const hasPreview = searchParams.has('dapreview');
  if (hasPreview) import('../tools/da/da.js').then((mod) => mod.default(loadPage));
  const hasQE = searchParams.has('quick-edit');
  if (hasQE) import('../tools/quick-edit/quick-edit.js').then((mod) => mod.default());
}());
```

**`tools/da/da.js`** — new file (enables DA live preview):
```js
async function loadLivePreview(origin, loadPage) {
  const mod = await import(`${origin}/scripts/dapreview.js`);
  mod.default(loadPage);
}
export default function daPreview(loadPage) {
  const { search } = window.location;
  const ref = new URLSearchParams(search).get('dapreview');
  if (!ref) return;
  let origin;
  if (ref === 'on') origin = 'https://da.live';
  if (ref === 'local') origin = 'http://localhost:3000';
  if (!origin) origin = `https://${ref}--da-live--adobe.aem.live`;
  loadLivePreview(origin, loadPage);
}
```

**`tools/quick-edit/quick-edit.js`** — new file (from author-kit):
```js
import { loadPage } from '../../scripts/scripts.js';

const importMap = {
  imports: {
    'da-lit': 'https://da.live/deps/lit/dist/index.js',
    'da-y-wrapper': 'https://da.live/deps/da-y-wrapper/dist/index.js',
  },
};

function addImportmap() {
  const importmapEl = document.createElement('script');
  importmapEl.type = 'importmap';
  importmapEl.textContent = JSON.stringify(importMap);
  document.head.appendChild(importmapEl);
}

async function loadModule(origin, payload) {
  const { default: loadQuickEdit } = await import(`${origin}/nx/public/plugins/quick-edit/quick-edit.js`);
  loadQuickEdit(payload, loadPage);
}

function generateSidekickPayload() {
  let { hostname } = window.location;
  if (hostname === 'localhost') {
    hostname = document.querySelector('meta[property="hlx:proxyUrl"]')?.content || hostname;
  }
  const parts = hostname.split('.')[0].split('--');
  const [, repo, owner] = parts;
  return {
    detail: {
      config: { mountpoint: `https://content.da.live/${owner}/${repo}/` },
      location: { pathname: window.location.pathname },
    },
  };
}

export default function init(payload) {
  const { search } = window.location;
  const ref = new URLSearchParams(search).get('quick-edit');
  let origin;
  if (ref === 'on' || !ref) origin = 'https://da.live';
  if (ref === 'local') origin = 'http://localhost:6456';
  if (!origin) origin = `https://${ref}--da-nx--adobe.aem.live`;
  addImportmap();
  loadModule(origin, payload || generateSidekickPayload());
}
```

**`tools/sidekick/sidekick.js`** — new file (Sidekick custom event wiring):
```js
import initQuickEdit from '../quick-edit/quick-edit.js';

export default async function init(sk) {
  sk.addEventListener('custom:quick-edit', initQuickEdit);
  sk.classList.add('is-ready');
}
```

## DA Block Library

### How it works
- Sheet-based configuration in DA (not GitHub repo auto-discovery)
- Library preview pages live in the repo at `tools/library/blocks/`
- The blocks sheet registers each block with a `name` and `path`
- Paths must be absolute `content.da.live/pstolmar/aem-demo/...` URLs

### Repo changes (library preview pages)

Create `tools/library/blocks/` directory with one HTML preview file per block. Each preview file:
- Uses standard EDS markup (section div structure)
- Has an H2 heading above each block variant (drives display name)
- Optionally has a `library-metadata` block with `description` key

Create preview pages for:
- `tools/library/blocks/cards.html`
- `tools/library/blocks/columns.html`
- `tools/library/blocks/hero.html`
- `tools/library/blocks/chart-2d.html`
- `tools/library/blocks/chart-3d.html`
- `tools/library/blocks/chart-animated.html`
- `tools/library/blocks/globe.html`
- `tools/library/blocks/pokemon-map.html`

### DA config (out-of-repo, document as instructions)

To configure the library in DA:
1. Go to `https://da.live/sheet#/pstolmar/aem-demo/.da/library/blocks`
2. Create sheet with columns: `name`, `path`
3. Add row per block with absolute content.da.live path
4. Go to `https://da.live/sheet#/pstolmar/aem-demo/.da/config`
5. Set `library-blocks` key to the blocks sheet URL

## AEM Asset Browsing

**Nothing in this repo enables this. Steps for the user:**

1. In AEM Cloud Manager for `author-p138879-e1741192.adobeaemcloud.com`:
   - Add env var: `ADOBE_PROVIDED_CLIENT_ID` = `darkalley`
   - This may restart instances
   
2. In DA config at `https://da.live/config#/pstolmar/`:
   - Set `aem.repositoryId` = `author-p138879-e1741192.adobeaemcloud.com`
   - Optional: `aem.assets.image.type` = `link`

## Files to Create/Modify

| File | Action |
|------|--------|
| `scripts/scripts.js` | Modify — export loadPage, add DA IIFE |
| `tools/da/da.js` | Create new |
| `tools/quick-edit/quick-edit.js` | Create new |
| `tools/sidekick/sidekick.js` | Create new |
| `tools/library/blocks/*.html` | Create 8 preview pages |
