import initQuickEdit from '../quick-edit/quick-edit.js';

export default async function init(sk) {
  sk.addEventListener('custom:quick-edit', (e) => initQuickEdit(e));
  sk.classList.add('is-ready');
}
