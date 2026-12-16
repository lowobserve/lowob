/* lowob READ: the business as a solid sphere covered in lines of writing. A soft line of light reads across it once; where something is stuck, a point lights up and
   joins to the lowob mark. Then it turns a little from side to side and stays quiet. Reduced motion shows the finished sphere as a still. */
(() => {
  'use strict';
  const cv = document.querySelector('[data-read-scan]'), g = cv && cv.getContext('2d'); if (!g) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)'), mix = (a, b, k) => a + (b - a) * k, cl = x => Math.max(0, Math.min(1, x)), ease = x => { x = cl(x); return x * x * (3 - 2 * x); }, rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  // examples of what a READ finds, one for each function
  const F = [['Strategy', 'Too many priorities at once', '168,121,255', -.62, .5], ['Growth', 'New leads wait days for a reply', '35,216,255', -.6, -.42], ['Distribution', 'Missing from AI answers', '255,66,208', .6, .52], ['Revenue', 'Deals stall after the proposal', '255,107,53', .66, -.36]];
  // rows of round dots with gaps between them, like words on lines
  const P = []; for (let r = 0; r < 27; r++) { const la = (r - 13) / 13.6 * Math.PI / 2, n = Math.round(150 * Math.cos(la)); let gap = 0, run = 3 + rnd(r) * 9; for (let i = 0; i < n; i++) { if (run-- < 0) { gap = 2; run = 3 + rnd(r * 91 + i) * 9; } if (gap-- > 0) continue; P.push([la, i / n * Math.PI * 2, rnd(r * 211 + i), rnd(r * 17 + i * 3)]); } }
  let W = 0, H = 0, D = 1, R = 0, CX = 0, CY = 0, T = 0, last = 0, raf = 0, seen = false, yaw = 0, B = [];
  const tl = .2, ct = Math.cos(tl), st = Math.sin(tl);
  const fit = () => { W = cv.clientWidth; H = cv.clientHeight; D = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * D); cv.height = Math.round(H * D); R = Math.min(W * .36, H * .42); CX = W / 2; CY = H * .5; };
  const at = (la, lo, r = 1) => { const x = Math.cos(la) * Math.sin(lo + yaw) * r, y0 = Math.sin(la) * r, z0 = Math.cos(la) * Math.cos(lo + yaw) * r, y = y0 * ct - z0 * st, z = y0 * st + z0 * ct, q = 1 / (1 - .15 * z); return [CX + R * x * q, CY - R * y * q, z, x]; };
  const orb = a => { let q = g.createRadialGradient(CX, CY, R * .96, CX, CY, R * 1.3); q.addColorStop(0, `rgba(57,255,20,${.09 * a})`); q.addColorStop(1, 'rgba(57,255,20,0)'); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, R * 1.3, 0, 7); g.fill();
    q = g.createRadialGradient(CX - R * .42, CY - R * .46, R * .04, CX, CY, R * 1.01); q.addColorStop(0, `rgba(44,50,44,${.95 * a})`); q.addColorStop(.45, `rgba(19,22,19,${.94 * a})`); q.addColorStop(1, `rgba(7,8,7,${.96 * a})`); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, R * 1.01, 0, 7); g.fill();
    q = g.createRadialGradient(CX - R * .08, CY - R * .09, R * .87, CX, CY, R * 1.01); q.addColorStop(0, 'rgba(57,255,20,0)'); q.addColorStop(1, `rgba(57,255,20,${.3 * a})`); g.fillStyle = q; g.beginPath(); g.arc(CX, CY, R * 1.01, 0, 7); g.fill(); };
  const ball = (x, y, r, c, a) => { g.globalAlpha = a; g.fillStyle = `rgb(${c})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); const q = g.createRadialGradient(x - r * .36, y - r * .4, r * .05, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.85)'); q.addColorStop(.38, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = 1; };
  const draw = t => {
    yaw = .3 * Math.sin((t - 9) * .09); g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    const form = ease((t - .2) / 2.4), body = ease((t - 1.6) / 1.4), s = cl((t - 3.2) / 5), line = mix(-1.08, 1.08, s * s * (3 - 2 * s)), on = cl((t - 3) / .5) * cl((8.6 - t) / .6);
    if (body > 0) orb(body);
    // the writing: gathers into place, then brightens as it is read
    B = Array.from({ length: 9 }, () => []); for (const [la, lo, k, u] of P) { const p = at(la, lo); if (p[2] < -.02 && form > .98) continue; const f = ease(form * 1.5 - k * .5), x = f < 1 ? mix(CX + (k - .5) * W * 1.1, p[0], f) : p[0], y = f < 1 ? mix(CY + (u - .5) * H * 1.1, p[1], f) : p[1];
      const li = cl(.12 + Math.max(0, p[2]) * .42 - p[3] * .16 + (CY - p[1]) / R * .16), read = p[3] < line ? 1 : 0, near = on * Math.exp(-Math.pow((p[3] - line) / .07, 2)), v = cl((read ? .22 + li : .1 + li * .3) * (p[2] < 0 ? .3 * (1 - body) : 1) * cl(t * 2));
      const i = near > .3 ? 8 : Math.min(7, Math.floor(v * 8)); B[i].push(x, y, (.62 + .62 * Math.max(0, p[2])) * R / 205 * 1.25); }
    B.forEach((L, i) => { if (!L.length) return; g.fillStyle = i === 8 ? 'rgba(120,255,95,.95)' : `rgba(230,232,226,${.06 + i * .115})`; g.beginPath(); for (let j = 0; j < L.length; j += 3) { g.moveTo(L[j] + L[j + 2], L[j + 1]); g.arc(L[j], L[j + 1], L[j + 2], 0, 7); } g.fill(); });
    // the reading light
    if (on > 0 && Math.abs(line) < 1) { const h = Math.sqrt(1 - line * line) * R * 1.03, x = CX + line * R * 1.03, q = g.createLinearGradient(x - R * .26, 0, x, 0); q.addColorStop(0, 'rgba(57,255,20,0)'); q.addColorStop(1, `rgba(57,255,20,${.13 * on})`); g.save(); g.beginPath(); g.arc(CX, CY, R * 1.01, 0, 7); g.clip(); g.fillStyle = q; g.fillRect(x - R * .26, CY - R * 1.05, R * .26, R * 2.1); g.restore(); g.strokeStyle = `rgba(57,255,20,${.8 * on})`; g.lineWidth = 1.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, CY - h); g.lineTo(x, CY + h); g.stroke(); }
    // what it finds
    const act = t < 9 ? -1 : Math.floor((t - 9) / 7) % 4, small = W < 480; g.textBaseline = 'middle'; const lab = [];
    F.forEach(([n, d, c, lo, la], i) => { const p = at(la, lo * 1.15), k = ease((t - 3.2 - 5 * cl((Math.sin(lo * 1.15) * Math.cos(la) + 1.08) / 2.16)) / .9); if (k <= 0) return; const hot = act === i || act < 0;
      g.strokeStyle = `rgba(${c},${(hot ? .95 : .4) * k})`; g.lineWidth = act === i ? 2.4 : 1.4; g.beginPath(); for (let j = 0; j <= 20 * k; j++) { const u = j / 20, q = at(mix(la, .1, u), mix(lo * 1.15, -yaw, u), 1.01); j ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke();
      ball(p[0], p[1], (act === i ? 7.5 : 5.6) * R / 205 * (.6 + .4 * k), c, k); lab.push([p, n, d, c, k, act === i, lo < 0]); });
    for (const [p, n, d, c, k, hot, left] of lab.sort((a, b) => a[5] - b[5])) { const full = hot && !small, txt = full ? n + ': ' + d : n; g.font = '13px Arial, Helvetica, sans-serif'; const w = g.measureText(txt).width + 20, h = 27; let x = left ? p[0] - 14 - w : p[0] + 14; x = Math.max(2, Math.min(W - w - 2, x)); const y = p[1] + (full || small ? (p[1] < CY ? -26 : 26) : 0);
      g.globalAlpha = k; g.fillStyle = '#0a0c0a'; g.beginPath(); g.roundRect ? g.roundRect(x, y - h / 2, w, h, 6) : g.rect(x, y - h / 2, w, h); g.fill(); g.strokeStyle = `rgba(${c},${hot ? 1 : .45})`; g.lineWidth = 1; g.stroke(); g.fillStyle = hot ? '#f3f3ef' : '#c9cac5'; g.fillText(txt, x + 10, y + 1); g.globalAlpha = 1; }
    // the lowob mark, flat and white
    const m = ease((t - 2.2) / 1), q = at(.1, -yaw), z = R / 205 * 1.15; if (m > 0) { g.globalAlpha = m; g.strokeStyle = '#f3f3ef'; g.lineCap = 'round'; g.lineWidth = 3.6 * z; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(q[0] + Math.cos(a) * 5.5 * z, q[1] + Math.sin(a) * 5.5 * z); g.lineTo(q[0] + Math.cos(a) * 17 * z, q[1] + Math.sin(a) * 17 * z); g.stroke(); } g.globalAlpha = 1; }
  };
  const loop = n => { raf = 0; if (!seen || document.hidden || still.matches) return; raf = requestAnimationFrame(loop); if (n - last < 24) return; T += last ? Math.min(.05, (n - last) / 1000) : 0; last = n; draw(T); }, go = () => { if (!raf && seen && !document.hidden && !still.matches) { last = 0; raf = requestAnimationFrame(loop); } };
  const rest = () => { fit(); draw(still.matches ? 9.5 : T); }; addEventListener('resize', rest); document.addEventListener('visibilitychange', go); still.addEventListener('change', () => { rest(); go(); });
  rest(); new IntersectionObserver(q => { seen = q[q.length - 1].isIntersecting; if (seen && !W) rest(); go(); }).observe(cv);
})();
