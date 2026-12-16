/* lowob MATCH scene: points from several fields finding one another.
   Same drawing rules as the site's dot-and-line pictures: square dots, thin lines, one lime accent, no text.
   Markup: <img data-match-scene src="/assets/match/match-scene.svg" alt="">. The image stays when scripts are off
   or the visitor asks for reduced motion. */
(function (root) {
  var TAU = Math.PI * 2, PERIOD = 14;
  var ease = function (k) { return k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k); };
  var FIELDS = [
    { c: [-1.42, .12, 0], k: 'sphere', s: .2, v: [.92, .3, .25] },
    { c: [-.68, -.4, .38], k: 'plane', s: -.13, v: [.6, 0, -.6] },
    { c: [.02, .4, -.34], k: 'rings', s: .16, v: [-.95, 0, .3] },
    { c: [.72, -.36, .32], k: 'cube', s: -.1, v: [-.7, .7, .7] },
    { c: [1.4, .16, -.08], k: 'column', s: .22, v: [-.9, .55, .3] }
  ];
  var LINKS = [[0, 2], [1, 3], [2, 4], [0, 1], [3, 4]];
  function local(f, t, x, y, z) { var a = t * f.s, c = Math.cos(a), s = Math.sin(a); return [f.c[0] + x * c - z * s, f.c[1] + y, f.c[2] + x * s + z * c]; }
  function scene(p, l, t) {
    var ends = [];
    FIELDS.forEach(function (f, n) {
      var i, j, k, a, y, r, R = .3;
      if (f.k === 'sphere') for (i = 0; i < 96; i++) { y = 1 - 2 * (i + .5) / 96; r = Math.sqrt(1 - y * y); a = i * 2.39996; p.apply(0, local(f, t, R * r * Math.cos(a), R * y, R * r * Math.sin(a)).concat([0, 1.2])); }
      if (f.k === 'plane') for (i = -3; i <= 3; i++) for (j = -3; j <= 3; j++) p.apply(0, local(f, t, i * .1, .03 * Math.sin(i * 1.3 + j + t * .5), j * .1).concat([0, 1.2]));
      if (f.k === 'rings') for (k = 1; k <= 3; k++) for (i = 0; i < 10 + k * 10; i++) { a = i / (10 + k * 10) * TAU; p.apply(0, local(f, t, k * .105 * Math.cos(a), k * .03 * Math.sin(a * 2), k * .105 * Math.sin(a)).concat([0, 1.2])); }
      if (f.k === 'cube') for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) for (k = 0; k < 4; k++) p.apply(0, local(f, t, (i - 1.5) * .15, (j - 1.5) * .15, (k - 1.5) * .15).concat([0, 1.2]));
      if (f.k === 'column') for (k = 0; k < 7; k++) for (i = 0; i < 16; i++) { a = i / 16 * TAU + k * .3; p.apply(0, local(f, t, .17 * Math.cos(a), (k - 3) * .095, .17 * Math.sin(a)).concat([0, 1.1])); }
      ends.push(local(f, t, f.v[0] * R * .8, f.v[1] * R * .8, f.v[2] * R * .8));
    });
    var turn = t / PERIOD, on = Math.floor(turn) % LINKS.length, u = turn - Math.floor(turn);
    var fade = ease(u / .12) * (1 - ease((u - .9) / .1)), reach = ease(u / .62);
    LINKS.forEach(function (lk, n) {
      var A = ends[lk[0]], B = ends[lk[1]], q = [], i, m, lift = .26 + .05 * (n % 3);
      for (i = 0; i <= 40; i++) { m = i / 40; q.push([A[0] + (B[0] - A[0]) * m, A[1] + (B[1] - A[1]) * m + lift * Math.sin(m * Math.PI), A[2] + (B[2] - A[2]) * m]); }
      l(q, .2, 1);
      if (n !== on) return;
      var h = Math.round(reach * 20), left = q.slice(0, h + 1), right = q.slice(40 - h);
      if (h > 0) { l(left, .25 + .75 * fade); l(right, .25 + .75 * fade); }
      p(q[h][0], q[h][1], q[h][2], 1, 3.2 + 1.6 * fade); p(q[40 - h][0], q[40 - h][1], q[40 - h][2], 1, 3.2 + 1.6 * fade);
      if (reach > .98) p(q[20][0], q[20][1], q[20][2], 1, 4.2 + 1.8 * fade);
    });
    ends.forEach(function (e, n) { var mine = LINKS[on][0] === n || LINKS[on][1] === n; p(e[0], e[1], e[2], mine ? 1 : 2, mine ? 3.4 + 1.4 * fade : 3.1); });
  }
  function view(W, H, t) {
    var S = Math.min(W * .245, H * .52), ya = -.28 + .16 * Math.sin(t * .09), pi = .3, c = Math.cos(ya), s = Math.sin(ya), cp = Math.cos(pi), sp = Math.sin(pi);
    return function (x, y, z) { var a = x * c - z * s, b = x * s + z * c, y1 = y * cp - b * sp, z1 = y * sp + b * cp, d = 3.4 / (3.4 - z1); return [W / 2 + a * d * S, H * .47 - y1 * d * S, z1, d]; };
  }
  var api = { scene: scene, view: view };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  root.lowobMatchScene = api;
  var L = '57,255,20';
  function mount(img) {
    var still = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cv = document.createElement('canvas'), g = cv.getContext && cv.getContext('2d');
    if (still || !g || !img.parentNode) return;
    cv.setAttribute('aria-hidden', 'true'); cv.className = 'match-scene-canvas';
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    var box = img.parentNode; if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    box.appendChild(cv);
    var seen = true, last = 0, t0 = 0, W = 0, H = 0, shown = false;
    if (root.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; }).observe(cv);
    function frame(t) {
      var z = Math.min(2, root.devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
      if (!w || !h) return;
      if (cv.width !== Math.round(w * z) || cv.height !== Math.round(h * z)) { cv.width = Math.round(w * z); cv.height = Math.round(h * z); }
      W = w; H = h; g.setTransform(z, 0, 0, z, 0, 0); g.clearRect(0, 0, W, H);
      var P = view(W, H, t), q = Math.max(.6, Math.min(1.5, W / 620, H / 290)), big = [];
      scene(function (x, y, z2, m, r) {
        var a = P(x, y, z2); if (r > 3) { big.push([a, m, r]); return; }
        var al = Math.max(.14, Math.min(1, (m ? .75 : .42) + a[2] * .36)), wd = r * a[3] * q * .95;
        g.fillStyle = m === 1 ? 'rgba(' + L + ',' + al + ')' : 'rgba(228,232,224,' + al + ')'; g.fillRect(a[0] - wd, a[1] - wd, wd * 2, wd * 2);
      }, function (pts, al, white) {
        g.beginPath(); pts.forEach(function (v, i) { var a = P(v[0], v[1], v[2]); i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1]); });
        g.strokeStyle = 'rgba(' + (white ? '243,243,239' : L) + ',' + al + ')'; g.lineWidth = white ? 1 : 1.6 * q;
        if (!white && al > .7) { g.shadowColor = 'rgb(' + L + ')'; g.shadowBlur = 9; } g.stroke(); g.shadowBlur = 0;
      }, t);
      big.forEach(function (b) {
        var a = b[0], wd = b[2] * a[3] * q * .8; g.beginPath(); g.arc(a[0], a[1], wd * 2.4, 0, TAU);
        g.fillStyle = b[1] === 1 ? 'rgba(' + L + ',.16)' : 'rgba(243,243,239,.12)'; g.fill();
        g.beginPath(); g.arc(a[0], a[1], wd, 0, TAU); g.fillStyle = b[1] === 1 ? 'rgb(' + L + ')' : '#f3f3ef'; g.fill();
      });
      if (!shown) { shown = true; img.style.visibility = 'hidden'; }
    }
    function loop(n) { if (!t0) t0 = n; if (seen && !document.hidden && n - last > 38) { last = n; frame(7.5 + (n - t0) / 1000); } root.requestAnimationFrame(loop); }
    root.requestAnimationFrame(loop);
  }
  function start() { Array.prototype.forEach.call(document.querySelectorAll('img[data-match-scene]'), mount); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})(typeof window !== 'undefined' ? window : this);
