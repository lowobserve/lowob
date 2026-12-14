/* groundcontrol by lowob: standing "This week" view for the hub.
   Finds #gc-this-week, reads the live data files and lists this week's dated items day by day
   (events starting, deadlines closing, regulation dates), plus a link to that week's Monday Morning Brief.
   Week: data-week-start="YYYY-MM-DD" on the container (snapped to its Monday), else the current week in America/New_York,
   which rolls to the new week at Sunday 5:00 pm New York time (when the Monday Morning Brief publishes; Monday morning in Asia).
   Progressive enhancement: if any data file fails to load or parse, nothing is changed and the server-rendered content stays.
   Uses the hub's existing classes (gcx-section, gcv-head, gcx-h2, gcx-sub, gc-overview, gc-watch, gc-h2, gc-mini, gc-week-empty).
   Also rebuilds the deadlines page's "Closes this week" box (section[data-gc-closes-week]) from deadlines.json, same week rule.
   No dependencies. December 14, 2026. */
(function () {
  "use strict";

  var DATA = "/research/ground-control/data/";
  /* Events data file, inside DATA. One year per file: when the 2028 file ships, change this one line. */
  var EVENTS_FILE = "events-2027.csv";
  var GC = "/research/ground-control/";
  var BRIEF = "/news/monday-brief/";
  var TZ = "America/New_York";
  var ROLL_HOUR = 17;                        /* Sunday 17:00 in TZ: the default view moves on to the coming week */
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var WEEKDAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var KIND = { grant: "Grant", accel: "Accelerator", pitch: "Pitch competition", event: "Event pass", research: "Research" };

  /* ---------- dates: plain YYYY-MM-DD strings, arithmetic in UTC so no local offset can shift a day ---------- */
  function parseISO(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || "").trim());
    if (!m) return null;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.getUTCMonth() === +m[2] - 1 ? d : null;
  }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function addDays(d, n) { return new Date(d.getTime() + n * 864e5); }
  function monday(d) { return addDays(d, -((d.getUTCDay() + 6) % 7)); }
  /* The Monday of the week to show by default: this week's Monday in New York, or next Monday once it is
     Sunday ROLL_HOUR:00 or later in New York. */
  function defaultMonday(now) {
    try {
      var p = {};
      new Intl.DateTimeFormat("en-US", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit" })
        .formatToParts(now || new Date()).forEach(function (x) { p[x.type] = x.value; });
      var d = parseISO(p.year + "-" + p.month + "-" + p.day);
      if (!d) return null;
      if (d.getUTCDay() === 0 && +p.hour % 24 >= ROLL_HOUR) d = addDays(d, 1);
      return monday(d);
    } catch (e) { return null; }
  }
  function short(d) { return DAY[d.getUTCDay()] + ", " + MON[d.getUTCMonth()] + " " + d.getUTCDate(); }      /* Mon, Dec 14 */
  function md(d) { return MON[d.getUTCMonth()] + " " + d.getUTCDate(); }                                       /* Dec 14 */
  function long(d) { return WEEKDAY[d.getUTCDay()] + ", " + MONTH[d.getUTCMonth()] + " " + d.getUTCDate() + ", " + d.getUTCFullYear(); }
  function range(a, b) {                                                                                       /* Jan 13 to 15, Jan 30 to Feb 2 */
    if (!b || iso(a) === iso(b)) return md(a);
    return md(a) + " to " + (a.getUTCMonth() === b.getUTCMonth() ? b.getUTCDate() : md(b));
  }

  /* ---------- CSV (RFC 4180: quotes, doubled quotes, commas and line breaks inside quotes) ---------- */
  function csv(text) {
    var rows = [], row = [], f = "", q = false, i, c;
    text = String(text).replace(/^﻿/, "");
    for (i = 0; i < text.length; i++) {
      c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; }
        else f += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(f); f = ""; rows.push(row); row = [];
      } else f += c;
    }
    if (f !== "" || row.length) { row.push(f); rows.push(row); }
    var head = (rows.shift() || []).map(function (h) { return h.trim(); });
    if (!head.length) throw new Error("empty csv");
    return rows.filter(function (r) { return r.join("").trim() !== ""; }).map(function (r) {
      var o = {};
      head.forEach(function (h, j) { o[h] = (r[j] || "").trim(); });
      return o;
    });
  }

  var cache = {};
  function get(url, as) {
    var k = as + " " + url;
    return cache[k] || (cache[k] = fetch(url, { credentials: "same-origin" }).then(function (r) {
      if (!r.ok) throw new Error(url + " " + r.status);
      return as === "json" ? r.json() : r.text();
    }));
  }
  function exists(url) {
    return fetch(url, { method: "HEAD", credentials: "same-origin" }).then(function (r) {
      if (r.status === 405) return fetch(url, { credentials: "same-origin" }).then(function (g) { return g.ok; });
      return r.ok;
    }).catch(function () { return false; });
  }
  function local(u) {                                       /* https://lowob.com/x/ -> /x/ ; other hosts stay absolute */
    return String(u || "").replace(/^https?:\/\/(www\.)?lowob\.com(?=\/)/i, "");
  }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
  function sentence(s) {                                    /* a short name from a long regulatory note */
    s = String(s || "").split(/\.\s/)[0].replace(/\.$/, "");
    if (s.length <= 110) return s;
    var cut = s.slice(0, 110), k = Math.max(cut.lastIndexOf(", "), cut.lastIndexOf(": "), cut.lastIndexOf("; "));
    return (k > 40 ? cut.slice(0, k) : cut.slice(0, cut.lastIndexOf(" "))) + "…";
  }

  /* ---------- collect the week's items ---------- */
  function collect(deadlines, events, regs, from, to) {
    var a = iso(from), b = iso(to), out = [];
    function inWeek(s) { return s && s >= a && s <= b; }

    (deadlines && deadlines.items || []).forEach(function (d) {
      if (!d || !inWeek(d.date) || !d.name) return;
      var meta = ["Deadline", KIND[d.kind] || "", d.org || ""];
      if (d.conf === "estimated") meta.push("estimated date");
      if (d.conf === "tba") meta.push("date to be announced");
      if (d.status === "closed") meta.push("closed early");
      out.push({
        type: "dl", date: d.date, name: d.name, conf: d.conf === "confirmed" ? "confirmed" : "estimated",
        href: GC + "deadlines/" + (d.id ? "#" + d.id : ""), meta: meta, order: 1
      });
    });

    events.forEach(function (e) {
      if (!inWeek(e.start) || !e.name) return;
      var st = e.date_status || "", meta = ["Event starts", range(parseISO(e.start), parseISO(e.end)),
        [e.city, e.country].filter(Boolean).join(", ")];
      var confirmed = /^confirmed/i.test(st);
      if (/press/i.test(st)) meta.push("dates from press reports");
      else if (/^changed/i.test(st)) meta.push("rescheduled");
      else if (!confirmed && !/^announced/i.test(st)) meta.push("dates not yet confirmed");
      out.push({
        type: "ev", date: e.start, name: e.name, conf: confirmed ? "confirmed" : "estimated",
        href: local(e.lowob_url) || GC + "events/#" + slug(e.name), meta: meta, order: 0
      });
    });

    regs.forEach(function (r) {
      if (!inWeek(r.date)) return;
      out.push({
        type: "rg", date: r.date, name: sentence(r.what), conf: "confirmed", reg: r,
        href: /^\//.test(r.source) ? r.source : GC + "regulation/",
        meta: ["Regulation date", r.who || ""], order: 2
      });
    });

    return out.sort(function (x, y) {
      return x.date < y.date ? -1 : x.date > y.date ? 1 : x.order - y.order || x.name.localeCompare(y.name);
    });
  }

  /* Regulation rows: use the groundcontrol regulation page's own anchor and short title.
     First from the rows already on this page, then (only if needed) from the regulation page itself. */
  function regAnchor(d) {
    var month = MONTH[+d.slice(5, 7) - 1].toLowerCase(), day = String(+d.slice(8, 10)), yr = d.slice(0, 4);
    return day + "-" + month + "-" + yr + "-";
  }
  function fromDoc(doc, item, onPage) {
    var rows = onPage
      ? [].slice.call(doc.querySelectorAll('li[data-date="' + item.date + '"] a[href*="/ground-control/regulation/#"]'))
      : [].slice.call(doc.querySelectorAll("li.gc-row[id]")).filter(function (n) {   /* data-date, or the row's own <time> */
          var t = n.querySelector("time[datetime]");
          return n.getAttribute("data-date") === item.date || (t && t.getAttribute("datetime") === item.date);
        });
    function idOf(n) { return onPage ? (n.getAttribute("href").split("#")[1] || "") : n.id; }
    /* the regulation page builds ids from "D Month YYYY" plus the first 40 characters of the note */
    var pre = regAnchor(item.date), exact = slug(pre + " " + String(item.reg.what || "").slice(0, 40));
    var hit = rows.filter(function (n) { return idOf(n) === exact; })[0];
    if (!hit) {
      var same = rows.filter(function (n) { return idOf(n).indexOf(pre) === 0; });
      var ids = same.map(idOf).filter(function (v, i, a) { return a.indexOf(v) === i; });
      if (ids.length === 1) hit = same[0];
      else if (!same.length && rows.length === 1) hit = rows[0];
    }
    if (!hit) return false;
    if (onPage) {
      item.href = hit.getAttribute("href");
      item.name = (hit.textContent || "").trim() || item.name;
    } else {
      item.href = GC + "regulation/#" + hit.id;
      var h = hit.querySelector("h3");
      if (h && h.textContent.trim()) item.name = h.textContent.trim();
    }
    return true;
  }
  function resolveRegs(items) {
    var need = items.filter(function (it) { return it.type === "rg" && !fromDoc(document, it, true); });
    if (!need.length) return Promise.resolve();
    return get(GC + "regulation/", "text").then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      need.forEach(function (it) { fromDoc(doc, it, false); });
    }).catch(function () { /* keep the lowob source page link and the short name from the data */ });
  }

  /* ---------- render ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function time(d, text) {
    var t = el("time", null, text);
    t.setAttribute("datetime", iso(d));
    return t;
  }

  function render(box, items, from, to, briefHref, briefIsIssue) {
    var hid = (box.id || "gc-this-week") + "-h";
    var frag = document.createDocumentFragment();

    var head = el("div", "gcv-head");
    var h2 = el("h2", "gcx-h2", "This week");
    h2.id = hid;
    head.appendChild(h2);
    frag.appendChild(head);

    var sub = el("p", "gcx-sub");
    sub.appendChild(time(from, short(from)));
    sub.appendChild(document.createTextNode(" to "));
    sub.appendChild(time(to, short(to) + ", " + to.getUTCFullYear()));
    sub.appendChild(document.createTextNode(items.length
      ? ": events starting, deadlines closing and regulation dates, day by day. "
      : ". "));
    var brief = el("a", null, briefIsIssue ? "Monday Morning Brief for " + md(from) + " →" : "Monday Morning Brief archive →");
    brief.href = briefHref;
    sub.appendChild(brief);
    frag.appendChild(sub);

    if (!items.length) {
      var wrap = el("div", "gc-watch");
      var none = el("ol", "gc-mini");
      none.hidden = true;                                   /* gc-tie-in.css: .gc-mini[hidden]+.gc-week-empty shows the note */
      wrap.appendChild(none);
      wrap.appendChild(el("p", "gc-week-empty", "Nothing dated this week."));
      frag.appendChild(wrap);
    } else {
      var grid = el("div", "gc-overview gc-watch");
      var days = {};
      items.forEach(function (it) { (days[it.date] = days[it.date] || []).push(it); });
      var keys = Object.keys(days).sort();
      keys.forEach(function (key, n) {
        var d = parseISO(key), list = days[key];
        var sec = el("section");
        /* gc-overview is two columns on wide screens: an odd last day spans both, so no empty half is left */
        if (n === keys.length - 1 && keys.length % 2) sec.style.gridColumn = "1 / -1";
        var h3 = el("h3", "gc-h2");
        h3.appendChild(time(d, short(d)));
        h3.appendChild(document.createTextNode(" "));
        h3.appendChild(el("small", null, String(list.length)));
        sec.appendChild(h3);
        var ol = el("ol", "gc-mini");
        ol.setAttribute("aria-label", long(d) + ": " + list.length + (list.length === 1 ? " dated item" : " dated items"));
        list.forEach(function (it) {
          var li = el("li");
          li.setAttribute("data-gc-week-type", it.type);
          li.appendChild(time(d, md(d)));
          var a = el("a", null, it.name);
          a.href = it.href;
          li.appendChild(a);
          li.appendChild(el("b", "c-" + it.conf, it.meta.filter(Boolean).join(" · ")));
          ol.appendChild(li);
        });
        sec.appendChild(ol);
        grid.appendChild(sec);
      });
      frag.appendChild(grid);
    }

    while (box.firstChild) box.removeChild(box.firstChild);
    box.appendChild(frag);
    if (!box.classList.contains("gcx-section") && !box.closest(".gcx-section")) box.classList.add("gcx-section");
    box.classList.add("gc-this-week");
    if (!box.hasAttribute("aria-label") && !box.hasAttribute("aria-labelledby")) box.setAttribute("aria-labelledby", hid);
    box.setAttribute("data-gc-week", iso(from));
    box.hidden = false;
  }

  /* ---------- "Closes this week" box (deadlines page): section[data-gc-closes-week] > h2.gc-h2 + ol.gc-mini ----------
     Rebuilt from deadlines.json for the same week as above (data-week-start on the section overrides it).
     Dates decide; the closes_this_week flag is used only for an item that has no date.
     Rows keep the server markup (li[data-v2-date][data-v2-end][data-date] > time + a), so master-v2-dates.js
     still hides deadlines that have already passed. If deadlines.json fails, the server-rendered list stays. */
  function isoWeek(d) {                                     /* 2026-W51, a valid <time> week string */
    var t = addDays(d, 3 - ((d.getUTCDay() + 6) % 7)), y = t.getUTCFullYear();   /* the Thursday of d's week */
    var w = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7);
    return y + "-W" + (w < 10 ? "0" : "") + w;
  }
  function localToday() {                                   /* the same "today" master-v2-dates.js uses */
    var n = new Date();
    return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0");
  }
  function closes(sec, data) {
    var ol = sec.querySelector("ol.gc-mini");
    if (!ol || !data || !Array.isArray(data.items)) throw new Error("deadlines.json: no items");
    var set = parseISO(sec.getAttribute("data-week-start"));
    var from = set ? monday(set) : defaultMonday();
    if (!from) return;
    var a = iso(from), b = iso(addDays(from, 6));
    var rows = data.items.concat(Array.isArray(data.undated) ? data.undated : []).filter(function (d) {
      if (!d || !d.name) return false;
      return d.date ? d.date >= a && d.date <= b : d.closes_this_week === true;
    }).sort(function (x, y) {
      var p = x.date || "9999", q = y.date || "9999";
      return p < q ? -1 : p > q ? 1 : 0;                    /* stable: keeps the file's order within a day */
    });

    var frag = document.createDocumentFragment(), today = localToday();
    rows.forEach(function (d) {
      var li = el("li"), t;
      if (d.date) {
        li.setAttribute("data-v2-date", d.date);
        li.setAttribute("data-v2-end", d.date);
        li.setAttribute("data-date", d.date);
        li.hidden = d.date < today;                         /* as master-v2-dates.js would, without waiting for its next pass */
        t = time(parseISO(d.date), md(parseISO(d.date)));
      } else {
        t = el("time", null, "This week");
        t.setAttribute("datetime", isoWeek(from));
      }
      li.appendChild(t);
      var link = el("a", null, d.name);
      if (d.id && document.getElementById(d.id)) link.href = "#" + d.id;      /* its row on this page */
      else if (d.url) { link.href = d.url; link.rel = "noopener"; }         /* no row here: the program's own page */
      else if (d.id) link.href = GC + "deadlines/#" + d.id;
      li.appendChild(link);
      frag.appendChild(li);
    });

    while (ol.firstChild) ol.removeChild(ol.firstChild);
    ol.appendChild(frag);
    if (ol.hasAttribute("data-v2-upcoming")) ol.hidden = ![].some.call(ol.children, function (x) { return !x.hidden; });
    /* gc-tie-in.css shows .gc-week-empty when the list is hidden or has no visible row; add it if the page lacks it */
    var nx = ol.nextElementSibling;
    if (!nx || !nx.classList.contains("gc-week-empty")) {
      var p = el("p", "gc-week-empty", "Nothing closes this week. The next dates are in the list below.");
      ol.parentNode.insertBefore(p, ol.nextSibling);
    }
    sec.setAttribute("data-gc-week", a);
  }

  function runCloses() {
    var secs = document.querySelectorAll("[data-gc-closes-week]");
    if (!secs.length || !window.fetch || !window.Promise) return;
    get(DATA + "deadlines.json", "json").then(function (data) {
      [].forEach.call(secs, function (sec) { closes(sec, data); });
    }).catch(function (e) {
      if (window.console && console.warn) console.warn("gc-closes-this-week: not rebuilt (" + (e && e.message) + ")");
    });
  }

  function run() {
    var box = document.getElementById("gc-this-week");
    if (!box || !window.fetch || !window.Promise) return;
    var set = parseISO(box.getAttribute("data-week-start"));
    var from = set ? monday(set) : defaultMonday();
    if (!from) return;
    var to = addDays(from, 6), issue = BRIEF + iso(from) + "/";

    Promise.all([
      get(DATA + "deadlines.json", "json"),
      get(DATA + EVENTS_FILE, "text").then(csv),
      get(DATA + "regulatory.csv", "text").then(csv),
      exists(issue)
    ]).then(function (r) {
      if (!r[0] || !Array.isArray(r[0].items)) throw new Error("deadlines.json: no items");
      if (r[1].length && !("start" in r[1][0])) throw new Error("events csv: no start column");
      if (r[2].length && !("date" in r[2][0])) throw new Error("regulatory csv: no date column");
      var items = collect(r[0], r[1], r[2], from, to);
      return resolveRegs(items).then(function () { render(box, items, from, to, r[3] ? issue : BRIEF, r[3]); });
    }).catch(function (e) {
      /* leave the server-rendered content as it is */
      if (window.console && console.warn) console.warn("gc-this-week: not rendered (" + (e && e.message) + ")");
    });
  }

  function start() { run(); runCloses(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
