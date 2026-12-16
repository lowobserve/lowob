/* models folder scenes (prefix mod). Recognizable objects drawn from article facts via options. */
(() => {
  const TAU = Math.PI * 2;
  const ease = k => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k), mix = (a, b, k) => a + (b - a) * k;
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const circ = (cx, cy, cz, r, n, ax) => { const q = []; for (let i = 0; i <= n; i++) { const a = i / n * TAU, c = r * Math.cos(a), s = r * Math.sin(a); q.push(ax === 'x' ? [cx, cy + c, cz + s] : ax === 'z' ? [cx + c, cy + s, cz] : [cx + c, cy, cz + s]); } return q; };
  const arc = (a, b, h, n = 24) => { const q = []; for (let i = 0; i <= n; i++) { const u = i / n; q.push([mix(a[0], b[0], u), mix(a[1], b[1], u) + h * 4 * u * (1 - u), mix(a[2], b[2], u)]); } return q; };
  const at = (q, u) => { const f = Math.max(0, Math.min(.9999, u)) * (q.length - 1), i = Math.floor(f), k = f - i; return [mix(q[i][0], q[i + 1][0], k), mix(q[i][1], q[i + 1][1], k), mix(q[i][2], q[i + 1][2], k)]; };
  const wire = (l, x, y, z, w, h, d, al, wh) => { const X = [x - w, x + w], Y = [y - h, y + h], Z = [z - d, z + d]; for (const b of Y) l([[X[0], b, Z[0]], [X[1], b, Z[0]], [X[1], b, Z[1]], [X[0], b, Z[1]], [X[0], b, Z[0]]], al, wh); for (const a of X) for (const c of Z) l([[a, Y[0], c], [a, Y[1], c]], al, wh); };
  const rr = (w, h, r, z, ox = 0, oy = 0, n = 6) => { const q = []; [[w - r, h - r, 0], [r - w, h - r, 1], [r - w, r - h, 2], [w - r, r - h, 3]].forEach(([x, y, k]) => { for (let i = 0; i <= n; i++) { const a = (k + i / n) * TAU / 4; q.push([ox + x + r * Math.cos(a), oy + y + r * Math.sin(a), z]); } }); q.push(q[0]); return q; };
  const row = (p, x0, x1, y, z, m, r = 1.3, st = .05) => { for (let x = x0; x <= x1 + 1e-6; x += st) p(x, y, z, m, r); };
  const rect = (x0, y0, x1, y1, z) => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [x0, y0, z]];
  const lin = (p, a, b, st, m, r) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(d / st)); for (let i = 0; i <= n; i++) { const u = i / n; p(mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u), m, r); } };
  const D = (o, k, d) => (o && o[k] != null ? o[k] : d);

  const S = {
    modChip(p, l, t, o) { const n = D(o, 'n', 7), lit = D(o, 'lit', 10), w = .55;
      l(rect(-w, 0, w, 0, 0).map(v => [v[0], 0, v[1]]), .85, 1); l([[-w, -.07, -w], [w, -.07, -w], [w, -.07, w], [-w, -.07, w], [-w, -.07, -w]], .3, 1);
      for (const [a, b] of [[-w, -w], [w, -w], [w, w], [-w, w]]) l([[a, 0, b], [a, -.07, b]], .5, 1);
      l([[-.34, .01, -.34], [.34, .01, -.34], [.34, .01, .34], [-.34, .01, .34], [-.34, .01, -.34]], 1);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const k = i * 6 + j, on = ((k * 7) % 36) < lit; p(-.25 + i * .1, .01, -.25 + j * .1, on ? 1 : 0, on ? 2 : 1.2); }
      for (let i = 0; i < n; i++) { const u = -w + .12 + i * (2 * w - .24) / (n - 1); for (let k = 1; k <= 3; k++) { const d = w + k * .06; p(u, -.03, -d, 0, 1.3); p(u, -.03, d, 0, 1.3); p(-d, -.03, u, 0, 1.3); p(d, -.03, u, 0, 1.3); } }
      p(w + .2, -.03, -w + .12 + 2 * (2 * w - .24) / (n - 1) * 0 + (((t * .08) % 1) * (2 * w - .24)), 1, 3); },
    modLayers(p, l, t, o) { const L = D(o, 'n', 4), cnt = [3, 5, 5, 4, 3], X = i => -.85 + i * 1.7 / (L - 1), N = (i, j) => { const c = cnt[i % 5]; return [X(i), (j - (c - 1) / 2) * .3, (i % 2 ? .1 : -.1) + (j % 2) * .06]; };
      for (let i = 0; i < L; i++) for (let j = 0; j < cnt[i % 5]; j++) p(...N(i, j), 0, 4);
      for (let i = 0; i < L - 1; i++) for (let j = 0; j < cnt[i % 5]; j++) for (let k = 0; k < cnt[(i + 1) % 5]; k++) if ((j + k + i) % 3 === 0 || Math.abs(j - k) < 1 && k % 2 === 0) l([N(i, j), N(i + 1, k)], .2, 1);
      const path = []; for (let i = 0; i < L; i++) path.push(N(i, Math.min(cnt[i % 5] - 1, (i * 2 + 1) % cnt[i % 5]))); l(path, 1); path.forEach(v => p(...v, 1, 5)); p(...at(path, (t * .03) % 1), 2, 3); },
    modRetrieval(p, l, t, o) { const n = D(o, 'n', 6), hit = D(o, 'hit', 3), M = [.8, 0, 0];
      for (let i = 0; i < n; i++) { const z = (i % 2) * .12, on = i < hit, x = -1.0 + i * .2; l(rect(x - .08, -.3, x + .08, .3, z), on ? .9 : .3, !on); for (let k = 0; k < 5; k++) row(p, x - .05, x + .05 - (k % 2) * .03, .2 - k * .1, z, on ? 1 : 0, 1, .03); if (on) { const q = arc([x, .3, z], [M[0] - .2, .1, 0], .3); l(q, .85); p(...at(q, (t * .05 + i * .3) % 1), 1, 3); } }
      l(circ(M[0], 0, 0, .22, 40, 'x'), 1); l(circ(M[0], 0, 0, .22, 40, 'z'), .5); l(circ(M[0], 0, 0, .22, 40), .5); p(...M, 2, 5); },
    modTrace(p, l, t, o) { const n = D(o, 'n', 7), slow = D(o, 'slow', 3); let x0 = -.85;
      for (let i = 0; i <= 10; i++) { const x = -.9 + i * .18; l([[x, -.62, 0], [x, .62, 0]], .1, 1); }
      for (let i = 0; i < n; i++) { const y = .52 - i * (1.04 / Math.max(1, n - 1)), w = i === 0 ? 1.7 : .35 + rnd(i * 3) * .6, st = i === 0 ? -.9 : x0 + .02, on = i === slow; if (i) x0 = Math.min(.55, st + (w * .35)); row(p, st, st + w, y, 0, on ? 1 : 0, on ? 2.1 : 1.5, .045); p(st, y, 0, on ? 1 : 2, 3); p(st + w, y, 0, on ? 1 : 2, 3); if (i) l([[st, y, 0], [st, y + 1.04 / Math.max(1, n - 1), 0]], .3, 1); }
      p(-.9 + ((t * .02) % 1) * 1.7, -.7, .05, 1, 2.6); },
    modChecklist(p, l, t, o) { const R = D(o, 'r', 8), C = D(o, 'c', 4), fail = D(o, 'fail', 5); let k = 0;
      l(rect(-.95, -.62, .95, .62, 0), .6, 1);
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++, k++) { const x = -.6 + c * (1.2 / Math.max(1, C - 1)), y = .46 - r * (.92 / Math.max(1, R - 1)), bad = (k * 11 + 3) % (R * C) < fail; if (bad) l(circ(x, y, 0, .05, 12, 'z'), .6, 1); else p(x, y, 0, 1, 3); }
      for (let r = 0; r < R; r++) row(p, -.88, -.78, .46 - r * (.92 / Math.max(1, R - 1)), 0, 3, 1, .05);
      const pass = 1 - fail / (R * C); l([[.78, -.52, 0], [.78, .52, 0]], .3, 1); l([[.78, -.52, 0], [.78, -.52 + 1.04 * pass, 0]], 1); p(.78, -.52 + 1.04 * pass, 0, 1, 5); },
    modSwitch(p, l, t, o) { const n = D(o, 'n', 3), pick = D(o, 'pick', 1), F = -.05, G = .075, sp = Math.min(n === 2 ? .7 : .5, 1.36 / Math.max(1, n - 1)); // railway points seen from above: rails, sleepers, one lit route with a train on it
      const Z = i => (i - (n - 1) / 2) * sp, br = i => { const q = []; for (let k = 0; k <= 40; k++) { const u = k / 40, w = ease(Math.max(0, (u - .28) / .5)); q.push([-1.1 + u * 2.1, F, Z(i) * w]); } return q; };
      const off = (q, d) => q.map((v, k) => { const a = q[Math.max(0, k - 1)], b = q[Math.min(q.length - 1, k + 1)], x = b[0] - a[0], z = b[2] - a[2], m = Math.hypot(x, z); return [v[0] - z / m * d, v[1], v[2] + x / m * d]; });
      for (let i = 0; i < n; i++) { if (i === pick) continue; const q = br(i).slice(11), a = off(q, G), b = off(q, -G); l(a, .8, 1); l(b, .8, 1); const c = off(q, G * 1.7), d = off(q, -G * 1.7); for (let k = 5; k < q.length; k += 2) l([c[k], d[k]], .4, 1); const e = q[q.length - 1]; l([[e[0], F, e[2] - .12], [e[0], F + .16, e[2] - .12], [e[0], F + .16, e[2] + .12], [e[0], F, e[2] + .12]], .9, 1); p(e[0], F + .16, e[2], 2, 3.4); }
      const q = br(pick), a = off(q, G), b = off(q, -G), c = off(q, G * 1.8), d = off(q, -G * 1.8); l(a, 1); l(b, 1); for (let k = 0; k < q.length; k++) { l([c[k], d[k]], .5); } const e = q[40]; l([[e[0], F, e[2] - .12], [e[0], F + .2, e[2] - .12], [e[0], F + .2, e[2] + .12], [e[0], F, e[2] + .12]], 1); p(e[0], F + .2, e[2], 1, 5);
      const car = (u, hot) => { const v = at(q, u), w = at(q, Math.min(.999, u + .02)), g = Math.atan2(w[2] - v[2], w[0] - v[0]), C = Math.cos(g), S2 = Math.sin(g), P = (x, y, z) => [v[0] + x * C - z * S2, F + .03 + y, v[2] + x * S2 + z * C]; for (const y of [0, .17]) l([P(-.15, y, -.09), P(.15, y, -.09), P(.15, y, .09), P(-.15, y, .09), P(-.15, y, -.09)], 1, 1); for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) l([P(x * .15, 0, z * .09), P(x * .15, .17, z * .09)], 1, 1); for (let i = -2; i <= 2; i++) for (const y of [.06, .12]) p(...P(i * .055, y, .09), 2, 1.6); for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) p(...P(i * .055, .17, j * .055), hot ? 1 : 0, 1.6); };
      const u = .2 + .66 * ((t * .012 + .1) % 1); car(u, 1); car(u - .15, 0); p(...at(q, Math.min(.99, u + .07)), 2, 3.6); },
    modPatch(p, l, t, o) { const n = D(o, 'n', 5), C = 8; l(rect(-.95, -.4, .95, .4, 0), .8, 1); l(rect(-.95, -.4, .95, .4, -.06), .3, 1);
      const S = (r, c) => [-.72 + c * .205, .2 - r * .4, 0]; for (let r = 0; r < 2; r++) for (let c = 0; c < C; c++) { p(...S(r, c), 0, 4); l(circ(S(r, c)[0], S(r, c)[1], 0, .06, 12, 'z'), .35, 1); }
      for (let i = 0; i < n; i++) { const a = S(0, (i * 3) % C), b = S(1, (i * 3 + 2 + i) % C), q = arc([a[0], a[1], .02], [b[0], b[1], .02], .3 + .12 * (i % 3)); q.forEach(v => v[2] = .02 + .3 * Math.sin(Math.PI * (q.indexOf(v)) / 24)); l(q, i === 1 ? 1 : .6, i !== 1); p(...at(q, (t * .04 + i * .2) % 1), i === 1 ? 1 : 2, 2.6); } },
    modCalendar(p, l, t, o) { const day = D(o, 'at', 17), marks = D(o, 'mark', []), past = D(o, 'past', 0); l(rect(-.85, -.6, .85, .55, 0), .8, 1); l(rect(-.85, .38, .85, .55, 0), .4, 1);
      for (const x of [-.45, .45]) { l(circ(x, .62, 0, .05, 10, 'x'), .9); l([[x, .5, 0], [x, .68, 0]], .8); }
      for (let i = 0; i < 35; i++) { const c = i % 7, r = Math.floor(i / 7), x = -.66 + c * .22, y = .24 - r * .2, on = i === day, mk = marks.includes(i), gone = i < past; if (on) { l(rect(x - .09, y - .08, x + .09, y + .08, 0), 1); p(x, y, 0, 1, 5); } else if (mk) { p(x, y, 0, 1, 5); } else p(x, y, 0, gone ? 3 : 0, gone ? 2.2 : 2.6); } },
    modDrift(p, l, t, o) { const d = D(o, 'd', .55), up = D(o, 'up', 1); l([[-.95, -.55, 0], [-.95, .6, 0]], .5, 1); l([[-.95, -.55, 0], [.95, -.55, 0]], .5, 1);
      l([[-.9, .1, 0], [.9, .1, 0]], .4, 1); l([[-.9, .3, 0], [.9, .3, 0]], .2, 1); l([[-.9, -.1, 0], [.9, -.1, 0]], .2, 1);
      const q = []; for (let i = 0; i <= 40; i++) { const u = i / 40; q.push([-.9 + u * 1.8, .1 + up * d * Math.pow(Math.max(0, u - .35), 1.6) * 1.5 + .03 * Math.sin(u * 20), (u - .5) * .1]); } l(q, 1);
      for (let i = 0; i <= 28; i++) { const u = i / 28; p(-.9 + u * 1.8, .1, 0, 0, 1.3); p(...q[Math.round(u * 40)], 1, 1.6); } p(...q[40], 1, 5.4); p(...at(q, (t * .02) % 1), 2, 2.4); },
    modPrefix(p, l, t, o) { const n = D(o, 'n', 6), lit = D(o, 'lit', 4);
      for (let i = 0; i < n; i++) { const y = -.62 + i * .24, c = i < lit; wire(l, 0, y, 0, .6, .085, .32, c ? .8 : .4, !c); for (let a = 0; a < 7; a++) for (let b = 0; b < 3; b++) p(-.5 + a * .17, y, -.2 + b * .2, c ? 1 : 2, c ? 1.4 : 1.2); }
      const q = [[.8, -.6, 0], [.95, -.6 + lit * .24 - .12, 0]]; l([[.78, -.7, 0], [.78, -.62 + lit * .24, 0]], 1); p(.78, -.62 + lit * .24, 0, 1, 4.6); },
    modPadlock(p, l, t, o) { const open = D(o, 'open', 0); const w = .5, h = .36, d = .18, y = -.2;
      wire(l, 0, y, 0, w, h, d, .9, 0); for (let a = 0; a < 8; a++) for (let b = 0; b < 6; b++) p(-.44 + a * .126, y - .3 + b * .12, d, 0, 1.2);
      const up = open ? .22 : 0, sh = []; for (let i = 0; i <= 30; i++) { const a = Math.PI * i / 30; sh.push([.3 * Math.cos(a), y + h + .08 + up + .36 * Math.sin(a) * (a > 0 ? 1 : 1), 0]); } l(sh, 1);
      for (const s of [-1, 1]) l([[s * .3, y + h, 0], [s * .3, y + h + .08 + up, 0]], 1);
      p(0, y + .06, d, 1, 6); l(circ(0, y + .06, d, .1, 20, 'z'), 1); l([[0, y + .0, d], [0, y - .22, d]], 1); p(...at(sh, (t * .02) % 1), 1, 3); },
    modShield(p, l, t, o) { const n = D(o, 'n', 5), P = []; for (let i = 0; i <= 40; i++) { const u = i / 40, a = u * TAU; } 
      const out = [[-.55, .55], [0, .68], [.55, .55], [.55, -.02], [.3, -.38], [0, -.68], [-.3, -.38], [-.55, -.02], [-.55, .55]].map(v => [v[0] * .9, v[1], 0]); l(out, 1); l(out.map(v => [v[0] * .8, v[1] * .8 - .02, -.12]), .3, 1);
      for (let i = -4; i <= 4; i++) for (let j = -6; j <= 6; j++) { const x = i * .1, y = j * .09 + .0, ok = Math.abs(x) < .45 && y < .55 - (Math.abs(x) > .0 ? 0 : 0) && y > -.55 + Math.abs(x) * 1.2; if (ok) p(x * .9, y, 0, Math.abs(i) < 1 && j > -3 ? 1 : 0, Math.abs(i) < 1 && j > -3 ? 1.5 : 1.1); }
      for (let k = 0; k < n; k++) { const y = (k - (n - 1) / 2) * .26, a = [-1.1, y, .1], b = [-.6, y * .8, 0.05], u = (t * .03 + k * .21) % 1, hit = u > .5; l([a, b], .25, 1); p(mix(a[0], b[0], Math.min(1, u * 2)), mix(a[1], b[1], Math.min(1, u * 2)), .1, hit ? 3 : 2, 2.4); if (hit) { p(-.7 - (u - .5) * .6, y * .8 + (u - .5) * (k % 2 ? 1 : -1) * .6, .1, 1, 1.8); } } },
    modVectors(p, l, t, o) { const K = D(o, 'k', 4), B = .72, C = [[-.34, .26, .2, .29], [.4, .32, -.3, .25], [.36, -.32, .3, .25], [-.36, -.36, -.34, .22]]; // a glass box of meaning: groups of like things, and one lit question tied to its nearest neighbors
      wire(l, 0, 0, 0, B * 1.15, B * .84, B, .5, 1); for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) p(i * .2, -B * .84, j * .17, 3, 1);
      C.forEach(([x, y, z, r], c) => { const pts = []; for (let i = 0; i < 44; i++) { const b = 1 - 2 * (i + .5) / 44, s = Math.sqrt(1 - b * b), a = i * 2.4 + t * .03, q = r * (.55 + .45 * rnd(i + c * 50)); const v = [x + q * s * Math.cos(a), y + q * b, z + q * s * Math.sin(a)]; pts.push(v); p(...v, c ? 0 : 2, c ? 1.9 : 2.2); } l(circ(x, y, z, r * 1.12, 40, 'z'), c ? .5 : .9, c > 0); l(circ(x, y, z, r * 1.12, 40), c ? .3 : .6, c > 0);
        if (!c) { const Q = [x + .02, y - .02, z + .04]; pts.map((v, i) => [(v[2] < z - .05 ? 9 : 0) + Math.abs(i % 11 - 4) * .1 + rnd(i) * .2, v]).sort((a, b) => a[0] - b[0]).slice(0, K + 2).forEach(([, v]) => { l([Q, v], 1); p(...v, 1, 3.6); }); p(...Q, 1, 7.5); const f = [1.02, .02, .62], q = arc(f, Q, .12, 24); l(q, .9); p(...f, 2, 4.4); p(...at(q, (t * .06) % 1), 1, 3.6); } else l([[x, y, z], [C[0][0], C[0][1], C[0][2]]], .14, 1); }); },
    modDatabase(p, l, t, o) { const n = D(o, 'n', 4), rev = D(o, 'back', 0);
      for (let k = 0; k < 3; k++) { const y = .35 - k * .26; l(circ(-.65, y, 0, .34, 40), k === 0 ? 1 : .6, k !== 0); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; p(-.65 + .34 * Math.cos(a), y - .13, .34 * Math.sin(a), 0, 1.1); } }
      for (const s of [-1, 1]) l([[-.65 + s * .34, .35, 0], [-.65 + s * .34, -.17, 0]], .7, 1); l(circ(-.65, -.17, 0, .34, 40), .5, 1);
      for (let i = 0; i < n; i++) { const y = (i - (n - 1) / 2) * .38, a = [-.3, .0, 0], b = [.5, y, 0], q = arc(a, b, 0, 20); l(q, .8); wire(l, .7, y, 0, .15, .12, .12, .8, 1); row(p, .6, .8, y, .13, 0, 1.2, .05); p(...at(rev ? q.slice().reverse() : q, (t * .04 + i * .24) % 1), 1, 3.2); }
      p(-.3, 0, 0, 2, 4); },
    modPinned(p, l, t, o) { const n = D(o, 'n', 3);
      l(rect(-.85, .32, .85, .62, 0), 1); for (let k = 0; k < 2; k++) row(p, -.78, .6 - k * .35, .52 - k * .12, 0, 1, 1.8, .045); p(-.9, .47, 0, 1, 5);
      for (let i = 0; i < n; i++) { const y = .0 - i * .3, left = i % 2 === 0, x = left ? -.35 : .3; l(rr(.45, .12, .08, 0, x, y), .7, 1); row(p, x - .3, x + .2, y, 0, 0, 1.3, .05); l([[x, .32, 0], [x, y + .12, 0]], .25); p(x, mix(.32, y + .12, (t * .03 + i * .3) % 1), 0, 1, 2.2); } },
    modSchema(p, l, t, o) { const R = D(o, 'r', 4), C = D(o, 'c', 4); for (let i = 0; i < 44; i++) { const x = -.95 + rnd(i) * .6, y = (rnd(i + 40) - .5) * 1.0 + .04 * Math.sin(t * .1 + i), z = (rnd(i + 80) - .5) * .6; p(x, y, z, 0, 1.4); }
      const g = (r, c) => [.15 + c * .22, .34 - r * .22, 0]; l(rect(.0, -.5, .9, .5, 0).map(v => v), .8, 1); l([[-.1, .5, 0], [.0, .5, 0]], .5, 1);
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const [x, y] = g(r, c), on = (r + c) % 3 !== 1; l(rect(x - .07, y - .07, x + .07, y + .07, 0), on ? 1 : .35, !on); if (on) p(x, y, 0, 1, 2.3); }
      for (let k = 0; k < 4; k++) { const q = [[-.4, (k - 1.5) * .22, 0], [-.02, (k - 1.5) * .12, 0]]; l(q, .25, 1); p(...at(q, (t * .05 + k * .25) % 1), 2, 2.2); } },
    modGears(p, l, t, o) { const n = D(o, 'n', 3), G = [[-.5, -.15, .42, 12, 1], [.18, .3, .3, 9, -1.33], [.78, -.1, .26, 8, 1.5], [.1, -.55, .2, 6, -2]].slice(0, n);
      G.forEach(([cx, cy, R, tt, s], gi) => { const pts = []; for (let i = 0; i <= tt * 4; i++) { const a = s * t * .04 + i / (tt * 4) * TAU, r = (i % 4 === 1 || i % 4 === 2) ? R + .075 : R; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a), 0]); } l(pts, gi === 1 ? 1 : .8, gi !== 1);
        for (let i = 0; i < tt * 2; i++) { const a = s * t * .04 + i / (tt * 2) * TAU; p(cx + R * .55 * Math.cos(a), cy + R * .55 * Math.sin(a), 0, gi === 1 ? 1 : 0, 1.3); } p(cx, cy, 0, gi === 1 ? 1 : 2, 4); l(circ(cx, cy, 0, R * .25, 14, 'z'), .5, 1); }); },
    modOpenBox(p, l, t, o) { const n = D(o, 'n', 18); const w = .5, h = .3; wire(l, 0, -.4, 0, w, h * .6, w * .8, .7, 1);
      l([[-w, -.4 + .18, w * .8], [-w - .1, .1, w * .8 + .12], [w + .1, .1, w * .8 + .12], [w, -.4 + .18, w * .8]], .9); l([[-w, -.4 + .18, -w * .8], [-w - .1, .1, -w * .8 - .12], [w + .1, .1, -w * .8 - .12], [w, -.4 + .18, -w * .8]], .9);
      for (let i = 0; i < n; i++) { const u = (rnd(i) + t * .012) % 1, x = (rnd(i + 20) - .5) * .8, z = (rnd(i + 50) - .5) * .6, y = -.2 + u * .95; p(x * (1 + u * .3), y, z, u > .5 ? 1 : 0, 1.4 + u); }
      p(0, .65, 0, 1, 4); },
    modTag(p, l, t, o) { const n = D(o, 'n', 3), k0 = D(o, 'hi', 0);
      for (let i = n - 1; i >= 0; i--) { const a = (i - (n - 1) / 2) * .22, cx = (i - (n - 1) / 2) * .55, on = i === k0, ca = Math.cos(a), sa = Math.sin(a), pts = [[-.3, .5], [.25, .5], [.45, .3], [.45, -.5], [-.3, -.5]].map(v => [cx + v[0] * ca - (v[1] - .35) * sa, .35 + v[0] * sa + (v[1] - .35) * ca, i * .06]); pts.push(pts[0]); l(pts, on ? 1 : .55, !on); const hx = cx + .3 * ca - .15 * sa, hy = .35 + .3 * sa + .15 * ca; p(hx, hy, i * .06, on ? 1 : 2, 4); for (let r = 0; r < 4; r++) for (let x = -.2; x < .25 - (r % 2) * .15; x += .05) p(cx + x * ca - (.1 - r * .17 - .35) * sa, .35 + x * sa + (.1 - r * .17 - .35) * ca, i * .06, on ? 1 : 0, 1.3); }
      },
    modScales(p, l, t, o) { const tilt = D(o, 'tilt', .12) + .01 * Math.sin(t * .15), A = D(o, 'a', 14), B = D(o, 'b', 8), c = Math.cos(tilt), s = Math.sin(tilt), top = .5, Bm = x => [x * c, top + x * s, 0];
      l([[0, -.68, 0], [0, top, 0]], .9, 1); for (let k = 0; k < 16; k++) p(0, -.65 + k * .07, 0, 0, 1.2); l([[-.3, -.7, 0], [.3, -.7, 0], [.2, -.62, 0], [-.2, -.62, 0], [-.3, -.7, 0]], .6, 1);
      l([Bm(-.8), Bm(.8)], 1); p(0, top, 0, 2, 4.4);
      [[-.8, A, 1], [.8, B, 0]].forEach(([x, cnt, hv], k) => { const e = Bm(x), py = e[1] - .55; for (const dz of [-.2, 0, .2]) l([e, [e[0] + (dz ? (x < 0 ? 0 : 0) : 0), py, dz]], .35, 1); l(circ(e[0], py, 0, .3, 30), k ? .6 : 1, k); for (let i = 0; i < cnt; i++) { const a = i % 5 - 2, b = Math.floor(i / 5); p(e[0] + a * .09, py + .04 + b * .08, (rnd(i + k * 9) - .5) * .2, k ? 0 : 1, 1.5); } }); },
    modGavel(p, l, t, o) { const g = .42 + .07 * Math.sin(t * .2), c = Math.cos(g), s = Math.sin(g), pv = [.84, -.08, 0]; // the handle turns about its far end; the head hangs over the block
      const T = (u, v, z) => [pv[0] - u * c + v * s, pv[1] + u * s + v * c, z], U = 1.08, turn = (R, f, n, al, wh, m) => { R.forEach(([a, r]) => l([...Array(n + 1)].map((_, i) => f(a, r, i / n * TAU)), al, wh)); for (let i = 0; i < 8; i++) l(R.map(([a, r]) => f(a, r, i / 8 * TAU)), al * .45, wh); for (let i = 0; i < R.length - 1; i++) for (let j = 1; j < 3; j++) for (let k = 0; k < 20; k++) p(...f(mix(R[i][0], R[i + 1][0], j / 3), mix(R[i][1], R[i + 1][1], j / 3), k / 20 * TAU), m, 1.2); };
      turn([[0, .03], [.04, .055], [.12, .05], [.3, .035], [.62, .032], [.9, .04]], (a, r, b) => T(a, r * Math.cos(b), r * Math.sin(b)), 16, .9, 1, 0);
      const hd = (a, r, b) => T(U + r * Math.cos(b), a, r * Math.sin(b)); turn([[-.36, .17], [-.3, .2], [-.22, .2], [-.18, .165], [.18, .165], [.22, .2], [.3, .2], [.36, .17]], hd, 30, 1, 0, 1);
      for (const a of [-.36, .36]) for (let i = 1; i < 4; i++) for (let k = 0; k < i * 6; k++) p(...hd(a, .17 * i / 4, k / (i * 6) * TAU), 1, 1.2);
      const bx = T(U, 0, 0)[0] - .2; for (const [y, r, a] of [[-.56, .34, 1], [-.64, .34, .6], [-.64, .42, .9], [-.72, .42, .6]]) l(circ(bx, y, 0, r, 50), a, 1); for (let i = 1; i < 5; i++) for (let k = 0; k < i * 9; k++) { const a = k / (i * 9) * TAU; p(bx + .31 * i / 4 * Math.cos(a), -.56, .31 * i / 4 * Math.sin(a), 0, 1.1); } for (let k = 0; k < 40; k++) { const a = k / 40 * TAU; p(bx + .42 * Math.cos(a), -.68, .42 * Math.sin(a), 0, 1.1); p(bx + .34 * Math.cos(a), -.6, .34 * Math.sin(a), 0, 1); } l(circ(bx, -.56, 0, .2, 40), .7); },
    modClipboard(p, l, t, o) { const n = D(o, 'n', 6), tick = D(o, 'tick', 4);
      l(rr(.6, .78, .06, 0, 0, -.05), .9, 1); l(rr(.6, .78, .06, -.07, 0, -.05), .3, 1); l(rr(.2, .09, .03, .04, 0, .7), 1); p(0, .8, .05, 2, 3);
      for (let i = 0; i < n; i++) { const y = .5 - i * .22, on = i < tick; l(rect(-.43, y - .05, -.33, y + .05, .01), on ? 1 : .4, !on); if (on) l([[-.42, y, .01], [-.38, y - .04, .01], [-.33, y + .05, .01]], 1); row(p, -.2, .42 - (i % 3) * .1, y, .01, on ? 0 : 3, 1.3, .05); }
      l(circ(.28, -.58, .03, .13, 24, 'z'), 1); p(.28, -.58, .03, 1, 3); },
    modTemple(p, l, t, o) { const n = D(o, 'n', 5), lit = D(o, 'lit', 2);
      for (let k = 0; k < 3; k++) l(rect(-.9 + k * .08, -.7 + k * .07, .9 - k * .08, -.63 + k * .07, 0), .5, 1);
      for (let i = 0; i < n; i++) { const x = -.68 + i * 1.36 / (n - 1), on = i === lit; for (const dx of [-.05, .05]) l([[x + dx, -.5, 0], [x + dx, .15, 0]], on ? .9 : .5, !on); for (let k = 0; k < 14; k++) p(x, -.5 + k * .047, 0, on ? 1 : 0, on ? 1.6 : 1.2); }
      l(rect(-.8, .15, .8, .26, 0), .9, 1); l([[-.88, .26, 0], [0, .72, 0], [.88, .26, 0], [-.88, .26, 0]], 1); p(0, .5, 0, 1, 4.6); for (let i = -4; i <= 4; i++) p(i * .1, .3 + (4 - Math.abs(i)) * .035, 0, 1, 1.2); },
    modBook(p, l, t, o) { const n = D(o, 'n', 7), hi = D(o, 'hi', 3), lift = x => .14 * (1 - Math.min(1, Math.abs(x) / .85));
      for (const s of [-1, 1]) { const q = [[0, lift(0), -.55], [s * .85, lift(.85), -.55], [s * .85, lift(.85), .55], [0, lift(0), .55], [0, lift(0), -.55]]; l(q, .9, 1); l(q.map(v => [v[0] * 1, v[1] - .06, v[2]]), .3, 1);
        for (let i = 0; i < n; i++) { const z = -.4 + i * .8 / (n - 1), on = s > 0 && i >= hi && i < hi + 3; for (let x = .1; x < .72 - (i % 3) * .1; x += .05) p(s * x, lift(x) + .01, z, on ? 1 : 0, on ? 1.8 : 1.2); } }
      p(0, .14, 0, 2, 3); },
    modPen(p, l, t, o) { const n = D(o, 'n', 4); l(rect(-.7, -.2, .7, -.2, 0).map(v => [v[0], -.4, v[1] === -.2 ? -.6 : .6]), .6, 1);
      for (let x = -.7; x <= .71; x += .1) for (let z = -.6; z <= .61; z += .12) p(x, -.4, z, 3, .9);
      for (const h of [-.4, -.22]) l([[-.7, h, -.6], [.7, h, -.6], [.7, h, .6], [-.7, h, .6], [-.7, h, -.6]], h < -.3 ? .9 : .55, 0);
      for (const [x, z] of [[-.7, -.6], [.7, -.6], [.7, .6], [-.7, .6]]) l([[x, -.4, z], [x, -.22, z]], .9);
      for (let i = 0; i < n; i++) { const x = -.45 + (i % 3) * .45, z = -.3 + Math.floor(i / 3) * .5 + (i % 2) * .08; wire(l, x, -.3 + .04 * Math.sin(t * .1 + i), z, .1, .1, .1, .9); p(x, -.3, z, 1, 3); }
      wire(l, 1.1, -.3, .2, .09, .09, .09, .35, 1); p(1.1, -.3, .2, 2, 2); },
    modFilter(p, l, t, o) { const n = D(o, 'n', 26), keep = D(o, 'keep', 5);
      for (let k = 0; k < 6; k++) { const y = .6 - k * .17, r = .6 - k * .09; l(circ(0, y, 0, r, 40), k === 0 ? 1 : .4 + k * .05, k !== 0); }
      for (const a of [0, 1.57, 3.14, 4.71]) l([[.6 * Math.cos(a), .6, .6 * Math.sin(a)], [.12 * Math.cos(a), -.25, .12 * Math.sin(a)]], .6, 1);
      for (let i = 0; i < n; i++) { const u = (rnd(i) + t * .01) % 1, y = .95 - u * .75, r = Math.max(0, .5 - Math.max(0, .95 - y - .0) * .7) * rnd(i + 30), a = rnd(i + 60) * TAU; p(r * Math.cos(a), y, r * Math.sin(a), 0, 1.5); }
      for (let i = 0; i < keep; i++) { const u = (i / keep + t * .015) % 1; p(0, -.3 - u * .4, 0, 1, 2.8); } p(0, -.72, 0, 1, 5); },
    modEye(p, l, t, o) { const up = [], dn = []; for (let i = 0; i <= 30; i++) { const u = i / 30, x = -.9 + u * 1.8, h = .42 * Math.sin(Math.PI * u); up.push([x, h, 0]); dn.push([x, -h * .75, 0]); } l(up, 1); l(dn, .8, 1);
      const lk = D(o, 'look', .05) * Math.sin(t * .1); l(circ(lk, 0, .02, .26, 36, 'z'), 1); l(circ(lk, 0, .02, .16, 28, 'z'), .5, 1); p(lk, 0, .03, 2, 7); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; p(lk + .21 * Math.cos(a), .21 * Math.sin(a), .02, 1, 1.5); }
      for (let i = 1; i < 14; i++) { const u = i / 14, x = -.9 + u * 1.8; p(x * 1.0, .42 * Math.sin(Math.PI * u) + .08, 0, 0, 1.2); p(x, .48 * Math.sin(Math.PI * u) + .2, 0, 3, 1); } },
    modKey(p, l, t, o) { const teeth = D(o, 'teeth', 4); l(circ(-.55, 0, 0, .33, 36, 'z'), 1); l(circ(-.55, 0, 0, .13, 20, 'z'), .7, 1); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; p(-.55 + .23 * Math.cos(a), .23 * Math.sin(a), 0, 0, 1.2); }
      for (const dy of [-.06, .06]) l([[-.22, dy, 0], [.85, dy, 0]], .9, 1); const q = [[.85, .04, 0]]; for (let i = 0; i < teeth; i++) { const x = .75 - i * .15; q.push([x, -.04 - (i % 2 ? .1 : .22), 0], [x - .08, -.04 - (i % 2 ? .1 : .22), 0], [x - .08, -.04, 0]); } l([[.85, -.06, 0], [.85, -.3, 0], [.72, -.3, 0], [.72, -.06, 0]], 1); l([[.6, -.06, 0], [.6, -.2, 0], [.48, -.2, 0], [.48, -.06, 0]], 1); l([[.36, -.06, 0], [.36, -.34, 0], [.24, -.34, 0], [.24, -.06, 0]], 1); row(p, -.2, .8, 0, 0, 1, 1.4, .06); p(.78, -.3, 0, 1, 4); p(-.55, 0, 0, 2, 4); },
    modPyramid(p, l, t, o) { const lit = D(o, 'lit', 1), n = 4; for (let i = 0; i < n; i++) { const y = .5 - i * .3, w = .22 + i * .2, on = i === lit; wire(l, 0, y, 0, w, .09, w * .8, on ? 1 : .5, !on); for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) p(a * w * .38, y + .09, b * w * .3, on ? 1 : 0, on ? 1.9 : 1.1); }
      p(0, .72, 0, 1, 3.6); p(0, .72 + .05 * Math.sin(t * .2), 0, 2, 1.5); },
    modBars(p, l, t, o) { const v = D(o, 'v', [3, 5, 4, 7, 6]), s = D(o, 's', null), hi = D(o, 'hi', -1), line = D(o, 'line', null), n = v.length, tot = v.map((a, i) => a + (s ? s[i] : 0)), mx = Math.max(...tot, line || 0), H = 1.2, X = i => -.85 + (n === 1 ? .85 : i * 1.7 / (n - 1)), w = Math.min(.16, .8 / n);
      l([[-1, -.6, -.2], [1, -.6, -.2], [1, -.6, .3], [-1, -.6, .3], [-1, -.6, -.2]], .35, 1);
      v.forEach((a, i) => { const h = a / mx * H, x = X(i), on = i === hi, m = on ? 1 : 0; const steps = Math.max(2, Math.round(h / .06)); for (let k = 0; k <= steps; k++) for (const dx of [-w * .7, 0, w * .7]) p(x + dx, -.6 + k * h / steps, 0, m, on ? 1.7 : 1.3); l(rect(x - w, -.6, x + w, -.6 + h, 0), on ? 1 : .6, !on); l(rect(x - w, -.6, x + w, -.6 + h, -.14), .2, 1);
        if (s) { const h2 = s[i] / mx * H, st = Math.max(2, Math.round(h2 / .06)); for (let k = 0; k <= st; k++) for (const dx of [-w * .7, 0, w * .7]) p(x + dx, -.6 + h + k * h2 / st, 0, 1, 1.7); l(rect(x - w, -.6 + h, x + w, -.6 + h + h2, 0), 1); p(x, -.6 + h + h2 + .06, 0, 1, 3.6); } else if (on) p(x, -.6 + h + .07, 0, 1, 4); else p(x, -.6 + h + .06, 0, 2, 2.4); });
      if (line) { const y = -.6 + line / mx * H; l([[-1, y, 0], [1, y, 0]], .5, 1); for (let x = -1; x <= 1; x += .1) p(x, y, 0, 2, 1.2); } },
    modTank(p, l, t, o) { const cap = D(o, 'cap', .7), lvl = D(o, 'lvl', 1.05) + .01 * Math.sin(t * .1), r = .38, H = 1.0, y0 = -.55;
      l(circ(0, y0, 0, r, 40), .8, 1); l(circ(0, y0 + H, 0, r, 40), .6, 1); for (const s of [-1, 1]) l([[s * r, y0, 0], [s * r, y0 + H, 0]], .7, 1);
      const top = Math.min(lvl, 1) * H; for (let y = 0; y <= top + 1e-6; y += .07) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + y * 3; p(.85 * r * Math.cos(a), y0 + y, .85 * r * Math.sin(a), y > cap * H ? 1 : 0, y > cap * H ? 1.8 : 1.3); }
      l(circ(0, y0 + cap * H, 0, r * 1.15, 40), 1); if (lvl > 1) for (let i = 0; i < 10; i++) { const u = (rnd(i) + t * .02) % 1; p(r * (.9 + u * 1.2), y0 + H - u * u * .6, (rnd(i + 5) - .5) * .3, 1, 2); }
      l(circ(0, y0 + Math.min(lvl, 1) * H, 0, r * .85, 30), 1); p(r * 1.15, y0 + cap * H, 0, 2, 3.4); },
    modSliders(p, l, t, o) { const v = D(o, 'v', [.7, .35, .55, .2]), hi = D(o, 'hi', 1), n = v.length; l(rr(.95, .72, .08, 0), .7, 1);
      v.forEach((a, i) => { const y = .45 - i * .9 / Math.max(1, n - 1), x = -.7 + a * 1.4, on = i === hi; l([[-.7, y, 0], [.7, y, 0]], .35, 1); for (let k = 0; k <= 10; k++) p(-.7 + k * .14, y - .06, 0, 3, 1); row(p, -.7, x, y, 0, 1, on ? 2 : 1.5, .05); l(rect(x - .05, y - .1, x + .05, y + .1, 0), on ? 1 : .8, !on); p(x, y, .02, on ? 1 : 2, on ? 4 : 2.6); }); },
    modReceipt(p, l, t, o) { const n = D(o, 'n', 8), hi = D(o, 'hi', 3), Z = y => .12 * Math.sin(y * 2.4 + 1), W = .45, top = .75, bot = -.62;
      const L = [], R = [], T = []; for (let i = 0; i <= 12; i++) { const y = bot + i * (top - bot) / 12; L.push([-W, y, Z(y)]); R.push([W, y, Z(y)]); } l(L, .8, 1); l(R, .8, 1); l([[-W, top, Z(top)], [W, top, Z(top)]], .8, 1);
      const zz = []; for (let i = 0; i <= 10; i++) { const x = -W + i * W * 2 / 10; zz.push([x, bot - (i % 2) * .08, Z(bot)]); } l(zz, .8, 1);
      for (let i = 0; i < n; i++) { const y = top - .12 - i * (top - bot - .42) / Math.max(1, n - 1), on = i === hi, z = Z(y) + .01; row(p, -.34, -.34 + .25 + (i % 3) * .1, y, z, on ? 1 : 0, on ? 1.8 : 1.3, .05); for (let k = 0; k < 3; k++) p(.18 + k * .06, y, z, on ? 1 : 0, on ? 1.8 : 1.3); }
      l([[-.36, bot + .12, Z(bot)], [.36, bot + .12, Z(bot)]], .9, 1); row(p, -.34, .0, bot + .2, Z(bot), 1, 2.2, .045); for (let k = 0; k < 4; k++) p(.12 + k * .06, bot + .2, Z(bot), 1, 2.6); },
    modTree(p, l, t, o) { const d = D(o, 'd', 3), pick = D(o, 'pick', [0, 1, 0]); const pos = (lv, i) => [-.85 + lv * .62, (i - (Math.pow(2, lv) - 1) / 2) * (1.2 / Math.pow(2, lv - 1 < 0 ? 0 : lv)) * (lv === 0 ? 0 : 1) * 1.0 + 0, lv * .08];
      const N = (lv, i) => { const cnt = Math.pow(2, lv), sp = 1.4 / Math.max(1, cnt); return [-.85 + lv * .62, (i - (cnt - 1) / 2) * sp, lv * .08]; };
      let path = [0]; for (let lv = 1; lv <= d; lv++) path.push(path[lv - 1] * 2 + (pick[lv - 1] || 0));
      for (let lv = 0; lv < d; lv++) for (let i = 0; i < Math.pow(2, lv); i++) for (const c of [0, 1]) { const j = i * 2 + c, on = path[lv] === i && path[lv + 1] === j; l([N(lv, i), N(lv + 1, j)], on ? 1 : .3, !on); }
      for (let lv = 0; lv <= d; lv++) for (let i = 0; i < Math.pow(2, lv); i++) { const on = path[lv] === i; p(...N(lv, i), on ? 1 : 0, on ? 5 : 3.2); } const q = path.map((i, lv) => N(lv, i)); p(...at(q, (t * .03) % 1), 2, 2.6); },
    modTv(p, l, t, o) { l(rr(.85, .52, .07, 0, 0, .12), 1); l(rr(.85, .52, .07, -.08, 0, .12), .3, 1); l(rr(.76, .43, .05, .01, 0, .12), .35, 1);
      for (let r = 0; r < 9; r++) row(p, -.7, .7, -.22 + r * .09, .01, 3, 1, .07); const sx = -.7 + ((t * .02 + .3) % 1) * 1.4; for (let k = 0; k < 9; k++) p(sx, -.22 + k * .09, .02, 1, 2.2);
      l([[-.15, .1 - .0, .02], [-.15, .34, .02], [.17, .22, .02], [-.15, .1, .02]].map(v => [v[0] * .7, v[1] - .15, v[2]]), 1); p(0, .06, .03, 1, 3);
      l([[-.35, -.43, 0], [-.45, -.62, 0], [.45, -.62, 0], [.35, -.43, 0]], .6, 1); l([[-.6, -.62, 0], [.6, -.62, 0]], .9, 1); },
  };
  const C = { modChip: [-.5, .55, 1.25, 0, 0], modLayers: [-.35, .22, .9], modRetrieval: [-.5, .3, .9], modTrace: [-.25, .18, .92, -.06], modChecklist: [-.3, .2, .96], modSwitch: [-.3, .74, .95, -.01, .02], modPatch: [-.35, .3, .98], modCalendar: [-.3, .15, .96, 0, -.02], modDrift: [-.3, .15, .95], modPrefix: [-.5, .35, .84], modPadlock: [-.35, .14, .95], modShield: [-.4, .12, .9], modVectors: [-.45, .24, .77, 0, .02], modDatabase: [-.3, .28, .95], modPinned: [-.3, .15, 1], modSchema: [-.45, .22, .92], modGears: [-.3, .12, .96], modOpenBox: [-.4, .3, .96], modTag: [-.25, .12, .86, 0, -.02], modScales: [-.15, .14, .95], modGavel: [-.35, .24, .92, .0, .03], modClipboard: [-.35, .1, .96], modTemple: [-.3, .12, .9], modBook: [-.2, .78, 1.2], modPen: [-.5, .5, .92], modFilter: [-.3, .26, .86], modEye: [-.3, .12, .96], modKey: [-.35, .22, 1.05, -.06], modPyramid: [-.5, .3, .92], modBars: [-.35, .24, .98], modTank: [-.4, .26, .98], modSliders: [-.25, .15, .96], modReceipt: [-.3, .1, 1.15], modTree: [-.3, .18, .98, -.04], modTv: [-.3, .1, .94] };
  LowobCards.add(S, C);
})();
