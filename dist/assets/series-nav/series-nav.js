/* lowob series navigation, v2 (5 Dec 2026): continuous reading.
   Loads after series-data.js. Runs only on pages listed in LOWOB_SERIES.

   Reading never stops at a chapter's end: as you near the bottom, the next chapter loads in
   below, with its own opener, and so on to Chapter 25. Each chapter keeps its own URL; the
   address bar, title, series bar and sidebar follow you as you cross into the next one, and a
   "lowob:chapterview" event fires so analytics can count it as a page view.

   Also: the series bar (position, part, progress track, chapter drawer), "In this chapter" with
   the current section lit, cover art in openers, sources and notes folded away, and the series
   map on hub pages. Nothing here changes the article HTML, so indexing and anchors stay put. */
(() => {
  const DATA = window.LOWOB_SERIES;
  if (!DATA) return;

  const artUrl = id => (window.LOWOB_ART_MAP || {})[id] || `/assets/article-art/series/${id}.svg`;
  const urlFor = slug => (window.LOWOB_URL_MAP || {})[slug] || slug;          // mockups map slugs to files
  const startPath = (window.LOWOB_PATH || location.pathname).replace(/index\.html$/, "").replace(/\/?$/, "/");
  const initialTitle = document.title;
  const READ_KEY = "lowob-series-read-v1";
  const small = () => matchMedia("(max-width: 900px)").matches;

  /* ---------- where are we? ---------- */
  let seriesKey = null, series = null, here = null;
  for (const [key, s] of Object.entries(DATA)) {
    s.key = key;
    s.list = s.chapters.map((c, i) => ({
      i, num: i + 1, part: c[0], slug: s.hub + c[1] + "/", title: c[2], min: c[3], desc: c[4],
      art: artUrl(`${key === "company-brain" ? "cb" : "pos"}-${String(i + 1).padStart(2, "0")}`)
    }));
    s.totalMin = s.list.reduce((a, c) => a + c.min, 0);
    if (startPath === s.hub) { seriesKey = key; here = { kind: "hub", slug: s.hub }; }
    else if ((s.essays || []).some(e => e.slug === startPath)) { seriesKey = key; here = { kind: "essay", ...s.essays.find(e => e.slug === startPath) }; }
    else { const c = s.list.find(c => c.slug === startPath); if (c) { seriesKey = key; here = { kind: "chapter", ...c }; } }
    if (seriesKey) break;
  }
  if (!seriesKey) return;
  series = DATA[seriesKey];
  const live = c => c && !c.pending;

  /* ---------- reading state (this browser only) ---------- */
  const store = {
    get() { try { return JSON.parse(localStorage.getItem(READ_KEY)) || {}; } catch (e) { return {}; } },
    mark(slug) { try { const r = this.get(); if (!r[slug]) { r[slug] = Date.now(); localStorage.setItem(READ_KEY, JSON.stringify(r)); } } catch (e) {} },
    last(s) { const r = this.get(); let best = null; s.list.forEach(c => { if (r[c.slug] && (!best || r[c.slug] > r[best.slug])) best = c; }); return best; }
  };
  const isRead = c => !!store.get()[c.slug];
  const readCount = s => s.list.filter(isRead).length;
  const nextUnread = s => { const last = store.last(s); if (!last) return null; return s.list.slice(last.i + 1).find(c => !isRead(c)) || s.list.find(c => !isRead(c)) || null; };

  /* ---------- helpers ---------- */
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v; else if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? "" : v);
    }
    kids.flat().forEach(k => k != null && n.append(k.nodeType ? k : document.createTextNode(k)));
    return n;
  };
  const brand = text => { const f = document.createDocumentFragment(); text.split(/(lowob)/).forEach(t => f.append(t === "lowob" ? el("strong", {}, "lowob") : t)); return f; };
  const partTitle = n => (series.parts.find(p => p.n === n) || {}).title || "";
  const hours = m => { const h = Math.floor(m / 60), r = m % 60; return h ? `${h} h ${r ? r + " min" : ""}`.trim() : `${m} min`; };
  const NOTES = /^(sources|references|changelog|how to cite)/i;
  const REFERENCE = /^(key facts|more from|if you already know|what we'd do|worksheet|common questions|next move|changelog|sources|references|how to cite|what are the three ways|three ways|which approach|should you .* with us)/i;

  /* ---------- progress track ---------- */
  function track(currentSlug, opts = {}) {
    const wrap = el("nav", { class: "lsn-track", "aria-label": `${series.name}: chapters` });
    series.parts.forEach(p => {
      const inPart = series.list.filter(c => c.part === p.n);
      const grp = el("div", { class: "lsn-track-part", "data-part": p.n });
      grp.style.flex = `${inPart.length} 1 0`;
      inPart.forEach(c => grp.append(el("a", {
        class: "lsn-seg" + (c.slug === currentSlug ? " is-current" : isRead(c) ? " is-read" : ""), href: urlFor(c.slug),
        "aria-label": `Chapter ${c.num}: ${c.title}`, "aria-current": c.slug === currentSlug ? "page" : null, "data-tip": `${c.num}. ${c.title}`, "data-slug": c.slug
      })));
      wrap.append(grp);
    });
    if (!opts.noTip) {
      const tip = el("div", { class: "lsn-tip", role: "presentation" });
      wrap.append(tip);
      const show = a => { tip.textContent = a.dataset.tip; tip.classList.add("is-on"); const r = a.getBoundingClientRect(), w = wrap.getBoundingClientRect(); tip.style.left = Math.max(0, Math.min(w.width - tip.offsetWidth, r.left - w.left + r.width / 2 - tip.offsetWidth / 2)) + "px"; };
      wrap.addEventListener("pointerover", e => { const a = e.target.closest(".lsn-seg"); if (a) show(a); });
      wrap.addEventListener("focusin", e => { const a = e.target.closest(".lsn-seg"); if (a) show(a); });
      wrap.addEventListener("pointerleave", () => tip.classList.remove("is-on"));
      wrap.addEventListener("focusout", () => tip.classList.remove("is-on"));
    }
    return wrap;
  }

  /* ---------- go to a chapter: scroll if it's already on the page, otherwise load the page ---------- */
  function go(slug, e) {
    const sec = document.querySelector(`.lsn-section[data-slug="${CSS.escape(slug)}"]`);
    if (sec) { if (e) e.preventDefault(); if (drawer && drawer.open) drawer.close(); sec.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
  }
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest("a[data-slug]");
    if (a) go(a.dataset.slug, e);
  });

  /* ---------- chapter drawer ---------- */
  let drawer = null;
  function buildDrawer() {
    const d = el("dialog", { class: "lsn-drawer", "aria-label": `${series.name}: all chapters` });
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    document.body.append(d);
    return d;
  }
  function fillDrawer() {
    const d = drawer;
    d.textContent = "";
    const read = readCount(series), cont = nextUnread(series);
    const row = (c, extraCls = "") => el("a", { class: "lsn-row" + extraCls + (c.slug === current.slug ? " is-current" : "") + (isRead(c) ? " is-read" : ""), href: urlFor(c.slug), "data-slug": c.slug, "aria-current": c.slug === current.slug ? "page" : null },
      el("span", { class: "lsn-num" }, c.num ? String(c.num) : ""), el("span", { class: "lsn-row-t" }, c.title, c.desc ? el("small", {}, c.desc) : null),
      el("span", { class: "lsn-min" }, isRead(c) ? "Read" : c.min + " min"));
    const body = el("div", { class: "lsn-drawer-body" });
    if (cont && cont.slug !== current.slug) body.append(el("a", { class: "lsn-continue", href: urlFor(cont.slug), "data-slug": cont.slug }, el("span", {}, "Continue reading"), el("strong", {}, `${cont.num}. ${cont.title}`)));

    const pre = (series.essays || []).find(e => e.preface && live(e));
    if (pre) body.append(el("section", { class: "lsn-part lsn-essays" }, el("h3", {}, "Start here", el("span", {}, "The preface, in plain English")), row({ slug: pre.slug, title: pre.title, min: pre.min }, " lsn-row-intro")));
    series.parts.forEach(p => {
      const sec = el("section", { class: "lsn-part" }, el("h3", {}, `Part ${p.n}`, el("span", {}, p.title)));
      series.list.filter(c => c.part === p.n).forEach(c => sec.append(row(c)));
      body.append(sec);
    });
    const essays = (series.essays || []).filter(e => live(e) && !e.preface);
    if (essays.length) { const sec = el("section", { class: "lsn-part lsn-essays" }, el("h3", {}, "Standalone articles", el("span", {}, "Separate reads, not chapters"))); essays.forEach(x => sec.append(row({ slug: x.slug, title: x.title, min: x.min }, " lsn-row-intro"))); body.append(sec); }
    const other = DATA[series.other.series];
    d.append(
      el("div", { class: "lsn-drawer-head" },
        el("div", {}, el("a", { class: "lsn-drawer-title", href: urlFor(series.hub) }, series.name),
          el("p", { class: "lsn-drawer-meta" }, `25 chapters · about ${hours(series.totalMin)} · ${read ? `you've read ${read}` : "start anywhere"} · reading carries on from one chapter to the next`)),
        el("button", { class: "lsn-close", type: "button", onclick: () => d.close() }, "Close")),
      body,
      el("div", { class: "lsn-drawer-foot" },
        el("a", { href: urlFor(other.hub) }, `${series.other.label}: ${other.name}`),
        el("a", { class: "lsn-offer", href: series.offer.href }, brand(series.offer.label))));
  }
  const openDrawer = () => {
    drawer = drawer || buildDrawer();
    fillDrawer();
    if (typeof drawer.showModal === "function") drawer.showModal(); else drawer.setAttribute("open", "");
    const cur = drawer.querySelector(".is-current"); if (cur) cur.scrollIntoView({ block: "center" });
  };

  /* ---------- series bar ---------- */
  let bar, current = here;
  function barInner() {
    const ch = current.kind === "chapter" ? current : null;
    const idx = ch ? ch.i : -1;
    const prev = idx > 0 ? series.list[idx - 1] : (idx === 0 ? { slug: series.hub, title: "The series front page" } : null);
    const next = idx >= 0 ? series.list[idx + 1] : series.list[0];
    const where = ch ? `Part ${ch.part}: ${partTitle(ch.part)}` : current.front ? "Introduction and all 25 chapters" : "Series home";
    return el("div", { class: "lsn-bar-in" },
      el("div", { class: "lsn-id" }, el("a", { class: "lsn-name", href: urlFor(series.hub) }, series.name), el("span", { class: "lsn-where" }, where)),
      track(current.slug),
      el("div", { class: "lsn-ctl" },
        el("span", { class: "lsn-pos" }, ch ? `Chapter ${ch.num} of 25` : `25 chapters · ${hours(series.totalMin)}`),
        prev ? el("a", { class: "lsn-arrow", href: urlFor(prev.slug), "data-slug": prev.slug, "aria-label": `Previous: ${prev.title}`, title: `Previous: ${prev.title}` }, "←") : el("span", { class: "lsn-arrow is-off", "aria-hidden": "true" }, "←"),
        next ? el("a", { class: "lsn-arrow", href: urlFor(next.slug), "data-slug": next.slug, "aria-label": `Next: ${next.title}`, title: `Next: ${next.title}` }, "→") : el("a", { class: "lsn-arrow", href: urlFor(series.hub), "aria-label": "Back to the series", title: "Back to the series" }, "↑"),
        el("button", { class: "lsn-all", type: "button", onclick: openDrawer, "aria-haspopup": "dialog" }, "All chapters")));
  }
  function mountBar() {
    const hero = document.querySelector(".research-article-hero");
    if (!hero) return;
    bar = el("div", { class: "lsn-bar", role: "region", "aria-label": "Series navigation" }, barInner(), el("div", { class: "lsn-read", "aria-hidden": "true" }, el("span", {})));
    const spacer = el("div", { class: "lsn-spacer", "aria-hidden": "true" });
    hero.after(spacer, bar);
    const top = () => (document.querySelector("header.topbar") || { offsetHeight: 0 }).offsetHeight;
    const setTop = () => document.documentElement.style.setProperty("--lsn-top", top() + "px");
    setTop();
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const pinned = spacer.getBoundingClientRect().top <= top();
      if (pinned !== bar.classList.contains("is-pinned")) {
        spacer.style.height = pinned ? bar.offsetHeight + "px" : "0";
        bar.classList.toggle("is-pinned", pinned); document.body.classList.toggle("lsn-pinned", pinned);
        document.documentElement.style.setProperty("--lsn-bar-h", bar.offsetHeight + "px");
      }
      spy();
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    addEventListener("resize", () => { setTop(); onScroll(); });
    onScroll();
  }
  const refreshBar = () => { if (bar) bar.replaceChild(barInner(), bar.querySelector(".lsn-bar-in")); };

  /* ---------- sections: the first page, and every chapter that loads in below it ---------- */
  const body = () => document.querySelector(".research-article-body");
  const sections = () => [...document.querySelectorAll(".lsn-section")];

  // fold "Sources", "Changelog", "How to cite" and "More from" into one closed block per section
  function foldNotes(root) {
    const first = [...root.querySelectorAll(":scope > h2")].find(h => NOTES.test(h.textContent.trim()));
    if (!first) return;
    const det = el("details", { class: "lsn-notes" }, el("summary", {}, "Sources and notes for this chapter"));
    const move = []; for (let n = first; n; n = n.nextElementSibling) if (!n.classList.contains("lsn-sentinel")) move.push(n);
    first.before(det); move.forEach(m => det.append(m));
  }
  // the short read stays open; everything else on a chapter goes into "Go deeper", one panel per section, same page
  const DEEP = /^(key facts|what the research says|what does the research say|a worked example|worked examples|three worked|a deeper example|.*\bred flags\b|what are the warning signs|what changes|how does .* change|what does a .* look like in different|how long|how will you know|signs it'?s working|what objections|three ways|worksheet|common questions|the traps|five myths|questions to ask|what does it cost|the cost of|how this chapter connects|decision examples|how to tell if you|what about open source|more from|which chapters|which approach fits|does this look different|what does .* cost|what does good look like|what should you do in the first two weeks|what do the first two weeks|who should set up|what mistakes|common mistakes|why do teams push back|what do people push back|what gets in the way|how do you know .* working|where do .* fit|how does .* connect|what do the safeguards depend|how can you approach|message examples|measuring the|early-warning|.* by stage|how do you test|each failure in more depth|.*, worked example|what it looked like in|which safeguards can you put|how to document|common objections|your first two weeks|a closer look|.*by type of business|.*in different (businesses|lives|homes|households)|by stage|.*by company size|.*by tool type|running a .* session|keeping (it|the map) current|how to tell which|who needs|.*one product or many|using the scorecard to buy|what to watch|other open standards|do you need a graph|introductions|.*, in depth|where does each layer live|which scorecard questions|how much of this could a twin|what does a swap|where do people lock|which layer do most|how do you know which layer|what does a leak|what do people always underestimate|how do you run the audit)/i;
  function deepen(root) {
    const heads = [...root.querySelectorAll(":scope > h2")].filter(h => DEEP.test(h.textContent.trim()));
    if (heads.length < 2) return;
    const items = heads.map(h => {
      const parts = [h]; for (let n = h.nextElementSibling; n && n.tagName !== "H2" && !n.classList.contains("lsn-notes") && !n.classList.contains("lsn-sentinel"); n = n.nextElementSibling) parts.push(n);
      const words = parts.reduce((a, p) => a + (p.textContent.match(/\S+/g) || []).length, 0);
      const label = /research says/i.test(h.textContent) ? "The research, in plain English" : h.textContent.trim().replace(/:$/, "");
      const det = el("details", { class: "lsn-deep-item" }, el("summary", {}, el("span", {}, label), el("small", {}, `${Math.max(1, Math.round(words / 230))} min`)));
      parts.forEach(p => det.append(p));
      return det;
    });
    const openAll = el("button", { type: "button", class: "lsn-deep-all", onclick: () => { const open = !items.every(d => d.open); items.forEach(d => d.open = open); openAll.textContent = open ? "Close all" : "Open all"; } }, "Open all");
    const box = el("section", { class: "lsn-deep", "aria-label": "Go deeper" },
      el("div", { class: "lsn-deep-head" }, el("div", {}, el("p", { class: "lsn-kick" }, "Go deeper"), el("h2", { class: "lsn-deep-h" }, "The full chapter"),
        el("p", {}, "The research, worked examples, worksheets and common questions. Open only what you need.")), openAll),
      ...items);
    const next = [...root.querySelectorAll(":scope > h2")].find(h => /^next move/i.test(h.textContent.trim()));
    const notes = root.querySelector(":scope > .lsn-notes");
    if (next) next.before(box); else if (notes) notes.before(box); else root.append(box);
  }
  // a link to a section inside a closed panel opens it
  const openFor = id => { const t = id && document.getElementById(id); const d = t && t.closest("details"); if (d) { d.open = true; (t.offsetParent ? t : d).scrollIntoView(); } };
  addEventListener("hashchange", () => openFor(decodeURIComponent(location.hash.slice(1))));
  document.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a) setTimeout(() => openFor(decodeURIComponent(a.getAttribute("href").slice(1))), 0); });

  const dropPager = root => [...root.querySelectorAll(":scope > p")].filter(p => /^\s*Previous:/.test(p.textContent)).forEach(p => p.remove());

  // the site styles ".research-article-body > h2" and friends; chapters now sit one level down, so mirror those rules
  let mirrored = false;
  function mirrorBodyRules() {
    if (mirrored) return; mirrored = true;
    const extra = [];
    const walk = rules => [...rules].forEach(r => {
      if (r.cssRules && !r.selectorText) {   // @media and similar: mirror inside the same condition
        const inner = []; [...r.cssRules].forEach(x => { if (x.selectorText && x.selectorText.includes(".research-article-body >")) inner.push(x.cssText.replace(x.selectorText, mirrorSel(x.selectorText))); });
        if (inner.length && r.conditionText) extra.push(`@media ${r.conditionText}{${inner.join("")}}`);
        return;
      }
      if (r.selectorText && r.selectorText.includes(".research-article-body >")) extra.push(r.cssText.replace(r.selectorText, mirrorSel(r.selectorText)));
    });
    [...document.styleSheets].forEach(sh => { try { walk(sh.cssRules); } catch (e) {} });
    if (extra.length) document.head.append(el("style", { "data-lsn": "mirror" }, extra.join("\n")));
  }
  const mirrorSel = sel => sel.split(",").map(p => p.includes(".research-article-body >") ? p.replace(/\.research-article-body\s*>/g, ".research-article-body > .lsn-section >") : p).filter(p => p.includes(".lsn-section")).join(",");

  function wrapFirst() {
    mirrorBodyRules();
    const b = body(); if (!b) return null;
    const sec = el("div", { class: "lsn-section", "data-slug": here.slug || startPath });
    while (b.firstChild) sec.append(b.firstChild);
    b.append(sec);
    dropPager(sec); foldNotes(sec);
    if (here.kind === "chapter") deepen(sec);
    return sec;
  }

  // load chapter c from its own page and append it
  let loading = false, ended = false;
  async function appendChapter(c) {
    if (loading || !c || document.querySelector(`.lsn-section[data-slug="${CSS.escape(c.slug)}"]`)) return;
    loading = true;
    const status = el("p", { class: "lsn-loading", role: "status" }, `Chapter ${c.num}: ${c.title} is next…`);
    body().append(status);
    try {
      const res = await fetch(urlFor(c.slug), { credentials: "same-origin" });
      if (!res.ok) throw new Error(res.status);
      const doc = new DOMParser().parseFromString(await res.text(), "text/html");
      const src = doc.querySelector(".research-article-body");
      if (!src) throw new Error("no body");
      const fullTitle = (doc.querySelector(".research-article-hero h1, h1") || {}).textContent || c.title;
      const sec = el("section", { class: "lsn-section lsn-appended", "data-slug": c.slug, "aria-label": `Chapter ${c.num}` },
        el("header", { class: "lsn-ch-head" },
          el("img", { src: c.art, alt: "", width: "420", height: "201", loading: "lazy", decoding: "async", onerror: function () { this.remove(); } }),
          el("div", {},
            el("p", { class: "lsn-kick" }, `Chapter ${c.num} of 25 · Part ${c.part}: ${partTitle(c.part)} · ${c.min} min`),
            el("h2", { class: "lsn-ch-title", id: `chapter-${c.num}` }, fullTitle.trim()))));
      const subtitle = doc.querySelector(".research-article-hero .research-dek");
      if (subtitle) sec.querySelector(".lsn-ch-title").after(el("p", { class: "lsn-ch-dek" }, subtitle.textContent));
      // keep ids unique on the long page
      [...src.querySelectorAll("[id]")].forEach(n => { n.id = `c${c.num}-${n.id}`; });
      [...src.querySelectorAll('a[href^="#"]')].forEach(a => { const h = a.getAttribute("href").slice(1); if (h) a.setAttribute("href", `#c${c.num}-${h}`); });
      while (src.firstChild) sec.append(document.adoptNode(src.firstChild));
      dropPager(sec); foldNotes(sec); deepen(sec);
      status.replaceWith(sec);
      sec.querySelectorAll("img[src^='/']").forEach(img => { if (window.LOWOB_URL_MAP) img.setAttribute("src", img.getAttribute("src")); });
      observeEnd(sec);
    } catch (err) {
      status.replaceWith(keepReadingCard(c));   // couldn't load: offer the link instead
    } finally { loading = false; }
  }
  const nextAfter = slug => { const i = series.list.findIndex(c => c.slug === slug); return i >= 0 ? series.list[i + 1] : series.list[0]; };

  // when the reader gets within a screen or two of a section's end, bring in the next chapter
  let endObserver;
  function observeEnd(sec) {
    const sentinel = el("div", { class: "lsn-sentinel", "aria-hidden": "true" });
    sec.append(sentinel);
    endObserver = endObserver || new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      endObserver.unobserve(e.target);
      const s = e.target.closest(".lsn-section");
      const n = nextAfter(s.dataset.slug);
      if (n) appendChapter(n); else finish();
    }), { rootMargin: "0px 0px 1600px 0px" });
    endObserver.observe(sentinel);
  }
  function finish() {
    if (ended) return; ended = true;
    body().append(el("section", { class: "lsn-keep", "aria-label": "End of the series" },
      el("div", { class: "lsn-keep-head" }, el("h2", { class: "lsn-keep-h" }, "That's all 25 chapters"), el("p", {}, `${series.name}`)),
      track(current.slug, { noTip: true }),
      el("div", { class: "lsn-keep-foot" },
        el("button", { type: "button", class: "lsn-all", onclick: openDrawer }, "All 25 chapters"),
        el("a", { href: urlFor(DATA[series.other.series].hub) }, `${series.other.label} →`),
        el("a", { class: "lsn-offer", href: series.offer.href }, brand(series.offer.label)))));
  }
  function keepReadingCard(c) {
    return el("a", { class: "lsn-card lsn-card-large", href: urlFor(c.slug) },
      el("img", { src: c.art, alt: "", width: "420", height: "201", loading: "lazy", onerror: function () { this.remove(); } }),
      el("span", { class: "lsn-card-t" }, el("span", { class: "lsn-kick" }, `Next · Chapter ${c.num} · Part ${c.part}: ${partTitle(c.part)}`), el("strong", {}, c.title), el("span", { class: "lsn-desc" }, c.desc), el("span", { class: "lsn-min" }, `${c.min} min`)));
  }

  /* ---------- "In this chapter": rebuilt for whichever chapter you're in ---------- */
  let tocRegion = null, tocLinks = new Map(), tocFor = null;
  function buildToc(sec) {
    if (!tocRegion || tocFor === sec) return;
    tocFor = sec;
    const heads = [...sec.querySelectorAll(":scope > h2[id], .lsn-deep-item > h2[id]")];
    const isReference = h => h.closest(".lsn-deep-item") || REFERENCE.test(h.textContent.trim());
    const main = heads.filter(h => !isReference(h));
    const ref = heads.filter(isReference);
    const li = h => { const a = el("a", { href: "#" + h.id }, h.textContent.trim()); tocLinks.set(h.id, a); return el("li", {}, a); };
    tocLinks = new Map();
    const title = current.kind === "chapter" ? `Chapter ${current.num}: in this chapter` : "On this page";
    tocRegion.textContent = "";
    tocRegion.append(el("h2", {}, title), el("ol", {}, main.map(li)));
    const deep = sec.querySelector(":scope > .lsn-deep");
    if (deep) { deep.id = deep.id || (sec.dataset.slug.split("/").slice(-2)[0] + "-deeper"); tocRegion.querySelector("ol").append(el("li", { class: "lsn-toc-deep" }, el("a", { href: "#" + deep.id }, `Go deeper (${deep.querySelectorAll(".lsn-deep-item").length} parts)`))); }
    if (ref.length) tocRegion.append(el("details", { class: "lsn-toc-ref" }, el("summary", {}, `Tools and reference (${ref.length})`), el("ol", {}, ref.map(li))));
    const sum = document.querySelector(".lsn-toc-mobile > summary");
    if (sum) sum.textContent = `${title} (${main.length})`;
  }
  function mountToc() {
    tocRegion = document.querySelector(".toc-scroll-region");
    if (!tocRegion) return;
    if (small()) {   // phones: one folded line at the top of the article, never a list in the way
      const det = el("details", { class: "lsn-toc-mobile" }, el("summary", {}, "In this chapter"));
      body().prepend(det); det.append(tocRegion);
    }
  }

  /* ---------- follow the reader ---------- */
  let lastSec = null;
  function spy() {
    const secs = sections(); if (!secs.length) return;
    const line = innerHeight * 0.35;
    let sec = secs[0];
    for (const s of secs) { if (s.getBoundingClientRect().top < line) sec = s; }
    if (sec !== lastSec) { lastSec = sec; enter(sec); }
    // reading progress within the current chapter
    const r = sec.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height - line)));
    const fill = bar && bar.querySelector(".lsn-read span"); if (fill) fill.style.transform = `scaleX(${p})`;
    if (current.kind === "chapter" && p > 0.85) store.mark(current.slug);
    // light the heading you're under
    let act = null;
    sec.querySelectorAll(":scope > h2[id]").forEach(h => { if (h.getBoundingClientRect().top < line) act = h.id; });
    tocLinks.forEach((a, id) => a.classList.toggle("is-active", id === act));
  }
  function enter(sec) {
    const slug = sec.dataset.slug;
    const c = series.list.find(x => x.slug === slug);
    current = c ? { kind: "chapter", ...c } : here;
    refreshBar();
    buildToc(sec);
    upNext();
    document.title = sec.classList.contains("lsn-appended") && c
      ? `${c.title}: Chapter ${c.num} of ${series.name} | lowob`
      : initialTitle;
    if (!window.LOWOB_URL_MAP && location.pathname !== slug) { try { history.replaceState({ lowob: slug }, "", slug); } catch (e) {} }
    window.dispatchEvent(new CustomEvent("lowob:chapterview", { detail: { slug, title: document.title } }));
    if (typeof window.lowobPageview === "function") { try { window.lowobPageview(slug); } catch (e) {} }
  }

  /* ---------- sidebar "Up next" ---------- */
  let upBox = null;
  function upNext() {
    const aside = document.querySelector(".research-article-aside");
    if (!aside) return;
    const n = current.kind === "chapter" ? series.list[current.i + 1] : series.list[0];
    upBox = upBox || aside.appendChild(el("div", { class: "lsn-upnext" }));
    upBox.textContent = "";
    if (!n) return;
    upBox.append(el("p", {}, "Keeps going into"), el("a", { class: "lsn-card lsn-card-small", href: urlFor(n.slug), "data-slug": n.slug },
      el("img", { src: n.art, alt: "", width: "420", height: "201", loading: "lazy", onerror: function () { this.remove(); } }),
      el("span", { class: "lsn-card-t" }, el("span", { class: "lsn-kick" }, `Chapter ${n.num} · ${n.min} min`), el("strong", {}, n.title))));
  }

  /* ---------- cover art in the first opener ---------- */
  function mountCover() {
    const hero = document.querySelector(".research-article-hero");
    const src = here.kind === "chapter" ? here.art : here.front ? artUrl(seriesKey === "company-brain" ? "cb-00" : "pos-00") : null;
    if (!hero || !src) return;
    const img = el("img", { class: "lsn-cover", src, alt: "", width: "420", height: "201", decoding: "async" });
    img.addEventListener("error", () => img.remove());
    hero.classList.add("lsn-has-cover"); hero.prepend(img);
  }

  /* ---------- series map (hub pages, and the front page's "What the series covers") ---------- */
  function mountMap() {
    const b = document.querySelector(".lsn-section") || body(); if (!b) return;
    const inShort = [...b.querySelectorAll("p")].find(p => /^\s*IN SHORT/i.test(p.textContent)) || b.firstElementChild;
    const slot = [...b.querySelectorAll("h2")].find(h => /^(what the series covers|the 25 chapters|all 25 chapters)/i.test(h.textContent.trim()));
    const read = readCount(series), cont = nextUnread(series);
    const offerIntro = false;
    const start = cont || (offerIntro ? { slug: series.intro.slug } : series.list[0]);
    const startLabel = cont ? `Continue: ${cont.num}. ${cont.title}` : offerIntro ? "Start with the introduction" : "Or jump to Chapter 1";
    const map = el("section", { class: "lsn-map", "aria-label": "Series map" },
      el("div", { class: "lsn-map-head" },
        el("p", {}, `25 chapters in six parts · about ${hours(series.totalMin)} in all${read ? ` · you've read ${read}` : ""} · keep scrolling and Chapter 1 follows`),
        el("a", { class: "lsn-start", href: urlFor(start.slug), "data-slug": start.slug }, startLabel + " →")),
      el("div", { class: "lsn-map-grid" }, series.parts.map(p => el("div", { class: "lsn-map-part" },
        el("h3", {}, el("span", {}, `Part ${p.n}`), p.title),
        el("ol", {}, series.list.filter(c => c.part === p.n).map(c => el("li", {},
          el("a", { class: "lsn-tile" + (isRead(c) ? " is-read" : ""), href: urlFor(c.slug), "data-slug": c.slug },
            el("span", { class: "lsn-tile-art", style: `background-image:url("${c.art}")`, "aria-hidden": "true" }),
            el("span", { class: "lsn-tile-body" },
              el("span", { class: "lsn-tile-t" }, el("span", { class: "lsn-tile-n" }, `${c.num}. `), c.title),
              el("span", { class: "lsn-tile-m" }, isRead(c) ? "Read" : `${c.min} min`))))))))));
    if (slot) {
      const fallback = b.querySelector(".lsn-map-fallback");
      if (fallback) fallback.hidden = true;
      slot.after(map);
    } else inShort.after(map);
  }

  /* ---------- standalone articles: one quiet pointer to the series at the end ---------- */
  function essayEnd() {
    const b = body(); if (!b) return;
    const anchor = [...b.querySelectorAll(":scope > h2")].find(h => /^(changelog|sources|references|how to cite)/i.test(h.textContent.trim()));
    const box = el("section", { class: "lsn-keep lsn-essay-end", "aria-label": "The series" },
      el("div", { class: "lsn-keep-head" }, el("h2", { class: "lsn-keep-h" }, here.preface ? "That's the preface" : "This is a standalone article"),
        el("p", {}, here.preface ? `Ready to build it? ${series.name} is the full method in 25 chapters, with the research behind it. Start with Chapter 1 and keep scrolling.` : `${series.name} goes deeper in 25 chapters, from the case to the build.`)),
      (() => { const c = keepReadingCard(series.list[0]); c.querySelector(".lsn-kick").textContent = `Start the series · Chapter 1 · Part ${series.list[0].part}: ${partTitle(series.list[0].part)}`; return c; })(),
      el("div", { class: "lsn-keep-foot" }, el("a", { href: urlFor(series.hub) }, "See all 25 chapters →"), el("a", { class: "lsn-offer", href: series.offer.href }, brand(series.offer.label))));
    const notes = anchor || b.querySelector("#cite-this");
    if (notes) notes.before(box); else b.append(box);
  }

  /* ---------- go ---------- */
  const run = () => {
    document.body.classList.add("lsn-on", "lsn-" + seriesKey);
    const storyHub = here.kind === "hub" && [...document.querySelectorAll(".research-article-body h2")].some(h => /^(what the series covers|the 25 chapters)/i.test(h.textContent.trim()));
    if (storyHub) here = current = { kind: "intro", front: true, slug: series.hub };
    if (here.kind === "essay") { essayEnd(); return; }   // a standalone article: no series bar, no chaining
    const first = wrapFirst();
    if (here.kind === "hub") { mountBar(); mountMap(); return; }
    if (storyHub) mountMap();
    mountCover();
    mountToc();
    mountBar();
    if (first && series.continuous !== false) observeEnd(first);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
