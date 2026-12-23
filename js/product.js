/* Product detail: gallery (thumbs, swipe, hover zoom), sizes with stock, quantity, add to bag, related. */
(() => {
  const { $, $$, t, money, byId, detailImg, cardHTML, sizeButtons, stockText, onLang, addToBag, toggleFav, favs, shake, pop, onlySize } = OL;
  const id = new URLSearchParams(location.search).get('id');
  const p = byId(id);
  // SEO: each piece has its own canonical URL; unknown ids stay out of search results
  document.head.insertAdjacentHTML('beforeend', p
    ? `<link rel="canonical" href="https://ohlalaboutiquelv.com/product.html?id=${p.id}">`
    : '<meta name="robots" content="noindex">');
  if (!p) { $('#pdp').hidden = true; $('#missing').hidden = false; return; }

  const images = [p.img, detailImg(p)];
  let size = onlySize(p), qty = 1;

  /* ---------- Gallery ---------- */
  const track = $('#track');
  track.innerHTML = images.map((src, i) => `<figure class="gallery__slide"><img src="${src}" alt="" ${i ? 'loading="lazy"' : ''}></figure>`).join('');
  $('#thumbs').innerHTML = images.map((src, i) => `<button role="tab" aria-selected="${!i}" class="${i ? '' : 'is-active'}" data-i="${i}"><img src="${src}" alt=""></button>`).join('');
  $('#dots').innerHTML = images.map((_, i) => `<span class="${i ? '' : 'is-active'}"></span>`).join('');
  const goTo = (i) => track.scrollTo({ left: track.clientWidth * i, behavior: 'smooth' });
  $('#thumbs').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) goTo(+b.dataset.i); });
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    $$('#thumbs button').forEach((b, j) => { b.classList.toggle('is-active', i === j); b.setAttribute('aria-selected', i === j); });
    $$('#dots span').forEach((d, j) => d.classList.toggle('is-active', i === j));
  }, { passive: true });
  // Hover zoom (pointer devices only)
  if (matchMedia('(hover: hover)').matches) {
    $$('.gallery__slide', track).forEach(fig => {
      const img = fig.querySelector('img');
      fig.addEventListener('mousemove', e => {
        const r = fig.getBoundingClientRect();
        img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
        fig.classList.add('is-zoom');
      });
      fig.addEventListener('mouseleave', () => fig.classList.remove('is-zoom'));
    });
  }

  /* ---------- Info ---------- */
  function render() {
    const L = OL.lang;
    const cat = p.cats[0];
    document.title = `${p.name[L]} · OH LALA Boutique`;
    $('meta[name=description]').content = p.desc[L];
    $('#crumbCat').textContent = t('cat.' + cat); $('#crumbCat').href = `shop.html?cat=${cat}`;
    $('#crumbName').textContent = p.name[L];
    $('#pdTag').textContent = p.isNew ? t('card.new') : (p.best ? t('cat.best') : t('cat.' + cat));
    $('#pdName').textContent = p.name[L];
    $('#pdPrice').textContent = money(p.price);
    $('#pdColorName').textContent = t('color.' + p.color);
    $('#pdSwatch').innerHTML = `<span class="swatch is-active"><span style="--c:${OL_COLORS[p.color]}"></span></span>`;
    $('#pdDesc').textContent = p.desc[L];
    $('#pdFabric').textContent = p.fabric?.[L] || ''; $('#pdFabric').closest('details').hidden = !p.fabric;
    $$('.gallery__slide img').forEach(img => img.alt = p.name[L]);
    $('#pdFav').setAttribute('aria-label', t('pd.wish'));
    $('#pdFav').classList.toggle('is-on', favs.has(p.id)); $('#pdFav').setAttribute('aria-pressed', favs.has(p.id));
    renderSizes();
    $('#sbImg').src = p.img; $('#sbName').textContent = p.name[L]; $('#sbPrice').textContent = money(p.price);

    const related = OL_PRODUCTS.filter(x => x.id !== p.id)
      .map(x => ({ x, score: x.cats.filter(c => p.cats.includes(c)).length * 2 + (x.color === p.color ? 1 : 0) }))
      .sort((a, b) => b.score - a.score || a.x.rank - b.x.rank).slice(0, 4).map(o => o.x);
    $('#related').innerHTML = related.map(cardHTML).join('');

    // SEO: product structured data
    let ld = $('#ld'); if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld'; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Product', name: p.name[L], description: p.desc[L], image: images.map(s => new URL(s, location.href).href),
      color: t('color.' + p.color), brand: { '@type': 'Brand', name: 'OH LALA Boutique' },
      sku: p.ref,
      offers: p.price == null ? undefined : { '@type': 'Offer', priceCurrency: 'USD', price: p.price.toFixed(2), availability: OL.inStock(p) ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' }
    });
  }
  function renderSizes() {
    $('#pdSizes').innerHTML = sizeButtons(p, size);
    $('#pdStock').textContent = size ? stockText(p, size) : '';
    $('#qVal').textContent = qty;
  }

  $('#pdSizes').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    size = b.dataset.size; qty = Math.min(qty, p.stock[size]); renderSizes();
  });
  $('#qMinus').addEventListener('click', () => { qty = Math.max(1, qty - 1); renderSizes(); });
  $('#qPlus').addEventListener('click', () => {
    const max = size ? p.stock[size] : 9;
    if (qty >= max) { OL.toast(t('bag.max')); return; }
    qty++; renderSizes();
  });
  function add() {
    if (!size) { $('#pdStock').textContent = t('pm.pick'); shake($('#pdSizes')); $('#pdSizes').scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    const visible = $$('.gallery__slide img')[Math.round(track.scrollLeft / track.clientWidth)] || $('#sbImg');
    if (addToBag(p.id, size, qty, visible)) { qty = 1; renderSizes(); }
  }
  $('#pdAdd').addEventListener('click', add);
  $('#sbAdd').addEventListener('click', add);
  $('#pdFav').addEventListener('click', () => { const on = toggleFav(p.id); $('#pdFav').classList.toggle('is-on', on); $('#pdFav').setAttribute('aria-pressed', on); pop($('#pdFav')); });

  // Sticky bar appears once the main add button scrolls out of view
  const sticky = $('#stickyBuy');
  new IntersectionObserver(([en]) => {
    const show = !en.isIntersecting && en.boundingClientRect.top < 0;
    sticky.classList.toggle('is-show', show); sticky.setAttribute('aria-hidden', !show);
    $('#sbAdd').tabIndex = show ? 0 : -1;
  }).observe($('#buyRow'));

  onLang(render);
})();
