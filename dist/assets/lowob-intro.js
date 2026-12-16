/* lowob homepage hero: soft colored dots travel in and settle onto their own place on the globe, the lowob mark fades in, and a few tiny dots keep pulsing outside it.
   Round dots only. Nothing else moves. Runs once per page load, behind the text, after lowob-globe.js. Reduced motion gets the finished globe and still dots. */
(() => {
  'use strict';
  const D = document, root = D.querySelector('.hero [data-lowob-globe], [data-lowob-globe]'), hero = root && root.closest('section'), still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!hero || !root._lg) return;
  const c = root._lg, holder = root.querySelector('[data-g-globe]'), globe = holder && holder.querySelector('canvas'); if (!globe || !c.lrFib || !c.lrSize) return;
  const TAU = Math.PI * 2, mix = (a, b, k) => a + (b - a) * k, cl = x => Math.max(0, Math.min(1, x)), out = x => 1 - Math.pow(1 - cl(x), 3), rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const HUE = ['57,255,20', '168,121,255', '35,216,255', '255,66,208', '255,107,53'], small = innerWidth <= 760;
  const layer = name => { const cv = D.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.setAttribute(name, ''); for (const [k, v] of [['position', 'absolute'], ['pointer-events', 'none'], ['z-index', '0'], ['margin', '0'], ['max-width', 'none'], ['display', 'block']]) cv.style.setProperty(k, v, 'important'); return cv; };
  if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
  let W = 0, H = 0, ox = 0, oy = 0, words = [];
  const place = (cv, g) => { const h = hero.getBoundingClientRect(), b = globe.getBoundingClientRect(); W = D.documentElement.clientWidth; H = h.height; ox = b.left; oy = b.top - h.top; const z = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(4.5e6 / (W * H)));
    for (const [k, v] of [['left', -h.left - hero.clientLeft], ['top', 0], ['width', W], ['height', H]]) cv.style.setProperty(k, v + 'px', 'important'); cv.width = Math.round(W * z); cv.height = Math.round(H * z); g.setTransform(z, 0, 0, z, 0, 0);
    words = [...hero.querySelectorAll('h1, .hero-system-line, .hero p, .hero a, .offer-consultation, .lg-head, .lg-key')].filter(e => !holder.contains(e) && !e.contains(holder) && !e.closest('.lr-sr')).map(e => { const q = e.getBoundingClientRect(); return [q.left - 12, q.top - h.top - 8, q.right + 12, q.bottom - h.top + 8]; }).filter(q => q[2] - q[0] > 30); };
  const inText = (x, y) => words.some(q => x > q[0] && x < q[2] && y > q[1] && y < q[3]), dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  // a few tiny dots outside the globe, each with its own slow pulse
  const around = wait => {
    const cv = layer('data-lowob-around'), g = cv.getContext('2d'); let P = [], seen = true, raf = 0, last = 0, wide = innerWidth;
    const fit = () => { place(cv, g); P = []; const X = ox + c.lrCx, Y = oy + c.lrCy, R = c.lrSR, n = small ? 12 : 24; for (let i = 0, j = 0; i < 400 && P.length < n; i++) { const a = rnd(i + 40) * TAU, r = R * (1.12 + rnd(i + 440) * .62), x = X + Math.cos(a) * r, y = Y + Math.sin(a) * r; if (x < 10 || x > W - 10 || y < 70 || y > H - 14 || inText(x, y) || P.some(p => Math.hypot(p[0] - x, p[1] - y) < 34)) continue; P.push([x, y, HUE[j++ % 5], rnd(i + 900) * TAU, 5 + rnd(i + 950) * 5, 1.5 + rnd(i + 990) * .9]); } };
    const draw = t => { g.clearRect(0, 0, W, H); for (const [x, y, h, ph, len, r] of P) { const k = Math.pow(.5 + .5 * Math.sin(t / len * TAU + ph), 2); g.fillStyle = `rgba(${h},${(.16 + .62 * k).toFixed(3)})`; dot(g, x, y, r * (1 + .25 * k)); } };
    const loop = n => { raf = 0; if (!seen || D.hidden || still.matches) return; raf = requestAnimationFrame(loop); if (n - last < 48) return; last = n; draw(n / 1000); }, go = () => { if (!raf && seen && !D.hidden && !still.matches) raf = requestAnimationFrame(loop); };
    cv.style.setProperty('opacity', '0', 'important'); cv.style.setProperty('transition', 'opacity 2s', 'important'); hero.insertBefore(cv, hero.firstChild); setTimeout(() => { fit(); draw(2); cv.style.setProperty('opacity', '1', 'important'); go(); }, wait);
    new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; go(); }).observe(hero); D.addEventListener('visibilitychange', go); let rt = 0; addEventListener('resize', () => { if (innerWidth === wide) return; wide = innerWidth; clearTimeout(rt); rt = setTimeout(() => { fit(); draw(2); }, 200); });
  };
  if (still.matches || hero.getBoundingClientRect().bottom < innerHeight * .35) return around(200);
  const open = () => {
    const cv = layer('data-lowob-intro'), g = cv.getContext('2d'), kids = [...holder.children, ...root.querySelectorAll('.lg-key')].filter(e => e !== globe), END = 5.4, N = c.lrFib.length, step = small ? 2 : 1; let t0 = 0, raf = 0, over = false; place(cv, g);
    const end = () => { if (over) return; over = true; cancelAnimationFrame(raf); globe.style.opacity = ''; kids.forEach(e => { e.style.opacity = ''; }); cv.remove(); };
    const frame = n => { if (over) return; if (!t0) t0 = n; const t = (n - t0) / 1000; if (t >= END || D.hidden) return end(); raf = requestAnimationFrame(frame);
      const SR = c.lrSR, X = ox + c.lrCx, Y = oy + c.lrCy, fade = cl((t - 4.4) / .9), A = 1 - fade; g.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i += step) { const v = c.lrFib[i].v, q = c.lrP(v[0] * SR, v[1] * SR, v[2] * SR); if (q[2] < 0) continue; // only the side you can see
        const e = out((t - .25 - rnd(i + 7) * 1.6) / 2.4), a = rnd(i) * TAU, far = SR * (1.5 + rnd(i + 91) * 1.7), x = mix(X + Math.cos(a) * far, ox + q[0], e), y = mix(Y + Math.sin(a) * far * .8, oy + q[1], e); if (x < -4 || x > W + 4 || y < -4 || y > H + 4) continue;
        const lit = .3 + .6 * q[2] / SR, set = cl((t - 3.2 - rnd(i + 55) * .7) / .9), h = HUE[i / step % 5 | 0]; let al = mix(.42 + .3 * rnd(i + 13), Math.max(.42, lit), e) * cl(t / .6) * A; if (e < .96 && inText(x, y)) al *= .16; if (al < .02) continue; const r = mix(1.5 + 1.6 * rnd(i + 17), 1.05, e) * q[3];
        if (set < 1) { g.fillStyle = `rgba(${h},${(al * (1 - set)).toFixed(3)})`; dot(g, x, y, r); } if (set > 0) { g.fillStyle = `rgba(255,255,255,${(al * set).toFixed(3)})`; dot(g, x, y, r); } }
      // the lowob mark, flat and white
      const m = out((t - 2.5) / 1.2), s = SR * .15 / 33; if (m > 0) { g.save(); g.translate(X, Y); g.fillStyle = `rgba(255,255,255,${.95 * m * A})`; for (let b = 0; b < 8; b++) { g.rotate(Math.PI / 4); g.fillRect(-3 * s, -29 * s, 6 * s, 22 * s); } g.restore(); }
      globe.style.opacity = String(fade); kids.forEach(e => { e.style.opacity = String(fade); }); };
    hero.insertBefore(cv, hero.firstChild); globe.style.opacity = '0'; kids.forEach(e => { e.style.opacity = '0'; }); globe.addEventListener('pointerdown', end, { once: true }); raf = requestAnimationFrame(n => { try { frame(n); } catch (e) { end(); } }); setTimeout(end, END * 1000 + 2500); around(3600);
  };
  const start = () => { try { open(); } catch (e) { globe.style.opacity = ''; } };
  if (D.hidden) { globe.style.opacity = ''; const v = () => { if (!D.hidden) { D.removeEventListener('visibilitychange', v); start(); } }; D.addEventListener('visibilitychange', v); } else start();
})();
