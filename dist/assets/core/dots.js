/* One small dot engine for every figure on the core pages. <canvas data-dots="globe|system|read|reach|voice|teams|personal">
   Draws only while on screen. Shows a still frame when reduced motion is set. */
(() => {
  const TAU = Math.PI * 2, INK = "244,244,241", SIG = "57,255,20";
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const dot = (c, x, y, r, col, a) => { if (a <= .01) return; c.fillStyle = `rgba(${col},${a})`; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  const clamp = (v) => Math.max(0, Math.min(1, v));

  const sphere = Array.from({ length: 1100 }, (_, i) => {
    const y = 1 - 2 * (i + .5) / 1100, r = Math.sqrt(1 - y * y), a = i * 2.399963;
    return [Math.cos(a) * r, y, Math.sin(a) * r];
  });
  const mark = (c, x, y, s) => {
    c.save(); c.translate(x, y); c.fillStyle = `rgb(${INK})`;
    for (let i = 0; i < 8; i++) { c.fillRect(-s * .09, -s, s * .18, s * .66); c.rotate(TAU / 8); }
    c.restore();
  };

  const figures = {
    globe(c, w, h, t) {
      const R = w * .36, cx = w / 2, cy = h / 2, sp = t * .09, tilt = .38;
      for (const [x, y, z] of sphere) {
        const X = x * Math.cos(sp) + z * Math.sin(sp), Z = z * Math.cos(sp) - x * Math.sin(sp);
        const Y = y * Math.cos(tilt) - Z * Math.sin(tilt), D = y * Math.sin(tilt) + Z * Math.cos(tilt);
        dot(c, cx + X * R, cy + Y * R, w * .0021 * (1 + .45 * D), INK, .1 + .5 * clamp((D + 1) / 2) ** 2);
      }
      const ring = (a) => {
        const X = Math.cos(a) * 1.28, q = Math.sin(a) * 1.28, r = -.42;
        const Y = q * .3; return [cx + (X * Math.cos(r) - Y * Math.sin(r)) * R, cy + (X * Math.sin(r) + Y * Math.cos(r)) * R, Math.sin(a), X, Y];
      };
      const hidden = (p) => p[2] < 0 && p[3] ** 2 + p[4] ** 2 < 1;
      for (let i = 0; i < 260; i++) { const p = ring(i / 260 * TAU); if (!hidden(p)) dot(c, p[0], p[1], w * .0017, SIG, .3 + .35 * (p[2] + 1) / 2); }
      for (let i = 0; i < 3; i++) { const p = ring(t * .16 + i / 3 * TAU); if (!hidden(p)) dot(c, p[0], p[1], w * .0095, SIG, 1); }
    },
    system(c, w, h, t) {
      const cx = w / 2, cy = h / 2, D = h * .29, r = h * .13;
      const P = [[-D, -D], [D, -D], [D, D], [-D, D]].map(([x, y]) => [cx + x * 1.1, cy + y]);
      P.forEach(([x, y], k) => {
        for (let g = 0; g < 5; g++) for (let n = g ? g * 6 : 1, i = 0; i < n; i++) {
          const a = i / n * TAU, on = clamp(1 - Math.abs(((t * .4 - k + 4) % 4) - .15) * 2);
          dot(c, x + Math.cos(a) * r * g / 4, y + Math.sin(a) * r * g / 4, h * .0055, on > .1 ? SIG : INK, .5 + .5 * on);
        }
        const [x2, y2] = P[(k + 1) % 4], L = Math.hypot(x2 - x, y2 - y), u = (r * 1.3) / L;
        for (let i = 0; i < 11; i++) {
          const f = u + (1 - 2 * u) * i / 10, head = (t * .4 - k + 4) % 4;
          const lit = head < 1 ? clamp(1 - Math.abs(head - f) * 5) : 0;
          dot(c, x + (x2 - x) * f, y + (y2 - y) * f, h * (.004 + .004 * lit), lit > .1 ? SIG : INK, .28 + .72 * lit);
        }
      });
    },
    read(c, w, h, t) {
      const n = 17, s = Math.min(w, h) * .86 / n, x0 = (w - s * (n - 1)) / 2, y0 = (h - s * (n - 1)) / 2, scan = (t * .16 % 1.35) * (n + 3) - 2;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const near = Math.hypot(i - 11, j - 6), found = near < 1.6 && scan > 11;
        const beam = clamp(1 - Math.abs(i - scan) / 1.6);
        dot(c, x0 + i * s, y0 + j * s, s * (found ? .24 : .1 + .07 * beam), found ? SIG : INK, found ? 1 : .26 + .6 * beam);
      }
    },
    reach(c, w, h, t) {
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * .47;
      for (let g = 1; g <= 10; g++) {
        const wave = ((g / 10 - t * .2) % 1 + 1) % 1, lit = clamp(1 - Math.min(wave, 1 - wave) * 7);
        for (let n = g * 7, i = 0; i < n; i++) {
          const a = i / n * TAU + g * .13;
          dot(c, cx + Math.cos(a) * R * g / 10, cy + Math.sin(a) * R * g / 10, R * (.0095 + .009 * lit), lit > .15 ? SIG : INK, lit > .15 ? .35 + .65 * lit : .3);
        }
      }
      dot(c, cx, cy, R * .035, SIG, 1);
    },
    voice(c, w, h, t) {
      const n = 33, s = w * .9 / n;
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1) * 2 - 1, env = Math.cos(u * Math.PI / 2) ** 1.3;
        const v = Math.abs(Math.sin(i * .55 + t * 1.1) * .55 + Math.sin(i * .23 - t * .8) * .45);
        const k = Math.round((1 + 11 * env * (.25 + .75 * v)));
        for (let j = -k; j <= k; j++) dot(c, w * .05 + s * (i + .5), h / 2 + j * s, s * .17, Math.abs(j) === k ? SIG : INK, Math.abs(j) === k ? 1 : .55 - .3 * Math.abs(j) / 12);
      }
    },
    hub(c, w, h, t, names) {
      const cx = w / 2, cy = h / 2, fs = Math.max(13, w * .029), rx = w * .42, ry = h * .43;
      c.font = `500 ${fs}px 'Instrument Sans',Helvetica,Arial,sans-serif`; c.textAlign = "center"; c.textBaseline = "middle";
      names.forEach((nm, k) => {
        const a = -Math.PI / 2 + Math.PI / 6 + k / 6 * TAU, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
        const m = 15, head = (t * .35 + k * .37) % 1.3;
        for (let i = 0; i < m; i++) {
          const edge = Math.min((c.measureText(nm).width / 2 + 12) / Math.max(1, Math.abs(Math.cos(a)) * rx), (fs + 4) / Math.max(1, Math.abs(Math.sin(a)) * ry));
          const f = edge + (1 - edge - h * .12 / Math.hypot(cx - x, cy - y)) * i / (m - 1), lit = clamp(1 - Math.abs(head - f) * 6);
          dot(c, x + (cx - x) * f, y + (cy - y) * f, h * (.006 + .006 * lit), lit > .1 ? SIG : INK, .3 + .7 * lit);
        }
        c.fillStyle = `rgb(${INK})`; c.fillText(nm, x, y);
      });
      mark(c, cx, cy, h * .085);
    },
    teams(c, w, h, t) { figures.hub(c, w, h, t, ["Email", "Docs", "Analytics", "Support", "Ads", "CRM"]); },
    personal(c, w, h, t) { figures.hub(c, w, h, t, ["Calendar", "Money", "Family", "Health", "Home", "Email"]); },
  };

  const start = (cv) => {
    const draw = figures[cv.dataset.dots], c = cv.getContext("2d");
    if (!draw || !c) return;
    let raf = 0, on = false, t = 7, last = 0;
    const paint = () => {
      const d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
      if (!w) return;
      if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h); draw(c, w, h, t);
    };
    const loop = (now) => { t += Math.min(.05, (now - last) / 1000); last = now; paint(); raf = requestAnimationFrame(loop); };
    const sync = () => { cancelAnimationFrame(raf); if (on && !still.matches) { last = performance.now(); raf = requestAnimationFrame(loop); } else paint(); };
    new IntersectionObserver(([e]) => { on = e.isIntersecting; sync(); }).observe(cv);
    new ResizeObserver(() => paint()).observe(cv);
    still.addEventListener("change", sync);
    document.fonts?.ready.then(paint);
  };
  document.querySelectorAll("canvas[data-dots]").forEach(start);
})();
