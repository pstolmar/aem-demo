async function loadLivePreview(origin, page) {
  const mod = await import(`${origin}/scripts/dapreview.js`);
  mod.default(page);
}

export default function daPreview(page) {
  const { search } = window.location;
  const ref = new URLSearchParams(search).get('dapreview');
  if (!ref) return;
  let origin;
  if (ref === 'on') origin = 'https://da.live';
  else if (ref === 'local') origin = 'http://localhost:3000';
  else origin = `https://${ref}--da-live--adobe.aem.live`;
  loadLivePreview(origin, page);
}
