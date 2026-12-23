/* Catalog: category chips, filters (size, color, price, availability), sort, URL sync. */
(() => {
  const { $, $$, t, cardHTML, onLang, inStock, sizeLabel } = OL;
  const P = OL_PRODUCTS, SIZES = OL_SIZES, COLORS = OL_COLORS;
  // Price filter and price sorting only appear once every piece has a price
  const priced = P.every(p => p.price != null);
  $('#fPrice').closest('fieldset').hidden = !priced;
  if (!priced) document.querySelectorAll('#sortSel option[value=low], #sortSel option[value=high]').forEach(o => o.remove());
  const PRICES = [
    { key: 'u30', test: p => p.price < 30, label: () => t('shop.under', { n: 30 }) },
    { key: '30-50', test: p => p.price >= 30 && p.price < 50, label: () => '$30 – $50' },
    { key: 'o50', test: p => p.price >= 50, label: () => t('shop.over', { n: 50 }) }
  ];

  const qs = new URLSearchParams(location.search);
  const state = {
    cat: qs.get('cat') || 'all', q: qs.get('q') || '', fav: qs.get('fav') === '1',
    sizes: new Set((qs.get('size') || '').split(',').filter(Boolean)),
    colors: new Set((qs.get('color') || '').split(',').filter(Boolean)),
    price: qs.get('price') || '', stock: qs.get('stock') === '1', sort: qs.get('sort') || 'featured'
  };

  if (!PRICES.some(x => x.key === state.price)) state.price = '';
  if (!priced) { state.price = ''; if (['low', 'high'].includes(state.sort)) state.sort = 'featured'; }

  function syncURL() {
    const u = new URLSearchParams();
    if (state.cat !== 'all') u.set('cat', state.cat);
    if (state.q) u.set('q', state.q);
    if (state.fav) u.set('fav', '1');
    if (state.sizes.size) u.set('size', [...state.sizes].join(','));
    if (state.colors.size) u.set('color', [...state.colors].join(','));
    if (state.price) u.set('price', state.price);
    if (state.stock) u.set('stock', '1');
    if (state.sort !== 'featured') u.set('sort', state.sort);
    history.replaceState(null, '', 'shop.html' + (u.toString() ? '?' + u : ''));
  }

  const inCat = (p, c) => c === 'all' || (c === 'new' ? p.isNew : c === 'best' ? p.best : c === 'clothing' ? !p.cats.includes('accessories') : p.cats.includes(c));
  function results() {
    const q = state.q.toLowerCase();
    let list = P.filter(p =>
      inCat(p, state.cat) &&
      (!state.fav || OL.favs.has(p.id)) &&
      (!q || [p.name.en, p.name.es, p.desc.en, p.desc.es, ...p.cats, p.color].join(' ').toLowerCase().includes(q)) &&
      (!state.sizes.size || [...state.sizes].some(s => p.stock[s] > 0)) &&
      (!state.colors.size || state.colors.has(p.color)) &&
      (!state.price || PRICES.find(x => x.key === state.price).test(p)) &&
      (!state.stock || inStock(p)));
    const sorts = { featured: (a, b) => a.rank - b.rank, new: (a, b) => (b.isNew - a.isNew) || a.rank - b.rank, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price };
    return list.sort(sorts[state.sort]);
  }

  function title() {
    if (state.fav) return t('shop.fav');
    if (state.q) return t('shop.search', { q: state.q });
    return state.cat === 'all' ? t('shop.title') : t('cat.' + state.cat);
  }

  function renderControls() {
    $('#shopTitle').textContent = title();
    $('#crumbCur').textContent = title();
    document.title = `${title()} · OH LALA Boutique`;
    $('#catChips').innerHTML = ['all', ...OL_CATEGORIES].map(c =>
      `<button role="tab" aria-selected="${c === state.cat && !state.fav && !state.q}" data-cat="${c}" class="chip ${c === state.cat && !state.fav && !state.q ? 'is-active' : ''}">${t('cat.' + c)}</button>`).join('');
    $('#fSizes').innerHTML = SIZES.map(s => `<button type="button" aria-pressed="${state.sizes.has(s)}" class="${state.sizes.has(s) ? 'is-active' : ''}" data-size="${s}">${sizeLabel(s)}</button>`).join('');
    $('#fColors').innerHTML = Object.entries(COLORS).map(([k, hex]) =>
      `<button type="button" aria-pressed="${state.colors.has(k)}" class="swatch ${state.colors.has(k) ? 'is-active' : ''}" data-color="${k}"><span style="--c:${hex}"></span>${t('color.' + k)}</button>`).join('');
    $('#fPrice').innerHTML = [{ key: '', label: () => t('shop.any') }, ...PRICES].map(x =>
      `<label class="radio"><input type="radio" name="price" value="${x.key}" ${state.price === x.key ? 'checked' : ''}><span></span>${x.label()}</label>`).join('');
    $('#fStock').checked = state.stock;
    $('#sortSel').value = state.sort;
    $$('#sortSel option').forEach(o => o.textContent = t(o.dataset.i18n));

    const active = [
      ...[...state.sizes].map(s => ({ k: 'size', v: s, l: sizeLabel(s) })),
      ...[...state.colors].map(c => ({ k: 'color', v: c, l: t('color.' + c) })),
      ...(state.price ? [{ k: 'price', v: state.price, l: PRICES.find(x => x.key === state.price).label() }] : []),
      ...(state.stock ? [{ k: 'stock', v: 1, l: t('shop.inStock') }] : [])
    ];
    $('#activeFilters').innerHTML = active.map(a => `<button class="pill" data-k="${a.k}" data-v="${a.v}">${a.l}<svg viewBox="0 0 24 24"><path d="m7 7 10 10M17 7 7 17"/></svg></button>`).join('')
      + (active.length ? `<button class="btn-text" data-clear>${t('shop.clear')}</button>` : '');
    const n = active.length;
    $('#filterCount').hidden = !n; $('#filterCount').textContent = n;
  }

  let first = true;
  function renderGrid() {
    const list = results();
    const grid = $('#shopGrid');
    const draw = () => {
      grid.innerHTML = list.map(cardHTML).join('');
      $$('.card', grid).forEach((c, i) => { c.style.setProperty('--i', i % 8); requestAnimationFrame(() => c.classList.add('is-in')); });
      grid.classList.remove('is-swapping');
    };
    $('#shopCount').textContent = list.length === 1 ? t('shop.result1') : t('shop.results', { n: list.length });
    $('#shopEmpty').hidden = list.length > 0;
    $('#emptyText').textContent = ['accessories', 'sets'].includes(state.cat) && !list.length ? t('shop.emptyAcc') : t('shop.empty');
    if (first) { first = false; draw(); return; }
    grid.classList.add('is-swapping');
    setTimeout(draw, 180);
  }

  function update() { syncURL(); renderControls(); renderGrid(); }

  /* ---------- Events ---------- */
  $('#catChips').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    state.cat = b.dataset.cat; state.q = ''; state.fav = false; update();
    b.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  });
  $('#fSizes').addEventListener('click', e => {
    const b = e.target.closest('[data-size]'); if (!b) return;
    const s = b.dataset.size; state.sizes.has(s) ? state.sizes.delete(s) : state.sizes.add(s); update();
  });
  $('#fColors').addEventListener('click', e => {
    const b = e.target.closest('[data-color]'); if (!b) return;
    const c = b.dataset.color; state.colors.has(c) ? state.colors.delete(c) : state.colors.add(c); update();
  });
  $('#fPrice').addEventListener('change', e => { state.price = e.target.value; update(); });
  $('#fStock').addEventListener('change', e => { state.stock = e.target.checked; update(); });
  $('#sortSel').addEventListener('change', e => { state.sort = e.target.value; update(); });
  const clear = () => { state.sizes.clear(); state.colors.clear(); state.price = ''; state.stock = false; update(); };
  $('#clearAll').addEventListener('click', clear);
  $('#emptyClear').addEventListener('click', () => { state.cat = 'all'; state.q = ''; state.fav = false; clear(); });
  $('#activeFilters').addEventListener('click', e => {
    if (e.target.closest('[data-clear]')) return clear();
    const p = e.target.closest('.pill'); if (!p) return;
    const { k, v } = p.dataset;
    if (k === 'size') state.sizes.delete(v); if (k === 'color') state.colors.delete(v);
    if (k === 'price') state.price = ''; if (k === 'stock') state.stock = false;
    update();
  });
  // Unfavouriting on the wishlist view removes the card
  document.addEventListener('click', e => { if (state.fav && e.target.closest('.card__fav')) setTimeout(renderGrid, 250); });

  // Mobile filter panel
  const panel = $('#filters'), openBtn = $('#filterOpen');
  const setPanel = (o) => { panel.classList.toggle('is-open', o); openBtn.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  openBtn.addEventListener('click', () => setPanel(true));
  $('#filterClose').addEventListener('click', () => setPanel(false));
  $('#filterApply').addEventListener('click', () => { setPanel(false); scrollTo({ top: $('.shop__bar').offsetTop - 80, behavior: 'smooth' }); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setPanel(false); });

  onLang(() => { renderControls(); first = true; renderGrid(); });
})();
