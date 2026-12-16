/* lowob page pictures: the 3D picture at the top of each page. It stands still and moves only while someone points at it. Loaded by /assets/clone.js after the page is ready.
   The scene for a page comes from /assets/pictures/map/. Nothing moves in the layout: the canvas sits in space that is already there. */
(() => {
  'use strict';
  const V = '20261217', D = document, path = location.pathname.replace(/index\.html$/, '');
  if (window.__lowobPicture || /^\/(match\/)?$/.test(path)) return; window.__lowobPicture = 1;
  const hero = D.querySelector('.research-article-hero, .detail-hero.research-hero:not(.rx-hero), .legal-page-hero'), h1 = hero && hero.querySelector('h1');
  if (!h1 || hero.querySelector('canvas')) return;
  const cover = hero.querySelector('.lsn-cover'); // the older flat drawing
  if (cover && /^\/research\/(company-brain|personal-os|build-your-company-brain|your-life-is-a-fingerprint)\//.test(path)) return;
  let n = 5381; for (let i = 0; i < path.length; i++) n = (n * 33 + path.charCodeAt(i)) >>> 0;
  const js = u => new Promise((ok, no) => { const s = D.createElement('script'); s.src = '/assets/pictures/' + u + '?v=' + V; s.onload = ok; s.onerror = no; D.head.append(s); });
  fetch('/assets/pictures/map/' + (n % 24) + '.json?v=' + V).then(r => r.ok ? r.json() : {}).then(async m => {
    const e = m[path]; if (!e) return; const [set, scene, color, opt] = e;
    if (typeof LowobCards === 'undefined') await js('engine.js'); if (set) await js(set + '.js');
    if (!LowobCards.has(scene)) return;
    const cv = D.createElement('canvas'), g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)'); if (!g) return;
    cv.setAttribute('aria-hidden', 'true'); cv.className = 'lowob-page-picture';
    const set1 = (k, v) => cv.style.setProperty(k, v, 'important');
    for (const [k, v] of [['position', 'absolute'], ['z-index', '0'], ['pointer-events', 'none'], ['margin', '0'], ['max-width', 'none'], ['mix-blend-mode', 'screen'], ['transition', 'opacity .9s'], ['opacity', '0'], ['display', 'block']]) set1(k, v);
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    for (const c of hero.children) if (c !== cover && getComputedStyle(c).position === 'static') { c.style.position = 'relative'; c.style.zIndex = '1'; }
    let W = 0, H = 0, z = 1, dim = 1, under = 0;
    const fit = () => {
      const b = hero.getBoundingClientRect(), t = h1.getBoundingClientRect(), wide = b.width >= 1000, gap = t.top - b.top; let x, y, w, h; under = 0;
      if (wide) { const q = D.createRange(); q.selectNodeContents(h1); const right = q.getBoundingClientRect().right - b.left; h = cover ? Math.min(b.height, 560) : Math.min(b.height, 720); w = Math.min(cover ? 820 : 760, Math.max(380, b.width * (cover ? .52 : .48)), h * 1.75); x = b.width - w * (cover ? .9 : b.width < 1300 ? .96 : 1); y = cover ? Math.max(-34, (t.top - b.top) - h * .6) : 0; if (y > 0) y = Math.min(y, b.height - h); under = Math.max(0, Math.min(.7, (right - x) / w)); dim = 1; }
      else if (cover && gap > 110) { w = Math.min(b.width, 560); h = gap - 4; x = (b.width - w) / 2; y = 0; dim = 1; }
      else { w = Math.min(b.width * .62, 300); h = Math.min(b.height, w * .9); x = b.width - w + 24; y = 0; dim = .26; }
      if (getComputedStyle(hero).overflowX === 'visible') hero.style.overflowX = 'clip'; W = Math.round(w); H = Math.round(h); z = Math.min(devicePixelRatio || 1, 2);
      set1('left', x - hero.clientLeft + 'px'); set1('top', y + 'px'); set1('width', W + 'px'); set1('height', H + 'px');
      const M = wide ? `linear-gradient(90deg,transparent,rgba(0,0,0,${under > .2 ? .16 : .6}) ${Math.round(Math.max(.2, under) * 100)}%,#000 ${Math.round(Math.max(.38, under + .16) * 100)}%),linear-gradient(#000 78%,transparent)` : 'linear-gradient(90deg,transparent,#000 16%,#000 88%,transparent),linear-gradient(#000 82%,transparent)';
      for (const k of ['mask-image', '-webkit-mask-image']) set1(k, M); set1('mask-composite', 'intersect'); set1('-webkit-mask-composite', 'source-in');
      cv.width = Math.round(W * z); cv.height = Math.round(H * z); g.setTransform(z, 0, 0, z, 0, 0);
    };
    const paint = t => LowobCards.draw(g, W, H, t, scene, color, opt || {});
    fit(); paint(LowobCards.STILL_T); hero.insertBefore(cv, hero.firstChild); if (cover) { cover.style.transition = 'opacity .5s'; cover.style.opacity = '0'; }
    requestAnimationFrame(() => set1('opacity', String(dim)));
    let seen = true, over = false, last = 0, past = 0, raf = 0; // still until someone points at it
    const loop = now => { raf = 0; if (!seen || !over || D.hidden || still.matches) return; raf = requestAnimationFrame(loop); if (now - last < 46) return; past += last ? Math.min(80, now - last) : 0; last = now; paint(LowobCards.STILL_T + past / 1000); };
    const go = () => { if (!raf && seen && over && !D.hidden && !still.matches) { last = 0; raf = requestAnimationFrame(loop); } };
    hero.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') { over = true; go(); } }); hero.addEventListener('pointerleave', () => { over = false; });
    new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; go(); }).observe(hero); D.addEventListener('visibilitychange', go); still.addEventListener('change', () => { paint(LowobCards.STILL_T); go(); });
    let w0 = innerWidth, rt = 0; const re = () => { clearTimeout(rt); rt = setTimeout(() => { fit(); paint(LowobCards.STILL_T + past / 1000); set1('opacity', String(dim)); }, 120); };
    addEventListener('resize', () => { if (innerWidth !== w0) { w0 = innerWidth; re(); } }); if (window.ResizeObserver) { let h0 = hero.offsetHeight; new ResizeObserver(() => { if (Math.abs(hero.offsetHeight - h0) > 3) { h0 = hero.offsetHeight; re(); } }).observe(hero); }
    go();
  }).catch(() => { /* the page keeps its older drawing */ });
})();
