/* lowob offering pages: menu marker, scroll reveals and the SYSTEM hand-off path. No motion for reduced-motion visitors. */
(() => {
  'use strict';
  const D = document, main = D.querySelector('main.std'), menu = D.querySelector('.cxm'); if (!main) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let queued = false; const jobs = []; const tick = () => { queued = false; for (const f of jobs) f(); }; const ask = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };
  // the menu marks the section on screen; pages whose menu has no section links keep their own mark
  if (menu) {
    const cur = menu.querySelector('[aria-current]'); if (cur) { const r = cur.getBoundingClientRect(); if (r.right > innerWidth - 12) menu.scrollLeft = r.left - 60; }
    const home = cur, pairs = [...menu.querySelectorAll('a[href^="#"]')].map(a => [a, D.getElementById(a.hash.slice(1))]).filter(p => p[1]);
    if (pairs.length && home) { let on = home; jobs.push(() => { const line = innerHeight * .35; let best = null, top = -1e9; for (const [a, e] of pairs) { const t = e.getBoundingClientRect().top; if (t < line && t > top) { top = t; best = a; } }
      const next = best || home; if (next === on) return; on.removeAttribute('aria-current'); next.setAttribute('aria-current', next === home ? 'page' : 'location'); on = next;
      const r = next.getBoundingClientRect(), m = menu.getBoundingClientRect(); if (r.left < m.left + 16 || r.right > m.right - 16) menu.scrollTo({ left: menu.scrollLeft + r.left - m.left - 24, behavior: still ? 'auto' : 'smooth' }); }); }
  }
  // reveals: the two expanded pages only
  if (!still && 'IntersectionObserver' in window && main.hasAttribute('data-expanded')) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    const els = [...main.querySelectorAll('.chapters .fhead, .chapters .grp, .kind, .oc, .rung, .stage, .sb .link, .sb .prob')].filter(e => e.getBoundingClientRect().top > innerHeight);
    els.forEach(e => { e.classList.add('rv'); io.observe(e); });
  }
  // the hand-off from one function to the next, drawn as the page scrolls
  const H = [...main.querySelectorAll('.handoff')].map(h => ({ h, svg: h.querySelector('svg'), base: h.querySelector('.pbase'), line: h.querySelector('.pline'), dot: h.querySelector('.dot'), len: 0 }));
  if (H.length) {
    const fit = () => { for (const o of H) { const w = o.h.clientWidth, t = o.h.clientHeight, x0 = w * .12, x1 = w * .88; o.svg.setAttribute('viewBox', `0 0 ${w} ${t}`); const d = `M${x0} 0 C${x0} ${t * .62} ${x1} ${t * .38} ${x1} ${t}`; o.base.setAttribute('d', d); o.line.setAttribute('d', d); o.len = o.line.getTotalLength(); if (!still) o.line.style.strokeDasharray = o.len; } ask(); };
    if (!still) jobs.push(() => { for (const o of H) { const r = o.h.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) continue; const k = Math.max(0, Math.min(1, (innerHeight * .86 - r.top) / (innerHeight * .34 + r.height))); o.line.style.strokeDashoffset = o.len * (1 - k); const p = o.line.getPointAtLength(o.len * k); o.dot.style.transform = `translate(${p.x}px,${p.y}px)`; o.dot.style.opacity = k > .01 ? 1 : 0; } });
    fit(); addEventListener('resize', fit);
  }
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();
})();
