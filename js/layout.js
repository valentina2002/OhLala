/* OH LALA Boutique — shared layout (header, footer, quick view, bag) and helpers.
   Every page includes data.js, then layout.js, then its own page script. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };
  const PRODUCTS = window.OL_PRODUCTS, T = window.OL_T, SIZES = window.OL_SIZES;
  const byId = (id) => PRODUCTS.find(p => p.id === id);
  const detailImg = (p) => p.img.replace('.jpg', '-d.jpg');

  let lang = store.get('ohlala.lang', 'en');
  const t = (k, vars) => {
    let s = T[lang][k] ?? T.en[k] ?? k;
    if (vars) for (const v in vars) s = s.replace(`{${v}}`, vars[v]);
    return s;
  };
  const money = (n) => n == null ? t('price.ask') : `USD $${n.toFixed(2)}`;
  const total = (n) => n == null ? t('price.tbc') : money(n);
  const lineTotal = (p, qty) => p.price == null ? null : p.price * qty;
  const sizeLabel = (s) => s === 'O/S' ? t('size.os') : s;
  const sizeText = (s) => s === 'O/S' ? t('size.os') : `${t('bag.size')}: ${s}`;
  const icon = {
    arrow: '<svg viewBox="0 0 24 24"><path d="M4 12h15m-5-5 5 5-5 5"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6z"/><path d="M9.2 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5 0 .9-.6 1.7-1.6 1.9-.7.2-1.6.1-3.1-.6-2.2-1-3.6-3-3.9-3.5-.3-.4-.9-1.5-.9-2.6 0-.6.3-1 .5-1.3z"/></svg>'
  };

  /* ---------- Layout templates ---------- */
  const navLinks = `
    <a href="shop.html?cat=new" data-i18n="nav.new"></a>
    <a href="shop.html?cat=clothing" data-i18n="nav.clothing"></a>
    <a href="shop.html?cat=tops" data-i18n="nav.tops"></a>
    <a href="shop.html?cat=bottoms" data-i18n="nav.bottoms"></a>
    <a href="shop.html?cat=sets" data-i18n="nav.sets"></a>
    <a href="shop.html?cat=jackets" data-i18n="nav.jackets"></a>
    <a href="shop.html?cat=nightout" data-i18n="nav.nightout"></a>
    <a href="shop.html?cat=accessories" data-i18n="nav.accessories"></a>`;

  const headerHTML = `
  <div class="announce"><div class="announce__track" aria-label="Classic Elegance · Vegas Attitude"><span data-i18n="announce"></span><i>•</i><span data-i18n="announce2"></span><i>•</i><span data-i18n="announce"></span><i>•</i><span data-i18n="announce2"></span><i>•</i><span data-i18n="announce"></span><i>•</i><span data-i18n="announce2"></span><i>•</i><span data-i18n="announce"></span><i>•</i><span data-i18n="announce2"></span><i>•</i></div></div>
  <header class="header" id="top">
    <div class="header__row container">
      <div class="header__left">
        <button class="icon-btn menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="mainNav"><svg viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button>
        <div class="lang" role="group" aria-label="Language"><button data-lang="en">EN</button><span>|</span><button data-lang="es">ES</button></div>
      </div>
      <!-- LOGO: img/logo.svg (provisional option). Colour comes from CSS mask. -->
      <a href="index.html" class="logo" aria-label="OH LALA Boutique — home"><span class="logo__mark" role="img" aria-label="OH LALA Boutique"></span></a>
      <div class="header__icons">
        <button class="icon-btn search-btn" aria-label="Search" aria-expanded="false"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg></button>
        <a class="icon-btn hide-sm" href="shop.html?fav=1" aria-label="Wishlist">${icon.heart}<span class="fav-dot" id="favDot" hidden></span></a>
        <button class="icon-btn bag-btn" aria-label="Shopping bag"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12.5H6L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg><span class="bag-count" id="bagCount">0</span></button>
      </div>
    </div>
    <form class="search container" id="searchForm" role="search" hidden>
      <input type="search" name="q" id="searchInput" data-i18n-ph="search.ph" aria-label="Search" autocomplete="off">
      <button type="submit" aria-label="Search">${icon.arrow}</button>
    </form>
    <nav class="nav container" id="mainNav" aria-label="Main">${navLinks}</nav>
  </header>`;

  const footerHTML = `
  <section class="newsletter">
    <div class="newsletter__inner container">
      <h2 data-i18n="nl.title"></h2>
      <p data-i18n="nl.text"></p>
      <form class="newsletter__form" id="nlForm" novalidate>
        <label class="sr-only" for="nlEmail" data-i18n="nl.label"></label>
        <input id="nlEmail" type="email" required data-i18n-ph="nl.ph">
        <button type="submit" aria-label="Subscribe">${icon.arrow}</button>
      </form>
      <p class="newsletter__msg" id="nlMsg" role="status"></p>
    </div>
  </section>
  <div class="cine" id="cine">
  <footer class="footer cine__footer">
    <div class="cine__glow" aria-hidden="true"></div>
    <div class="cine__word" data-giant aria-hidden="true"><span class="gw gw--base">OH LALA</span><span class="gw gw--fill">OH LALA</span><span class="gw gw--glow">OH LALA</span></div>
    <div class="cine__marquee" aria-hidden="true"><div class="cine__track"><span data-i18n="announce"></span><i>✦</i><span data-i18n="perk.1"></span><i>✦</i><span data-i18n="announce2"></span><i>✦</i><span data-i18n="perk.2"></span><i>✦</i><span data-i18n="announce"></span><i>✦</i><span data-i18n="perk.1"></span><i>✦</i><span data-i18n="announce2"></span><i>✦</i><span data-i18n="perk.2"></span><i>✦</i><span data-i18n="announce"></span><i>✦</i><span data-i18n="perk.1"></span><i>✦</i><span data-i18n="announce2"></span><i>✦</i><span data-i18n="perk.2"></span><i>✦</i><span data-i18n="announce"></span><i>✦</i><span data-i18n="perk.1"></span><i>✦</i><span data-i18n="announce2"></span><i>✦</i><span data-i18n="perk.2"></span><i>✦</i></div></div>
    <div class="cine__main container">
      <h2 class="cine__title" data-i18n-html="ft.ready"></h2>
      <div class="cine__pills">
        <a href="shop.html?cat=new" class="pill pill--lg" data-magnetic><span data-i18n="hero.cta"></span><svg viewBox="0 0 24 24"><path d="M4 12h15m-5-5 5 5-5 5"/></svg></a>
        <a href="shop.html?cat=best" class="pill pill--lg" data-magnetic><span data-i18n="best.title"></span><svg viewBox="0 0 24 24"><path d="M4 12h15m-5-5 5 5-5 5"/></svg></a>
      </div>
      <div class="footer__grid cine__grid">
        <div><h4 data-i18n="ft.shop"></h4>
          <a href="shop.html?cat=new" data-i18n="nav.new"></a><a href="shop.html?cat=clothing" data-i18n="nav.clothing"></a><a href="shop.html?cat=sets" data-i18n="nav.sets"></a><a href="shop.html?cat=tops" data-i18n="ft.tb"></a><a href="shop.html?cat=accessories" data-i18n="nav.accessories"></a></div>
        <div><h4 data-i18n="ft.about"></h4>
          <a href="index.html#story" data-i18n="nav.story"></a><a href="#" data-i18n="ft.campaigns"></a><a href="#" data-i18n="ft.contact"></a><a href="#" data-i18n="ft.faq"></a></div>
        <div><h4 data-i18n="ft.care"></h4>
          <a href="#" data-i18n="ft.ship"></a><a href="#" data-i18n="ft.returns"></a><a href="#" data-sizeguide data-i18n="ft.size"></a><a href="#" data-i18n="ft.terms"></a><a href="#" data-i18n="ft.privacy"></a></div>
        <div><h4 data-i18n="ft.follow"></h4>
          <div class="social">
            <a href="https://www.instagram.com/ohlalaboutiquelv/" target="_blank" rel="noopener" aria-label="Instagram @ohlalaboutiquelv" class="pill pill--icon" data-magnetic><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/></svg></a>
            <a href="#" aria-label="TikTok" class="pill pill--icon" data-magnetic><svg viewBox="0 0 24 24"><path d="M14 3.5v11.2a3.3 3.3 0 1 1-3.3-3.3M14 3.5c.4 2.6 2 4.2 4.8 4.4"/></svg></a>
            <a href="#" aria-label="Facebook" class="pill pill--icon" data-magnetic><svg viewBox="0 0 24 24"><path d="M14.5 8H16V4.8h-2.2c-2.4 0-3.6 1.5-3.6 3.8V11H8v3h2.2v6.5h3.1V14h2.3l.4-3h-2.7V9c0-.7.3-1 1.2-1z"/></svg></a>
          </div></div>
      </div>
    </div>
    <div class="cine__bottom container">
      <span>© 2026 OH LALA Boutique</span>
      <a href="index.html" class="logo logo--footer cine__logo" aria-label="OH LALA Boutique"><span class="logo__mark" role="img" aria-label="OH LALA Boutique"></span></a>
      <span class="cine__usd"><span data-i18n="ft.usd"></span>
        <button type="button" class="pill pill--icon cine__top" data-magnetic data-totop aria-label="Back to top"><svg viewBox="0 0 24 24"><path d="M12 19V5m-6 6 6-6 6 6"/></svg></button></span>
    </div>
    <div class="cine__credit">
      <a href="https://valiadigitalex.com" target="_blank" rel="noopener" class="credit" aria-label="Website by VALIA Digital Experiences">
        <span data-i18n="ft.madeby"></span><span class="credit__logo" role="img" aria-label="VALIA"></span>
      </a>
    </div>
  </footer>
  </div>`;

  const sg = [['XS', '0–2', '32–33', '24–25', '34–35'], ['S', '4–6', '34–35', '26–27', '36–37'], ['M', '8–10', '36–37', '28–29', '38–39'],
              ['L', '12–14', '38½–40', '30½–32', '40½–42'], ['XL', '16', '41½–43', '33½–35', '43½–45']];
  const overlaysHTML = `
  <div class="overlay" id="overlay" hidden></div>
  <div class="modal" id="productModal" role="dialog" aria-modal="true" aria-labelledby="pmName" hidden>
    <button class="modal__close icon-btn" data-close aria-label="Close">${icon.close}</button>
    <div class="modal__media"><img id="pmImg" alt=""></div>
    <div class="modal__body">
      <p class="eyebrow" id="pmTag"></p>
      <h3 id="pmName"></h3>
      <p class="modal__price" id="pmPrice"></p>
      <div class="sizes">
        <div class="sizes__head"><span data-i18n="pm.size"></span><a href="#" data-sizeguide data-i18n="ft.size"></a></div>
        <div class="sizes__opts" id="pmSizes"></div>
      </div>
      <p class="stock" id="pmStock"></p>
      <button class="btn btn--block" id="pmAdd" data-i18n="pm.add"></button>
      <a class="modal__link" id="pmLink" data-i18n="pm.view"></a>
    </div>
  </div>
  <div class="modal modal--sg" id="sizeGuide" role="dialog" aria-modal="true" aria-labelledby="sgTitle" hidden>
    <button class="modal__close icon-btn" data-close aria-label="Close">${icon.close}</button>
    <div class="modal__body">
      <h3 id="sgTitle" data-i18n="sg.title"></h3>
      <table class="sg-table"><thead><tr><th data-i18n="sg.size"></th><th data-i18n="sg.us"></th><th data-i18n="sg.bust"></th><th data-i18n="sg.waist"></th><th data-i18n="sg.hip"></th></tr></thead>
      <tbody>${sg.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <p class="modal__note" data-i18n="sg.note"></p>
    </div>
  </div>
  <aside class="drawer" id="drawer" aria-label="Shopping bag" hidden>
    <div class="drawer__head"><h3 data-i18n="bag.title"></h3><button class="icon-btn" data-close aria-label="Close">${icon.close}</button></div>
    <ul class="drawer__list" id="bagList"></ul>
    <div class="drawer__empty" id="bagEmpty"><p data-i18n="bag.empty"></p><a class="btn" href="shop.html" data-i18n="bag.shop"></a></div>
    <div class="drawer__foot" id="bagFoot">
      <div class="drawer__total"><span data-i18n="bag.subtotal"></span><strong id="bagTotal">USD $0.00</strong></div>
      <p class="drawer__note" data-i18n="bag.note"></p>
      <a class="btn btn--block btn--wa" href="checkout.html">${icon.wa}<span data-i18n="bag.checkout"></span></a>
    </div>
  </aside>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;

  const minimal = document.body.dataset.layout === 'minimal';
  const hSlot = $('#site-header'), fSlot = $('#site-footer');
  if (hSlot) hSlot.outerHTML = minimal
    ? `<header class="header header--min"><div class="header__row container"><div class="header__left"><a href="shop.html" class="back-link">← <span data-i18n="co.back"></span></a></div>
        <a href="index.html" class="logo" aria-label="OH LALA Boutique — home"><span class="logo__mark" role="img" aria-label="OH LALA Boutique"></span></a>
        <div class="header__icons"><div class="lang" role="group" aria-label="Language"><button data-lang="en">EN</button><span>|</span><button data-lang="es">ES</button></div></div></div></header>`
    : headerHTML;
  if (fSlot) fSlot.outerHTML = minimal ? `<footer class="footer footer--min"><div class="footer__bottom container"><span>© 2026 OH LALA Boutique</span><span data-i18n="ft.usd"></span></div></footer>` : footerHTML;
  document.body.insertAdjacentHTML('beforeend', overlaysHTML);

  /* ---------- Language ---------- */
  const langListeners = [];
  function applyLang() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $$('.lang button').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));
    renderBag();
    if (current) fillModal(current);
    langListeners.forEach(fn => fn());
    observeReveals();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('.lang button'); if (!b) return;
    lang = b.dataset.lang; store.set('ohlala.lang', lang); applyLang();
  });

  /* ---------- Favourites ---------- */
  const favs = new Set(store.get('ohlala.favs', []).filter(byId));
  function toggleFav(id) {
    favs.has(id) ? favs.delete(id) : (favs.add(id), toast(t('toast.fav')));
    store.set('ohlala.favs', [...favs]); updateFavDot();
    return favs.has(id);
  }
  function updateFavDot() { const d = $('#favDot'); if (d) d.hidden = favs.size === 0; }

  /* ---------- Product cards ---------- */
  const inStock = (p) => Object.values(p.stock).some(n => n > 0);
  function cardHTML(p, i = 0) {
    const sold = !inStock(p);
    return `<article class="card reveal" style="--i:${i % 5}" data-id="${p.id}">
      <a class="card__media" href="product.html?id=${p.id}" aria-label="${p.name[lang]}">
        ${p.isNew ? `<span class="card__tag">${t('card.new')}</span>` : ''}${sold ? `<span class="card__tag card__tag--out">${t('card.soldout')}</span>` : ''}
        <img class="card__img" src="${p.img}" alt="${p.name[lang]}" loading="lazy">
        <img class="card__img card__img--alt" src="${detailImg(p)}" alt="" loading="lazy">
        ${sold ? '' : `<button type="button" class="card__quick" data-quick>${t('card.quick')}</button>`}
      </a>
      <button class="icon-btn card__fav ${favs.has(p.id) ? 'is-on' : ''}" aria-label="${t('pd.wish')}" aria-pressed="${favs.has(p.id)}">${icon.heart}</button>
      <h3 class="card__name"><a href="product.html?id=${p.id}">${p.name[lang]}</a></h3>
      <p class="card__price">${money(p.price)}</p>
    </article>`;
  }
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.card'); if (!card) return;
    const p = byId(card.dataset.id);
    const fav = e.target.closest('.card__fav');
    if (fav) { const on = toggleFav(p.id); fav.classList.toggle('is-on', on); fav.setAttribute('aria-pressed', on); pop(fav); return; }
    if (e.target.closest('[data-quick]')) { e.preventDefault(); openModal(p); }
  });

  // Touch screens have no hover: the second photo shows on the card under the finger, also while
  // scrolling, and stays after lifting it until another spot is touched.
  let peeked = null;
  const peek = (e) => {
    const f = e.touches[0];
    const media = document.elementFromPoint(f.clientX, f.clientY)?.closest('.card__media') || null;
    if (media === peeked) return;
    peeked?.classList.remove('is-peek');
    media?.classList.add('is-peek');
    peeked = media;
  };
  document.addEventListener('touchstart', peek, { passive: true });
  document.addEventListener('touchmove', peek, { passive: true });
  // Resting the finger on a photo should not open the browser's link menu over it
  document.addEventListener('contextmenu', (e) => { if (peeked && peeked.contains(e.target)) e.preventDefault(); });

  /* ---------- Dialogs ---------- */
  let current = null, size = null, lastFocus = null, openEl = null;
  const overlay = () => $('#overlay');
  function show(el) {
    if (openEl && openEl !== el) { openEl.classList.remove('is-open'); openEl.hidden = true; }
    lastFocus = lastFocus || document.activeElement; openEl = el;
    overlay().hidden = false; el.hidden = false; document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => { overlay().classList.add('is-open'); el.classList.add('is-open'); }));
    setTimeout(() => el.querySelector('[data-close]')?.focus(), 60);
  }
  function hideAll() {
    const els = [overlay(), ...$$('.modal, .drawer')];
    els.forEach(el => el.classList.remove('is-open'));
    document.body.style.overflow = '';
    setTimeout(() => els.forEach(el => { if (!el.classList.contains('is-open')) el.hidden = true; }), 450);
    current = null; openEl = null; lastFocus?.focus?.(); lastFocus = null;
  }
  document.addEventListener('click', e => {
    if (e.target.id === 'overlay' || e.target.closest('[data-close]')) hideAll();
    if (e.target.closest('[data-sizeguide]')) { e.preventDefault(); show($('#sizeGuide')); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hideAll(); });

  function fillModal(p) {
    $('#pmImg').src = p.img; $('#pmImg').alt = p.name[lang];
    $('#pmTag').textContent = t('color.' + p.color);
    $('#pmName').textContent = p.name[lang];
    $('#pmPrice').textContent = money(p.price);
    $('#pmLink').href = `product.html?id=${p.id}`;
    $('#pmSizes').innerHTML = sizeButtons(p, size);
    $('#pmStock').textContent = size ? stockText(p, size) : '';
  }
  function sizeButtons(p, sel) {
    const list = 'O/S' in p.stock ? ['O/S'] : SIZES.filter(s => s !== 'O/S');
    return list.map(s => `<button type="button" data-size="${s}" aria-pressed="${s === sel}" ${p.stock[s] ? '' : 'disabled'} class="${s === sel ? 'is-active' : ''}${s === 'O/S' ? ' is-os' : ''}">${sizeLabel(s)}</button>`).join('');
  }
  // Pieces that come in a single size start with it selected
  const onlySize = (p) => 'O/S' in p.stock && p.stock['O/S'] ? 'O/S' : null;
  const stockText = (p, s) => p.stock[s] <= 2 ? t('pm.left', { n: p.stock[s] }) : t('pm.in');
  function openModal(p) { current = p; size = onlySize(p); fillModal(p); show($('#productModal')); }
  document.addEventListener('click', e => {
    const b = e.target.closest('#pmSizes button'); if (!b || b.disabled) return;
    size = b.dataset.size; fillModal(current);
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('#pmAdd')) return;
    if (!size) { $('#pmStock').textContent = t('pm.pick'); shake($('#pmSizes')); return; }
    const p = current, img = $('#pmImg');
    if (addToBag(p.id, size, 1, img)) { hideAll(); }
  });

  /* ---------- Bag ---------- */
  let bag = store.get('ohlala.bag', []).filter(l => byId(l.id)?.stock[l.size] >= l.qty);
  const bagQty = (id, s) => bag.filter(l => l.id === id && l.size === s).reduce((n, l) => n + l.qty, 0);
  function addToBag(id, s, qty = 1, fromImg) {
    const p = byId(id);
    if (bagQty(id, s) + qty > p.stock[s]) { toast(t('bag.max')); return false; }
    const line = bag.find(l => l.id === id && l.size === s);
    line ? line.qty += qty : bag.push({ id, size: s, qty });
    saveBag();
    if (fromImg) flyToBag(fromImg);
    toast(t('toast.added'));
    return true;
  }
  function saveBag() { store.set('ohlala.bag', bag); renderBag(); }
  // null while any piece in the bag has no confirmed price
  const subtotal = () => bag.some(l => byId(l.id).price == null) ? null : bag.reduce((s, l) => s + byId(l.id).price * l.qty, 0);
  function renderBag() {
    const count = bag.reduce((n, l) => n + l.qty, 0);
    const c = $('#bagCount'); if (c) c.textContent = count;
    if (!$('#bagList')) return;
    $('#bagEmpty').hidden = bag.length > 0; $('#bagFoot').hidden = bag.length === 0;
    $('#bagList').innerHTML = bag.map((l, i) => {
      const p = byId(l.id);
      return `<li class="line">
        <a href="product.html?id=${p.id}"><img src="${p.img}" alt=""></a>
        <div><p class="line__name">${p.name[lang]}</p><p class="line__meta">${sizeText(l.size)} · ${t('color.' + p.color)}</p>
          <div class="qty"><button data-q="-1" data-i="${i}" aria-label="−">−</button><span>${l.qty}</span><button data-q="1" data-i="${i}" aria-label="+">+</button></div>
          <button class="line__remove" data-rm="${i}">${t('bag.remove')}</button></div>
        <span class="line__price">${money(lineTotal(p, l.qty))}</span></li>`;
    }).join('');
    $('#bagTotal').textContent = total(subtotal());
    bagListeners.forEach(fn => fn());
  }
  const bagListeners = [];
  document.addEventListener('click', e => {
    const q = e.target.closest('#bagList [data-q]'), rm = e.target.closest('#bagList [data-rm]');
    if (q) {
      const l = bag[q.dataset.i], p = byId(l.id), d = +q.dataset.q;
      if (d > 0 && l.qty >= p.stock[l.size]) { toast(t('bag.max')); return; }
      l.qty += d; if (l.qty < 1) bag.splice(q.dataset.i, 1); saveBag();
    }
    if (rm) { bag.splice(rm.dataset.rm, 1); saveBag(); }
    if (e.target.closest('.bag-btn')) { $('#toast').classList.remove('is-show'); show($('#drawer')); }
  });

  // Entering through another page counts as the visit too: no opening screen later on the home page
  try { sessionStorage.setItem('ohlala.intro', '1'); } catch (e) {}

  /* ---------- Motion helpers ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function flyToBag(img) {
    const target = $('.bag-btn') || $('.logo');
    const c = $('#bagCount');
    const bump = () => { if (!c) return; c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); };
    if (reduce || !img || !target) return bump();
    const a = img.getBoundingClientRect(), b = target.getBoundingClientRect();
    const ghost = img.cloneNode(); ghost.className = 'fly'; ghost.removeAttribute('id');
    Object.assign(ghost.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
    document.body.appendChild(ghost);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    ghost.animate([
      { transform: 'translate(0,0) scale(1)', opacity: 1, borderRadius: '0%' },
      { transform: `translate(${dx * .5}px, ${dy * .5 - 60}px) scale(.45)`, opacity: .95, borderRadius: '30%', offset: .55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.06)`, opacity: .4, borderRadius: '50%' }
    ], { duration: 850, easing: 'cubic-bezier(.5,0,.3,1)' }).onfinish = () => { ghost.remove(); bump(); };
  }
  function shake(el) { el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-3px)' }, { transform: 'none' }], { duration: 320 }); }
  function pop(el) { if (!reduce) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'cubic-bezier(.3,1.6,.5,1)' }); }

  let tt;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('is-show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('is-show'), 2400); }

  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: .1, rootMargin: '0px 0px -40px 0px' }) : null;
  function observeReveals(root = document) { $$('.reveal:not(.is-in)', root).forEach(el => io ? io.observe(el) : el.classList.add('is-in')); }

  /* Page transitions: fade out on internal navigation */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || a.target || reduce) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.hash)) return;
    if (url.href === location.href) return;
    e.preventDefault(); document.body.classList.add('is-leaving');
    setTimeout(() => { location.href = url.href; }, 260);
  });
  addEventListener('pageshow', () => document.body.classList.remove('is-leaving'));

  /* ---------- Header, search, menu, newsletter ---------- */
  const header = $('.header');
  // Two thresholds: shrinking the header moves the page a little, and a single one could make it flicker
  addEventListener('scroll', () => {
    if (scrollY > 80) header?.classList.add('is-scrolled'); else if (scrollY < 20) header?.classList.remove('is-scrolled');
  }, { passive: true });
  const menuBtn = $('.menu-btn'), nav = $('#mainNav');
  menuBtn?.addEventListener('click', () => { const o = nav.classList.toggle('is-open'); menuBtn.setAttribute('aria-expanded', o); });
  const sBtn = $('.search-btn'), sForm = $('#searchForm');
  sBtn?.addEventListener('click', () => {
    sForm.hidden = !sForm.hidden; sBtn.setAttribute('aria-expanded', !sForm.hidden);
    if (!sForm.hidden) { requestAnimationFrame(() => sForm.classList.add('is-open')); $('#searchInput').focus(); } else sForm.classList.remove('is-open');
  });
  sForm?.addEventListener('submit', e => { e.preventDefault(); const q = $('#searchInput').value.trim(); location.href = 'shop.html' + (q ? '?q=' + encodeURIComponent(q) : ''); });
  $('#nlForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const ok = $('#nlEmail').checkValidity() && $('#nlEmail').value;
    $('#nlMsg').textContent = ok ? t('nl.ok') : t('nl.bad');
    if (ok) e.target.reset();
  });

  /* ---------- Cinematic footer: curtain reveal + giant word + magnetic pills ---------- */
  const cine = $('#cine');
  if (cine) {
    const foot = cine.firstElementChild;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const fit = () => {
      // The curtain needs the whole footer to fit on screen; otherwise it stays in normal flow
      cine.classList.remove('cine--static');
      const h = foot.offsetHeight;
      const hdr = ($('.header') || {}).offsetHeight || 0;
      if (h > innerHeight - hdr - 8 || still.matches) { cine.classList.add('cine--static'); cine.style.height = ''; }
      else cine.style.height = h + 'px';
    };
    let tick = false;
    const onScroll = () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        tick = false;
        const r = cine.getBoundingClientRect();
        if (still.matches) { document.body.classList.toggle('at-footer', r.top < innerHeight - 60); return; }
        const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height || 1)));
        foot.style.setProperty('--cp', p.toFixed(3));
        document.body.classList.toggle('at-footer', r.top < innerHeight - 60);
      });
    };
    fit(); onScroll();
    langListeners.push(() => requestAnimationFrame(() => { fit(); onScroll(); }));
    // Phone address bars resize the window while scrolling: only refit when the layout really changes
    let vw = innerWidth, vh = innerHeight;
    addEventListener('resize', () => {
      if (innerWidth !== vw || Math.abs(innerHeight - vh) > 130) { vw = innerWidth; vh = innerHeight; fit(); }
      onScroll();
    });
    addEventListener('load', () => { fit(); onScroll(); });
    addEventListener('scroll', onScroll, { passive: true });
    cine.addEventListener('click', (e) => {
      if (e.target.closest('[data-totop]')) scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' });
    });
    // Light that follows the pointer over the giant word (idles in a slow sweep), paused off-screen
    const giant = $('[data-giant]', cine);
    if (giant) {
      let tx = .5, ty = .55, x = .62, y = .55, hover = false, raf = 0, on = false;
      const paint = () => { giant.style.setProperty('--x', (x * 100).toFixed(2) + '%'); giant.style.setProperty('--y', (y * 100).toFixed(2) + '%'); };
      if (still.matches) paint();
      else {
        foot.addEventListener('pointermove', (e) => {
          const r = giant.getBoundingClientRect();
          tx = (e.clientX - r.left) / r.width; ty = (e.clientY - r.top) / r.height; hover = true;
        });
        foot.addEventListener('pointerleave', () => { hover = false; });
        const loop = (t) => {
          if (!hover) { tx = .5 + Math.sin(t / 2600) * .42; ty = .55 + Math.sin(t / 1900) * .15; }
          x += (tx - x) * .08; y += (ty - y) * .08; paint();
          if (on) raf = requestAnimationFrame(loop);
        };
        new IntersectionObserver(([en]) => {
          on = en.isIntersecting; cine.classList.toggle('is-off', !on);
          cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop);
        }).observe(cine);
      }
    }
    if (matchMedia('(hover: hover) and (pointer: fine)').matches && !still.matches) {
      $$('[data-magnetic]', cine).forEach(el => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
          el.classList.add('is-pulled');
          el.style.transform = `translate(${x * .3}px, ${y * .3}px) scale(1.04)`;
        });
        el.addEventListener('pointerleave', () => { el.classList.remove('is-pulled'); el.style.transform = ''; });
      });
    }
  }

  /* ---------- Public API ---------- */
  window.OL = {
    $, $$, t, money, total, lineTotal, sizeLabel, sizeText, onlySize, icon, store, byId, detailImg, inStock, cardHTML, sizeButtons, stockText,
    get lang() { return lang; }, get bag() { return bag; }, set bag(v) { bag = v; saveBag(); },
    favs, toggleFav, addToBag, subtotal, toast, shake, pop, show, hideAll, openModal, observeReveals,
    onLang: (fn) => langListeners.push(fn), onBag: (fn) => bagListeners.push(fn)
  };

  document.addEventListener('DOMContentLoaded', () => { updateFavDot(); applyLang(); document.body.classList.add('is-ready'); });
})();
