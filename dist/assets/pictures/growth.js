/* growth, media, commerce, community and fintech card scenes (prefix gro) */
(() => {
  const TAU = Math.PI * 2, mix = (a, b, k) => a + (b - a) * k, ease = k => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k);
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const circ = (cx, cy, cz, r, n, ax) => { const q = []; for (let i = 0; i <= n; i++) { const a = i / n * TAU, c = r * Math.cos(a), s = r * Math.sin(a); q.push(ax === 'x' ? [cx, cy + c, cz + s] : ax === 'z' ? [cx + c, cy + s, cz] : [cx + c, cy, cz + s]); } return q; };
  const arc = (a, b, h, n = 24) => { const q = []; for (let i = 0; i <= n; i++) { const u = i / n; q.push([mix(a[0], b[0], u), mix(a[1], b[1], u) + h * 4 * u * (1 - u), mix(a[2], b[2], u)]); } return q; };
  const at = (q, u) => { const f = Math.max(0, Math.min(.9999, u)) * (q.length - 1), i = Math.floor(f), k = f - i; return [mix(q[i][0], q[i + 1][0], k), mix(q[i][1], q[i + 1][1], k), mix(q[i][2], q[i + 1][2], k)]; };
  const wire = (l, x, y, z, w, h, d, al, wh) => { const X = [x - w, x + w], Y = [y - h, y + h], Z = [z - d, z + d]; for (const b of Y) l([[X[0], b, Z[0]], [X[1], b, Z[0]], [X[1], b, Z[1]], [X[0], b, Z[1]], [X[0], b, Z[0]]], al, wh); for (const a of X) for (const c of Z) l([[a, Y[0], c], [a, Y[1], c]], al, wh); };
  const floor = (p, y, x0, x1, z0, z1, st, m = 3, r = .7) => { for (let x = x0; x <= x1 + 1e-6; x += st) for (let z = z0; z <= z1 + 1e-6; z += st) p(x, y, z, m, r); };
  const rr = (w, h, r, z, ox = 0, oy = 0, n = 6) => { const q = []; [[w - r, h - r, 0], [r - w, h - r, 1], [r - w, r - h, 2], [w - r, r - h, 3]].forEach(([x, y, k]) => { for (let i = 0; i <= n; i++) { const a = (k + i / n) * TAU / 4; q.push([ox + x + r * Math.cos(a), oy + y + r * Math.sin(a), z]); } }); q.push(q[0]); return q; };
  const dots = (p, q, st, m, r) => { for (let i = 0; i < q.length - 1; i++) { const d = Math.hypot(q[i + 1][0] - q[i][0], q[i + 1][1] - q[i][1], q[i + 1][2] - q[i][2]), n = Math.max(1, Math.round(d / st)); for (let k = 0; k < n; k++) { const u = k / n; p(mix(q[i][0], q[i + 1][0], u), mix(q[i][1], q[i + 1][1], u), mix(q[i][2], q[i + 1][2], u), m, r); } } };
  const row = (p, x0, x1, y, z, m, r = 1.3, st = .05) => { for (let x = x0; x <= x1 + 1e-6; x += st) p(x, y, z, m, r); };
  const slab = (l, w, h, d, al, wh, ox = 0, oy = 0, r = .07) => { l(rr(w, h, r, d, ox, oy), al, wh); l(rr(w, h, r, -d, ox, oy), al * .35, wh); };
  const grid = (p, x0, x1, y0, y1, z, st, m, r, f) => { for (let x = x0; x <= x1 + 1e-6; x += st) for (let y = y0; y <= y1 + 1e-6; y += st) p(x, y, z, f ? f(x, y) : m, r); };
  const O = (o, k, d) => o && o[k] != null ? o[k] : d;
  const S = {
    groFunnel(p, l, t, o) { const n = O(o, 'n', 5), lit = O(o, 'lit', -1), R = u => mix(.74, .13, ease(u) * .55 + u * .45), Y = u => .55 - u * 1.1;
      for (let i = 0; i <= n; i++) { const u = i / n, on = i === lit; l(circ(0, Y(u), 0, R(u), 56), on ? 1 : i === 0 ? .8 : .4, !on); for (let k = 0; k < 24; k++) { const a = k / 24 * TAU + t * .03 * (i % 2 ? 1 : -1); p(R(u) * Math.cos(a), Y(u), R(u) * Math.sin(a), on ? 1 : 0, on ? 1.8 : 1.1); } }
      for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, q = []; for (let i = 0; i <= 20; i++) { const u = i / 20; q.push([R(u) * Math.cos(a), Y(u), R(u) * Math.sin(a)]); } l(q, .22, 1); }
      l(circ(0, -.7, 0, .13, 24), .5, 1); l([[.13, -.55, 0], [.13, -.7, 0]], .5, 1); l([[-.13, -.55, 0], [-.13, -.7, 0]], .5, 1);
      for (let i = 0; i < 70; i++) { const u = (rnd(i) + t * .02 * (.6 + rnd(i + 9))) % 1, a = i * 2.4, r = R(u) * .85 * Math.sqrt(rnd(i + 70)); p(r * Math.cos(a), Y(u), r * Math.sin(a), i % 9 === 0 ? 1 : 0, 1.2); }
      for (let i = 0; i < 4; i++) p(0, -.78 - i * .08, 0, 1, 2.4 - i * .4); },
    groCart(p, l, t, o) { const n = O(o, 'n', 3), lit = O(o, 'lit', 1), yT = [.24, .14], yB = -.2, X = [-.56, .66], XB = [-.4, .52], z0 = .3, z1 = .24; // basket, handle, undercarriage, four wheels
      const top = (u, s) => [mix(X[0], X[1], u), mix(yT[0], yT[1], u), s * z0], bot = (u, s) => [mix(XB[0], XB[1], u), yB, s * z1], m3 = (a, b, v) => a.map((x, i) => mix(x, b[i], v));
      l([top(0, 1), top(1, 1), top(1, -1), top(0, -1), top(0, 1)], 1); l([bot(0, 1), bot(1, 1), bot(1, -1), bot(0, -1), bot(0, 1)], .8); for (const s of [1, -1]) { for (let k = 0; k <= 9; k++) l([top(k / 9, s), bot(k / 9, s)], k % 9 ? (s > 0 ? .5 : .16) : 1, k % 9 > 0); for (const v of [.33, .66]) l([m3(top(0, s), bot(0, s), v), m3(top(1, s), bot(1, s), v)], s > 0 ? .5 : .16, 1); }
      for (let k = 1; k < 5; k++) l([mixz(top(1, -1), top(1, 1), k / 5), mixz(bot(1, -1), bot(1, 1), k / 5)], .4, 1);
      for (const s of [1, -1]) { l([top(0, s), [-.72, .46, s * z0], [-.86, .48, s * z0]], 1); l([[-.52, .1, s * z1], [-.4, -.44, s * z1], [.5, -.44, s * z1]], .9, 1); l([[-.3, -.44, s * z1], bot(.12, s)], .5, 1);
        for (const x of [-.34, .44]) { l(circ(x, -.56, s * z1, .095, 26, 'z'), .95, 1); l(circ(x, -.56, s * z1, .04, 14, 'z'), .7, 1); p(x, -.56, s * z1, 2, 2); l([[x, -.44, s * z1], [x, -.56, s * z1]], .8, 1); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * .12; p(x + .07 * Math.cos(a), -.56 + .07 * Math.sin(a), s * z1, 0, 1); } } }
      l([[-.86, .48, z0], [-.86, .48, -z0]], 1); l([[-.84, .45, z0], [-.84, .45, -z0]], .7); l([[.5, -.44, z1], [.5, -.44, -z1]], .5, 1);
      for (let i = 0; i < n; i++) { const w = Math.min(.17, .42 / n), x = n === 1 ? .06 : mix(-.28, .42, i / (n - 1)), on = i === lit, h = .2 + .05 * ((i * 2) % 3), y = yB + h + .02 + .01 * Math.sin(t * .3 + i), d = .15; wire(l, x, y, 0, w, h, d, on ? 1 : .6, !on); l([[x, y + h, d], [x, y + h, -d]], on ? .9 : .4, !on); for (let a = -1; a <= 1; a += .5) for (let b = -.8; b <= .81; b += .32) p(x + a * w * .8, y + b * h, d, on ? 1 : 0, on ? 1.5 : 1); }
      floor(p, -.67, -1, 1, -.6, .6, .2, 3, .9); function mixz(a, b, v) { return m3(a, b, v); } },
    groStore(p, l, t, o) { const W = .62, Hh = .3, D = .35, yb = -.5, yt = .1;
      wire(l, 0, (yb + yt) / 2, 0, W, Hh, D, .55, 1);
      l([[-W, yt, D], [-W - .04, yt + .16, D + .3], [W + .04, yt + .16, D + .3], [W, yt, D]], .9);
      const N = 9; for (let k = 0; k <= N; k++) { const x = mix(-W - .04, W + .04, k / N), x2 = mix(-W, W, k / N); l([[x, yt + .16, D + .3], [x2, yt, D]], k % 2 ? .4 : 1, !!(k % 2)); if (k < N) p(mix(x, mix(-W - .04, W + .04, (k + 1) / N), .5), yt + .12, D + .3, k % 2 ? 0 : 1, 1.4); }
      l(rr(.14, .2, .02, D, .26, yb + .2), .9, 1); for (let y = yb + .05; y < yb + .38; y += .06) p(.26, y, D, 0, 1);
      l(rr(.24, .14, .02, D, -.3, -.2), .7, 1); grid(p, -.5, -.1, -.3, -.1, D, .07, 0, 1);
      l(rr(.3, .07, .02, D + .04, 0, yt + .4, 4), .6, 1); row(p, -.26, .26, yt + .4, D + .04, 1, 1.4);
      for (let i = 0; i < 6; i++) { const u = (t * .02 + i / 6) % 1; p(mix(-1, .26, u) * 1, yb, D + .55 - u * .5, 1, 2); }
      floor(p, yb - .02, -1.1, 1.1, -.5, .9, .2, 3, .7); },
    groParcel(p, l, t, o) { const n = O(o, 'n', 2), s = .3, y = -.15, nodes = [[-.95, -.5, .5]]; for (let i = 1; i <= n; i++) nodes.push([-.95 + 1.9 * i / n, -.5, .5 - (i % 2) * .5]);
      wire(l, 0, y, 0, s, s, s, .9, 0); l([[-s, y + s, 0], [s, y + s, 0]], 1); l([[-s, y + s, -s], [-s, y + s, s]], 0); l([[0, y + s, -s], [0, y + s, s]], 1); l([[0, y + s, s], [0, y - s, s]], 1); l([[0, y + s, -s], [0, y - s, -s]], .4, 1);
      l(rr(.12, .08, .015, s + .001, -.15, y - .08), .9, 1); row(p, -.24, -.06, y - .08, s + .001, 0, 1.2, .045); row(p, -.24, -.12, y - .04, s + .001, 0, 1.2, .045);
      for (let a = -1; a <= 1; a += 1) for (let b = -1; b <= 1; b += 1) p(a * .2, y + s, b * .2, 1, 1.3);
      for (let i = 0; i < n; i++) { const q = arc(nodes[i], nodes[i + 1], .35 + .1 * (i % 2), 30); l(q, .9); p(...at(q, (t * .03 + i * .37) % 1), 1, 4); p(...nodes[i], 2, 3.2); }
      p(...nodes[n], 1, 5); l(circ(nodes[n][0], nodes[n][1], nodes[n][2], .12, 24), .8); floor(p, -.52, -1.1, 1.1, -.4, .9, .2, 3, .7); },
    groTag(p, l, t, o) { const n = O(o, 'n', 3), lit = O(o, 'lit', n - 1), Y = .62; // swing tags on one ring
      for (const [r, a] of [[.11, 1], [.085, .6]]) l(circ(0, Y + .06, 0, r, 30, 'z'), a, 1);
      for (let k = 0; k < n; k++) { const on = k === lit, g = (k - (n - 1) / 2) * (n > 3 ? .42 : .74) + .045 * Math.sin(t * .22 + k * 1.6), c = Math.cos(g), s = Math.sin(g), z = on ? .16 : -.06 - k * .08, T = (u, v, d = 0) => [v * s + u * c, Y - v * c + u * s, z + d], al = on ? 1 : .85;
        const q = [[-.1, .2], [.1, .2], [.25, .36], [.25, 1.12], [-.25, 1.12], [-.25, .36], [-.1, .2]]; l(q.map(([u, v]) => T(u, v)), al, !on); l(q.map(([u, v]) => T(u, v, -.04)), al * .4, !on); for (const [u, v] of q.slice(1, 6)) l([T(u, v), T(u, v, -.04)], al * .5, !on);
        const e = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU; e.push(T(.045 * Math.cos(a), .32 + .045 * Math.sin(a))); } l(e, 1, !on); l([T(-.01, .32), [-.02, Y - .04, 0]], .8, 1); l([T(.015, .32), [.02, Y - .04, 0]], .8, 1);
        for (let r = 0; r < 3; r++) for (let i = 0; i < 8 - r * 2; i++) p(...T(-.18 + i * .05, .5 + r * .1), on ? 1 : 0, on && !r ? 2.3 : 1.3); for (let i = 0; i < 11; i++) { const u = -.18 + i * .036, w = [1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1][i]; l([T(u, .84), T(u, 1.04)], al * (w ? .95 : .35), !on); } }
      for (let i = 0; i < 70; i++) { const a = i * 2.4, r = .95 * Math.sqrt(rnd(i)); p(r * Math.cos(a), -.72, r * .5 * Math.sin(a), 3, .9); } },
    groNews(p, l, t, o) { const lit = O(o, 'lit', 1);
      slab(l, .5, .68, .02, .35, 1, .22, .04, .03); for (let k = 0; k < 5; k++) row(p, .0, .46, .55 - k * .13, -.14, 3, 1, .07);
      slab(l, .5, .68, .02, .85, 1, -.12, 0, .03); row(p, -.55, .28, .52, .02, 2, 2.4, .035); l([[-.6, .42, .02], [.32, .42, .02]], .8, 1);
      l(rr(.14, .1, .01, .02, -.44, .22, 2), .8, 1); grid(p, -.54, -.34, .14, .3, .02, .05, 3, .9);
      for (let c = 0; c < 3; c++) { const x0 = -.58 + c * .29, on = c === lit; for (let k = 0; k < (c ? 9 : 5); k++) row(p, x0, x0 + .2 - (k % 3) * .04, (c ? .3 : .04) - k * .085 - (c ? .06 : 0) - 0, .02, on ? 1 : 0, on ? 1.7 : 1.1, .045); }
      const y = .3 - ((t * .02) % 1) * .8; l([[-.64, y, .06], [.4, y, .06]], .35, 1); },
    groEnvelope(p, l, t, o) { const n = O(o, 'n', 2), W = .6, H = .38, th = 2.3 + .15 * Math.sin(t * .2);
      for (let k = n - 1; k >= 1; k--) l(rr(.45, .36, .02, -.02 - k * .06, 0, .22 + k * .03, 3), .3, 1);
      l(rr(.46, .42, .02, -.03, 0, .1 + .12 * Math.sin(t * .15 + 1) + .06, 3), .75, 1); for (let k = 0; k < 4; k++) row(p, -.34, .34 - (k % 2) * .12, .34 - k * .1 + .06, -.03, k === 0 ? 1 : 0, k === 0 ? 2.2 : 1.2, .05);
      l(rr(W, H, .03, 0, 0, 0, 3), .95); l([[-W, -H, 0], [0, -.04, 0], [W, -H, 0]], .6, 1);
      const tip = [0, H - 2 * H * .5 * (1 + Math.cos(th)) * .98 + .0, -H * Math.sin(th) * .0]; const ty = H - H * Math.cos(th) * 1.0 + 0, tz = -H * Math.sin(th);
      l([[-W, H, 0], [0, ty, tz], [W, H, 0]], 1); for (let i = 0; i < 12; i++) { const u = i / 12; p(mix(-W, 0, u), mix(H, ty, u), mix(0, tz, u), 1, 1.3); p(mix(W, 0, u), mix(H, ty, u), mix(0, tz, u), 1, 1.3); }
      floor(p, -.5, -1, 1, -.4, .5, .2, 3, .7); },
    groTV(p, l, t, o) { const lit = O(o, 'lit', 1); l(rr(.68, .44, .05, 0, 0, .06, 5), 1); l(rr(.62, .38, .04, .01, 0, .06, 5), .35, 1); l(rr(.68, .44, .05, -.14, 0, .06, 5), .3, 1);
      for (let x = -.56; x <= .57; x += .056) for (let y = -.26; y <= .37; y += .056) { const on = lit && Math.abs(y - .06 - .15 * Math.sin(x * 5 - t * .4)) < .04; p(x, y, .01, on ? 1 : 3, on ? 1.9 : 1); }
      l([[-.3, -.38, 0], [-.4, -.6, .1]], .8, 1); l([[.3, -.38, 0], [.4, -.6, .1]], .8, 1); l([[-.5, -.6, .1], [-.3, -.6, .1]], .8, 1); l([[.3, -.6, .1], [.5, -.6, .1]], .8, 1);
      l([[0, .5, -.07], [-.3, .85, -.07]], .9, 1); l([[0, .5, -.07], [.3, .85, -.07]], .9, 1); p(-.3, .85, -.07, 1, 3.4); p(.3, .85, -.07, 1, 3.4);
      for (let k = 0; k < 3; k++) { const r = .16 + k * .13 + (t * .03) % .13; for (const s of [-1, 1]) { const q = []; for (let i = -6; i <= 6; i++) { const a = i / 6 * .7; q.push([s * (.3 + r * Math.cos(a) * .6) * 1, .85 + r * Math.sin(a), -.07]); } if (k < 2) l(q.slice(0, 0), 0); } }
      floor(p, -.62, -1, 1, -.4, .5, .2, 3, .7); },
    groScales(p, l, t, o) { const A = O(o, 'a', 4), B = O(o, 'b', 6), tilt = Math.max(-.3, Math.min(.3, (A - B) * .05)) + .02 * Math.sin(t * .2), c = Math.cos(tilt), s = Math.sin(tilt), L = .75;
      l([[0, -.62, 0], [0, .42, 0]], .9, 1); l(circ(0, -.64, 0, .3, 40), .6, 1); l(circ(0, -.64, 0, .2, 40), .3, 1); p(0, .46, 0, 1, 4.4);
      l([[-L * c, .42 + L * s, 0], [L * c, .42 - L * s, 0]], 1); for (let i = -8; i <= 8; i++) p(i / 8 * L * c, .42 - i / 8 * L * s, 0, 1, 1.2);
      [[-1, A, 0], [1, B, 1]].forEach(([sd, n, on]) => { const bx = sd * L * c, by = .42 + (sd < 0 ? 1 : -1) * L * s, py = by - .5; for (const dz of [-.18, 0, .18]) l([[bx, by, 0], [bx + dz * 0, py, dz]], .35, 1); l(circ(bx, py, 0, .22, 36), .9, !on);
        for (let i = 0; i < n; i++) { l(circ(bx, py + .03 + i * .045, 0, .13, 24), on ? .9 : .5, !on); } });
      floor(p, -.7, -1, 1, -.4, .5, .2, 3, .6); },
    groHoldout(p, l, t, o) { const k = O(o, 'k', .6), gap = O(o, 'gap', .12);
      [[-.5, 1], [.5, 0]].forEach(([cx, on], g) => { l(circ(cx, 0, 0, .4, 44, 'y'), .35, 1); for (let i = 0; i < 90; i++) { const y = 1 - 2 * (i + .5) / 90, r = Math.sqrt(1 - y * y), a = i * 2.4 + t * .03, R = .36, lt = on && rnd(i + g * 50) < k; p(cx + R * r * Math.cos(a), .28 + R * y * .9, R * r * Math.sin(a), lt ? 1 : 0, lt ? 1.9 : 1.1); } });
      l([[0, .75, -.4], [0, -.2, .4]], .3, 1);
      for (let i = 0; i < 4; i++) { const q = [[-.5 + (i - 1.5) * .1, .95, 0], [-.5 + (i - 1.5) * .06, .62, 0]]; l(q, .8); p(...q[1], 1, 2.6); }
      for (const [x, h, on] of [[-.5, .3 + gap, 1], [.5, .3, 0]]) { for (let k2 = 0; k2 <= 10; k2++) { const y = -.62 + k2 / 10 * h; for (const dx of [-.07, .07]) p(x + dx, y, 0, on ? 1 : 0, 1.2); } wire(l, x, -.62 + h / 2, 0, .07, h / 2, .07, on ? .8 : .4, !on); }
      l([[-.35, -.62 + .3, .1], [.35, -.62 + .3, .1]], .4, 1); l([[-.35, -.62 + .3 + gap, .1], [-.2, -.62 + .3 + gap, .1]], .8); floor(p, -.64, -1, 1, -.4, .4, .2, 3, .6); },
    groTarget(p, l, t, o) { const hit = O(o, 'hit', .06), rs = [.62, .46, .3, .14];
      rs.forEach((r, i) => { l(circ(0, 0, 0, r, 56, 'z'), i === 3 ? 1 : .5, i !== 3); for (let k = 0; k < 20 + i * 6; k++) { const a = k / (20 + i * 6) * TAU + t * .02 * (i % 2 ? 1 : -1); p(r * Math.cos(a), r * Math.sin(a), 0, i === 3 ? 1 : 0, 1.2); } });
      l([[-.7, 0, 0], [.7, 0, 0]], .15, 1); l([[0, -.7, 0], [0, .7, 0]], .15, 1); p(0, 0, 0, 1, 4);
      const h = [hit * .6, hit * .8, 0], d = [-.55, .32, .7], tip = [h[0], h[1], .01]; l([tip, [tip[0] + d[0], tip[1] + d[1], tip[2] + d[2]]], 1); const e = [tip[0] + d[0], tip[1] + d[1], tip[2] + d[2]];
      for (const s of [-1, 1]) { l([e, [e[0] - d[0] * .2 + s * .07, e[1] - d[1] * .2 + s * .07, e[2] - d[2] * .2]], .9); l([[e[0] - d[0] * .12, e[1] - d[1] * .12, e[2] - d[2] * .12], [e[0] - d[0] * .3 + s * .07, e[1] - d[1] * .3 + s * .07, e[2] - d[2] * .3]], .6); }
      l([[0, -.65, 0], [-.15, -.95, 0]], .5, 1); l([[0, -.65, 0], [.15, -.95, 0]], .5, 1); },
    groMagnet(p, l, t, o) { const Y = .35, ro = .34, ri = .17;
      const side = r => { const q = []; q.push([-r, -.12, 0]); for (let i = 0; i <= 24; i++) { const a = Math.PI - i / 24 * Math.PI; q.push([r * Math.cos(a), Y + r * Math.sin(a), 0]); } q.push([r, -.12, 0]); return q; };
      l(side(ro), 1); l(side(ri), 1); for (const x of [-1, 1]) { l([[x * ro, -.12, 0], [x * ri, -.12, 0]], 1); l([[x * ro, -.2, 0], [x * ri, -.2, 0]], .5, 1); l([[x * ro, -.12, 0], [x * ro, -.2, 0]], .5, 1); l([[x * ri, -.12, 0], [x * ri, -.2, 0]], .5, 1); }
      for (let i = 0; i < 110; i++) { const u = (rnd(i) + t * .012) % 1, side2 = i % 2 ? 1 : -1, sx = (rnd(i + 3) - .5) * 1.8, sy = -.85 - rnd(i + 5) * .1, tx = side2 * (ro + ri) / 2, ty = -.2, k = ease(u), x = mix(sx, tx, k) + .05 * Math.sin(u * 6 + i), y = mix(sy, ty, k), near = u > .72; p(x, y, (rnd(i + 8) - .5) * .5 * (1 - k), near ? 1 : 0, near ? 1.8 : 1.1); }
      for (let k = 0; k < 4; k++) for (const s of [-1, 1]) { const q = []; for (let i = 0; i <= 20; i++) { const u = i / 20; q.push([s * (.255 + (k - 1.5) * .0 + u * (.5 + k * .12) * (1 - u * .0)) * (1 - 0) * 1, -.2 - Math.sin(u * 3.14) * (.3 + k * .1) * 0 - u * .0, 0]); } }
      floor(p, -.9, -1, 1, -.4, .4, .25, 3, .6); },
    groLinks(p, l, t, o) { const n = O(o, 'n', 3), lit = O(o, 'lit', 1), sz = n > 2 ? .8 : 1.08, H = .34 * sz, R = .24 * sz, r = .072 * sz, sp = (H + R - r) * 2 - .02; // round steel links, each turned a quarter from the next
      const N = 44, path = i => { const a = i / N * TAU, c = Math.cos(a), s = Math.sin(a); return [(Math.abs(c) < 1e-6 ? 0 : Math.sign(c)) * H * Math.min(1, Math.abs(c) * 2.2) + R * c, R * s, c, s]; };
      for (let k = 0; k < n; k++) { const on = k === lit, cx = (k - (n - 1) / 2) * sp * .93, g = (k % 2 ? -.62 : .85) + .06 * Math.sin(t * .13 + k), cg = Math.cos(g), sg = Math.sin(g), tl = .2, P = (x, y, z) => { const Y = y * cg - z * sg, Z = y * sg + z * cg, X = x + cx; return [X * Math.cos(tl) - Y * Math.sin(tl), X * Math.sin(tl) + Y * Math.cos(tl), Z]; };
        const tube = (i, b) => { const [x, y, c, s] = path(i), e = r * Math.cos(b); return P(x + c * e, y + s * e, r * Math.sin(b)); }; for (let j = 0; j < 6; j++) { const q = []; for (let i = 0; i <= N; i++) q.push(tube(i, j / 6 * TAU)); l(q, (j === 0 || j === 3 ? 1 : .42) * (on ? 1 : .9), !on); }
        for (let i = 0; i < N; i++) for (let j = 0; j < 6; j++) p(...tube(i + .5, (j + .5) / 6 * TAU), on ? 1 : 0, on ? 1.4 : 1.1); }
      floor(p, -.76, -1.1, 1.1, -.5, .5, .2, 3, .9); },
    groTable(p, l, t, o) { const n = O(o, 'n', 10), lit = O(o, 'lit', 1), gap = O(o, 'gap', -1);
      l(circ(0, 0, 0, .36, 56), .9); l(circ(0, -.05, 0, .36, 56), .3, 1); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; p(.18 * Math.cos(a), 0, .18 * Math.sin(a), 3, 1); } p(0, .02, 0, 1, 5); l(circ(0, 0, 0, .08, 20), 1);
      for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .01, r = .62, x = r * Math.cos(a), z = r * Math.sin(a), on = lit > 0 && i % Math.max(1, Math.round(n / lit)) === 0; if (i === gap) { l(circ(x, -.1, z, .1, 20), .3, 1); continue; } l(circ(x, -.1, z, .1, 20), on ? 1 : .6, !on); l([[x, -.1, z], [x * 1.25, .12, z * 1.25]], on ? .8 : .35, !on); p(x, -.1, z, on ? 1 : 2, on ? 3.4 : 2.2); }
      floor(p, -.3, -1, 1, -1, 1, .25, 3, .6); },
    groCrowd(p, l, t, o) { const n = O(o, 'n', 100), lit = O(o, 'lit', 12), side = Math.ceil(Math.sqrt(n)), order = []; for (let i = 0; i < n; i++) order.push(i);
      const cx = (side - 1) / 2; order.sort((a, b) => Math.hypot(a % side - cx, Math.floor(a / side) - cx) + rnd(a) * .8 - (Math.hypot(b % side - cx, Math.floor(b / side) - cx) + rnd(b) * .8)); const rank = {}; order.forEach((v, i) => rank[v] = i);
      for (let i = 0; i < n; i++) { const x = (i % side - cx) / side * 1.8, z = (Math.floor(i / side) - cx) / side * 1.4, on = rank[i] < lit, h = on ? .2 + .03 * Math.sin(t * .3 + i) : .1; l([[x, -.55, z], [x, -.55 + h, z]], on ? .9 : .3, !on); p(x, -.55 + h + .03, z, on ? 1 : 0, on ? 3.2 : 2.2); }
      floor(p, -.56, -1, 1, -.8, .8, .2, 3, .5); },
    groCalendar(p, l, t, o) { const mark = O(o, 'mark', [3, 11, 19]), cols = 7, rows = 5; slab(l, .62, .52, .02, .3, 1, .1, .02, .04);
      slab(l, .62, .52, .02, .95, 1, -.05, 0, .04); l([[-.67, .3, .02], [.57, .3, .02]], .6, 1); row(p, -.6, .5, .42, .02, 1, 1.3, .1);
      for (const x of [-.4, .0, .3]) { l(circ(x, .52, .02, .035, 12, 'z'), 1); l([[x, .5, .02], [x, .56, .02]], .8, 1); }
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c, on = mark.includes(i), x = -.55 + c * .16, y = .2 - r * .12; if (on) { l(circ(x, y, .03, .05, 16, 'z'), 1); p(x, y, .03, 1, 3.6); } else p(x, y, .02, 0, 1.2); }
      const q = mark.map(i => [-.55 + (i % cols) * .16, .2 - Math.floor(i / cols) * .12, .12]); l(q, .45); },
    groTicket(p, l, t, o) { const n = O(o, 'n', 2), lit = O(o, 'lit', 0);
      for (let k = n - 1; k >= 0; k--) { const a = k * -.18 + .03 * Math.sin(t * .15), c = Math.cos(a), s = Math.sin(a), z = -k * .1, on = k === lit, T = (x, y) => [x * c - y * s, x * s + y * c + k * .06 - .02, z];
        const sh = [[-.6, .28], [.6, .28], [.6, .08], [.54, .0], [.6, -.08], [.6, -.28], [-.6, -.28], [-.6, -.08], [-.54, .0], [-.6, .08], [-.6, .28]].map(([x, y]) => T(x, y)); l(sh, on ? 1 : .6, !on);
        for (let y = -.26; y < .27; y += .06) { const q = T(.2, y); p(...q, 3, 1.1); } for (let r = 0; r < 4; r++) { const x0 = -.5, x1 = -.12 - (r % 2) * .12; for (let x = x0; x <= x1; x += .055) p(...T(x, .16 - r * .09), on && r === 0 ? 1 : 0, on && r === 0 ? 2 : 1.2); }
        l(circ(0, 0, 0, .09, 20, 'z').map(([x, y]) => T(.4 + x, y - .02 + .0)), on ? 1 : .5, !on); p(...T(.4, -.02), on ? 1 : 2, 3); }
      floor(p, -.65, -1, 1, -.4, .5, .2, 3, .6); },
    groPhoneVideo(p, l, t, o) { l(circ(0, .02, -.1, .56, 70, 'z'), .6, 1); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; p(.56 * Math.cos(a), .02 + .56 * Math.sin(a), -.1, i % 5 === 0 ? 1 : 2, 1.6); } l(circ(0, .02, -.1, .48, 70, 'z'), .25, 1);
      slab(l, .2, .38, .03, 1, 0, 0, .02, .05); grid(p, -.14, .14, -.24, .3, .04, .07, 3, .9);
      l([[-.06, .1, .045], [-.06, -.02, .045], [.06, .04, .045], [-.06, .1, .045]], 1); dots(p, [[-.06, .1, .045], [-.06, -.02, .045], [.06, .04, .045], [-.06, .1, .045]], .035, 1, 1.6);
      const on = Math.sin(t * .8) > -.3; p(.12, .32, .045, on ? 1 : 3, 4); row(p, -.14, .14, -.2, .045, 3, 1.1, .04); const u = .5 + .5 * Math.sin(t * .1); row(p, -.14, -.14 + .28 * u, -.2, .05, 1, 1.9, .04);
      l([[0, -.4, 0], [0, -.66, -.05]], .6, 1); l(circ(0, -.7, -.05, .16, 30), .5, 1); },
    groBank(p, l, t, o) { const n = O(o, 'n', 5), W = .75, y0 = -.3, y1 = .25;
      l([[-W - .05, y1 + .04, 0], [W + .05, y1 + .04, 0], [0, .62, 0], [-W - .05, y1 + .04, 0]], 1); l([[-W - .05, y1 + .04, .22], [W + .05, y1 + .04, .22], [0, .62, .22], [-W - .05, y1 + .04, .22]], .4, 1); l([[0, .62, 0], [0, .62, .22]], .4, 1);
      dots(p, [[-W, y1 + .08, 0], [0, .56, 0], [W, y1 + .08, 0]], .06, 1, 1.4); p(0, .42, 0, 1, 4);
      l(rr(W + .05, .035, .01, 0, 0, y1, 3), .8, 1);
      for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (2 * W - .2) / (n - 1); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; l([[x + .06 * Math.cos(a), y0, .06 * Math.sin(a)], [x + .06 * Math.cos(a), y1, .06 * Math.sin(a)]], k < 4 ? .5 : .2, 1); } l(circ(x, y1, 0, .06, 16), .6, 1); l(circ(x, y0, 0, .06, 16), .6, 1); }
      for (let k = 0; k < 3; k++) l(rr(W + .1 + k * .08, .03, .01, 0, 0, y0 - .04 - k * .07), .7 - k * .15, 1);
      for (let i = 0; i < 40; i++) p(-W + i * (2 * W / 39), y0 - .3, 0, 3, 1); },
    groVault(p, l, t, o) { l(rr(.82, .76, .06, -.1, 0, 0, 5), .5, 1); l(circ(0, 0, 0, .6, 70, 'z'), 1); l(circ(0, 0, 0, .52, 70, 'z'), .4, 1); l(circ(0, 0, .0, .24, 50, 'z'), .6, 1);
      for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; p(.56 * Math.cos(a), .56 * Math.sin(a), .0, 3, 1.4); } for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p(.38 * Math.cos(a), .38 * Math.sin(a), 0, 0, 1.3); }
      const w = t * .03; for (let k = 0; k < 4; k++) { const a = w + k * TAU / 4, e = [.34 * Math.cos(a), .34 * Math.sin(a), .12]; l([[0, 0, .1], e], 1); p(...e, 1, 3.6); } p(0, 0, .12, 1, 5); l(circ(0, 0, .1, .34, 40, 'z'), .5);
      for (const y of [-.4, .4]) l(rr(.04, .08, .01, .0, -.64, y, 2), .7, 1); for (const x of [-.6, .6]) l([[x, -.6, -.1], [x, .6, -.1]], .3, 1); floor(p, -.8, -1, 1, -.4, .5, .2, 3, .6); },
    groPeg(p, l, t, o) { const rows = O(o, 'rows', 4);
      l([[-1, .08, 0], [.6, .08, 0]], .5, 1); l([[-1, -.08, 0], [.6, -.08, 0]], .5, 1); l([[-1, 0, 0], [.55, 0, 0]], 1);
      for (let x = -1; x <= .6; x += .04) p(x, .012 * Math.sin(x * 40 + 1) + .01 * Math.sin(x * 17 + t * .2), 0, 1, 1.3);
      const X = .75; l(circ(X, 0, 0, .27, 50, 'z'), 1); l(circ(X, 0, 0, .2, 44, 'z'), .5); l(circ(X, 0, -.06, .27, 50, 'z'), .3, 1); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + t * .03; p(X + .235 * Math.cos(a), .235 * Math.sin(a), 0, 3, 1.2); } l([[X - .08, 0, 0], [X + .08, 0, 0]], .9); l([[X, -.08, 0], [X, .08, 0]], .9);
      for (let r = 0; r < rows; r++) for (let c = 0; c < 18; c++) { const x = -.95 + c * .09, y = -.3 - r * .075; wire(l, x, y, 0, .035, .025, .06, 0, 1); p(x, y, 0, 0, 1.3); p(x, y, .08, 3, 1); }
      l([[-1, -.2, .08], [.6, -.2, .08]], .3, 1); for (let i = 0; i < 18; i++) p(-.95 + i * .09, -.2, .08, 1, 1.2); },
    groTokenize(p, l, t, o) { const lit = O(o, 'lit', 3);
      wire(l, -.62, -.28, 0, .26, .17, .22, .9, 1); l([[-.88, -.11, .22], [-.62, .2, .0], [-.36, -.11, .22]], .9, 1); l([[-.88, -.11, -.22], [-.62, .2, .0], [-.36, -.11, -.22]], .5, 1); l([[-.62, .2, 0], [-.62, .2, 0]], 1);
      l(rr(.05, .08, .01, .22, -.7, -.3, 2), .8, 1); grid(p, -.85, -.4, -.35, -.2, .22, .075, 0, 1.1); p(-.62, .26, 0, 1, 3.4);
      for (let i = 0; i < 12; i++) { const c = i % 4, r = Math.floor(i / 4), x = .12 + c * .22, y = .25 - r * .27, on = i < lit; l(rr(.085, .1, .015, 0, x, y, 3), on ? 1 : .5, !on); grid(p, x - .05, x + .05, y - .06, y + .06, 0, .05, on ? 1 : 0, 1); }
      for (let i = 0; i < 5; i++) { const u = (t * .02 + i / 5) % 1, q = arc([-.3, -.15, 0], [.1, .0, 0], .2); p(...at(q, u), 1, 2.6); } l(arc([-.3, -.15, 0], [.1, 0, 0], .2), .35); floor(p, -.52, -1.1, 1.1, -.4, .5, .22, 3, .6); },
    groBridge(p, l, t, o) { const n = O(o, 'n', 1);
      for (const s of [-1, 1]) { wire(l, s * .82, -.15, 0, .16, .3, .16, .7, 1); grid(p, s * .82 - .1, s * .82 + .1, -.35, .05, .17, .08, 0, 1); }
      l([[-.7, 0, 0], [.7, 0, 0]], 1); l([[-.7, 0, .0], [.7, 0, 0]], 0); const top = arc([-.7, 0, 0], [.7, 0, 0], .56, 40); l(top, .9); for (let i = 1; i < 14; i++) { const q = top[Math.round(i / 14 * 40)]; l([q, [q[0], 0, 0]], .3, 1); }
      for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) { const u = (t * .03 + j / 3 + k * .2) % 1; p(-.7 + 1.4 * u, .05, 0, 1, 3.8); }
      for (let x = -1; x <= 1; x += .1) for (let z = -.3; z <= .3; z += .15) p(x, -.45 + .02 * Math.sin(x * 9 + t * .3 + z * 5), z, 3, .8); },
    groClock(p, l, t, o) { const lit = O(o, 'lit', 1);
      l(circ(0, 0, 0, .62, 80, 'z'), 1); l(circ(0, 0, -.05, .62, 80, 'z'), .3, 1); l(circ(0, 0, 0, .54, 80, 'z'), .3, 1);
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, on = i === lit, r = on ? .46 : .5; p(r * Math.sin(a), r * Math.cos(a), 0, on ? 1 : 2, on ? 4.4 : 2.2); }
      for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; if (i % 5) p(.57 * Math.sin(a), .57 * Math.cos(a), 0, 3, .8); }
      const m = t * .02, h = m / 12 + 1.9; l([[0, 0, .02], [.36 * Math.sin(m * TAU), .36 * Math.cos(m * TAU), .02]], 1); l([[0, 0, .02], [.22 * Math.sin(h * TAU * .5), .22 * Math.cos(h * TAU * .5), .02]], .9, 1); p(0, 0, .03, 1, 4);
      for (const s of [-1, 1]) { l(circ(s * .38, .66, 0, .12, 20, 'z'), .7, 1); l([[s * .32, .6, 0], [s * .44, .72, 0]], .5, 1); } l([[0, .62, 0], [0, .72, 0]], .5, 1); l([[-.3, -.6, 0], [-.42, -.82, 0]], .5, 1); l([[.3, -.6, 0], [.42, -.82, 0]], .5, 1); },
    groHourglass(p, l, t, o) { const k = O(o, 'k', .45), Hh = .7, R = .38, neck = .04, Y = y => y < 0 ? 1 : 0;
      const prof = y => { const u = Math.abs(y) / Hh; return mix(neck, R, ease(u) * .6 + u * .4 > 1 ? 1 : Math.pow(u, 1.2)); };
      for (let i = 0; i <= 8; i++) { const y = -Hh + i / 8 * 2 * Hh; if (i % 1 === 0) l(circ(0, y, 0, prof(y), 36), Math.abs(y) < .01 ? .5 : .28, 1); }
      for (let k2 = 0; k2 < 8; k2++) { const a = k2 / 8 * TAU, q = []; for (let i = 0; i <= 24; i++) { const y = -Hh + i / 24 * 2 * Hh; q.push([prof(y) * Math.cos(a), y, prof(y) * Math.sin(a)]); } l(q, .3, 1); }
      for (const y of [-Hh - .04, Hh + .04]) { l(circ(0, y, 0, R + .1, 50), .9, 1); l(circ(0, y - Math.sign(y) * .03, 0, R + .1, 50), .4, 1); }
      for (let i = 0; i < 180; i++) { const top = rnd(i) < k, a = i * 2.4, rr2 = Math.sqrt(rnd(i + 7)); if (top) { const y = .06 + rnd(i + 3) * (.5 * k + .1), r = prof(y) * .8 * rr2; p(r * Math.cos(a), y, r * Math.sin(a), 0, 1.2); } else { const f = rnd(i + 3), y = -Hh + .03 + f * f * .5 * (1 - k + .2), r = Math.min(prof(y), .38 * (1 - f * .8)) * rr2; p(r * Math.cos(a), y, r * Math.sin(a), i % 7 === 0 ? 1 : 0, 1.2); } }
      for (let i = 0; i < 14; i++) { const y = .1 - ((i / 14 + t * .05) % 1) * .75; p(0, y, 0, 1, 1.8); } },
    groFlow(p, l, t, o) { const sh = O(o, 'shares', [.5, .22, .16, .12]), lit = O(o, 'lit', 0), n = sh.length, X0 = -.95, X1 = .55, src = [X0, 0, 0];
      p(...src, 2, 6); l(circ(X0, 0, 0, .14, 24, 'x'), .8, 1);
      sh.forEach((s, i) => { const y = (i - (n - 1) / 2) * -.38, on = i === lit, q = []; for (let k = 0; k <= 30; k++) { const u = k / 30, e = ease(u); q.push([mix(X0, X1, u), y * e, 0]); } l(q, on ? 1 : .35, !on);
        const cnt = Math.round(s * 18) + 1; for (let k = 0; k < cnt; k++) { const u = (t * .02 + k / cnt) % 1, a = at(q, u); p(a[0], a[1], (rnd(k + i * 9) - .5) * .06, on ? 1 : 0, on ? 2.2 : 1.4); }
        const h = .1 + s * .9; wire(l, X1 + .2, y - .0 + (h - .2) * 0, 0, .12, h * .4, .12, on ? .95 : .4, !on); for (let k = 0; k < 6; k++) p(X1 + .2 + (k % 2 - .5) * .1, y - h * .4 + k * h * .13, 0, on ? 1 : 0, 1.2); }); },
    groBrowser(p, l, t, o) { const lit = O(o, 'lit', 2), ai = O(o, 'ai', 1);
      l(rr(.82, .6, .05, 0, 0, 0, 5), 1); l(rr(.82, .6, .05, -.1, 0, 0, 5), .3, 1); l([[-.82, .46, 0], [.82, .46, 0]], .6, 1); for (let i = 0; i < 3; i++) p(-.7 + i * .09, .53, 0, 3, 2.2);
      l(rr(.5, .045, .02, 0, .12, .53, 3), .6, 1);
      if (ai) { l(rr(.72, .16, .03, 0, 0, .27, 4), .5, 1); for (let k = 0; k < 2; k++) row(p, -.66, .5 - k * .22, .3 - k * .08, 0, 0, 1.2, .04); }
      for (let k = 0; k < 3; k++) { const y = (ai ? .0 : .22) - k * .25 + (ai ? 0 : .0), on = k === lit; l(rr(.72, .09, .02, 0, 0, y, 3), on ? 1 : .4, !on); row(p, -.62, .0 - (k % 2) * .15, y + .02, 0, on ? 1 : 0, on ? 2 : 1.1, .045); row(p, -.62, .3, y - .03, 0, 3, 1, .045); p(.62, y, 0, on ? 1 : 2, on ? 3.4 : 2); }
      if (ai) { const y = 0 - lit * .25, q = arc([.5, .25, .02], [.62, y, .02], .12, 20); l(q, .9); p(...at(q, (t * .05) % 1), 1, 3.2); } else { const Y = .3 - ((t * .02) % 1) * .8; l([[-.8, Y, .02], [.8, Y, .02]], .4); }
      floor(p, -.72, -1, 1, -.4, .4, .25, 3, .6); },
    groBulb(p, l, t, o) { const lit = O(o, 'lit', 8);
      l(circ(0, .22, 0, .38, 60, 'z'), 1); l(circ(0, .22, -.1, .38, 60, 'z'), .3, 1); for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; p(.34 * Math.cos(a), .22 + .34 * Math.sin(a), 0, 3, 1); }
      l([[-.16, -.12, 0], [-.18, -.22, 0], [.18, -.22, 0], [.16, -.12, 0]], .9, 1);
      for (let k = 0; k < 4; k++) { const y = -.26 - k * .07; l(rr(.17 - k * .015, .03, .01, 0, 0, y, 2), .8 - k * .1, 1); } p(0, -.6, 0, 1, 3);
      const f = [[-.08, -.1, 0], [-.08, .1, 0], [-.04, .2, 0], [0, .1, 0], [.04, .2, 0], [.08, .1, 0], [.08, -.1, 0]]; l(f, 1); dots(p, f, .03, 1, 1.5);
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t * .01, on = i < lit; const r0 = .5, r1 = .62 + (i % 2) * .1; l([[r0 * Math.cos(a), .22 + r0 * Math.sin(a), 0], [r1 * Math.cos(a), .22 + r1 * Math.sin(a), 0]], on ? .85 : .2, !on); } },
    groToolbox(p, l, t, o) { const n = O(o, 'n', 4), lit = O(o, 'lit', 1);
      wire(l, 0, -.3, 0, .6, .16, .26, .95, 0); l([[-.6, -.14, .26], [.6, -.14, .26]], .6, 1); for (const x of [-.18, .18]) l([[x, -.14, .26], [x, -.14, -.26]], .3, 1);
      const h = []; for (let i = 0; i <= 20; i++) { const a = Math.PI * i / 20; h.push([-.3 * Math.cos(a) * -1, -.14 + .3 * Math.sin(a), 0]); } l(h, .8, 1);
      l(rr(.08, .035, .01, .27, 0, -.28, 2), 1);
      for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * .26, on = i === lit, up = .14 + .08 * (i % 3) + .015 * Math.sin(t * .2 + i); l([[x, -.14, 0], [x, -.14 + up + .2, 0]], on ? 1 : .5, !on); p(x, -.14 + up + .2, 0, on ? 1 : 2, on ? 4.4 : 2.6); l(circ(x, -.14 + up + .2, 0, .06, 14, 'z'), on ? .9 : .4, !on); }
      floor(p, -.5, -1, 1, -.5, .5, .22, 3, .6); },
    groLayers(p, l, t, o) { const n = O(o, 'n', 4), lit = O(o, 'lit', 1);
      for (let i = 0; i < n; i++) { const y = -.5 + i * (1 / (n - 1)) * (.9 + .06 * Math.sin(t * .1)) , on = i === lit, w = .7; l([[-w, y, -.5], [w, y, -.5], [w, y, .5], [-w, y, .5], [-w, y, -.5]], on ? 1 : .5, !on); for (let a = -w + .1; a < w; a += .14) for (let b = -.4; b <= .41; b += .14) p(a, y, b, on ? 1 : 0, on ? 1.6 : 1.1); }
      const u = (t * .03) % 1; p(0, mix(-.5, .5, u), 0, 1, 3.4); l([[0, -.5, 0], [0, .5, 0]], .2, 1); },
    groVenn(p, l, t, o) { const n = O(o, 'n', 2), r = .5, C = n === 2 ? [[-.3, 0], [.3, 0]] : [[-.3, -.16], [.3, -.16], [0, .32]];
      C.forEach(([x, y], i) => { l(circ(x, y, i * .02, r, 60, 'z'), i === 0 ? .9 : .55, i !== 0); });
      for (let x = -.9; x <= .9; x += .06) for (let y = -.8; y <= .8; y += .06) { let c = 0; C.forEach(([a, b]) => { if (Math.hypot(x - a, y - b) < r) c++; }); if (!c) continue; const all = c === n; p(x + .01 * Math.sin(t * .2 + y * 5), y, 0, all ? 1 : 3, all ? 1.7 : .9); } },
    groFlask(p, l, t, o) { const k = O(o, 'k', .5), lit = O(o, 'lit', 6);
      const prof = y => y > .15 ? .1 : mix(.55, .1, Math.max(0, (y + .55) / .7)); const ys = [-.55, -.35, -.15, .05, .15, .55];
      ys.forEach((y, i) => l(circ(0, y, 0, prof(y), 40), i === 5 ? 1 : .35, i !== 5)); l(circ(0, .6, 0, .14, 30), .8, 1);
      for (let a2 = 0; a2 < 8; a2++) { const a = a2 / 8 * TAU, q = [-.55, .15, .55].map(y => [prof(y) * Math.cos(a), y, prof(y) * Math.sin(a)]); l(q, .22, 1); }
      const Lv = -.55 + k * .6; l(circ(0, Lv, 0, prof(Lv) * .95, 40), .9);
      for (let i = 0; i < 160; i++) { const y = -.53 + rnd(i) * (Lv + .53), r = prof(y) * .9 * Math.sqrt(rnd(i + 4)), a = i * 2.4; p(r * Math.cos(a), y, r * Math.sin(a), 0, 1); }
      for (let i = 0; i < lit; i++) { const u = (rnd(i + 20) + t * .03) % 1, y = -.45 + u * (Lv + .45 + .5); p(.12 * Math.sin(u * 9 + i), y, .1 * Math.cos(u * 7 + i), 1, 2.3 - u); }
      floor(p, -.6, -.9, .9, -.4, .4, .25, 3, .6); },
    groLoop(p, l, t, o) { const n = O(o, 'n', 5), lit = O(o, 'lit', 0), R = .68, B = .5;
      l(circ(0, 0, 0, R + .09, 80), .5, 1); l(circ(0, 0, 0, R - .09, 80), .5, 1); l(circ(0, .0, 0, R, 80), .9);
      for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; p((R + .12) * Math.cos(a), 0, (R + .12) * Math.sin(a), 3, .9); }
      for (let i = 0; i < n; i++) { const a = i / n * TAU + t * .03, x = R * Math.cos(a), z = R * Math.sin(a), on = i === lit; wire(l, x, .1, z, .09, .09, .09, on ? 1 : .6, !on); grid(p, x - .06, x + .06, .04, .16, z + .1, .06, on ? 1 : 0, 1.1); }
      for (let k = 0; k < 3; k++) { const a = t * .03 + k * TAU / 3 + .4; l([[ (R+.16)*Math.cos(a), 0, (R+.16)*Math.sin(a)], [(R+.16)*Math.cos(a+.18), 0, (R+.16)*Math.sin(a+.18)]], .8); }
      p(0, 0, 0, 1, 5); l(circ(0, 0, 0, .1, 20), .8); },
    groTerminal(p, l, t, o) { const u = .5 + .5 * Math.sin(t * .16), W = .34, T = (x, y, z = 0) => { const a = -.32; return [x, y * Math.cos(a) - z * Math.sin(a) - .12, y * Math.sin(a) + z * Math.cos(a)]; }; // reader leaning back on its foot, a card going into the top slot
      const face = (q, al, w) => l(q.map(v => T(v[0], v[1], v[2])), al, w); face(rr(W, .52, .08, .09), 1, 1); face(rr(W, .52, .08, -.09), .4, 1); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) l([T(x * (W - .02), y * .5, .09), T(x * (W - .02), y * .5, -.09)], .5, 1);
      face(rr(.26, .13, .03, .1, 0, .28), 1); for (let x = -.2; x <= .21; x += .05) for (let y = .2; y <= .37; y += .055) p(...T(x, y, .1), x < -.2 + .42 * u ? 1 : 3, x < -.2 + .42 * u ? 1.7 : 1);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const on = r === 3 && c === 2, x = -.18 + c * .18, y = .04 - r * .135; face(rr(.065, .045, .02, .1, x, y, 2), on ? 1 : .75, !on); p(...T(x, y, .1), on ? 1 : 2, on ? 3.3 : 1.4); }
      face([[-.27, .52, .03], [.27, .52, .03], [.27, .52, -.03], [-.27, .52, -.03], [-.27, .52, .03]], 1); const cy = .72 - .1 * u, lo = .52, cw = .23; // the part of the card inside the reader is not drawn
      face([[-cw, lo, 0], [-cw, cy + .24, 0], [-cw + .04, cy + .28, 0], [cw - .04, cy + .28, 0], [cw, cy + .24, 0], [cw, lo, 0]], 1); for (let y = lo + .04; y < cy + .25; y += .05) for (let x = -.18; x <= .19; x += .045) if (x > .0 || y < cy + .05 || y > cy + .2) p(...T(x, y, 0), 1, 1.2); face(rr(.055, .045, .015, 0, -.12, cy + .13, 2), 1, 1);
      for (const s of [-1, 1]) l([T(s * .2, -.3, -.09), [s * .2, -.62, -.42], [s * .2, -.62, .16]], .5, 1); l([[-.2, -.62, -.42], [.2, -.62, -.42]], .5, 1);
      floor(p, -.63, -1, 1, -.6, .6, .2, 3, .9); },
    groCard(p, l, t, o) { const n = O(o, 'n', 2);
      for (let k = n - 1; k >= 0; k--) { const on = k === 0, z = -k * .1, a = k * .16 + .03 * Math.sin(t * .15), c = Math.cos(a), s = Math.sin(a), T = (x, y) => [x * c - y * s, x * s + y * c - k * .05, z];
        l(rr(.6, .38, .05, 0, 0, 0, 5).map(([x, y]) => T(x, y)), on ? 1 : .5, !on);
        if (on) { l(rr(.1, .075, .015, 0, 0, 0, 2).map(([x, y]) => T(x - .4, y + .06)), 1); grid(p, -.45, -.35, .0, .12, 0, .04, 1, 1.2); for (let m = 0; m < 3; m++) row(p, -.5 + m * .0, -.5 + .24 + m * .06, -.18, 0, 0, 1.2, .05);
          for (let i = 1; i <= 3; i++) { const q = []; for (let j = -5; j <= 5; j++) { const b = j / 5 * .7; q.push(T(.42 + i * .045 * Math.cos(b), .1 + i * .06 * Math.sin(b))); } l(q, .9 - i * .2); } } else { row(p, -.5, .3, -.18, z, 3, 1.1, .05); } }
      floor(p, -.55, -1, 1, -.4, .5, .22, 3, .6); },
    groBars(p, l, t, o) { const v = O(o, 'v', [.5, .8, .4, .65, .9]), lit = O(o, 'lit', 1), n = v.length, sp = 1.5 / n;
      l([[-.85, -.55, .0], [.85, -.55, 0]], .6, 1); l([[-.85, -.55, 0], [-.85, .5, 0]], .6, 1); for (let k = 1; k < 4; k++) l([[-.85, -.55 + k * .26, 0], [.85, -.55 + k * .26, 0]], .12, 1);
      v.forEach((h, i) => { const x = -.7 + (i + .5) * sp, hh = h * .95, on = i === lit; wire(l, x, -.55 + hh / 2, 0, sp * .32, hh / 2, .12, on ? 1 : .5, !on); for (let k = 0; k <= Math.round(hh / .07); k++) for (const dx of [-1, 1]) p(x + dx * sp * .16, -.55 + k * .07, 0, on ? 1 : 0, 1.1); if (on) p(x, -.55 + hh + .06, 0, 1, 4); });
      floor(p, -.56, -.9, .9, -.3, .5, .22, 3, .5); },
    groPodium(p, l, t, o) { const lit = O(o, 'lit', 1), H = [.28, .5, .18], X = [-.46, 0, .46];
      X.forEach((x, i) => { const on = i === lit; wire(l, x, -.6 + H[i] / 2, 0, .2, H[i] / 2, .2, on ? 1 : .55, !on); grid(p, x - .14, x + .14, -.58, -.6 + H[i] - .04, .21, .07, on ? 1 : 0, 1.1); });
      for (const s of [-1, 1]) l([[0, .85, 0], [s * .3, -.1, 0]], .25, 1); p(0, .85, 0, 2, 4.6); l(circ(0, -.1 + .0, 0, .001, 4), 0);
      for (let k = 0; k < 6; k++) { const u = (t * .02 + k / 6) % 1; p((rnd(k) - .5) * .3, -.1 + .95 * (1 - u), (rnd(k + 5) - .5) * .2, 1, 1.4); } const sx = 0; l([[sx - .3, -.1, 0], [sx + .3, -.1, 0]], .5, 1);
      for (let i = 0; i < 20; i++) p(.75 * Math.cos(i / 20 * TAU), -.6, .75 * Math.sin(i / 20 * TAU) * .5, 3, 1); },
    groEye(p, l, t, o) { const lit = O(o, 'lit', 3);
      const top = [], bot = []; for (let i = 0; i <= 40; i++) { const x = -.7 + i / 40 * 1.4, h = .34 * Math.pow(1 - Math.pow(x / .7, 2), 1); top.push([x, h, 0]); bot.push([x, -h * .85, 0]); } l(top, 1); l(bot, 1); dots(p, top, .06, 0, 1.3); dots(p, bot, .06, 0, 1.3);
      l(circ(0, 0, 0, .25, 40, 'z'), 1); l(circ(0, 0, 0, .15, 30, 'z'), .6, 1); p(0, 0, 0, 1, 6); for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; p(.2 * Math.cos(a), .2 * Math.sin(a), 0, 3, 1.1); }
      for (let i = 0; i < 8; i++) { const a = (i / 7 - .5) * 1.3; l([[(i - 3.5) * .1, .5 + .2 * Math.cos(a) * 0 , 0], [(i - 3.5) * .1 * .9, .38 - (.34 * Math.pow(1 - Math.pow((i - 3.5) * .1 / .7, 2), 1)) * 0 + .0, 0]], 0); }
      for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) { const x = -1.15 - r * .0 + c * .1 - .1, y = -.6 + (r - 1.5) * .0 - r * .08, u = (t * .02 + c * .05) % 1; p(-1.0 + u * .0 + c * .06, y + .6 - r * .0 - .6 + (r - 1.5) * .14 * (1 - c / 8 * .5), 0, c < 7 ? 3 : 0, c < 7 ? 1 : 1.5); }
      const cnt = 4; for (let k = 0; k < cnt; k++) { const y = (k - 1.5) * .14; l([[-1.0, y, 0], [-.7, y * .6, 0]], k === lit % cnt ? 1 : .15, k !== lit % cnt); } },
  };
  const C = { groFunnel: [-.3, .3, .9], groCart: [-.42, .2, 1.02, .02, .04], groStore: [-.4, .25, .9, 0, .05], groParcel: [-.3, .32, .88, 0, .02], groTag: [-.22, .1, 1.04, 0, .0], groNews: [-.35, .2, 1.0], groEnvelope: [-.3, .22, 1.02], groTV: [-.3, .2, .88, 0, -.06], groScales: [-.25, .16, .92, 0, -.02], groHoldout: [-.15, .2, .8, 0, -.05], groTarget: [-.4, .2, .95], groMagnet: [-.2, .2, .95], groLinks: [-.2, .16, 1.0, 0, 0], groTable: [-.1, .85, .96], groCrowd: [-.25, .4, 1.05, 0, .16], groCalendar: [-.3, .15, 1.04], groTicket: [-.3, .15, 1.0], groPhoneVideo: [-.3, .1, 1.0], groBank: [-.3, .22, .92, 0, -.04], groVault: [-.4, .1, .96], groPeg: [-.35, .22, .92], groTokenize: [-.35, .3, .95], groBridge: [-.3, .26, .94], groClock: [-.3, .1, .92], groHourglass: [-.3, .15, 1.05], groFlow: [-.2, .4, 1.0], groBrowser: [-.3, .15, 1.0], groBulb: [-.3, .1, .95], groToolbox: [-.4, .3, .95], groLayers: [-.4, .4, .95], groVenn: [-.2, .12, 1.0], groFlask: [-.3, .15, .9], groLoop: [-.2, .55, .98], groTerminal: [-.42, .2, 1.0, 0, -.03], groCard: [-.3, .15, 1.05], groBars: [-.4, .26, .98], groPodium: [-.3, .25, .9], groEye: [-.2, .1, 1.0] };
  LowobCards.add(S, C);
})();
