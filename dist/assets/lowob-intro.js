/* lowob homepage hero: pieces float across the whole hero, a ring rises and each piece locks on as it passes, then the finished globe zooms into its place.
   Runs once per page load, behind the text, after lowob-globe.js. Skipped for reduced motion and when the page opens scrolled down. */
(() => {
  'use strict';
  const root = document.querySelector('.hero [data-lowob-globe], [data-lowob-globe]'), hero = root && root.closest('section');
  if (!hero || !root._lg || matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) return;
  const c = root._lg, holder = root.querySelector('[data-g-globe]'), globe = holder.querySelector('canvas');
  if (!c.lrFib || !c.lrSize || hero.getBoundingClientRect().bottom < innerHeight * .35) return;
  const TAU = Math.PI * 2, mix = (a, b, k) => a + (b - a) * k, cl = x => Math.max(0, Math.min(1, x)), io = x => { x = cl(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }, out = x => 1 - Math.pow(1 - cl(x), 3);
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const cv = document.createElement('canvas'), g = cv.getContext('2d'); if (!g) return;
  cv.setAttribute('aria-hidden', 'true'); cv.setAttribute('data-lowob-intro', '');
  const css = (k, v) => cv.style.setProperty(k, v, 'important');
  css('position', 'absolute'); css('pointer-events', 'none'); css('z-index', '0'); css('margin', '0'); css('max-width', 'none'); css('display', 'block');
  if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
  const small = innerWidth <= 760, N = c.lrFib.length, step = small ? 2 : 1, DUR = 7.4, B0 = 1.2, B1 = 4.5, kids = [...holder.children, ...root.querySelectorAll('.lg-key')].filter(e => e !== globe);
  let W = 0, H = 0, D = 1, ox = 0, oy = 0, t0 = 0, raf = 0, done = false, words = [];
  const calm = (x, y) => words.some(q => x > q[0] && x < q[2] && y > q[1] && y < q[3]) ? .22 : 1; // pieces dim behind small text
  const size = () => {
    const h = hero.getBoundingClientRect(), b = globe.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    W = vw; H = Math.min(h.height, small ? h.height : Math.max(innerHeight, b.bottom - h.top + 40)); D = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(5e6 / (W * H)));
    css('left', -h.left - hero.clientLeft + 'px'); css('top', '0px'); css('width', W + 'px'); css('height', H + 'px'); cv.width = Math.round(W * D); cv.height = Math.round(H * D); ox = b.left; oy = b.top - h.top;
    words = [...hero.querySelectorAll('.hero-system-line, .offer-consultation, .lg-head')].map(e => { const q = e.getBoundingClientRect(); return [q.left - 8, q.top - h.top - 6, q.right + 8, q.bottom - h.top + 6]; });
  };
  const FN = { Strategy: '168,121,255', Growth: '35,216,255', Distribution: '255,66,208', Revenue: '255,107,53' };
  const LOOPS = [['Strategy', 1.16, 1.05, .35, .03], ['Growth', 1.25, -.8, .95, -.025], ['Distribution', 1.34, .5, -1.05, .02], ['Revenue', 1.43, -1.2, -.3, -.018]];
  const COL = ['255,255,255', '255,255,255', '255,255,255', '57,255,20', '168,121,255', '35,216,255', '255,66,208', '255,107,53'];
  const end = () => { if (done) return; done = true; cancelAnimationFrame(raf); removeEventListener('resize', size); globe.style.opacity = ''; globe.style.transition = ''; kids.forEach(e => { e.style.visibility = ''; }); cv.remove(); };
  const frame = now => {
    if (done) return; if (!t0) t0 = now; const t = (now - t0) / 1000; if (t >= DUR || document.hidden) return end();
    const SR = c.lrSR, cx = c.lrCx, cy = c.lrCy, view = Math.min(H, innerHeight), z = io((t - 4.5) / 2.2), fade = cl((t - 6.7) / .65);
    // the sphere is built large in the middle of the hero, then slides and scales into its place
    const K0 = Math.max(1.15, Math.min(W * .45, view * .46) / SR), K = Math.exp(mix(Math.log(K0), 0, z)), X = mix(W * (small ? .5 : .58), ox + cx, z), Y = mix(view * .53, oy + cy, z), sp = -2.6 * (.5 + .5 * Math.cos(Math.PI * cl(t / 6.6))), cs = Math.cos(sp), sn = Math.sin(sp);
    const lvl = 1 - 2 * cl((t - B0) / (B1 - B0)), land = (y, i) => io((t - (B0 + (1 - y) / 2 * (B1 - B0) - 1.15 - .3 * rnd(i))) / 1.15); // y runs 1 at the bottom to -1 at the top
    const at = (x, y, zz) => { const p = c.lrP(x * cs - zz * sn, y, x * sn + zz * cs); return [X + (p[0] - cx) * K, Y + (p[1] - cy) * K, p[2] / SR, p[3]]; };
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H); const A = 1 - fade;
    const path = (q, n, col, al, w) => { g.beginPath(); for (let i = 0; i <= n && i < q.length; i++) i ? g.lineTo(q[i][0], q[i][1]) : g.moveTo(q[i][0], q[i][1]); g.strokeStyle = 'rgba(' + col + ',' + al + ')'; g.lineWidth = w; g.stroke(); };
    // ribs grow upward behind the ring; each level line closes once the ring has passed it
    if (lvl < 1) {
      const la0 = -Math.PI / 2, la1 = -Math.asin(Math.max(-1, Math.min(1, lvl)));
      for (let k = 0; k < 8; k++) { const lo = -Math.PI / 2 + k * Math.PI / 4 + Math.PI / 8, q = []; for (let i = 0; i <= 40; i++) { const la = mix(la0, la1, i / 40); q.push(at(Math.cos(la) * Math.cos(lo) * SR, -Math.sin(la) * SR, Math.cos(la) * Math.sin(lo) * SR)); } path(q, 40, '255,255,255', .2 * A, 1); }
      [-1.05, -.52, 0, .52, 1.05].forEach(la => { const u = out((t - (B0 + (1 + Math.sin(la)) / 2 * (B1 - B0))) / .9); if (u <= 0) return; const q = []; for (let i = 0; i <= 72; i++) { const lo = i / 72 * TAU; q.push(at(Math.cos(la) * Math.cos(lo) * SR, -Math.sin(la) * SR, Math.cos(la) * Math.sin(lo) * SR)); } path(q, Math.round(72 * u), '255,255,255', .22 * A, 1); });
      const rim = cl((t - B1) / .8), R = Math.sqrt(Math.max(0, 1 - lvl * lvl)); if (rim > 0) { g.beginPath(); g.arc(X, Y, SR * K, 0, TAU); g.strokeStyle = 'rgba(255,255,255,' + .4 * rim * A + ')'; g.lineWidth = 1; g.stroke(); }
      if (R > .02) { const q = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * TAU; q.push(at(R * Math.cos(a) * SR, lvl * SR, R * Math.sin(a) * SR)); } path(q, 96, '57,255,20', .16, 9); path(q, 96, '57,255,20', small ? .6 : .95, 2); }
    }
    // the four colored orbits
    const orb = io((t - 3.9) / 2.1); if (orb > 0) LOOPS.forEach(([fn, rf, tx0, tz, sp], j) => { const r = SR * rf, tx = tx0 + (c.lrT || 0) * sp, sx = Math.sin(tx), cX = Math.cos(tx), sz = Math.sin(tz), cz = Math.cos(tz), on = c.lrLock && c.lrFn(c.lrLock) === fn, q = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU + j, x = Math.cos(a) * r, y0 = x * sz, zz = Math.sin(a) * r; q.push(at(x * cz, y0 * cX - zz * sx, y0 * sx + zz * cX)); } const n = Math.round(120 * orb); path(q, n, FN[fn], mix(.75, on ? .85 : .28, z) * A, mix(2, on ? 1.7 : 1, z)); if (orb < 1 && q[n]) { g.fillStyle = 'rgb(' + FN[fn] + ')'; g.beginPath(); g.arc(q[n][0], q[n][1], 4, 0, TAU); g.fill(); } });
    // the pieces: each starts somewhere in the hero and lands on its own dot of the live globe
    const tx = ox - 24; for (let i = 0; i < N; i += step) {
      const v = c.lrFib[i].v, p = at(v[0] * SR, v[1] * SR, v[2] * SR), e = land(v[1], i + 7), a0 = rnd(i) * TAU + t * .25, far = .35 + .65 * rnd(i + 91);
      const sxx = W * (rnd(i * 3 + 1) * 1.16 - .08) + Math.cos(a0) * 34 * (1 + far) + (t - 2) * 16 * far, syy = view * (rnd(i * 5 + 2) * 1.16 - .08) + Math.sin(a0) * 24 * (1 + far), sw = Math.sin(e * Math.PI) * 150 * (rnd(i + 33) - .5), x = mix(sxx, p[0], e) + sw, y = mix(syy, p[1], e) - sw * .6;
      if (x < -6 || x > W + 6 || y < -6 || y > H + 6) continue; const front = p[2] >= 0, pop = Math.max(0, 1 - Math.abs(v[1] - lvl) * 7) * e * (lvl > -1 ? 1 : 0), lit = Math.min(1, (front ? .3 + .6 * p[2] : .24 * (1 - z)) + .5 * pop), inA = cl(t / .7 - rnd(i + 55) * .7); let al = mix(.25 + .6 * far, lit, e) * inA * A; if (!small && x < tx) al *= .62; al *= calm(x, y); if (al < .02) continue;
      const colr = COL[i % 8], s = mix(1.6 + far * 2.2, 1.55 * p[3] * Math.pow(K, .8) * (1 + pop * .9), e), white = i % 8 < 3 || rnd(i + 400) < e * cl((t - 3.2) / 2.4); g.fillStyle = 'rgba(' + (pop > .25 ? '57,255,20' : white ? '255,255,255' : colr) + ',' + al.toFixed(3) + ')'; g.fillRect(x - s / 2, y - s / 2, s, s);
    }
    // the picks: larger pieces, in the same shapes they keep on the globe
    c.lrItems.forEach((it, i) => { const la = it.glat, lo = it.glon, p = at(Math.cos(la) * Math.cos(lo) * SR, -Math.sin(la) * SR, Math.cos(la) * Math.sin(lo) * SR), e = land(-Math.sin(la), i + 900), x = mix(W * rnd(i + 700), p[0], e), y = mix(view * rnd(i + 800), p[1], e), ty = it.raw.type, neon = ty === 'tool' || ty === 'outlook' || ty === 'series', s = (4.4 - (it.raw.prio || 2) * .55) * mix(2, 1, z) * p[3], al = (p[2] < 0 ? mix(.6, .25, z) : 1) * cl(t / .5) * A * calm(x, y); g.fillStyle = g.strokeStyle = 'rgba(' + (neon ? '57,255,20' : '255,255,255') + ',' + al + ')'; if (ty === 'tool') g.fillRect(x - s, y - s, s * 2, s * 2); else if (ty === 'guide') { g.lineWidth = 1.4; g.strokeRect(x - s, y - s, s * 2, s * 2); } else { g.beginPath(); g.arc(x, y, s, 0, TAU); if (neon) { g.lineWidth = 1.8; g.stroke(); } else g.fill(); } });
    // the lowob mark: eight bars fly in and lock
    const ms = SR * .15 / 33 * Math.pow(K, .7); for (let b = 0; b < 8; b++) { const e = io((t - 2.1 - b * .16) / 1.3); if (e <= 0) continue; g.save(); g.translate(X, Y); g.rotate(b * Math.PI / 4 + (1 - e) * 1.2); g.fillStyle = 'rgba(255,255,255,' + .95 * e * A + ')'; g.fillRect(-3 * ms, -29 * ms - (1 - e) * view * .5, 6 * ms, 22 * ms); g.restore(); }
    globe.style.opacity = String(fade); if (fade > .5) kids.forEach(e => { e.style.visibility = ''; });
    raf = requestAnimationFrame(frame);
  };
  try {
    size(); hero.insertBefore(cv, hero.firstChild); globe.style.opacity = '0'; kids.forEach(e => { e.style.visibility = 'hidden'; }); addEventListener('resize', size); globe.addEventListener('pointerdown', end, { once: true }); raf = requestAnimationFrame(n => { try { frame(n); } catch (e) { end(); } }); setTimeout(end, DUR * 1000 + 2500);
  } catch (e) { end(); }
})();
