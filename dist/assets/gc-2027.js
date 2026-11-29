/* GROUND CONTROL / 2027 — homepage module v3 (29 Nov 2026).
   Refreshes the homepage board from /assets/gc-2027.json. No dependencies.
   If the JSON can't be read, the HTML fallback stays and only the day counts are worked out.
   The form is still handled by ground-control-entry.js. */
(function () {
  var root = document.querySelector('.gc27');
  if (!root) return;

  var DATA_URL = '/assets/gc-2027.json';
  var SHOW_GATES = 2;
  var SHOW_CALLS = 3;
  var SOON_DAYS = 30;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function $(sel) { return root.querySelector('[data-gc27="' + sel + '"]'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  // Only permit same-site relative links from the editorial data file.
  function internalHref(url, fallback) { return typeof url === 'string' && /^\/(?!\/)[^\s]*$/.test(url) ? url : fallback; }
  function parse(iso) { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function daysLeft(iso) { return Math.round((parse(iso) - today()) / 86400000); }
  function fmt(iso) { var d = parse(iso); return ('0' + d.getDate()).slice(-2) + ' ' + MONTHS[d.getMonth()]; }
  function fmtLong(iso) { var d = parse(iso); return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }

  // Day counts; drop anything already closed; show the next SHOW_GATES only.
  function tick() {
    var rows = root.querySelectorAll('.gc27-gates li[data-date]');
    var shown = 0;
    for (var i = 0; i < rows.length; i++) {
      var n = daysLeft(rows[i].getAttribute('data-date'));
      var el = rows[i].querySelector('.gc27-days');
      if (n < 0 || shown >= SHOW_GATES) { rows[i].hidden = true; continue; }
      rows[i].hidden = false;
      shown++;
      el.textContent = n === 0 ? 'Closes today' : n === 1 ? '1 day' : n + ' days';
      el.classList.toggle('is-soon', n <= SOON_DAYS);
    }
    var list = $('closing');
    if (list && shown === 0) list.innerHTML = '<li><span class="gc27-gate">New dates are being checked. The next letter has them.</span></li>';
  }

  function render(d) {
    if (d.showGates) SHOW_GATES = +d.showGates;
    if (d.showCalls) SHOW_CALLS = +d.showCalls;
    if (d.lastVerified && $('verified')) $('verified').textContent = 'Checked by hand ' + fmtLong(d.lastVerified);

    var pkg = internalHref(d.packageUrl, '/research/ground-control/2027/');
    ['package-link', 'all-calls'].forEach(function (k) { if ($(k)) $(k).setAttribute('href', pkg); });

    // One list of Outlook pieces drives the calls, the counts and the package line.
    var pieces = d.pieces || d.calls || [];
    if (pieces.length && $('calls')) {
      var featured = pieces.filter(function (c) { return c.featured; });
      var rest = pieces.filter(function (c) { return !c.featured; });
      $('calls').innerHTML = featured.concat(rest).slice(0, SHOW_CALLS).map(function (c) {
        return '<li><a href="' + esc(internalHref(c.url, '/research/')) + '"><span class="gc27-tag">' + esc(c.market) + '</span><b>' + esc(c.title) + '</b><span class="gc27-read">Read →</span></a></li>';
      }).join('');
      if ($('all-calls')) $('all-calls').textContent = 'See all ' + pieces.length + ' →';
      if ($('calls-count')) $('calls-count').textContent = pieces.length + ' pieces';
      if ($('lead-count')) $('lead-count').textContent = pieces.length;
    }

    if (pieces.length) {
      var n = pieces.length, src = 0, ch = 0;
      pieces.forEach(function (p) { src += +p.sources || 0; ch += +p.charts || 0; });
      if ($('package')) $('package').textContent = (d.package && d.package.body) ||
        ('The full-form edition, a deck for each of the ' + n + ' pieces, and the research package behind them: ' + src + ' sources and ' + ch + ' charts.');
      var items = (d.package && d.package.items) || ['Full-form edition', n + ' decks', 'Research packages'];
      if ($('locks')) $('locks').innerHTML = items.map(function (t) { return '<li><span>' + esc(t) + '</span><em>Locked</em></li>'; }).join('');
    }

    if (d.closing && d.closing.length && $('closing')) {
      $('closing').innerHTML = d.closing.slice().sort(function (a, b) { return a.date.localeCompare(b.date); }).map(function (g) {
        var href = internalHref(g.url, '/research/ground-control/deadlines/');
        return '<li data-date="' + esc(g.date) + '"><a class="gc27-gate-link" href="' + esc(href) + '" aria-label="View ' + esc(g.name) + ' in Ground Control">' +
          '<time datetime="' + esc(g.date) + '">' + fmt(g.date) + '</time>' +
          '<span class="gc27-gate"><b>' + esc(g.name) + '</b> ' + esc(g.gate) + '</span><span class="gc27-days"></span></a></li>';
      }).join('');
    }

    if (d.allDatesUrl && $('all-dates')) $('all-dates').setAttribute('href', internalHref(d.allDatesUrl, '/research/ground-control/deadlines/'));
  }

  // Hide a link until its page is actually live.
  function checkLive(key) {
    var a = $(key);
    if (!a || !window.fetch || location.protocol === 'file:') return;
    fetch(a.getAttribute('href'), { method: 'HEAD' }).then(function (r) { a.hidden = !r.ok; }).catch(function () {});
  }
  function checkAll() { checkLive('all-dates'); checkLive('package-link'); checkLive('all-calls'); }

  tick();
  if (!window.fetch) return;
  var dataReady = fetch(DATA_URL, { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw r; return r.json(); })
    .then(function (d) { render(d); tick(); })
    .catch(function () { /* Keep the rendered fallback. */ });
  dataReady.then(checkAll);
  var fragment = location.hash;
  if (['#ground-control-beta', '#ground-control-signup', '#ground-control-forecast'].includes(fragment)) {
    var target = document.getElementById(fragment.slice(1));
    var pageReady = document.readyState === 'complete' ? Promise.resolve() :
      new Promise(function (done) { window.addEventListener('load', done, {once: true}); });
    // A direct visit can start scrolling before the layout above the module settles.
    Promise.all([pageReady, dataReady]).then(function () {
      requestAnimationFrame(function () {
        if (target && location.hash === fragment) target.scrollIntoView({block: 'start', behavior: 'instant'});
      });
    });
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
})();
