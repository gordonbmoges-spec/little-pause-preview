/* Local preview adapter. No requests, customer data, prices or Shopify IDs. */
window.PreviewBag = (() => {
  const key = 'little-pause-local-bag-studio-v1';
  const ids = new Set(StoreCatalog.products.map(p => p.id));
  let items = {};
  const clean = raw => Object.fromEntries(Object.entries(raw && typeof raw === 'object' ? raw : {}).filter(([id, q]) => ids.has(id) && Number.isInteger(q) && q > 0 && q <= 9));
  try { items = clean(JSON.parse(localStorage.getItem(key) || '{}')); } catch { /* Memory-only mode remains usable. */ }
  function save() { try { localStorage.setItem(key, JSON.stringify(items)); } catch { /* Storage is optional. */ } }
  return {
    all: () => ({ ...items }),
    count: () => Object.values(items).reduce((sum, q) => sum + q, 0),
    set(id, quantity) {
      if (!ids.has(id) || !Number.isInteger(quantity)) return;
      if (quantity <= 0) delete items[id]; else items[id] = Math.min(9, quantity);
      save();
    },
    add(id, quantity = 1) { this.set(id, (items[id] || 0) + quantity); },
    clear() { items = {}; save(); }
  };
})();
