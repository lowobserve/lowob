/* lowob list pictures: a small moving 3D picture on each list card, taken from the page the card links to.
   Uses the same engine, scenes and map as page-pictures.js (/assets/pictures/). Space is reserved at once, stills are drawn as cards come near
   the screen, and at most six move at a time. If a page has no picture, or anything fails to load, the card goes back to how it was. */
(() => {
  'use strict';
  const V = '20261217', BASE = '/assets/pictures/', D = document, path = location.pathname.replace(/index\.html$/, '');
  if (window.__lowobLists || !window.IntersectionObserver || /^\/(match\/)?$/.test(path) || /^\/research\/(company-brain|personal-os)\//.test(path)) return;
  if (/^\/research\/ground-control\//.test(path) && D.querySelector('main canvas:not(.lowob-page-picture), canvas#rd')) return; // pages with their own art
  window.__lowobLists = 1;
  const own = /^\/research\/(company-brain|personal-os)\//; // these keep their line art wherever it is shown

  /* ---------- which cards ---------- */
  // [card, link inside it ('' = the card itself), where the picture goes ('' = the card), class added to the card]
  const ADD = [
    ['a.research-card', '', '.research-card-meta', 'll-rc'],
    ['li.news-item', 'h2 a', '.news-meta', 'll-nw'],
    ['li.gc-row[data-ev-row]', 'h3 a', '', 'll-ev'],
    ['.evd li.cxd-card', 'h3 a', '', 'll-ec'],
    ['li.cxd-card.tr, #article-body li.cxd-card', 'h3 a', '', 'll-tc'],
    ['.research-related li > a, .dec2-related li > a', '', '', 'll-rr'],
    ['a.nd-card', '', '', 'll-nd'],
  ];
  // [image to cover, its card link]
  const SWAP = [['.toc-featured-link .toc-featured-thumb img', 'a'], ['.rf-s .rf-img img', 'a'], ['.hx-feat .hx-fimg img', 'a'], ['.hx-c > a > img', 'a'], ['.hx-cards > a > img', 'a'], ['.rw-slide .rw-art img', 'a']];

  const P16 = 'aspect-ratio:16/10!important;height:auto!important';
  const css = `lowob-pic{display:block!important;box-sizing:border-box;margin:0;padding:0;border:0;border-radius:8px;overflow:hidden;background:#080a08;pointer-events:none;contain:strict;flex:none}
lowob-pic.ll-over{position:absolute!important;background:none}
img.ll-off{opacity:0!important;transition:opacity .4s!important}
.toc-featured-thumb.ll-box{position:relative;overflow:hidden;border-radius:8px}
.ll-rc .research-card-meta>lowob-pic{order:-1;position:relative;width:100%;${P16}}
.ll-nw .news-meta>lowob-pic{position:relative;width:100%;${P16};margin-top:8px}
li.ll-ev:not(#_),li.ll-ec:not(#_),li.ll-tc:not(#_),a.ll-rr:not(#_),a.ll-nd:not(#_){position:relative!important}
.ll-ev>lowob-pic{position:absolute;width:128px;height:80px;top:50%;margin-top:-40px;right:calc(clamp(22px,4vw,52px) + 218px)}
.ll-ev>.gc-main{padding-right:148px}
.ll-ec>lowob-pic{position:absolute;right:20px;bottom:18px;width:126px;height:79px}
.evd .ll-ec>p{padding-right:138px!important}
.ll-tc>lowob-pic{position:absolute;right:20px;top:20px;width:96px;height:60px}
.ll-tc>h3{padding-right:108px!important}
.ll-nt>.cxd-what{padding-right:108px!important}
a.ll-rr{padding-left:84px!important}
.ll-rr>lowob-pic{position:absolute;left:8px;top:50%;width:64px;height:40px;margin-top:-20px;border-radius:6px}
.ll-nd>lowob-pic{position:absolute;right:20px;top:50%;width:128px;height:80px;margin-top:-40px}
a.ll-nd{padding-right:168px!important}
@media(min-width:781px){body.research-live .research-library.handoff-outlook .research-grid>.research-card.ll-rc{padding-left:199px!important;grid-template-columns:94px minmax(0,1fr) minmax(0,1fr)!important}
.handoff-outlook .ll-rc .research-card-meta>lowob-pic{position:absolute;left:30px;top:50%;width:149px;height:93px!important;margin-top:-46.5px}}
@media(min-width:781px) and (max-width:1180px){body.research-live .research-library.handoff-outlook .research-grid>.research-card.ll-rc{padding-left:148px!important;grid-template-columns:84px minmax(0,1.15fr) minmax(0,1fr)!important}
.handoff-outlook .ll-rc .research-card-meta>lowob-pic{left:22px;width:110px;height:69px!important;margin-top:-34.5px}}
@media(min-width:781px) and (max-width:1050px){body.research-live .research-library.handoff-outlook .research-grid>.research-card.ll-rc{grid-template-columns:94px minmax(0,1fr)!important}}
@media(max-width:780px){body.research-live .research-library .research-grid>.research-card.ll-rc,body.research-live .research-library.handoff-outlook .research-grid>.research-card.ll-rc{padding-top:158px!important}
.ll-rc .research-card-meta>lowob-pic{position:absolute;left:12px;right:12px;top:12px;width:auto;height:128px!important;aspect-ratio:auto!important}}
@media(max-width:900px){li.ll-nw{position:relative;padding-top:152px}
.ll-nw .news-meta>lowob-pic{position:absolute;left:22px;right:22px;top:24px;width:auto;height:112px!important;aspect-ratio:auto!important;margin:0}
.ll-ev>lowob-pic{top:auto;bottom:18px;right:22px;width:83px;height:52px;margin:0}
.ll-ev>.gc-main{padding-right:0}
a.ll-nd{padding-right:20px!important}.ll-nd>lowob-pic{display:none!important}}
@media(min-width:901px) and (max-width:1180px){.ll-ec>lowob-pic{width:88px;height:55px}.evd .ll-ec>p{padding-right:96px!important}}
@media(max-width:900px){.ll-ec>lowob-pic{width:104px;height:65px}.evd .ll-ec>p{padding-right:112px!important}}
@media print{lowob-pic{display:none!important}}`;

  const hash = p => { let n = 5381; for (let i = 0; i < p.length; i++) n = (n * 33 + p.charCodeAt(i)) >>> 0; return n % 24; };
  const target = a => { if (!a || !/^https?:$/.test(a.protocol) || (a.host !== location.host && a.host !== 'lowob.com')) return ''; const p = a.pathname.replace(/index\.html$/, ''); return p === '/' || p === path || /\.[a-z0-9]+$/i.test(p) ? '' : p; };
  // canvases live in a shadow root, so adding and dropping them never makes the browser restyle the page's long lists
  const items = [], byPic = new Map(), make = () => { const e = D.createElement('lowob-pic'); e.setAttribute('aria-hidden', 'true'); return e; };

  function scan() {
    const jobs = [];
    for (const [sel, link, put, cls] of ADD) for (const card of D.querySelectorAll(sel)) {
      if (card._ll || card.closest('nav:not(.research-related),header,footer')) continue;
      const p = target(link ? card.querySelector(link) : card), box = put ? card.querySelector(put) : card;
      if (!p || !box || card.querySelector('img,canvas')) continue;
      card._ll = 1; jobs.push({ card, box, cls, p });
    }
    for (const [sel, link] of SWAP) for (const img of D.querySelectorAll(sel)) {
      const a = img.closest(link), p = target(a); if (img._ll || !p || own.test(p)) continue;
      img._ll = 1; jobs.push({ card: a, box: img.parentElement, img, p });
    }
    for (const j of jobs) {
      const pic = make(), it = { card: j.card, box: j.box, cls: j.cls, img: j.img, p: j.p, pic, near: false, seen: false, t: 0, ms: 0, e: undefined };
      if (j.img) { pic.className = 'll-over'; if (j.box.matches('.toc-featured-thumb')) j.box.classList.add('ll-box'); j.img.after(pic); } else { j.card.classList.add(j.cls); if (j.cls === 'll-tc' && !j.card.querySelector('.cxd-tag')) j.card.classList.add('ll-nt'); j.box.append(pic); }
      byPic.set(pic, it); items.push(it);
    }
    return items.length;
  }
  function place(it) { // lay the picture exactly over the image it stands in for
    const i = it.img, s = it.pic.style; if (!i) return; if (getComputedStyle(it.box).position === 'static') it.box.style.position = 'relative';
    const full = it.box.matches('.toc-featured-thumb'), v = full ? [0, 0, it.box.clientWidth, it.box.clientHeight] : [i.offsetLeft, i.offsetTop, i.offsetWidth, i.offsetHeight];
    s.left = v[0] + 'px'; s.top = v[1] + 'px'; s.width = v[2] + 'px'; s.height = v[3] + 'px'; it.bw = v[2]; it.bh = v[3]; if (!full) s.borderRadius = getComputedStyle(i).borderRadius;
  }
  function release(it) { // no picture for this link: put the card back as it was
    if (it.gone) return; it.gone = true; io.forEach(o => o.unobserve(it.pic)); free(it); it.pic.remove(); byPic.delete(it.pic); if (it.cls) it.card.classList.remove(it.cls, 'll-nt'); else it.box.classList.remove('ll-box');
  }

  /* ---------- loading, shared with page-pictures.js ---------- */
  const files = {}, maps = {}, eng = () => (typeof LowobCards === 'undefined' ? null : LowobCards), wait = ms => new Promise(r => setTimeout(r, ms));
  const tag = f => [...D.scripts].find(s => { try { return new URL(s.src).pathname === BASE + f; } catch (e) { return false; } });
  const load = (f, ready) => files[f] = files[f] || (async () => {
    if (ready()) return; const old = tag(f);
    if (old) { for (let i = 0; i < 80 && !ready(); i++) await wait(100); if (ready()) return; }
    await new Promise((ok, no) => { const s = D.createElement('script'); s.src = BASE + f + '?v=' + V; s.onload = ok; s.onerror = no; D.head.append(s); });
  })();
  const entry = p => { const n = hash(p); return (maps[n] = maps[n] || fetch(BASE + 'map/' + n + '.json?v=' + V).then(r => { if (!r.ok) throw r.status; return r.json(); })).then(m => m[p]); };
  // the picture at the top of the page loads the engine too: let it go first so nothing is fetched or run twice
  async function engine() {
    const hero = D.querySelector('.research-article-hero, .detail-hero.research-hero:not(.rx-hero), .legal-page-hero');
    if (!eng() && hero && hero.querySelector('h1') && !hero.querySelector('canvas') && await entry(path).catch(() => 0)) for (let i = 0; i < 50 && !hero.querySelector('canvas'); i++) await wait(100);
    await load('engine.js', () => !!eng());
  }
  let engP;
  async function prepare(it) {
    if (it.ask) return; it.ask = true;
    try { const e = await entry(it.p); if (!e) return release(it); await (engP = engP || engine()); if (e[0]) await load(e[0] + '.js', () => eng().has(e[1])); if (!eng().has(e[1])) return release(it); it.e = e; want(it); } catch (x) { release(it); }
  }

  /* ---------- drawing ---------- */
  const still = matchMedia('(prefers-reduced-motion: reduce)'), queue = new Set(); let qr = 0, scrolled = 0, drained = 0;
  function paint(it) {
    const e = it.e, pic = it.pic; let c = it.c;
    if (!c) { if (it.img) place(it); const W = it.bw, H = it.bh; if (!W || !H) return false; const z = Math.min(2, devicePixelRatio || 1); c = D.createElement('canvas'); c.className = 'lowob-list-picture'; c.setAttribute('aria-hidden', 'true'); c.style.cssText = 'display:block;position:absolute;inset:0;width:100%;height:100%'; c.width = Math.round(W * z); c.height = Math.round(H * z); const g = c.getContext('2d'); if (!g) return false; Object.assign(it, { c, g, W, H, z }); (pic.shadowRoot || pic.attachShadow({ mode: 'open' })).replaceChildren(c); }
    // square and wide boxes: the engine frames a 16:10 window, so widen or grow the window and crop it to the box
    const { g, W, H, z } = it, w = Math.max(W, Math.min(H * 1.6, W * 1.42)), h = Math.max(H, Math.min(W / 1.6, H * 1.3)), t0 = performance.now();
    g.setTransform(z, 0, 0, z, (W - w) / 2 * z, (H - h) / 2 * z); eng().draw(g, w, h, eng().STILL_T + it.t, e[1], e[2], e[3] || {});
    const ms = performance.now() - t0; it.ms = it.ms ? it.ms * .7 + ms * .3 : ms; return true;
  }
  function show(it) { if (it.on) return; it.on = true; if (!still.matches && it.c.animate) it.c.animate([{ opacity: 0 }, { opacity: 1 }], 400); if (it.img) it.img.classList.add('ll-off'); }
  function free(it) { if (it.c) { it.c.width = it.c.height = 0; it.c.remove(); it.c = it.g = null; } it.on = false; if (it.img) it.img.classList.remove('ll-off'); }
  function want(it) { if (!it.e) return prepare(it); if (!it.gone && it.near) { queue.add(it); if (!qr) qr = requestAnimationFrame(drain); } }
  function drain() {
    qr = 0; const t = performance.now(); if (t - scrolled < 200 && t - drained < 90) { qr = requestAnimationFrame(drain); return; } drained = t; // in small batches while scrolling
    const L = [...queue].sort((a, b) => b.seen - a.seen), done = [];
    for (const it of L) { queue.delete(it); if (it.near && !it.gone && paint(it)) done.push(it); if (performance.now() - t > 7) break; }
    done.forEach(show); if (queue.size) qr = requestAnimationFrame(drain); wake();
  }

  /* ---------- moving: at most six, about 20 frames a second, spread over separate screen frames ---------- */
  const MAX = innerWidth < 700 ? 4 : 6, vis = new Set(); let raf = 0, act = [], pick = 0, hot = null;
  const clear = it => !it.pic.checkVisibility || it.pic.checkVisibility({ opacityProperty: true, visibilityProperty: true, checkOpacity: true, checkVisibilityCSS: true });
  function choose(now) {
    pick = now; const mid = innerHeight / 2, L = [];
    for (const it of vis) { if (it !== hot || !it.on) continue; const b = it.pic.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight || b.right < 0 || b.left > innerWidth || !clear(it)) continue; L.push([it === hot ? -1 : Math.abs((b.top + b.bottom) / 2 - mid) + (act.includes(it) ? -40 : 0), it]); }
    L.sort((a, b) => a[0] - b[0]); let cost = 0; act = []; for (const [, it] of L) { cost += it.ms; if (act.length && (act.length >= MAX || cost > 15)) break; act.push(it); }
  }
  function loop(now) {
    raf = 0; if (D.hidden || still.matches || !vis.size) return; raf = requestAnimationFrame(loop);
    if (now - scrolled < 140 && !(hot && hot.on)) return; // keep scrolling smooth
    if (now - pick > 700) choose(now); const t = performance.now();
    for (const it of act) { if (!it.on) continue; const d = now - (it.last || 0); if (d < 48) continue; it.t += Math.min(d, 60) / 1000; it.last = now; paint(it); if (performance.now() - t > 5) break; }
    act.sort((a, b) => (a.last || 0) - (b.last || 0));
  }
  function wake() { if (!raf && vis.size && !D.hidden && !still.matches) raf = requestAnimationFrame(loop); }

  const watch = (m, f) => new IntersectionObserver(L => { for (const x of L) { const it = byPic.get(x.target); if (it) f(it, x.isIntersecting, x.boundingClientRect); } }, { rootMargin: m });
  const io = [];
  function start() {
    if (!scan()) return; const s = D.createElement('style'); s.id = 'lowob-list-pictures'; s.textContent = css; D.head.append(s);
    for (const it of items) if (it.img) place0(it);
    // every card is watched once; only the few near the screen are watched for "far away again" and "on screen now"
    const far = watch('900px 700px', (it, on) => { if (!on) { it.near = false; queue.delete(it); far.unobserve(it.pic); seen.unobserve(it.pic); vis.delete(it); if (it.c) free(it); } });
    const seen = watch('0px', (it, on) => { it.seen = on; on ? vis.add(it) : vis.delete(it); pick = 0; wake(); });
    const near = watch('500px 300px', (it, on, b) => { if (!on) return; it.near = true; if (!it.img) { it.bw = Math.round(b.width); it.bh = Math.round(b.height); } far.observe(it.pic); seen.observe(it.pic); if (!it.c) want(it); });
    io.push(near, far, seen);
    for (const it of items) near.observe(it.pic);
    D.addEventListener('visibilitychange', wake); still.addEventListener('change', wake); addEventListener('scroll', () => { scrolled = performance.now(); }, { passive: true, capture: true });
    const over = e => { const a = e.target.closest && e.target.closest('.ll-rc,.ll-nw,.ll-ev,.ll-ec,.ll-tc,.ll-rr,.ll-nd,.toc-featured-link,.rf-s,.hx-feat,.hx-c,.hx-cards>a,.rw-slide'), it = a ? items.find(x => !x.gone && (a === x.card || a.contains(x.card))) || null : null; if (it !== hot) { hot = it; pick = 0; } };
    D.addEventListener('pointerover', over, { passive: true }); D.addEventListener('focusin', over);
    let rt = 0, w0 = innerWidth; addEventListener('resize', () => { if (innerWidth === w0) return; w0 = innerWidth; clearTimeout(rt); rt = setTimeout(() => { for (const it of items) { if (it.gone) continue; if (it.c) free(it); if (it.img) place0(it); io.forEach(o => o.unobserve(it.pic)); it.near = false; vis.delete(it); near.observe(it.pic); } }, 150); });
  }
  const place0 = it => { it.pic.style.cssText = 'left:0;top:0;width:100%;height:100%'; if (getComputedStyle(it.box).position === 'static') it.box.style.position = 'relative'; };
  D.readyState === 'loading' ? D.addEventListener('DOMContentLoaded', start, { once: true }) : start();
})();
