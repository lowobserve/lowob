/* sales / go-to-market / partnerships / fundraising card scenes (prefix sal) */
(() => {
  const TAU = Math.PI * 2;
  const mix = (a, b, k) => a + (b - a) * k, ease = k => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k);
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const circ = (cx, cy, cz, r, n, ax) => { const q = []; for (let i = 0; i <= n; i++) { const a = i / n * TAU, c = r * Math.cos(a), s = r * Math.sin(a); q.push(ax === 'x' ? [cx, cy + c, cz + s] : ax === 'z' ? [cx + c, cy + s, cz] : [cx + c, cy, cz + s]); } return q; };
  const arc = (a, b, h, n = 24) => { const q = []; for (let i = 0; i <= n; i++) { const u = i / n; q.push([mix(a[0], b[0], u), mix(a[1], b[1], u) + h * 4 * u * (1 - u), mix(a[2], b[2], u)]); } return q; };
  const at = (q, u) => { const f = Math.max(0, Math.min(.9999, u)) * (q.length - 1), i = Math.floor(f), k = f - i; return [mix(q[i][0], q[i + 1][0], k), mix(q[i][1], q[i + 1][1], k), mix(q[i][2], q[i + 1][2], k)]; };
  const wire = (l, x, y, z, w, h, d, al, wh) => { const X = [x - w, x + w], Y = [y - h, y + h], Z = [z - d, z + d]; for (const b of Y) l([[X[0], b, Z[0]], [X[1], b, Z[0]], [X[1], b, Z[1]], [X[0], b, Z[1]], [X[0], b, Z[0]]], al, wh); for (const a of X) for (const c of Z) l([[a, Y[0], c], [a, Y[1], c]], al, wh); };
  const floor = (p, y, x0, x1, z0, z1, st, m = 3, r = .7) => { for (let x = x0; x <= x1 + 1e-6; x += st) for (let z = z0; z <= z1 + 1e-6; z += st) p(x, y, z, m, r); };
  const rr = (w, h, r, z, ox = 0, oy = 0, n = 6) => { const q = []; [[w - r, h - r, 0], [r - w, h - r, 1], [r - w, r - h, 2], [w - r, r - h, 3]].forEach(([x, y, k]) => { for (let i = 0; i <= n; i++) { const a = (k + i / n) * TAU / 4; q.push([ox + x + r * Math.cos(a), oy + y + r * Math.sin(a), z]); } }); q.push(q[0]); return q; };
  const row = (p, x0, x1, y, z, m, r = 1.3, st = .05) => { for (let x = x0; x <= x1 + 1e-6; x += st) p(x, y, z, m, r); };
  const slab = (l, w, h, d, al, wh, ox = 0, oy = 0, r = .07) => { l(rr(w, h, r, d, ox, oy), al, wh); l(rr(w, h, r, -d, ox, oy), al * .35, wh); };
  const O = (o, k, d) => (o && o[k] !== undefined) ? o[k] : d;
  const lineDots = (p, q, n, m, r) => { for (let i = 0; i <= n; i++) { const a = at(q, i / n); p(a[0], a[1], a[2], m, r); } };

  const S = {
    // GTM / pipeline: a funnel; many dots fall in, a few (lit) leave through the neck
    salFunnel(p, l, t, o) {
      const n = O(o, 'n', 120), lit = O(o, 'lit', 6), top = .62, neck = -.2, R = u => mix(.84, .12, u);
      for (let k = 0; k < 6; k++) { const u = k / 5; l(circ(0, mix(top, neck, u), 0, R(u), 50), k === 0 ? .8 : .35, k !== 0); }
      for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; l([[.84 * Math.cos(a), top, .84 * Math.sin(a)], [.12 * Math.cos(a), neck, .12 * Math.sin(a)], [.12 * Math.cos(a), -.52, .12 * Math.sin(a)]], .4, 1); }
      l(circ(0, -.52, 0, .12, 20), .6, 1);
      for (let i = 0; i < n; i++) { const u = ((rnd(i) + t * .01 * (.5 + rnd(i + 5))) % 1), y = mix(top - .04, neck, u), r = R(u) * .88 * Math.sqrt(rnd(i + 50)), a = rnd(i + 90) * TAU; p(r * Math.cos(a), y, r * Math.sin(a), 0, 1.15); }
      for (let i = 0; i < lit; i++) { const u = ((i / lit + t * .012) % 1), y = mix(.25, -.8, u); p(0, y, 0, 1, 3.3 - u * .6); }
      floor(p, -.8, -.5, .5, -.4, .4, .17, 3, .8);
    },
    // Partnerships: two jigsaw pieces about to lock together
    salPuzzle(p, l, t, o) {
      const g = .07 + .03 * Math.sin(t * .15), C = [.03, 0], N = 22, L = [[-.95, .45], [-.95, -.45], [-.1, -.45], [-.1, -.095]];
      for (let i = 0; i <= N; i++) { const a = mix(-2.4, 2.4, i / N); L.push([C[0] + .14 * Math.cos(a), C[1] + .14 * Math.sin(a)]); } L.push([-.1, .45], [-.95, .45], [-.95, .45]);
      const cx = .03 + g + .18, R = [[.98, .45], [.98, -.45], [cx - .107 - .0, -.45], [cx - .107, -.119]];
      for (let i = 0; i <= N; i++) { const a = mix(-2.3, -3.98, i / N); R.push([cx + .16 * Math.cos(a), .16 * Math.sin(a)]); } R.push([cx - .107, .45], [.98, .45]);
      [[L, 1, .9], [R, 0, .8]].forEach(([q, acc, al]) => { l(q.map(v => [v[0], v[1], .1]), al, !acc); l(q.map(v => [v[0], v[1], -.1]), al * .3, !acc); for (let i = 0; i < q.length; i += 3) l([[q[i][0], q[i][1], .1], [q[i][0], q[i][1], -.1]], .25, 1); });
      for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; p(C[0] + .06 * Math.cos(a), .06 * Math.sin(a), .1, 1, 1.3); }
      for (let k = 0; k < 6; k++) { row(p, -.8, -.3, .3 - k * .12, .1, 3, .9, .09); row(p, .5 + g, .9, .3 - k * .12, .1, 3, .9, .09); }
      p(C[0] + .06, 0, .12, 1, 4.4);
    },
    // Pricing: price tags (no figures) fanned on a pivot, the front one lit
    salTag(p, l, t, o) {
      const n = O(o, 'n', 3), pv = [-.62, 0];
      const tag = (ang, acc, al) => { const c = Math.cos(ang), s = Math.sin(ang), T = q => q.map(v => { const x = v[0] - pv[0], y = v[1] - pv[1]; return [pv[0] + x * c - y * s, pv[1] + x * s + y * c]; }); const body = T([[-.95, 0], [-.55, .38], [.85, .38], [.85, -.38], [-.55, -.38], [-.95, 0]]); l(body.map(v => [v[0], v[1], .05]), al, !acc); l(body.map(v => [v[0], v[1], -.05]), al * .3, !acc); body.slice(0, 5).forEach(v => l([[v[0], v[1], .05], [v[0], v[1], -.05]], .2, 1)); for (let k = 0; k < 3; k++) { const a = T([[-.3, .2 - k * .17], [.55 - k * .12, .2 - k * .17]]); for (let i = 0; i <= 12; i++) p(mix(a[0][0], a[1][0], i / 12), mix(a[0][1], a[1][1], i / 12), .06, acc ? 1 : 3, acc ? 1.35 : 1); } };
      for (let k = 0; k < n; k++) tag((k - (n - 1) / 2) * .2 * (n > 1 ? 1 : 0) + .1, k === n - 1, k === n - 1 ? 1 : .45);
      l(circ(pv[0], pv[1], .06, .07, 20, 'z'), 1); p(pv[0], pv[1], .08, 2, 3);
      const q = arc([pv[0], pv[1], .06], [-1.05, .62, .06], .2); l(q, .7, 1); p(...at(q, (t * .03) % 1), 1, 3);
    },
    // Commission / channel economics: one flow of value splits into shares for each partner
    salFork(p, l, t, o) {
      const sh = O(o, 'sh', [.55, .3, .15]), J = [-.15, 0, 0], n = sh.length; const ends = sh.map((s, k) => [.95, (k - (n - 1) / 2) * -.5 * (n > 2 ? 1 : 1.3), 0]);
      l([[-1.1, .09, 0], [J[0], .09, 0]], .6, 1); l([[-1.1, -.09, 0], [J[0], -.09, 0]], .6, 1);
      ends.forEach((e, k) => { const q = []; for (let i = 0; i <= 24; i++) { const u = ease(i / 24); q.push([mix(J[0], e[0], i / 24), mix(0, e[1], u), 0]); } l(q.map(v => [v[0], v[1] + .05 * (.4 + sh[k]), 0]), k ? .45 : 1, k > 0); l(q.map(v => [v[0], v[1] - .05 * (.4 + sh[k]), 0]), k ? .45 : 1, k > 0); const m = Math.round(sh[k] * 16); for (let i = 0; i < m; i++) { const a = at(q, (i / m + t * .018 * (.4 + sh[k])) % 1); p(a[0], a[1], 0, k ? 0 : 1, k ? 1.4 : 1.9); } p(...e, k ? 2 : 1, 3.2 + sh[k] * 4); });
      for (let i = 0; i < 14; i++) { const x = mix(-1.1, J[0], ((i / 14 + t * .02) % 1)); p(x, 0, 0, 2, 1.7); }
      p(...J, 2, 4.5); floor(p, -.75, -1.1, 1.1, -.3, .4, .22, 3, .7);
    },
    // Reversible vs locking decisions: a panel of toggles, some up (kept open), some down
    salSwitch(p, l, t, o) {
      const n = O(o, 'n', 5), up = O(o, 'up', 3), W = .22 * n + .1; l(rr(W, .62, .08, 0, 0, 0), .9, 1); l(rr(W, .62, .08, -.12, 0, 0), .3, 1);
      for (let k = 0; k < n; k++) { const x = (k - (n - 1) / 2) * .44, on = k < up, y = on ? .26 : -.26, w = on ? 1 : 0; l(rr(.07, .38, .06, .02, x, 0), .5, 1); l([[x, 0, .06], [x, y, .14]], on ? 1 : .5, !on); p(x, y, .15, on ? 1 : 2, on ? 5 : 3.4); for (let j = -3; j <= 3; j++) p(x, j * .1 + .0, .02, 3, .7); p(x, -.56, .03, on ? 1 : 3, 1.5); }
      row(p, -W + .06, W - .06, .52, .02, 3, .8, .08); floor(p, -.9, -1, 1, -.2, .3, .25, 3, .7);
    },
    // Customer journey / roadmap: a winding path on the ground with waypoints; some reached
    salRoad(p, l, t, o) {
      const n = O(o, 'n', 6), lit = O(o, 'lit', 3), P = u => [mix(-1.1, 1.1, u), -.5, .55 * Math.sin(u * 5.2 + .6) * (1 - .25 * u)], A = [], B = [], Cc = [];
      for (let i = 0; i <= 60; i++) { const u = i / 60, a = P(u), b = P(Math.min(1, u + .01)), dx = b[0] - a[0], dz = b[2] - a[2], d = Math.hypot(dx, dz) || 1, nx = -dz / d * .11, nz = dx / d * .11; A.push([a[0] + nx, a[1], a[2] + nz]); B.push([a[0] - nx, a[1], a[2] - nz]); Cc.push(a); }
      l(A, .6, 1); l(B, .6, 1); for (let i = 0; i < 40; i += 2) { const a = at(Cc, i / 40), b = at(Cc, (i + 1) / 40); l([a, b], .5, 1); }
      for (let k = 0; k < n; k++) { const u = k / (n - 1) * .96 + .02, a = P(u), on = k < lit; l([[a[0], a[1], a[2]], [a[0], a[1] + .32, a[2]]], on ? .9 : .4, !on); p(a[0], a[1] + .36, a[2], on ? 1 : 2, on ? 4.6 : 3); }
      const e = P(.015 + (lit - .5) / (n - 1) * .96 * .0 + .0); const tu = .03 + ((t * .01) % 1) * .96 * (lit - 1) / (n - 1); p(...at(Cc, tu), 1, 3.4);
      floor(p, -.52, -1.3, 1.3, -.95, .95, .26, 3, .6);
    },
    // Events / sponsorship: ticket stubs with a punched notch and a tear line
    salTicket(p, l, t, o) {
      const n = O(o, 'n', 3);
      const tk = (ox, oy, ang, acc, al) => { const c = Math.cos(ang), s = Math.sin(ang), T = (x, y, z) => [ox + x * c - y * s, oy + x * s + y * c, z]; const q = []; const W = .8, H = .38; q.push([-W, H], [-.05, H]); q.push([.05, H]); q.push([W, H], [W, .09]); for (let i = 0; i <= 10; i++) { const a = mix(Math.PI / 2, 3 * Math.PI / 2, i / 10); q.push([W + .09 * Math.cos(a), .0 + .09 * Math.sin(a)]); } q.push([W, -.09], [W, -H], [-W, -H], [-W, -.09]); for (let i = 0; i <= 10; i++) { const a = mix(-Math.PI / 2, Math.PI / 2, i / 10); q.push([-W + .09 * Math.cos(a), .09 * Math.sin(a)]); } q.push([-W, H]); l(q.map(v => T(v[0], v[1], .04)), al, !acc); l(q.map(v => T(v[0], v[1], -.04)), al * .3, !acc); for (let y = -H + .03; y < H; y += .06) { const a = T(.42, y, .04); p(a[0], a[1], a[2], acc ? 1 : 3, .9); } for (let k = 0; k < 4; k++) { const a = T(-.62, .2 - k * .13, .05), b = T(.2 - (k % 2) * .15, .2 - k * .13, .05); for (let i = 0; i <= 10; i++) p(mix(a[0], b[0], i / 10), mix(a[1], b[1], i / 10), .05, acc ? (k === 0 ? 2 : 1) : 0, 1.15); } };
      for (let k = 0; k < n; k++) tk(-.1 + k * .13, -.3 + k * (.62 / Math.max(1, n - 1)) * (n > 1 ? 1 : 0), -.1 + k * .05, k === n - 1, k === n - 1 ? 1 : .45);
    },
    // Trade-show booth: back wall, counter, banner; footfall flows by, a few stop (lit)
    salBooth(p, l, t, o) {
      const lit = O(o, 'lit', 4), n = O(o, 'n', 30);
      l(rr(.7, .45, .03, -.4, 0, .1), .9, 1); l(rr(.7, .45, .03, -.46, 0, .1), .3, 1); for (let a = -.62; a <= .62; a += .08) for (let b = -.28; b <= .46; b += .08) p(a, b, -.4, Math.sin(a * 5 + b * 3) > .55 ? 1 : 3, 1.2);
      wire(l, 0, -.45, .1, .5, .15, .2, .85, 0); for (const x of [-.78, .78]) { l([[x, -.62, -.2], [x, .52, -.2]], .6, 1); l([[x, .52, -.2], [x * .6, .6, -.4]], .5, 1); }
      l([[-.85, .55, -.2], [.85, .55, -.2]], .9); p(0, .6, -.2, 1, 3.5);
      l([[-1.25, -.62, .75], [1.25, -.62, .75]], .3, 1); l([[-1.25, -.62, .45], [1.25, -.62, .45]], .3, 1);
      for (let i = 0; i < n; i++) { const u = (rnd(i) + t * .007) % 1, x = mix(1.25, -1.25, u), stop = i < lit, z = stop ? .38 : .6 + .1 * rnd(i + 3); p(stop ? mix(x, (i - 1.5) * .25, .85) : x, -.58, z, stop ? 1 : 0, stop ? 2.6 : 1.6); }
      floor(p, -.62, -1.2, 1.2, -.3, .3, .24, 3, .6);
    },
    // Checklist / scorecard / template: a clipboard with rows and ticks
    salClipboard(p, l, t, o) {
      const n = O(o, 'n', 5), lit = O(o, 'lit', 3);
      slab(l, .52, .78, .03, .8, 1, 0, -.04); l(rr(.2, .07, .03, .06, 0, .76), 1); p(0, .8, .08, 2, 3);
      for (let k = 0; k < n; k++) { const y = .52 - k * (.98 / n), on = k < lit; l(rr(.06, .06, .01, .04, -.34, y), on ? .9 : .5, !on); if (on) l([[-.38, y, .05], [-.35, y - .04, .05], [-.29, y + .06, .05]], 1); row(p, -.2, .34 - (k % 3) * .1, y, .04, on ? 1 : 0, 1.3, .055); }
      floor(p, -.88, -.8, .8, -.3, .3, .26, 3, .6);
    },
    // Cost / quote maths: a calculator, keys lit one at a time
    salCalc(p, l, t, o) {
      const hot = O(o, 'hot', 7); l(rr(.5, .8, .08, .04, 0, 0), .9, 1); l(rr(.5, .8, .08, -.06, 0, 0), .3, 1); l(rr(.4, .15, .03, .05, 0, .55), .7); row(p, -.34, .32, .55, .06, 1, 1.5, .05);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const x = (c - 1) * .28, y = .2 - r * .22, k = r * 3 + c, on = k === hot; l(rr(.09, .08, .02, .05, x, y), on ? 1 : .5, !on); for (const a of [-.04, .04]) for (const b of [-.035, .035]) p(x + a, y + b, .06, on ? 1 : 3, on ? 1.6 : 1); if (on) p(x, y, .09, 1, 4); }
    },
    // 30/90-day plans: a wall calendar grid with the elapsed days lit
    salCalendar(p, l, t, o) {
      const n = O(o, 'n', 30), cols = O(o, 'cols', 7), lit = O(o, 'lit', 10), rows = Math.ceil(n / cols), W = .95, H = .6, cw = 2 * W / cols, ch = 2 * H / rows;
      l(rr(W + .08, H + .22, .05, .02, 0, .08), .9, 1); l(rr(W + .08, H + .22, .05, -.06, 0, .08), .3, 1); l([[-W - .08, H + .1, .02], [W + .08, H + .1, .02]], .5, 1);
      for (let k = -4; k <= 4; k++) { const x = k * .22; l(circ(x, H + .3, .03, .04, 12, 'z'), .8, 1); p(x, H + .3, .05, 2, 1.6); }
      for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols), x = -W + cw * (c + .5), y = H - ch * (r + .5), on = i < lit, now = i === lit - 1; const s = Math.min(cw, ch) * .3; for (const a of [-s, s]) for (const b of [-s, s]) p(x + a, y + b, .03, on ? 1 : 3, on ? 1.9 : 1.1); if (now) p(x, y, .05, 1, 4.2); }
      for (let c = 0; c <= cols; c++) l([[-W + c * cw, H, .02], [-W + c * cw, -H, .02]], .12, 1);
    },
    // Reports / statistics: a page with a bar chart and a trend line
    salReport(p, l, t, o) {
      const bars = O(o, 'bars', [.3, .5, .4, .7, .95]), nb = bars.length; slab(l, .62, .8, .03, .9, 1, 0, 0);
      row(p, -.46, .0, .62, .04, 2, 1.7, .05); row(p, -.46, .2, .52, .04, 0, 1.1, .06);
      bars.forEach((h, k) => { const x = -.4 + k * (.8 / (nb - 1)), on = k === nb - 1, H = h * .62; for (let i = 0; i <= Math.round(H / .06); i++) for (const a of [-.04, .04]) p(x + a, -.55 + i * .06, .04, on ? 1 : 0, on ? 1.4 : 1.1); if (on) p(x, -.55 + H + .06, .05, 1, 4.2); });
      const q = bars.map((h, k) => [-.4 + k * (.8 / (nb - 1)), -.55 + h * .62 + .12, .05]); l(q, .6); l([[-.5, -.58, .04], [.5, -.58, .04]], .6, 1);
    },
    // Raising: a tank filling; the level is how far the round has come
    salTank(p, l, t, o) {
      const f = O(o, 'fill', .6), Y0 = -.65, H = 1.2, R = .5;
      for (let k = 0; k <= 6; k++) l(circ(0, Y0 + H * k / 6, 0, R, 50), k === 0 || k === 6 ? .8 : .22, true);
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; l([[R * Math.cos(a), Y0, R * Math.sin(a)], [R * Math.cos(a), Y0 + H, R * Math.sin(a)]], .3, 1); }
      const top = Y0 + H * f; l(circ(0, top + .015 * Math.sin(t * .3), 0, R * .98, 50), 1);
      for (let i = 0; i < 260; i++) { const y = Y0 + .03 + (top - Y0 - .05) * rnd(i), a = rnd(i + 7) * TAU, r = R * .92 * Math.sqrt(rnd(i + 40)); p(r * Math.cos(a), y, r * Math.sin(a), 1, 1.1); }
      for (let k = 0; k <= 10; k++) { const y = Y0 + H * k / 10; l([[R + .08, y, 0], [R + (k % 5 ? .14 : .22), y, 0]], k % 5 ? .4 : .8, 1); }
      l([[-.18, Y0 + H + .05, 0], [-.18, Y0 + H + .4, 0], [-.9, Y0 + H + .4, 0]], .6, 1); for (let i = 0; i < 4; i++) { const u = (t * .03 + i / 4) % 1; p(-.18, Y0 + H + .4 - u * .7, 0, 2, 2.2); }
      floor(p, Y0 - .02, -.9, .9, -.5, .5, .25, 3, .6);
    },
    // Long cycles / timing: an hourglass, sand mostly still above
    salHourglass(p, l, t, o) {
      const tp = O(o, 'top', .6), B = y => .06 + .4 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.abs(y) / .75)), .8);
      for (const s of [1, -1]) { for (let k = 1; k <= 7; k++) { const y = s * k * .1; l(circ(0, y, 0, B(y), 44), .3, 1); } for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, q = []; for (let i = 0; i <= 12; i++) { const y = s * (.02 + i / 12 * .74); q.push([B(y) * Math.cos(a), y, B(y) * Math.sin(a)]); } l(q, .22, 1); } }
      for (const y of [.86, -.86]) { l(circ(0, y, 0, .55, 50), .9, 0); l(circ(0, y + (y > 0 ? .04 : -.04), 0, .55, 50), .3, 1); }
      for (let i = 0; i < 160; i++) { const up = i < 160 * tp, k = up ? i / (160 * tp) : (i - 160 * tp) / (160 * (1 - tp)), a = rnd(i) * TAU, rr_ = Math.sqrt(rnd(i + 30)); const y = up ? .1 + (1 - k) * .28 * 1 : -.74 + k * .26; const Rr = Math.max(.02, B(y) * .85 * rr_ * (up ? .6 + .4 * (1 - k) : 1 - k * .5)); p(Rr * Math.cos(a), y, Rr * Math.sin(a), up ? 0 : 1, 1.15); }
      for (let i = 0; i < 6; i++) p(0, -.7 + ((t * .04 + i / 6) % 1) * .72, 0, 1, 1.8);
    },
    // TAM / SAM / SOM: nested spheres as great circles, the innermost lit
    salNest(p, l, t, o) {
      const n = O(o, 'n', 3), rs = [1, .64, .32].slice(0, n);
      rs.forEach((r, k) => { const last = k === rs.length - 1, al = last ? 1 : .5 - k * .08; for (const ax of ['x', 'y', 'z']) l(circ(0, 0, 0, r, 60, ax), al, !last); });
      for (let i = 0; i < 90; i++) { const y = 1 - 2 * (i + .5) / 90, rr_ = Math.sqrt(1 - y * y), a = i * 2.39996 + t * .02, r = rs[rs.length - 1] * .92; p(r * rr_ * Math.cos(a), r * y, r * rr_ * Math.sin(a), 1, 1.4); }
      for (let i = 0; i < 70; i++) { const y = 1 - 2 * (i + .5) / 70, rr_ = Math.sqrt(1 - y * y), a = i * 2.39996 + 1; p(rr_ * Math.cos(a), y, rr_ * Math.sin(a), 3, .9); }
      p(0, 0, 0, 2, 4);
    },
    // Churn / retention: a bucket that holds value; leaks let some run out
    salBucket(p, l, t, o) {
      const lk = O(o, 'leaks', 3), f = O(o, 'fill', .65), yt = .45, yb = -.45, Rt = .6, Rb = .42, R = u => mix(Rb, Rt, u);
      l(circ(0, yt, 0, Rt, 50), 1, 1); l(circ(0, yb, 0, Rb, 40), .5, 1); l(circ(0, (yt + yb) / 2, 0, R(.5), 40), .2, 1);
      for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; l([[Rb * Math.cos(a), yb, Rb * Math.sin(a)], [Rt * Math.cos(a), yt, Rt * Math.sin(a)]], .3, 1); }
      l(arc([-Rt, yt, 0], [Rt, yt, 0], .16, 20), .5, 1);
      const top = mix(yb, yt, f); for (let i = 0; i < 200; i++) { const y = yb + .04 + (top - yb - .06) * rnd(i), r = R((y - yb) / (yt - yb)) * .9 * Math.sqrt(rnd(i + 20)), a = rnd(i + 50) * TAU; p(r * Math.cos(a), y, r * Math.sin(a), 1, 1.15); }
      for (let k = 0; k < lk; k++) { const a = Math.PI * (.35 + k * 1.1 / Math.max(1, lk)) + .6, y0 = yb + .18 + (k % 2) * .12, r0 = R((y0 - yb) / (yt - yb)); p(r0 * Math.cos(a) * 1.01, y0, r0 * Math.sin(a) * 1.01, 2, 2.5); for (let j = 1; j <= 7; j++) { const u = ((j / 7 + t * .02 + k * .3) % 1); p((r0 + u * .28) * Math.cos(a), y0 - .55 * u * u - .06, (r0 + u * .28) * Math.sin(a), 0, 1.7 * (1 - u * .5)); } }
      floor(p, -.88, -.8, .8, -.5, .5, .26, 3, .55);
    },
    // Partner distribution: a bridge from one bank to the other with cargo crossing
    salBridge(p, l, t, o) {
      const n = O(o, 'n', 4), D = 0;
      for (const s of [-1, 1]) { l([[s * 1.35, -.2, -.35], [s * .75, -.2, -.35], [s * .75, -.2, .35], [s * 1.35, -.2, .35], [s * 1.35, -.2, -.35]], .4, 1); floor(p, -.2, s * .75, s * 1.3, -.3, .3, .2, 3, .8); }
      for (const z of [-.2, .2]) { l([[-.75, D - .2, z], [.75, D - .2, z]], .9, 1); const q = arc([-.75, D - .2, z], [.75, D - .2, z], .72, 36); l(q, z < 0 ? .9 : .5); for (let i = 3; i < 36; i += 3) { const a = q[i]; l([[a[0], a[1], z], [a[0], D - .2, z]], .25, 1); } }
      for (let x = -.7; x <= .7; x += .1) l([[x, -.2, -.2], [x, -.2, .2]], .2, 1);
      for (let k = 0; k < n; k++) { const u = (t * .01 + k / n) % 1, x = mix(-1.2, 1.2, u), lead = k === 0; wire(l, x, -.1, 0, .06, .06, .06, lead ? 1 : .5, !lead); p(x, -.1, 0, lead ? 1 : 2, lead ? 3.6 : 2); }
      for (let i = 0; i < 60; i++) p(-1.4 + 2.8 * rnd(i), -.55 + .02 * Math.sin(t * .2 + i), -.55 + 1.1 * rnd(i + 7), 3, .8);
    },
    // Channel conflict: sources aiming at the same customer; routes meet in one spot
    salCross(p, l, t, o) {
      const n = O(o, 'n', 3), tgt = [.85, 0, 0]; p(...tgt, 1, 6); l(circ(...tgt, .17, 30, 'z'), .9);
      for (let k = 0; k < n; k++) { const y = (k - (n - 1) / 2) * -.62, s = [-1.05, y, 0], q = arc(s, tgt, .08 * (k - 1) + .0, 30), lead = k === 0; wire(l, s[0], s[1], 0, .1, .1, .1, lead ? .95 : .55, !lead); p(...s, lead ? 1 : 2, 3.6); l(q, lead ? .95 : .55, !lead); p(...at(q, (t * .02 + k * .3) % 1), lead ? 1 : 2, 2.6); }
      const J = [.38, 0, 0]; for (let i = 0; i < 3; i++) l(circ(J[0], J[1], J[2], .09 + i * .06 + .015 * Math.sin(t * .4), 28, 'z'), .5 - i * .12);
      floor(p, -.8, -1.2, 1, -.4, .4, .24, 3, .6);
    },
    // Deal registration / protection: a shield with a tick, claims orbiting
    salShield(p, l, t, o) {
      const n = O(o, 'n', 8), E = [[-.5, .55], [.5, .55], [.5, .08]]; for (let i = 1; i <= 16; i++) { const u = i / 16; E.push([mix(.5, 0, u) + 0, mix(.08, -.7, u * u * (3 - 2 * u * .0)) + .0]); } const L = [[0, -.7]]; for (let i = 15; i >= 0; i--) { const u = i / 16; L.push([mix(-.5, 0, u), mix(.08, -.7, u * u)]); }
      const sh = [[-.5, .55], [.5, .55], [.5, .06]]; for (let i = 1; i <= 16; i++) { const a = i / 16 * Math.PI / 2; sh.push([.5 * Math.cos(a), .06 - .78 * Math.sin(a)]); } for (let i = 15; i >= 0; i--) { const a = i / 16 * Math.PI / 2; sh.push([-.5 * Math.cos(a), .06 - .78 * Math.sin(a)]); } sh.push([-.5, .06], [-.5, .55]);
      l(sh.map(v => [v[0], v[1], .08]), 1); l(sh.map(v => [v[0], v[1], -.08]), .3, 1); sh.filter((v, i) => i % 6 === 0).forEach(v => l([[v[0], v[1], .08], [v[0], v[1], -.08]], .2, 1));
      for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) { const x = -.42 + c * .105 + (r % 2) * .05, y = .46 - r * .12, hw = y > .06 ? .44 : .44 * Math.sqrt(Math.max(0, 1 - Math.pow((.06 - y) / .78, 2))); if (Math.abs(x) < hw - .03 && y > -.6) p(x, y, .08, 3, .9); }
      l([[-.2, -.02, .1], [-.05, -.18, .1], [.24, .22, .1]], 1); p(-.05, -.18, .12, 1, 3.6);
      for (let k = 0; k < n; k++) { const a = k / n * TAU + t * .015, q = [1.0 * Math.cos(a), -.05 + .7 * Math.sin(a) * .8, .1]; p(...q, k % 3 === 0 ? 1 : 2, k % 3 === 0 ? 3.2 : 2.4); }
      l(circ(0, -.05, .1, 1.0, 80, 'z').map(v => [v[0], (v[1] + .05) * .56 - .05, v[2]]), .18, 1);
    },
    // Marketplace listings: a shelf of boxes, one featured and lit
    salShelf(p, l, t, o) {
      const n = O(o, 'n', 8), feat = O(o, 'feat', 4); for (const x of [-.9, .9]) l([[x, -.78, -.2], [x, .72, -.2]], .8, 1); for (const x of [-.9, .9]) l([[x, -.78, .2], [x, .72, .2]], .4, 1);
      for (let k = 0; k < 4; k++) { const y = -.6 + k * .45; l([[-.9, y, -.2], [.9, y, -.2], [.9, y, .2], [-.9, y, .2], [-.9, y, -.2]], .5, 1); }
      for (let i = 0; i < n; i++) { const r = Math.floor(i / 3), c = i % 3, x = (c - 1) * .55 + (r % 2) * .08, y = -.6 + r * .45, h = .09 + .09 * rnd(i + 3), w = .12 + .06 * rnd(i + 9), on = i === feat; wire(l, x, y + h, 0, w, h, .1, on ? 1 : .55, !on); for (let a = -1; a <= 1; a += 2) for (let b = -1; b <= 1; b += 2) p(x + a * w, y + 2 * h, b * .1, on ? 1 : 0, on ? 1.4 : 1.1); if (on) { p(x, y + 2 * h + .18, 0, 1, 4.6); l([[x, y + 2 * h + .02, 0], [x, y + 2 * h + .16, 0]], .9); } }
    },
    // Buying committee / advisory board: a round table with seats, a few lit
    salTable(p, l, t, o) {
      const n = O(o, 'n', 7), lit = O(o, 'lit', 2), R = .5;
      for (const y of [0, -.07]) l(circ(0, y, 0, R, 50), y ? .35 : .95, y ? 1 : 0); l([[0, -.07, 0], [0, -.55, 0]], .4, 1); l(circ(0, -.55, 0, .22, 24), .4, 1);
      for (let i = 0; i < 120; i++) { const r = R * .95 * Math.sqrt(rnd(i)), a = rnd(i + 20) * TAU; p(r * Math.cos(a), 0, r * Math.sin(a), 3, .8); }
      for (let k = 0; k < n; k++) { const a = k / n * TAU + .3 + t * .004, on = k < lit, x = .95 * Math.cos(a), z = .95 * Math.sin(a); l([[R * Math.cos(a), 0, R * Math.sin(a)], [x, 0, z]], on ? .8 : .22, !on); wire(l, x, -.12, z, .09, .1, .09, on ? 1 : .5, !on); p(x, .18, z, on ? 1 : 2, on ? 4.4 : 3); l([[x, -.02, z], [x, .15, z]], .5, 1); }
      p(0, .06, 0, 1, 3.4); floor(p, -.75, -1.1, 1.1, -1.1, 1.1, .37, 3, .5);
    },
    // Rhythm / selling time: a clock face with a lit sector
    salClock(p, l, t, o) {
      const sec = O(o, 'sector', .28), ang = t * .012; l(circ(0, 0, 0, .82, 80, 'z'), 1); l(circ(0, 0, -.08, .82, 80, 'z'), .3, 1); l(circ(0, 0, 0, .66, 70, 'z'), .22, 1);
      for (let k = 0; k < 60; k++) { const a = k / 60 * TAU, big = k % 5 === 0; l([[(big ? .66 : .73) * Math.cos(a), (big ? .66 : .73) * Math.sin(a), 0], [.8 * Math.cos(a), .8 * Math.sin(a), 0]], big ? .6 : .2, 1); }
      for (let i = 0; i < 90; i++) { const u = i / 90, a = Math.PI / 2 - u * sec * TAU, r = .15 + .5 * Math.sqrt(rnd(i + 3)); p(r * Math.cos(a), r * Math.sin(a), 0, 1, 1.4); }
      l([[0, 0, 0], [.7 * Math.cos(Math.PI / 2), .7, 0]], .8, 1); l([[0, 0, 0], [.7 * Math.cos(Math.PI / 2 - sec * TAU), .7 * Math.sin(Math.PI / 2 - sec * TAU), 0]], .9); const hh = Math.PI / 2 - ang - 2; l([[0, 0, .02], [.45 * Math.cos(hh), .45 * Math.sin(hh), .02]], 1, 1); p(0, 0, .04, 2, 4.4);
      l(circ(0, 0, 0, .66, 30, 'z').slice(0, 1), 0);
    },
    // Forecasting: a line from the past widens into a fan of possible futures
    salFan(p, l, t, o) {
      const rise = O(o, 'rise', .35), sp = O(o, 'spread', .5), Y0 = -.1; const past = []; for (let i = 0; i <= 24; i++) { const u = i / 24, x = -1.1 + u * 1.1; past.push([x, Y0 - .3 + u * .3 * 1 + .06 * Math.sin(u * 13), 0]); }
      l(past, 1); past.forEach((q, i) => { if (i % 3 === 0) p(...q, 0, 1.5); });
      const end = past[24], fut = k => { const q = []; for (let i = 0; i <= 20; i++) { const u = i / 20; q.push([end[0] + u * 1.15, end[1] + u * rise + k * sp * u * u * .8, 0]); } return q; }; [-1, -.5, 0, .5, 1].forEach(k => { const q = fut(k); l(q, k === 0 ? 1 : .22, k !== 0); });
      for (let i = 0; i < 220; i++) { const u = Math.sqrt(rnd(i)) , k = (rnd(i + 77) - .5) * 2, q = fut(k); const a = at(q, u); p(a[0], a[1], (rnd(i + 5) - .5) * .5, k * k < .12 ? 1 : 0, 1.0); }
      p(...end, 1, 4.6); l([[-1.2, -.7, 0], [1.2, -.7, 0]], .4, 1); l([[-1.2, -.7, 0], [-1.2, .9, 0]], .4, 1); floor(p, -.7, -1.2, 1.2, -.4, .5, .3, 3, .5);
    },
    // Weights / pricing / comp: slider faders on a mixing board
    salMixer(p, l, t, o) {
      const n = O(o, 'n', 6), sd = O(o, 'seed', 3), W = .2 * n + .14; l(rr(W + .05, .68, .07, 0, 0, 0), .9, 1); l(rr(W + .05, .68, .07, -.12, 0, 0), .3, 1);
      for (let k = 0; k < n; k++) { const x = (k - (n - 1) / 2) * .4, h = -.35 + .7 * (.2 + .7 * rnd(k + sd)) + .04 * Math.sin(t * .1 + k), on = k === 1 || k === n - 2; l([[x, -.5, .02], [x, .5, .02]], .35, 1); for (let j = 0; j <= 10; j++) l([[x - .06, -.5 + j * .1, .02], [x - .1, -.5 + j * .1, .02]], .2, 1); l(rr(.09, .045, .02, .05, x, h), on ? 1 : .8, !on); p(x, h, .08, on ? 1 : 2, on ? 4 : 2.8); for (let j = 0; j <= Math.round((h + .5) / .07); j++) p(x, -.5 + j * .07, .02, on ? 1 : 3, .9); }
    },
    // Health score: a monitor trace with a pulse; flat when the account goes quiet
    salPulse(p, l, t, o) {
      const flat = O(o, 'flat', .0), q = []; l(rr(.98, .6, .06, 0), .9, 1); l(rr(.98, .6, .06, -.1), .3, 1);
      for (let x = -.9; x <= .9; x += .02) { const u = (x + .9) / 1.8; let y = 0; const ph = (x * 1.8 + 3) % 1; if (!(flat && u > 1 - flat)) { if (ph > .45 && ph < .5) y = .1; if (ph > .5 && ph < .56) y = -.38 + (ph - .5) / .06 * .0 + 0; if (ph >= .5 && ph < .55) y = .5 - (ph - .5) / .05 * .9; if (ph >= .55 && ph < .6) y = -.4 + (ph - .55) / .05 * .4; if (ph > .72 && ph < .82) y = .12 * Math.sin((ph - .72) / .1 * Math.PI); } q.push([x, y, 0]); }
      l(q, 1); for (let k = 0; k < q.length; k += 4) p(...q[k], 0, 1.2); p(...q[Math.floor(q.length * ((t * .01) % 1))], 1, 4.6);
      for (let x = -.9; x <= .9; x += .15) l([[x, -.55, -.02], [x, .55, -.02]], .08, 1); for (let y = -.45; y <= .5; y += .15) l([[-.9, y, -.02], [.9, y, -.02]], .08, 1);
    },
    // Signals: a lighthouse; the beam sweeps, rings spread
    salBeacon(p, l, t, o) {
      const Y0 = -.7, T = .35; for (let k = 0; k <= 6; k++) { const u = k / 6, y = Y0 + u * 1.0, r = mix(.28, .15, u); l(circ(0, y, 0, r, 30), k % 2 ? .3 : .6, 1); }
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; l([[.28 * Math.cos(a), Y0, .28 * Math.sin(a)], [.15 * Math.cos(a), Y0 + 1, .15 * Math.sin(a)]], .35, 1); }
      l(circ(0, Y0 + 1.02, 0, .2, 30), .7, 1); wire(l, 0, Y0 + 1.12, 0, .1, .09, .1, .9, 0); p(0, Y0 + 1.12, 0, 1, 6);
      const a0 = t * .06; for (const d of [-.12, .12]) l([[0, Y0 + 1.12, 0], [1.3 * Math.cos(a0 + d), Y0 + 1.12 + (d > 0 ? .14 : -.14), 1.3 * Math.sin(a0 + d)]], .6); for (let i = 0; i < 24; i++) { const u = i / 24; p(u * 1.2 * Math.cos(a0), Y0 + 1.12 + (rnd(i) - .5) * .2 * u, u * 1.2 * Math.sin(a0), 1, 1.3); }
      for (let k = 0; k < 3; k++) { const r = .5 + ((k / 3 + t * .01) % 1) * .8; l(circ(0, Y0 - .02, 0, r, 50), .4 * (1.3 - r), 1); }
      floor(p, Y0 - .02, -1.1, 1.1, -.9, .9, .22, 3, .6);
    },
    // ICP / segment: a target with hits clustering in the centre
    salTarget(p, l, t, o) {
      const n = O(o, 'n', 4), hits = O(o, 'hits', 14), R = .85; for (let k = 1; k <= n; k++) l(circ(0, .15, 0, R * k / n, 60, 'z'), k === 1 ? 1 : .45, k !== 1); l(circ(0, .15, -.06, R, 60, 'z'), .25, 1);
      l([[0, .15, 0], [-.4, -.8, -.3]], .5, 1); l([[0, .15, 0], [.4, -.8, -.3]], .5, 1); l([[0, .15, 0], [0, -.8, .3]], .5, 1);
      for (let i = 0; i < hits; i++) { const a = rnd(i) * TAU, r = (i < hits * .6 ? .1 : .55) * Math.sqrt(rnd(i + 40)) * (i < hits * .6 ? 1 : 1.5); p(r * Math.cos(a), .15 + r * Math.sin(a), .04, i < hits * .6 ? 1 : 2, i < hits * .6 ? 3.2 : 2.4); }
      for (let i = 0; i < 80; i++) { const a = rnd(i + 200) * TAU, r = .3 + 1.0 * Math.sqrt(rnd(i + 240)); p(r * Math.cos(a) * 1.2, .15 + r * Math.sin(a) * .8, -.2 - rnd(i) * .6, 3, .8); }
      const u = (t * .01) % 1; l([[1.1, .9, .5], [.04, .15, .04]], .4, 1); p(.04, .15, .05, 1, 4);
    },
    // Positioning: a compass with a lit needle
    salCompass(p, l, t, o) {
      const a0 = O(o, 'ang', .55) + .12 * Math.sin(t * .03); l(circ(0, 0, 0, .85, 80, 'z'), 1); l(circ(0, 0, -.1, .85, 80, 'z'), .3, 1); l(circ(0, 0, 0, .7, 70, 'z'), .3, 1);
      for (let k = 0; k < 32; k++) { const a = k / 32 * TAU, big = k % 8 === 0; l([[(big ? .55 : .64) * Math.cos(a), (big ? .55 : .64) * Math.sin(a), 0], [.7 * Math.cos(a), .7 * Math.sin(a), 0]], big ? .8 : .3, 1); }
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; p(.78 * Math.cos(a), .78 * Math.sin(a), 0, 2, k === 1 ? 3.6 : 2.2); }
      const nd = (len, s, acc) => { const c = Math.cos(a0 + (s > 0 ? Math.PI / 2 : -Math.PI / 2)), d = Math.sin(a0 + (s > 0 ? Math.PI / 2 : -Math.PI / 2)), tip = [len * Math.cos(a0) * s, len * Math.sin(a0) * s, .03]; l([[.09 * Math.cos(a0 + Math.PI / 2), .09 * Math.sin(a0 + Math.PI / 2), .03], tip, [.09 * Math.cos(a0 - Math.PI / 2), .09 * Math.sin(a0 - Math.PI / 2), .03], [.09 * Math.cos(a0 + Math.PI / 2), .09 * Math.sin(a0 + Math.PI / 2), .03]], acc ? 1 : .6, !acc); for (let i = 1; i < 9; i++) p(tip[0] * i / 9, tip[1] * i / 9, .04, acc ? 1 : 0, acc ? 1.7 : 1.3); }; nd(.6, 1, true); nd(.6, -1, false); p(0, 0, .06, 2, 4.4);
    },
    // Market / competitor map: a ground map with territories and pins
    salMap(p, l, t, o) {
      const n = O(o, 'n', 6), Y = -.45; floor(p, Y, -1.2, 1.2, -.85, .85, .2, 3, .6); l([[-1.3, Y, -.95], [1.3, Y, -.95], [1.3, Y, .95], [-1.3, Y, .95], [-1.3, Y, -.95]], .5, 1);
      const T = [[[-1, -.6], [-.2, -.7], [-.1, -.1], [-.7, .1], [-1, -.2]], [[.0, -.6], [.9, -.5], [1.0, .1], [.2, .15], [-.05, -.2]], [[-.6, .25], [.2, .3], [.5, .75], [-.4, .8]]];
      T.forEach((poly, k) => l([...poly, poly[0]].map(v => [v[0], Y, v[1]]), k === 1 ? .95 : .45, k !== 1));
      const pins = [[-.6, -.3], [-.4, -.5], [.4, -.2], [.65, -.1], [-.1, .55], [.2, .5], [.7, .3], [-.8, .4]]; for (let i = 0; i < n; i++) { const [x, z] = pins[i], on = i === 2 || i === 3; l([[x, Y, z], [x, Y + .35, z]], on ? .9 : .5, !on); p(x, Y + .4, z, on ? 1 : 2, on ? 4.4 : 3.2); }
    },
    // Win / loss: dots drop through a splitter into two bins
    salSorter(p, l, t, o) {
      const won = O(o, 'won', .3), n = 90; l([[-.5, .75, 0], [-.12, .1, 0]], .8, 1); l([[.5, .75, 0], [.12, .1, 0]], .8, 1); l([[0, .1, 0], [-.3, -.18, 0]], .8, 1); l([[0, .1, 0], [.3, -.18, 0]], .8, 1); p(0, .1, 0, 2, 3.6);
      wire(l, -.6, -.58, 0, .32, .26, .22, .6, 1); wire(l, .6, -.58, 0, .32, .26, .22, 1, 0);
      for (let i = 0; i < n; i++) { const w = i < n * won, u = ((rnd(i) + t * .008) % 1), x0 = (rnd(i + 3) - .5) * .6; let x, y; if (u < .45) { const k = u / .45; x = x0 * (1 - k); y = mix(.9, .12, k); } else { const k = (u - .45) / .55, tx = w ? .6 : -.6; x = mix(0, tx, ease(k)); y = mix(.12, -.5, k * k); } p(x, y, (rnd(i + 8) - .5) * .2, w ? 1 : 0, w ? 1.6 : 1.2); }
      for (let i = 0; i < 40; i++) { const x = (rnd(i + 300) - .5) * .5 - .6, y = -.8 + rnd(i + 330) * .12 + .02; p(x, y, (rnd(i) - .5) * .3, 3, 1.1); } for (let i = 0; i < 14; i++) p((rnd(i + 360) - .5) * .5 + .6, -.8 + rnd(i + 390) * .1, (rnd(i) - .5) * .3, 1, 1.5);
      floor(p, -.84, -1.1, 1.1, -.35, .35, .24, 3, .55);
    },
    // Handover / onboarding / quote-to-cash: a conveyor with boxes passing a checkpoint arch
    salBelt(p, l, t, o) {
      const n = O(o, 'n', 6), lit = O(o, 'lit', 2); const top = [[-1.1, -.3, 0], [1.1, -.3, 0]]; l(top, .9, 1); l([[-1.1, -.46, 0], [1.1, -.46, 0]], .6, 1); l(circ(-1.1, -.38, 0, .08, 12, 'x'), .4, 1);
      for (const z of [-.2, .2]) { l([[-1.1, -.3, z], [1.1, -.3, z]], .5, 1); } for (let x = -1.05; x <= 1.1; x += .1) for (const z of [-.2, .2]) p(x, -.3, z, 3, .9); for (const x of [-.8, -.2, .4, 1]) l([[x, -.3, .2], [x, -.78, .2]], .4, 1);
      for (let k = 0; k < n; k++) { const x = mix(-1.05, 1.05, (k / n + t * .003) % 1), on = x > .35 && k < lit + 1 || k < lit, h = .13; wire(l, x, -.3 + h, 0, .13, h, .13, on ? 1 : .55, !on); p(x, -.3 + 2 * h, 0, on ? 1 : 2, on ? 3 : 2); }
      l([[.0, -.3, -.3], [0, .5, -.3], [0, .5, .3], [0, -.3, .3]], .9); l([[0, .5, -.3], [0, .5, .3]], 1); p(0, .5, 0, 1, 4.6); for (let i = 0; i < 10; i++) p(0, -.3 + i * .08, -.3, 3, .9);
      floor(p, -.78, -1.2, 1.2, -.5, .5, .3, 3, .5);
    },
    // Approvals / deal desk: a barrier arm with a queue waiting
    salBarrier(p, l, t, o) {
      const open = O(o, 'open', .35), n = O(o, 'n', 5); wire(l, -.7, -.35, 0, .12, .3, .12, .9, 1); p(-.7, .0, .12, 1, 3);
      const a = open * 1.25, ex = -.7 + 1.45 * Math.cos(a), ey = -.1 + 1.45 * Math.sin(a); l([[-.7, -.1, 0], [ex, ey, 0]], 1); for (let i = 1; i <= 14; i++) { const u = i / 14; p(mix(-.7, ex, u), mix(-.1, ey, u), 0, i % 2 ? 1 : 2, 1.7); }
      l([[-.7 + .1, -.1, 0], [-.7 - .22, -.1 - .2, 0]], .6, 1); p(ex, ey, 0, 1, 4);
      l([[.8, -.65, -.1], [.8, .3, -.1]], .4, 1); l([[.8, .3, -.1], [.55, .3, -.1]], .4, 1);
      for (let k = 0; k < n; k++) { const x = -1.2 + (k * .0) - k * .0; const u = (t * .004 + k / n) % 1, xx = mix(-1.3, -.95, 0) - (k) * .38 + .0 * u, lead = k === 0; wire(l, xx - .35, -.55, .45, .13, .09, .1, lead ? 1 : .5, !lead); p(xx - .35, -.43, .45, lead ? 1 : 2, 2.6); }
      l([[-1.3, -.64, .45], [1.2, -.64, .45]], .3, 1); l([[-1.3, -.64, -.2], [1.2, -.64, -.2]], .3, 1); floor(p, -.65, -1.3, 1.2, -.2, .45, .25, 3, .5);
    },
    // Email / newsletter / outreach: an envelope with copies flying away
    salEnvelope(p, l, t, o) {
      const n = O(o, 'n', 4), W = .55, H = .36; l(rr(W, H, .03, .04, -.25, -.1), 1); l(rr(W, H, .03, -.04, -.25, -.1), .3, 1); l([[-.25 - W, -.1 + H, .04], [-.25, -.1 - .08, .04], [-.25 + W, -.1 + H, .04]], .9); l([[-.25 - W, -.1 - H, .04], [-.25 - .08 - W * .1, -.1 - .08, .04]], .3, 1); l([[-.25 + W, -.1 - H, .04], [-.25, -.1 - .08, .04]], .3, 1);
      slab(l, .38, .3, .01, .6, 1, -.25, .3, .03); row(p, -.5, -.05, .38, .03, 2, 1.4, .05); row(p, -.5, -.18, .26, .03, 0, 1.1, .06);
      p(-.25, -.12, .06, 1, 4.6);
      for (let k = 0; k < n; k++) { const u = (t * .01 + k / n) % 1, q = arc([-.2, .2, .05], [1.15, .45 - k * .33, .05 * k], .35 + .1 * k, 30), a = at(q, u), sz = 1 - u * .5; l(rr(.11 * sz, .075 * sz, .015, a[2], a[0], a[1]), (1 - u) * .8 + .1, k > 0); p(a[0], a[1], a[2], k ? 2 : 1, 2.2 * sz); }
      floor(p, -.7, -1, 1.1, -.3, .5, .27, 3, .55);
    },
    // Records / archive / CRM: a filing cabinet with one drawer pulled out
    salCabinet(p, l, t, o) {
      const op = O(o, 'open', 1), n = O(o, 'folders', 6); wire(l, 0, -.05, 0, .5, .72, .36, .9, 1);
      for (let k = 0; k < 3; k++) { const y = .45 - k * .5; l(rr(.44, .2, .03, .36, 0, y), k === op ? 1 : .55, k !== op); l([[-.12, y, .38], [.12, y, .38]], k === op ? 1 : .5, k !== op); p(0, y, .39, k === op ? 1 : 2, 2); }
      const e = .5 * 1; wire(l, 0, .0 - .0 - 0, .0, .0, .0, .0, 0, 1);
      const oy = .45 - op * .5; l([[-.42, oy + .15, .36], [-.42, oy + .15, .36 + e], [.42, oy + .15, .36 + e], [.42, oy + .15, .36]], .8, 1); l([[-.42, oy - .15, .36 + e], [.42, oy - .15, .36 + e]], .8, 1); l([[-.42, oy + .15, .36 + e], [-.42, oy - .15, .36 + e]], .8, 1); l([[.42, oy + .15, .36 + e], [.42, oy - .15, .36 + e]], .8, 1);
      for (let k = 0; k < n; k++) { const x = -.36 + k * .145, on = k === 2; l([[x, oy - .15, .4], [x, oy + .26, .4], [x, oy + .26, .36 + e - .05], [x, oy - .15, .36 + e - .05]], on ? 1 : .55, !on); if (on) p(x, oy + .3, .6, 1, 4); }
      floor(p, -.8, -.9, .9, -.5, 1, .3, 3, .55);
    },
    // Rights / decision options: a branching tree from one root to many leaves
    salTree(p, l, t, o) {
      const lit = O(o, 'lit', 3), root = [-1, -.1, 0]; p(...root, 2, 5); const mids = [[-.25, .5, -.25], [-.25, -.1, .1], [-.25, -.7, -.2]]; let leafN = 0;
      mids.forEach((m, k) => { const q = arc(root, m, .08); l(q, .8, 1); p(...m, 2, 4); for (let j = 0; j < 3; j++) { const lf = [.7 + .15 * (j % 2), m[1] + (j - 1) * .26, m[2] + (j - 1) * .16], on = leafN === lit; const qq = arc(m, lf, .05); l(qq, on ? 1 : .35, !on); p(...lf, on ? 1 : 2, on ? 5 : 3); if (on) for (let i = 0; i < 24; i++) { const a = i / 24 * TAU + t * .02; p(lf[0] + .14 * Math.cos(a), lf[1] + .14 * Math.sin(a), lf[2], 1, 1.2); } leafN++; } });
      for (let k = 0; k < 6; k++) p(...at(arc(root, mids[1], .08), (t * .01 + k / 6) % 1), 1, 2);
      floor(p, -.9, -1.1, 1, -.5, .5, .3, 3, .5);
    },
    // Usage-based billing / metered feed: a pipe with a meter dial; units drop into a bin
    salPipe(p, l, t, o) {
      const R = .16; for (const k of [0, 1]) { for (const x of [-1.2, 1.2]) { } } l([[-1.2, R, 0], [.9, R, 0]], .9, 1); l([[-1.2, -R, 0], [.9, -R, 0]], .9, 1); for (let x = -1.1; x <= .9; x += .25) l(circ(x, 0, 0, R, 18, 'x'), .25, 1);
      for (let i = 0; i < 26; i++) p(mix(-1.2, .9, ((i / 26 + t * .012) % 1)), 0, 0, i % 5 === 0 ? 1 : 0, i % 5 === 0 ? 2.4 : 1.4);
      l([[-.15, R, 0], [-.15, .4, 0]], .6, 1); l(circ(-.15, .75, 0, .35, 50, 'z'), 1); l(circ(-.15, .75, -.06, .35, 50, 'z'), .3, 1);
      for (let k = 0; k <= 16; k++) { const a = Math.PI * (1.15 - k / 16 * 1.3), big = k % 4 === 0; l([[-.15 + (big ? .24 : .28) * Math.cos(a), .75 + (big ? .24 : .28) * Math.sin(a), 0], [-.15 + .32 * Math.cos(a), .75 + .32 * Math.sin(a), 0]], big ? .8 : .3, 1); }
      const na = Math.PI * (1.15 - .62 * 1.3 + .05 * Math.sin(t * .1)); l([[-.15, .75, 0], [-.15 + .27 * Math.cos(na), .75 + .27 * Math.sin(na), 0]], 1); p(-.15 + .27 * Math.cos(na), .75 + .27 * Math.sin(na), 0, 1, 3.4); p(-.15, .75, 0, 2, 4);
      l([[.9, R, 0], [1.05, R, 0], [1.05, -.3, 0]], .9, 1); l([[.9, -R, 0], [.9, -.3, 0]], .5, 1); wire(l, .98, -.58, 0, .3, .26, .2, .8, 1); for (let i = 0; i < 18; i++) p(.98 + (rnd(i) - .5) * .5, -.78 + (i % 3) * .08 + rnd(i + 4) * .08, (rnd(i + 9) - .5) * .3, 1, 1.4);
      for (let i = 0; i < 3; i++) p(.97, -.1 - ((t * .03 + i / 3) % 1) * .45, 0, 1, 2); floor(p, -.88, -1.2, 1.2, -.3, .3, .3, 3, .5);
    },
    // Ranking / comparison: a podium of three steps, the winner lit
    salPodium(p, l, t, o) {
      const lit = O(o, 'lit', 1), H = [.5, .9, .3]; const X = [-.52, 0, .52]; H.forEach((h, k) => { const on = k === lit, x = X[k]; wire(l, x, -.7 + h / 2, 0, .22, h / 2, .22, on ? 1 : .55, !on); for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) p(x + a * .09, -.7 + h, b * .09, on ? 1 : 0, on ? 1.5 : 1.15); if (on) { p(x, -.7 + h + .28, 0, 1, 5.4); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU + t * .03; p(x + .2 * Math.cos(a), -.7 + h + .28 + .2 * Math.sin(a), 0, 1, 1.2); } } else p(x, -.7 + h + .2, 0, 2, 3.4); });
      floor(p, -.7, -1.2, 1.2, -.5, .6, .26, 3, .55);
    },
    // Lost knowledge: a field of stones, each a decision that was dropped
    salStones(p, l, t, o) {
      const n = O(o, 'n', 9), lit = O(o, 'lit', 4); for (let k = 0; k < n; k++) { const x = ((k % 3) - 1) * .62 + (rnd(k) - .5) * .2, z = (Math.floor(k / 3) - 1) * .5, h = .22 + .18 * rnd(k + 9), w = .17, on = k === lit; const q = [[x - w, -.55, z], [x - w, -.55 + h, z]]; for (let i = 0; i <= 12; i++) { const a = Math.PI - i / 12 * Math.PI; q.push([x + w * Math.cos(a), -.55 + h + w * .9 * Math.sin(a), z]); } q.push([x + w, -.55, z], [x - w, -.55, z]); l(q, on ? 1 : .55, !on); l(q.map(v => [v[0], v[1], v[2] - .07]), on ? .4 : .2, 1); for (let j = 0; j < 3; j++) p(x, -.55 + h * .6 - j * .06 + .1, z, on ? 1 : 3, 1.2); if (on) p(x, -.55 + h + w + .25, z, 1, 4.4); }
      floor(p, -.55, -1.3, 1.3, -.9, .9, .18, 3, .6); for (let i = 0; i < 60; i++) { const u = (rnd(i) + t * .003) % 1; p(-1.3 + 2.6 * u, -.5 + .1 * rnd(i + 4), -.8 + 1.6 * rnd(i + 8), 3, 1.4); }
    },
    // Whole guides / series: a stack of sheets fanned open, one lit
    salStack(p, l, t, o) {
      const n = O(o, 'n', 5); for (let k = 0; k < n; k++) { const y = -.5 + k * .2, ang = (k - (n - 1) / 2) * .16 + .1 * Math.sin(t * .02), c = Math.cos(ang), s = Math.sin(ang), on = k === n - 1; const T = (x, z) => [x * c - z * s, y, x * s + z * c]; l([T(-.5, -.65), T(.5, -.65), T(.5, .65), T(-.5, .65), T(-.5, -.65)], on ? 1 : .5, !on); for (let r = 0; r < 4; r++) { const a = T(-.3, -.4 + r * .25), b = T(.3 - (r % 2) * .15, -.4 + r * .25); for (let i = 0; i <= 8; i++) p(mix(a[0], b[0], i / 8), y, mix(a[2], b[2], i / 8), on ? 1 : 3, on ? 1.4 : 1); } }
    },
    // Setting up a market: a launch pad with a rocket-less gantry: a ladder of rungs climbing to a flag-less marker
    salLadder(p, l, t, o) {
      const n = O(o, 'n', 7), lit = O(o, 'lit', 4); for (const x of [-.28, .28]) l([[x, -.8, 0], [x, .8, 0]], .9, 1); for (let k = 0; k < n; k++) { const y = -.7 + k * 1.4 / (n - 1), on = k < lit; l([[-.28, y, 0], [.28, y, 0]], on ? 1 : .45, !on); for (let i = -2; i <= 2; i++) p(i * .1, y + .04, 0, on ? 1 : 3, on ? 1.5 : 1); }
      const u = (lit - 1) / (n - 1); p(0, -.7 + u * 1.4 + .16, .05, 1, 4.6); l([[-.9, -.8, 0], [.9, -.8, 0]], .3, 1); floor(p, -.8, -1, 1, -.4, .4, .28, 3, .5);
    }
  };
  const CAM = {
    salFunnel: [-.4, .26, .98, 0, .02], salPuzzle: [-.25, .12, .95], salTag: [-.3, .14, .9, 0, 0], salFork: [-.3, .3, .94], salSwitch: [-.28, .12, .9], salRoad: [-.35, .5, 1.05, -.02, .14],
    salTicket: [-.28, .16, .86], salBooth: [-.35, .22, .78, 0, .04], salClipboard: [-.32, .12, .92], salCalc: [-.32, .12, .92], salCalendar: [-.2, .12, .88], salReport: [-.3, .1, .92],
    salTank: [-.38, .22, .74, 0, .04], salHourglass: [-.35, .14, .72], salNest: [-.4, .3, .7], salBucket: [-.4, .32, .8], salBridge: [-.3, .26, .88], salCross: [-.3, .28, .95],
    salShield: [-.3, .1, .92], salShelf: [-.3, .1, .9], salTable: [-.4, .5, .95], salClock: [-.3, .1, .9], salFan: [-.3, .3, .95], salMixer: [-.28, .22, .88],
    salPulse: [-.25, .1, .86], salBeacon: [-.35, .2, .72, 0, -.03], salTarget: [-.35, .12, .78], salCompass: [-.3, .1, .88], salMap: [-.35, .55, .84], salSorter: [-.25, .18, .86],
    salBelt: [-.4, .26, .9], salBarrier: [-.28, .2, .94], salEnvelope: [-.28, .14, .92], salCabinet: [-.5, .22, .8], salTree: [-.3, .2, .92], salPipe: [-.2, .14, .84, 0, -.04],
    salPodium: [-.38, .22, .92], salStones: [-.3, .26, 1.05], salStack: [-.4, .45, .85], salLadder: [-.4, .12, .84]
  };
  LowobCards.add(S, CAM);
})();
