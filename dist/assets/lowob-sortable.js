/*
 * lowob-sortable.js
 * Sortable tables for lowob research pages. Vanilla JavaScript, no dependencies.
 *
 * Markup (from the article Markdown):
 *   <section class="lowob-sortable" data-csv="/data/top100/<page>.csv">
 *
 *   | # | Name | ... |
 *   |---|---|---|
 *   | 1 | [Entry](#anchor) | ... |
 *
 *   </section>
 *
 * Without JavaScript the table is a plain table. With it, each column heading
 * becomes a button. Click it, or Tab to it and press Enter or Space, to sort;
 * press again to reverse. A cell's data-v attribute, if present, is used as
 * the sort value; otherwise its text. Columns are sorted as numbers when every
 * filled cell is a number, as dates when every filled cell starts with a date
 * (Dec 13, 2026 / Nov 2026 / Dec 13 / Q3 2026 / 2026-12-13), and as text otherwise, with
 * digits compared as numbers. Empty, "n/a" and "No figure" cells always sort last.
 *
 * Load once per page, at the end of <body> or with defer.
 */
(function () {
  'use strict';

  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  var EMPTY = /^(|n\/a|na|none|-|not stated|no figure|unknown)$/i;
  var NUM = /^[#$€£]?\s*-?\d[\d,]*(\.\d+)?\s*%?$/;
  var ISO = /^(\d{4})-(\d{2})(?:-(\d{2}))?/;
  var TEXTDATE = /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?(?:\s+(\d{1,2})(?:st|nd|rd|th)?)?,?(?:\s+(\d{4}))?\b/i;
  var YEAR = /^(\d{4})\b/;
  var PERIOD = /^([qh])([1-4])\s+(\d{4})\b/i;
  var QUALIFIER = /^(early|mid|late|by|from|since|about|around)\s+/i;

  function valueOf(cell) {
    if (!cell) return '';
    var v = cell.getAttribute('data-v');
    return (v !== null ? v : cell.textContent).replace(/\s+/g, ' ').trim();
  }

  function toNumber(s) {
    return parseFloat(s.replace(/[#$€£,%\s]/g, ''));
  }

  function toDate(s) {
    s = s.replace(QUALIFIER, '');
    var m = ISO.exec(s);
    if (m) return Date.UTC(+m[1], +m[2] - 1, m[3] ? +m[3] : 1);
    m = TEXTDATE.exec(s);
    if (m) return Date.UTC(m[3] ? +m[3] : 0, MONTHS[m[1].toLowerCase()], m[2] ? +m[2] : 1);
    m = PERIOD.exec(s);
    if (m) return Date.UTC(+m[3], (m[1].toLowerCase() === 'q' ? 3 : 6) * (+m[2] - 1), 1);
    m = YEAR.exec(s);
    if (m && +m[1] > 1900 && +m[1] < 2200) return Date.UTC(+m[1], 0, 1);
    return null;
  }

  function columnType(values) {
    var filled = values.filter(function (v) { return !EMPTY.test(v); });
    if (!filled.length) return 'text';
    if (filled.every(function (v) { return NUM.test(v); })) return 'number';
    if (filled.every(function (v) { return toDate(v) !== null; })) return 'date';
    return 'text';
  }

  var collator = (window.Intl && Intl.Collator)
    ? new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' })
    : { compare: function (a, b) { return a < b ? -1 : a > b ? 1 : 0; } };

  function compareBy(type) {
    return function (a, b) {
      var ea = EMPTY.test(a.v), eb = EMPTY.test(b.v);
      if (ea || eb) return ea === eb ? a.i - b.i : (ea ? 1 : -1); /* empty last, whatever the direction */
      var r;
      if (type === 'number') r = toNumber(a.v) - toNumber(b.v);
      else if (type === 'date') r = toDate(a.v) - toDate(b.v);
      else r = collator.compare(a.v, b.v);
      return (r || 0) * a.dir || a.i - b.i; /* stable: ties keep the original order */
    };
  }

  function setup(root) {
    if (root.getAttribute('data-sortable-ready')) return;
    var table = root.tagName === 'TABLE' ? root : root.querySelector('table');
    if (!table || !table.tBodies.length) return;
    var head = table.tHead && table.tHead.rows[table.tHead.rows.length - 1];
    if (!head) return;
    var body = table.tBodies[0];
    var original = Array.prototype.slice.call(body.rows);
    var headers = Array.prototype.slice.call(head.cells);

    root.setAttribute('data-sortable-ready', 'true');

    /* Let keyboard users scroll the table sideways on small screens. */
    if (root !== table && !root.hasAttribute('tabindex')) {
      root.setAttribute('tabindex', '0');
      root.setAttribute('role', 'region');
      if (!root.hasAttribute('aria-label')) root.setAttribute('aria-label', 'Sortable table');
    }

    var status = document.createElement('p');
    status.className = 'lowob-sortable-status';
    status.setAttribute('aria-live', 'polite');
    (root === table ? table.parentNode : root).appendChild(status);

    headers.forEach(function (th, col) {
      if (th.hasAttribute('data-nosort')) return;
      var label = th.textContent.replace(/\s+/g, ' ').trim();
      var button = document.createElement('button');
      button.type = 'button';
      while (th.firstChild) button.appendChild(th.firstChild);
      th.appendChild(button);
      th.setAttribute('aria-sort', 'none');
      if (!th.hasAttribute('scope')) th.setAttribute('scope', 'col');

      th.addEventListener('click', function () {
        var dir = th.getAttribute('aria-sort') === 'ascending' ? -1 : 1;
        var rows = original.map(function (row, i) {
          return { row: row, v: valueOf(row.cells[col]), i: i, dir: dir };
        });
        var type = columnType(rows.map(function (r) { return r.v; }));
        rows.sort(compareBy(type));
        var frag = document.createDocumentFragment();
        rows.forEach(function (r) { frag.appendChild(r.row); });
        body.appendChild(frag);
        headers.forEach(function (other) {
          if (other.hasAttribute('aria-sort')) other.setAttribute('aria-sort', 'none');
        });
        th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
        status.textContent = 'Sorted by ' + label + ', ' + (dir === 1 ? 'ascending' : 'descending') + '.';
      });
    });
  }

  function init(scope) {
    var roots = (scope || document).querySelectorAll('.lowob-sortable');
    Array.prototype.forEach.call(roots, setup);
  }

  window.lowobSortable = init;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { init(); });
  else init();
})();
