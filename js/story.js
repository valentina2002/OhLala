/* OH LALA — scroll-driven product story + giant moving type.
   The story section is tall; its inner stage is sticky. Scroll progress (0→1)
   drives a "camera" over the photo (zoom into details) and which note is shown.
   Without motion (prefers-reduced-motion) everything is shown statically by CSS. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) { document.documentElement.classList.add('no-motion'); return; }

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const lerp = (a, b, t) => a + (b - a) * t;

  // Camera keyframes: progress → zoom + focus point (fractions of the photo)
  const CAM = [
    { at: 0.00, s: 1.00, x: 0.50, y: 0.50 },
    { at: 0.14, s: 1.00, x: 0.50, y: 0.50 },
    { at: 0.30, s: 1.85, x: 0.62, y: 0.40 }, // pearls on chest
    { at: 0.42, s: 1.85, x: 0.62, y: 0.40 },
    { at: 0.54, s: 2.05, x: 0.57, y: 0.54 }, // belt buckle
    { at: 0.64, s: 2.05, x: 0.57, y: 0.54 },
    { at: 0.76, s: 2.05, x: 0.24, y: 0.70 }, // black cuff
    { at: 0.84, s: 2.05, x: 0.24, y: 0.70 },
    { at: 0.95, s: 1.00, x: 0.50, y: 0.50 },
    { at: 1.00, s: 1.00, x: 0.50, y: 0.50 },
  ];
  const STEPS = [[0.18, 0.43, 1], [0.46, 0.65, 2], [0.68, 0.85, 3], [0.9, 1.01, 4]];

  const camAt = (p) => {
    let i = 0;
    while (i < CAM.length - 2 && p > CAM[i + 1].at) i++;
    const a = CAM[i], b = CAM[i + 1];
    const t = smooth(clamp((p - a.at) / (b.at - a.at || 1), 0, 1));
    const s = lerp(a.s, b.s, t);
    // keep the photo covering the frame: the focus can't get closer to an edge than half the view
    const half = 0.5 / s;
    return { s, x: clamp(lerp(a.x, b.x, t), half, 1 - half), y: clamp(lerp(a.y, b.y, t), half, 1 - half) };
  };

  const story = document.querySelector('.story');
  const img = story && story.querySelector('.story__img');
  const bar = story && story.querySelector('.story__progress i');
  const stepped = story ? [...story.querySelectorAll('[data-step]')] : [];
  const rows = [...document.querySelectorAll('[data-row]')];

  const setHeaderVar = () => {
    const h = document.querySelector('.header');
    document.documentElement.style.setProperty('--hdr', (h ? h.offsetHeight : 0) + 'px');
  };

  let ticking = false;
  const frame = () => {
    ticking = false;
    const vh = innerHeight;

    if (story) {
      const r = story.getBoundingClientRect();
      const total = story.offsetHeight - (vh - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 0));
      const p = clamp(-r.top / Math.max(total, 1), 0, 1);
      if (r.bottom > 0 && r.top < vh) {
        const c = camAt(p);
        img.style.transformOrigin = `${c.x * 100}% ${c.y * 100}%`;
        img.style.transform = `translate(${(0.5 - c.x) * 100}%, ${(0.5 - c.y) * 100}%) scale(${c.s})`;
        bar.style.transform = `scaleX(${p})`;
        const active = (STEPS.find(([a, b]) => p >= a && p < b) || [])[2] || 0;
        stepped.forEach(el => el.classList.toggle('is-on', +el.dataset.step === active));
        story.classList.toggle('is-zoomed', camAt(p).s > 1.2);
      }
    }

    // Giant type: each row slides opposite ways while it crosses the viewport
    rows.forEach(row => {
      // Rows on the pinned stage don't move on screen, so they follow the whole section instead
      const r = (row.closest('.story') || row).getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const t = (vh - r.top) / (vh + r.height); // 0 entering → 1 leaving
      const dir = +row.dataset.row;
      row.firstElementChild.style.transform = `translate3d(${dir < 0 ? -10 - t * 25 : -35 + t * 25}%, 0, 0)`;
    });
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };

  setHeaderVar();
  // The header shrinks on scroll: keep the stage right under it
  const head = document.querySelector('.header');
  if (head && 'ResizeObserver' in window) new ResizeObserver(() => { setHeaderVar(); request(); }).observe(head);
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', () => { setHeaderVar(); request(); });
  addEventListener('load', () => { setHeaderVar(); request(); });
  request();
})();
