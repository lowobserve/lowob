class LowobAIGlobe {
constructor(cv, onSel) { this.cv = cv; this.onSel = onSel; this.state = {}; this.componentDidMount(); const v = () => this.renderVals(); const w = (e) => ({ currentTarget: cv, clientX: e.clientX, clientY: e.clientY });
 cv.addEventListener('mousemove', (e) => v().onMove(w(e))); cv.addEventListener('mouseleave', () => v().onLeave()); cv.addEventListener('click', (e) => v().onPick(w(e))); }
setState(o) { this.state = Object.assign({}, this.state, o); if (this.onSel) this.onSel(this.state.sel); }
componentDidMount() {
this.t0 = performance.now();
this.reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const fib = (n, off) => { const out = []; for (let i = 0; i < n; i++) { const y = 1 - 2 * (i + 0.5) / n; const r = Math.sqrt(1 - y * y); const th = i * 2.399963 + off; out.push([Math.cos(th) * r, y, Math.sin(th) * r]); } return out; };
this.dots = fib(900, 0);
const C = { rs: '35,216,255', dl: '255,66,208', ev: '255,107,53', rg: '168,121,255', dr: '57,255,20', nw: '243,243,239' };
this.cat = { rs: 'Research', dl: 'Funding deadlines', ev: 'Events', rg: 'Regulatory dates', dr: 'Directory', nw: 'News' };
const list = [["Company Brain", "rs"], ["SBIR and STTR", "dl"], ["Consensus", "ev"], ["EU AI Act", "rg"], ["Accelerators", "dr"], ["This week", "nw"], ["Paid media", "rs"], ["Foundation grants", "dl"], ["AI summits", "ev"], ["Colorado AI Act", "rg"], ["Funders", "dr"], ["Platform changes", "nw"], ["Pricing", "rs"], ["Pitch competitions", "dl"], ["Side events", "ev"], ["Stablecoin rules", "rg"], ["Vendors", "dr"], ["Market moves", "nw"], ["Personal OS", "rs"], ["Ecosystem grants", "dl"], ["Fintech events", "ev"], ["Data rules", "rg"], ["Programs", "dr"], ["Rules changed", "nw"]];
const pos = fib(list.length, 0.7).map((v) => { const k = 0.86; return [v[0], v[1] * k, v[2]].map((x, i, a) => x / Math.hypot(a[0], a[1], a[2])); });
this.nodes = list.map((d, i) => ({ n: d[0], k: d[1], c: C[d[1]], v: pos[i] }));
this.edges = [];
this.nodes.forEach((a, i) => { const ds = this.nodes.map((b, j) => [j, (a.v[0]-b.v[0])**2 + (a.v[1]-b.v[1])**2 + (a.v[2]-b.v[2])**2]).filter((x) => x[0] !== i).sort((p, q) => p[1] - q[1]); [ds[0][0], ds[1][0]].forEach((j) => { if (!this.edges.some((e) => (e[0] === i && e[1] === j) || (e[0] === j && e[1] === i))) this.edges.push([i, j]); }); });
this.loops = [{ n: 'Find the best tools', c: '57,255,20', rf: 1.16, tx: 1.05, tz: 0.35, sp: 0.03 }, { n: 'Put together a plan', c: '57,255,20', rf: 1.25, tx: -0.8, tz: 0.95, sp: -0.025 }, { n: 'Diagnose a problem', c: '57,255,20', rf: 1.34, tx: 0.5, tz: -1.05, sp: 0.02 }, { n: 'Learn more', c: '57,255,20', rf: 1.43, tx: -1.2, tz: -0.3, sp: -0.018 }];
this.info = { cats: {
 rs: ['867 lowob RESEARCH pieces, read in full when they match your question.', 'https://lowob.com/research/', 'Browse the research'],
 dl: ['80 funding deadlines from lowob groundcontrol, each checked at the source.', 'https://lowob.com/research/ground-control/deadlines/', 'See the deadlines'],
 ev: ['29 events ranked for deal-making, with dates, venues and who each suits.', 'https://lowob.com/research/ground-control/events/', 'See the events'],
 rg: ['The regulatory dates that matter through 2027, with who each affects.', 'https://lowob.com/research/ground-control/regulation/', 'See the dates'],
 dr: ['142 funders, accelerators, events and vendors in the lowob groundcontrol directory.', 'https://lowob.com/research/ground-control/directory/', 'Open the directory'],
 nw: ['Dated news on rules, platforms and markets from lowob NEWSDESK.', 'https://lowob.com/news/', 'Read the news'] },
 loops: {
 'Find the best tools': ['Which tools are worth it, and how they fit together.', 'ask:Which AI tools are worth paying for?', 'Ask: which AI tools are worth paying for?'],
 'Put together a plan': ['A first plan you can act on, built from lowob RESEARCH.', 'ask:Plan our first 90 days of growth', 'Ask: plan our first 90 days of growth'],
 'Diagnose a problem': ["Tell it what's stuck and it works through the likely causes.", 'ask:Our pipeline is thin. Where do we start?', 'Ask: our pipeline is thin, where do we start?'],
 'Learn more': ['Plain answers, deadlines and events, with the research behind them.', 'ask:Grants for a pre-seed AI company', 'Ask: grants for a pre-seed AI company'] } };
this.loop();
}
componentWillUnmount() { if (this.raf) cancelAnimationFrame(this.raf); }
loop() { this.draw(performance.now()); if (!this.reduced) this.raf = requestAnimationFrame(() => this.loop()); }
pill(ctx, x, y, label, c, a) {
ctx.font = '500 12px "Instrument Sans", Arial, sans-serif';
const tw = ctx.measureText(label).width + 26, h = 26; ctx.globalAlpha = a;
ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x - tw / 2, y - h / 2, tw, h, 13); else ctx.rect(x - tw / 2, y - h / 2, tw, h);
ctx.fillStyle = '#0b0b0b'; ctx.fill(); ctx.strokeStyle = 'rgb(' + c + ')'; ctx.stroke();
ctx.textAlign = 'center'; ctx.fillStyle = '#f3f3ef'; ctx.fillText(label, x, y + 4); ctx.globalAlpha = 1;
}
draw(now) {
const cv = this.cv; if (!cv || !this.dots) return;
const w = cv.clientWidth; if (!w) return;
const H = w * 0.98, dpr = window.devicePixelRatio || 1;
if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(H * dpr); }
const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, H);
const t = this.reduced ? 9 : (now - this.t0) / 1000, T = t * 0.42;
const cx = w / 2, cy = H * 0.47, R = Math.min(w, H) * 0.25, D = R * 7, spin = t * 0.05, tau = Math.PI / 2 - 0.32, rho = 0.41;
const ca = Math.cos(spin), sa = Math.sin(spin), ct = Math.cos(tau), st = Math.sin(tau), cr = Math.cos(rho), sr = Math.sin(rho);
const P = (x, y, z) => { const xs = x * ca - z * sa, zs = x * sa + z * ca, y2 = y * ct - zs * st, z2 = y * st + zs * ct, s = D / (D + y2), X = xs * s, Y = z2 * s; return [cx + X * cr - Y * sr, cy + X * sr + Y * cr, -y2 / R, s]; };
const S = (lon, lat) => P(Math.cos(lat) * Math.cos(lon) * R, -Math.sin(lat) * R, Math.cos(lat) * Math.sin(lon) * R);
const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 2.2); g.addColorStop(0, 'rgba(57,255,20,0.15)'); g.addColorStop(0.45, 'rgba(57,255,20,0.05)'); g.addColorStop(1, 'rgba(57,255,20,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, H);
for (let k = 0; k < 3; k++) { const ph = ((t / 10) + k / 3) % 1, r = R * (1 + ph * 1.1); ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(57,255,20,' + (0.22 * (1 - ph)) + ')'; ctx.stroke(); }
const loopPt = (L, ph) => { const r = R * L.rf, tx = L.tx + T * L.sp, x = Math.cos(ph) * r, z = Math.sin(ph) * r, x1 = x * Math.cos(L.tz), y1 = x * Math.sin(L.tz), y2 = y1 * Math.cos(tx) - z * Math.sin(tx), z2 = y1 * Math.sin(tx) + z * Math.cos(tx); return P(x1, y2, z2); };
const heads = this.loops.map((L) => { const sg = L.sp > 0 ? 1 : -1; return { L: L, sg: sg, cph: T * 0.28 * sg + L.tz * 3 }; });
heads.forEach((h) => { h.p = loopPt(h.L, h.cph); });
const drawLoops = (front) => heads.forEach((h) => { const L = h.L; let prev = loopPt(L, 0); for (let i = 1; i <= 120; i++) { const p = loopPt(L, i / 120 * Math.PI * 2); if (((p[2] + prev[2]) / 2 >= 0) === front) { ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.strokeStyle = 'rgba(' + L.c + ',' + (0.38 * (front ? 1 : 0.4)) + ')'; ctx.stroke(); } prev = p; } for (let k = 0; k < 14; k++) { const p = loopPt(L, h.cph - h.sg * k * 0.03); if ((p[2] >= 0) !== front) continue; ctx.fillStyle = 'rgba(' + L.c + ',' + (0.9 * (1 - k / 14)) + ')'; ctx.beginPath(); ctx.arc(p[0], p[1], 2.6 * (1 - k / 18) * p[3], 0, Math.PI * 2); ctx.fill(); } });
const path = (pts, rgb, a, lw) => { ctx.lineWidth = lw || 1; for (let i = 1; i < pts.length; i++) { const p0 = pts[i - 1], p1 = pts[i], dz = (p0[2] + p1[2]) / 2, f = dz >= 0 ? 0.55 + 0.45 * dz : 0.16; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.strokeStyle = 'rgba(' + rgb + ',' + a * f + ')'; ctx.stroke(); } ctx.lineWidth = 1; };
ctx.beginPath(); ctx.arc(cx, cy, R * 1.0, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.stroke();
drawLoops(false);
this.dots.forEach((v) => { const p = P(v[0] * R, v[1] * R, v[2] * R); if (p[2] < 0) return; const sz = 1.5 * p[3]; ctx.fillStyle = 'rgba(255,255,255,' + (0.22 + 0.6 * p[2]) + ')'; ctx.fillRect(p[0] - sz / 2, p[1] - sz / 2, sz, sz); });
for (let k = 0; k < 8; k++) { const lon = -Math.PI / 2 + k * Math.PI / 4 + Math.PI / 8, pts = []; for (let i = 0; i <= 40; i++) pts.push(S(lon, -Math.PI / 2 + i / 40 * Math.PI)); path(pts, '255,255,255', 0.26); }
[-1.05, -0.52, 0, 0.52, 1.05].forEach((la) => { const pts = []; for (let i = 0; i <= 96; i++) pts.push(S(i / 96 * Math.PI * 2, la)); path(pts, '255,255,255', 0.3); });
const pts = this.nodes.map((nd) => P(nd.v[0] * R, nd.v[1] * R, nd.v[2] * R));
this.lastPts = pts; let hov = -1, best = 26; if (this.mx != null) pts.forEach((p, i) => { if (p[2] <= 0) return; const d = Math.hypot(p[0] - this.mx, p[1] - this.my); if (d < best) { best = d; hov = i; } });
let ph0 = -1; if (this.mx != null && this.lastHeads) this.lastHeads.forEach((hh, hi) => { if (hh.p && Math.abs(hh.p[0] - this.mx) < 46 && Math.abs(hh.p[1] - 18 - this.my) < 14) ph0 = hi; }); cv.style.cursor = (hov >= 0 || ph0 >= 0) ? 'pointer' : 'default'; if (hov < 0 && this.selI != null && pts[this.selI][2] > 0) hov = this.selI;
this.edges.forEach((e, ei) => { const a = pts[e[0]], b = pts[e[1]]; if (a[2] < 0 || b[2] < 0) return; const hot = e[0] === hov || e[1] === hov; const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ox = mx - cx, oy = my - cy, m = Math.hypot(ox, oy) || 1, qx = mx + ox / m * R * 0.1, qy = my + oy / m * R * 0.1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(qx, qy, b[0], b[1]); ctx.strokeStyle = 'rgba(' + this.nodes[e[0]].c + ',' + (hot ? 0.75 : 0.12 + 0.2 * (a[2] + b[2]) / 2) + ')'; ctx.stroke(); if (ei % 3 === 0) { const u = (t * 0.11 + ei * 0.17) % 1, x = (1-u)*(1-u)*a[0] + 2*(1-u)*u*qx + u*u*b[0], y = (1-u)*(1-u)*a[1] + 2*(1-u)*u*qy + u*u*b[1]; ctx.fillStyle = 'rgba(' + this.nodes[e[0]].c + ',0.9)'; ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill(); } });
const sp = (x0, y0, x1, y1, u, c) => { const x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u; const gg = ctx.createRadialGradient(x, y, 0, x, y, 9); gg.addColorStop(0, 'rgba(' + c + ',0.55)'); gg.addColorStop(1, 'rgba(' + c + ',0)'); ctx.fillStyle = gg; ctx.fillRect(x - 9, y - 9, 18, 18); ctx.fillStyle = 'rgb(' + c + ')'; ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill(); };
const ln = (x0, y0, x1, y1, c, a) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.setLineDash([4, 7]); ctx.lineDashOffset = -t * 8; ctx.strokeStyle = 'rgba(' + c + ',' + a + ')'; ctx.stroke(); ctx.setLineDash([]); };
const fl = {}; let read = null;
for (let j = 0; j < 3; j++) { const raw = t * 0.085 + j / 3, ph = raw % 1, cyc = Math.floor(raw); let qi = (cyc * 11 + j * 7) % pts.length; for (let s = 0; s < pts.length && pts[qi][2] < 0.2; s++) qi = (qi + 1) % pts.length; const q = pts[qi], c = this.nodes[qi].c;
const hd = heads[(cyc + j) % 4], rev = hd.p;
if (ph < 0.45) { const u = ph / 0.45; ln(cx, cy, q[0], q[1], c, 0.5); sp(cx, cy, q[0], q[1], u, c); if (u > 0.88) fl[qi] = (u - 0.88) / 0.12; }
else if (ph < 0.85) { const u = (ph - 0.45) / 0.4; ln(q[0], q[1], rev[0], rev[1], c, 0.4); sp(q[0], q[1], rev[0], rev[1], u, c); }
else { const u = (ph - 0.85) / 0.15; ctx.beginPath(); ctx.arc(rev[0], rev[1], 6 + 22 * u, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(' + c + ',' + (0.7 * (1 - u)) + ')'; ctx.stroke(); }
if (j === Math.floor((t * 0.085 * 3) % 3) || read === null) read = [this.nodes[qi].n, hd.L.n]; }
pts.map((p, i) => [p, i]).sort((a, b) => a[0][2] - b[0][2]).forEach((x) => { const p = x[0], i = x[1], nd = this.nodes[i], c = nd.c; if (p[2] <= 0) { ctx.fillStyle = 'rgba(' + c + ',0.25)'; ctx.beginPath(); ctx.arc(p[0], p[1], 1.8 * p[3], 0, Math.PI * 2); ctx.fill(); return; } const f = fl[i] || 0, hot = i === hov; if (f) { ctx.beginPath(); ctx.arc(p[0], p[1], 4 + 11 * f, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(' + c + ',' + (0.85 * (1 - f)) + ')'; ctx.stroke(); } const gg = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], hot ? 16 : 10); gg.addColorStop(0, 'rgba(' + c + ',' + (hot ? 0.7 : 0.25 + 0.3 * p[2]) + ')'); gg.addColorStop(1, 'rgba(' + c + ',0)'); ctx.fillStyle = gg; ctx.fillRect(p[0] - 16, p[1] - 16, 32, 32); ctx.fillStyle = 'rgb(' + c + ')'; ctx.beginPath(); ctx.arc(p[0], p[1], (hot ? 4.5 : 3) * p[3], 0, Math.PI * 2); ctx.fill(); const dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy) || 1; if (d < R * 0.42 && !hot) return; ctx.font = (hot ? '600 ' : '500 ') + '12px "Instrument Sans", Arial, sans-serif'; ctx.textAlign = dx >= 0 ? 'left' : 'right'; ctx.fillStyle = 'rgba(243,243,239,' + (hot ? 1 : 0.3 + 0.7 * p[2]) + ')'; ctx.fillText(nd.n, p[0] + dx / d * 9, p[1] + dy / d * 9 + 4); if (hot) { ctx.fillStyle = 'rgb(' + c + ')'; ctx.font = '500 11px "Instrument Sans", Arial, sans-serif'; ctx.fillText(this.cat[nd.k], p[0] + dx / d * 9, p[1] + dy / d * 9 + 18); } });
drawLoops(true); this.lastHeads = heads;
heads.forEach((h, hi) => this.pill(ctx, h.p[0], h.p[1] - 18, h.L.n, h.L.c, (h.p[2] >= 0 || hi === this.selL) ? 1 : 0.45));
const cr0 = R * 0.34, pg = this.reduced ? 0 : (t % 6) / 6;
const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr0 * 1.3); cg.addColorStop(0, 'rgba(8,8,8,0.92)'); cg.addColorStop(0.75, 'rgba(8,8,8,0.8)'); cg.addColorStop(1, 'rgba(8,8,8,0)'); ctx.fillStyle = cg; ctx.fillRect(cx - cr0 * 1.3, cy - cr0 * 1.3, cr0 * 2.6, cr0 * 2.6);
ctx.beginPath(); ctx.arc(cx, cy, cr0 * (1 + pg * 0.6), 0, Math.PI * 2); ctx.strokeStyle = 'rgba(57,255,20,' + (0.7 * (1 - pg)) + ')'; ctx.stroke();
/* Lockup: mark centered on top, then lowob AI on one line beneath it. */ const ms = R * 0.12 / 33; for (let b = 0; b < 8; b++) { ctx.save(); ctx.translate(cx, cy - R * 0.13); ctx.rotate(b * Math.PI / 4); ctx.fillStyle = 'rgba(243,243,239,0.95)'; ctx.fillRect(-3 * ms, -29 * ms, 6 * ms, 22 * ms); ctx.restore(); } const fb = '700 20px Arial, Helvetica, sans-serif', fr = '400 20px Arial, Helvetica, sans-serif'; ctx.font = fb; const lw = ctx.measureText('lowob').width; ctx.font = fr; const aw = ctx.measureText('AI').width, ls = 6, x0 = cx - (lw + ls + aw) / 2; ctx.textAlign = 'left'; ctx.fillStyle = '#f3f3ef'; ctx.font = fb; ctx.fillText('lowob', x0, cy + R * 0.12); ctx.font = fr; ctx.fillText('AI', x0 + lw + ls, cy + R * 0.12);

ctx.textAlign = 'center'; ctx.font = '500 12px "Instrument Sans", Arial, sans-serif'; ctx.fillStyle = '#858585'; ctx.fillText('Your question  →  ' + (read ? read[0] + '  →  ' + read[1] : 'everything on lowob.com'), cx, H - 22);
}
renderVals() {
return {
canvasRef: (el) => { if (el && el !== this.cv) { this.cv = el; if (this.reduced && this.dots) this.draw(performance.now()); } },
onMove: (e) => { const r = e.currentTarget.getBoundingClientRect(); this.mx = (e.clientX - r.left) * (this.cv.clientWidth / r.width); this.my = (e.clientY - r.top) * (this.cv.clientWidth / r.width); if (this.reduced) this.draw(performance.now()); },
onLeave: () => { this.mx = null; this.my = null; if (this.reduced) this.draw(performance.now()); },
onPick: (e) => { const r = e.currentTarget.getBoundingClientRect(), k = this.cv.clientWidth / r.width, x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k; let hit = null;
 (this.lastHeads || []).forEach((hh, hi) => { if (hh.p && Math.abs(hh.p[0] - x) < 46 && Math.abs(hh.p[1] - 18 - y) < 14) hit = { L: hi }; });
 if (!hit) { let best = 28; (this.lastPts || []).forEach((p, i) => { if (p[2] <= 0) return; const d = Math.hypot(p[0] - x, p[1] - y); if (d < best) { best = d; hit = { N: i }; } }); }
 if (!hit) { this.selI = null; this.selL = null; this.setState({ sel: null }); return; }
 if (hit.N != null) { const nd = this.nodes[hit.N], inf = this.info.cats[nd.k]; this.selI = hit.N; this.selL = null; this.setState({ sel: { name: nd.n, kind: this.cat[nd.k], text: inf[0], href: inf[1], cta: inf[2], col: 'rgb(' + nd.c + ')' } }); }
 else { const L = this.loops[hit.L], inf = this.info.loops[L.n]; this.selL = hit.L; this.selI = null; this.setState({ sel: { name: L.n, kind: 'Ask lowob AI to', text: inf[0], href: inf[1], cta: inf[2], col: 'rgb(' + L.c + ')' } }); }
 if (this.reduced) this.draw(performance.now()); },
hasSel: !!(this.state && this.state.sel), noSel: !(this.state && this.state.sel),
sel: (this.state && this.state.sel) || { name: '', kind: '', text: '', href: '#', cta: '', col: '#39FF14' },
clearSel: () => { this.selI = null; this.selL = null; this.setState({ sel: null }); }
};
}
}

window.LowobAIGlobe = LowobAIGlobe;
