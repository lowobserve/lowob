/* lowob article tables: accent, number columns, thin bars, scroll-fit. No dependencies. Cell text is never changed. */
(() => {
  'use strict';
  const D = document, path = location.pathname.replace(/index\.html$/, '');
  if (window.__lowobTables) return; window.__lowobTables = 1;
  const SKIP = '.tool-table,.kol-table,.t,.gf-t,.price-table,.sx-table,.tool-panel,.gcd-scroll,[data-handoff-tool]';
  const OK = new Set(['#39ff14', '#23d8ff', '#a879ff', '#ff42d0', '#ff6b35', '#ffd21f', '#f3f3ef']);
  const tables = () => [...D.querySelectorAll('.research-article-body table')].filter(t => !t.closest(SKIP) && !t.matches(SKIP) && !D.body.classList.contains('gc-page'));

  // ---- accent: from the same per-page map the page pictures use; CSS default is green ----
  let n = 5381; for (let i = 0; i < path.length; i++) n = (n * 33 + path.charCodeAt(i)) >>> 0;
  fetch('/assets/pictures/map/' + (n % 24) + '.json?v=20261217').then(r => r.ok ? r.json() : {}).then(m => {
    const c = m[path] && String(m[path][2] || '').toLowerCase(); if (OK.has(c)) D.documentElement.style.setProperty('--lwt', c);
  }).catch(() => {});

  // ---- reading cells ----
  const txt = c => c.textContent.replace(/\s+/g, ' ').trim();
  const BLANK = /^(?:[-–—−]|n\/?a|none|tbc)?$/i;
  // numeric enough to right-align (single numbers, ranges, with currency / unit)
  const NUM = /^[~≈<>≤≥+−-]?\s*[$€£]?\s*\d[\d,]*(?:\.\d+)?\s*(?:%|[kmb]n?|x|×|ms|s|gb|tb|mb|min|days?|hrs?|hours?|weeks?|months?)?(?:\s*[–—-]\s*[$€£]?\s*\d[\d,]*(?:\.\d+)?\s*(?:%|[kmb]n?|x|×|ms|s|gb|tb|mb)?)?$/i;
  const YEAR = /^(?:19|20)\d\d$/;
  const DATEY = /\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b|\d{4}-\d\d|\bq[1-4]\b/i;
  // a single plain number: optional currency prefix, digits, optional one suffix
  const PLAIN = /^([$€£]?)(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?(%|[kmb]|bn)?$/i;
  const NOBAR_HEAD = /year|date|rank|score|rating|grade|index|as of|checked|updated|version|\bid\b|^#|no\.|accuracy|recall|precision|\bf1\b|success|pass rate|win|best|quality|satisfaction|nps|uptime|latency|ratio|multiple|margin|rate of|probab|confidence|percentile|position|tier|level|age\b|phase|step|week|month|day|hour|minute|second|odds|likelihood|chance|lift|change|growth|delta|variance|weight|risk|priority|importance|impact|fit\b/i;
  const COUNT_HEAD = /count|number|users|seats|customers|companies|employees|runs|calls|tokens|events|requests|sessions|downloads|stars|views|visits|accounts|leads|deals|jobs|teams|people|attendees|members|signups|items|total|volume|headcount|repos|stories|articles|posts|pages|records|rows|traces|spans|units|stores|projects|clients|vendors|tools|models|attendance/i;

  function analyse(t) {
    const rows = [...t.rows]; if (rows.length < 2) return;
    const head = t.tHead && t.tHead.rows[0] && [...t.tHead.rows[0].cells].some(c => txt(c)) ? t.tHead.rows[0] : null;
    const body = rows.filter(r => r !== head && r.parentNode.tagName !== 'TFOOT' && !(r.parentNode.tagName === 'THEAD'));
    if (body.length < 2) return;
    const ncol = Math.max(...rows.map(r => r.cells.length));
    if (rows.some(r => [...r.cells].some(c => c.colSpan > 1 || c.rowSpan > 1)) || body.some(r => r.cells.length !== ncol)) return;
    const lens = body.map(r => txt(r.cells[0]).length).sort((a, b) => a - b); if (lens[lens.length >> 1] > 42) t.classList.add('lwt-prose');
    for (let j = 1; j < ncol; j++) {                         // never the label column
      const cells = body.map(r => r.cells[j]), ts = cells.map(txt);
      const filled = ts.filter(s => !BLANK.test(s)), ok = filled.length >= 2 && filled.every(s => NUM.test(s) && !YEAR.test(s) && !DATEY.test(s));
      if (!ok) continue;
      const h = head ? txt(head.cells[j]) : '';
      cells.forEach(c => c.classList.add('lwt-n')); if (head) head.cells[j].classList.add('lwt-n');
      // bars: strict. every cell one plain number, same prefix and suffix, nothing else in the cell
      if (head && !NOBAR_HEAD.test(h) && body.length >= 3 && cells.every((c, i) => !c.querySelector('sup,sub,small,br,img,svg') && c.children.length === 0 || c.children.length === 1 && /^(A|STRONG|B)$/.test(c.children[0].tagName) && c.children[0].textContent.trim() === c.textContent.trim())) {
        const m = ts.map(s => PLAIN.exec(s)); if (m.some(x => !x)) continue;
        const pre = m[0][1], suf = (m[0][4] || '').toLowerCase();
        if (m.some(x => x[1] !== pre || (x[4] || '').toLowerCase() !== suf)) continue;
        const kind = pre ? 'amount' : suf === '%' ? 'percent' : (COUNT_HEAD.test(h) ? 'count' : '');
        if (!kind) continue;
        const v = m.map(x => parseFloat((x[2] + (x[3] || '')).replace(/,/g, ''))), mx = Math.max(...v);
        if (!(mx > 0) || new Set(v).size < 2) continue;
        if (kind === 'percent' && mx > 100) continue;
        const total = /^(total|average|avg|mean|median|overall|sum)\b/i;
        if (body.some(r => total.test(txt(r.cells[0])))) continue;
        const scale = mx;                                   // every bar is a share of the column's largest value, from zero
        cells.forEach((c, i) => {
          const b = D.createElement('i'); b.className = 'lwt-bar'; b.setAttribute('aria-hidden', 'true');
          b.style.setProperty('--w', (v[i] / scale * 100).toFixed(1) + '%'); c.append(b); c.classList.add('lwt-b');
        });
        t.dataset.lwtBars = (t.dataset.lwtBars | 0) + 1;
      }
    }
  }

  function fit(w) {
    const t = w.querySelector('table'); if (!t) return;
    const first = t.rows[0] && t.rows[0].cells[0]; if (!first) return;
    w.setAttribute('data-lwt-nosticky', '');             // measure the natural width, then turn sticky on only if it fits
    if (first.offsetWidth <= w.clientWidth * .5) w.removeAttribute('data-lwt-nosticky');
  }

  function a11y(w) {
    if (!w.hasAttribute('tabindex')) w.tabIndex = 0;
    if (!w.getAttribute('role')) w.setAttribute('role', 'region');
    if (!w.getAttribute('aria-label')) {
      let h = w.previousElementSibling; while (h && !/^H[1-6]$/.test(h.tagName)) h = h.previousElementSibling;
      w.setAttribute('aria-label', (h ? txt(h) + ': table' : 'Scrollable table'));
    }
  }

  function run() {
    const ts = tables(), seen = new Set();
    ts.forEach(t => { if (t.dataset.lwt) return; t.dataset.lwt = '1'; analyse(t); const w = t.parentElement; if (w && /article-table-scroll|overnight-table/.test(w.className)) { a11y(w); seen.add(w); } });
    const all = [...D.querySelectorAll('.research-article-body .article-table-scroll,.research-article-body .overnight-table')].filter(w => w.querySelector('table') && !w.closest(SKIP) && !D.body.classList.contains('gc-page'));
    const go = () => all.forEach(fit); go();
    if (window.ResizeObserver) { let r = 0; const ro = new ResizeObserver(() => { cancelAnimationFrame(r); r = requestAnimationFrame(go); }); all.forEach(w => ro.observe(w)); } else addEventListener('resize', go);
  }
  D.readyState === 'loading' ? D.addEventListener('DOMContentLoaded', run, { once: true }) : run();
})();
