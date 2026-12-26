/* lowob free tools: shared helpers, v6 (23 Dec 2026). Answers are saved in this browser only.
   v6: example numbers are labeled as examples in everything a visitor copies, exports, links or sends;
   a cleared tool no longer leaves old advice on screen; blankFirst starts a tool empty.
   v5: the example button works on first visit; results, copy, CSV and send wait for valid answers.
   v4: Start over clears the form (no reload, no example); example rows never mix with your rows;
   number fields refuse values below their minimum; one currency formatter; results are announced;
   one label for the enquiry button; phone tables become cards; reduced motion is respected. */
(function () {
  "use strict";
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("lowob-tool:" + k) || "null"); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("lowob-tool:" + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    clear: function (k) { try { localStorage.removeItem("lowob-tool:" + k); } catch (e) {} }
  };
  var reduced = false;
  try { reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  /* ---------- numbers (4.6) ---------- */
  var fmtCache = {};
  function fmt(d) {
    if (!fmtCache[d]) fmtCache[d] = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: d, maximumFractionDigits: d });
    return fmtCache[d];
  }
  /* money(n): 2 decimals under $1,000, none above. money(n, d) forces d decimals. Negatives read "-$50,000.00". */
  function money(n, d) {
    if (n == null || n === "" || !isFinite(n)) return "n/a";
    n = +n;
    if (d == null) d = Math.abs(n) < 1000 ? 2 : 0;
    var s = fmt(d).format(n);
    return s === "-$0" || s === "-$0.00" ? s.slice(1) : s;
  }
  /* Per-unit costs (per task, per credit): three significant figures, e.g. $0.120, $1.23, $12.3 */
  function unit(n) {
    if (n == null || !isFinite(n)) return "n/a";
    if (n === 0) return "$0.00";
    if (Math.abs(n) >= 100) return money(n, 0);
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumSignificantDigits: 3, maximumSignificantDigits: 3 }).format(n);
  }
  function pct(n, d) { return isFinite(n) ? (n * 100).toFixed(d == null ? 0 : d) + "%" : "n/a"; }
  /* Margins: no decimals; above 100% or not finite reads "n/a" */
  function margin(n) { return isFinite(n) && n <= 1 ? Math.round(n * 100) + "%" : "n/a"; }
  function count(n, d) { return isFinite(n) ? (+n).toLocaleString("en-US", { maximumFractionDigits: d == null ? 0 : d }) : "n/a"; }
  /* Reads "10,000", "$10,000", "25%" and " 2.5 " */
  function num(el) {
    var raw = el && typeof el === "object" ? el.value : el;
    var v = parseFloat(String(raw == null ? "" : raw).replace(/[$,%\s]/g, ""));
    return isFinite(v) ? v : NaN;
  }

  function csv(rows) {
    return rows.map(function (r) {
      return r.map(function (c) {
        var s = String(c == null ? "" : c);
        if (/^[=+\-@]/.test(s)) s = "'" + s;
        return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }).join(",");
    }).join("\n");
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type || "text/plain" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function copy(text, btn) {
    var done = function () { if (btn) { var t = btn.textContent; btn.textContent = "Copied"; setTimeout(function () { btn.textContent = t; }, 1600); } };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    else fallback();
    function fallback() { var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) {} ta.remove(); }
  }
  function scrollTo(el) { if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); }

  /* Base CSS that must exist even before tools.css loads */
  (function () {
    try {
      var st = document.createElement("style");
      st.textContent = ".article-table-scroll{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}.tool-results pre{max-width:100%;overflow-x:auto}";
      document.head.appendChild(st);
    } catch (e) {}
  })();

  /* ---------- field checks (4.4) ---------- */
  function errFor(el) {
    var id = el.id ? el.id + "-err" : "";
    var box = id ? document.getElementById(id) : null;
    if (!box) box = el._lowobErr || null;
    return box;
  }
  function validate(el) {
    if (!el || el.tagName !== "INPUT" || el.type !== "number") return true;
    var msg = "";
    if (el.value === "" && el.validity && el.validity.badInput) msg = "Enter a number";
    else if (el.value !== "") {
      var v = parseFloat(el.value), mn = el.getAttribute("min"), mx = el.getAttribute("max");
      if (!isFinite(v)) msg = "Enter a number";
      else if (mn !== null && mn !== "" && v < +mn) msg = el.getAttribute("data-min-msg") || (+mn === 0 ? "Use 0 or more" : "Use " + (+mn).toLocaleString("en-US") + " or more");
      else if (mx !== null && mx !== "" && v > +mx) msg = el.getAttribute("data-max-msg") || (el.getAttribute("data-unit") === "%" || +mx === 100 ? "Use a percent from 0 to 100" : "Use " + (+mx).toLocaleString("en-US") + " or less");
    }
    var box = errFor(el);
    if (msg) {
      if (!box) {
        box = document.createElement("small"); box.className = "tool-err"; box.setAttribute("role", "alert");
        if (el.id) box.id = el.id + "-err";
        el._lowobErr = box;
        el.insertAdjacentElement("afterend", box);
      }
      box.textContent = msg; box.hidden = false;
      el.setAttribute("aria-invalid", "true");
      if (box.id) el.setAttribute("aria-describedby", box.id);
    } else {
      if (box) { box.textContent = ""; box.hidden = true; }
      el.removeAttribute("aria-invalid");
    }
    return !msg;
  }
  function anyInvalid(root) { return !!root.querySelector('[aria-invalid="true"]'); }

  /* ---------- enhance: labels, number inputs, cards, live regions (any tool, wired or not) ---------- */
  function headerCells(table) {
    var hr = table.querySelector("thead tr") || table.querySelector("tr");
    return hr ? hr.querySelectorAll("th") : [];
  }
  function labelCards(root) {
    root.querySelectorAll("table[data-cards]").forEach(function (table) {
      var ths = headerCells(table);
      table.querySelectorAll("tr").forEach(function (tr) {
        if (!tr.querySelector("td")) { tr.classList.add("tool-card-head"); return; }
        Array.prototype.forEach.call(tr.children, function (td, i) {
          if (td.tagName !== "TD") return;
          var th = ths[td.cellIndex != null ? td.cellIndex : i];
          if (!td.hasAttribute("data-label") && th) td.setAttribute("data-label", th.textContent.trim());
          var inputs = td.querySelectorAll("input,select,textarea,button");
          if (inputs.length === 1 && inputs[0].type === "checkbox") td.classList.add("tool-chk");
          if (inputs.length === 1 && inputs[0].tagName === "BUTTON" && /remove|×/i.test(inputs[0].getAttribute("aria-label") + inputs[0].textContent)) td.classList.add("tool-del");
        });
      });
    });
  }
  function labelAll(root) {
    root.querySelectorAll("input:not([type=hidden]),select,textarea").forEach(function (e) {
      if ((e.labels && e.labels.length) || (e.getAttribute("aria-label") && !e.hasAttribute("data-auto-label"))) return;
      var name = e.getAttribute("placeholder") || "";
      var td = e.closest("td"), table = e.closest("table");
      if (td && table) {
        var th = headerCells(table)[td.cellIndex];
        var tr = e.closest("tr");
        var first = tr && tr.querySelector("input[type=text]");
        var rowName = first && first !== e && first.value ? first.value : "";
        var idx = tr && tr.parentNode ? Array.prototype.filter.call(tr.parentNode.children, function (r) { return r.querySelector("td"); }).indexOf(tr) + 1 : 0;
        name = (th ? th.textContent.trim() : name || "Value") + (rowName ? ", " + rowName : idx ? ", row " + idx : "");
      }
      if (name) { e.setAttribute("aria-label", name); e.setAttribute("data-auto-label", ""); }
    });
  }
  function numberInputs(root) {
    root.querySelectorAll('input[type="number"]').forEach(function (el) {
      if (!el.hasAttribute("inputmode")) el.setAttribute("inputmode", "decimal");
      if (!el.hasAttribute("min") && !el.hasAttribute("data-allow-negative")) el.setAttribute("min", "0");
    });
    root.querySelectorAll('input[type="text"][data-code], input[data-code]').forEach(function (el) {
      el.setAttribute("autocapitalize", "off"); el.setAttribute("spellcheck", "false"); el.setAttribute("autocorrect", "off");
    });
  }
  function liveRegion(root) {
    var res = root.querySelector(".tool-results");
    if (!res) return null;
    var el = res.querySelector("[data-live]") || res.querySelector(".tool-score") || res.querySelector(".tool-kpis") || res.querySelector("p[id], .tool-verdict");
    if (el && !el.hasAttribute("aria-live")) { el.setAttribute("aria-live", "polite"); el.setAttribute("role", "status"); }
    return el;
  }
  function enhance(root) {
    root = root || document.querySelector(".tool-page") || document;
    var run = function () { labelAll(root); numberInputs(root); labelCards(root); };
    run();
    if (!root._lowobObs) {
      try {
        var pending = false;
        root._lowobObs = new MutationObserver(function () { if (pending) return; pending = true; requestAnimationFrame(function () { pending = false; run(); }); });
        root._lowobObs.observe(root, { childList: true, subtree: true });
      } catch (e) {}
      root.addEventListener("input", function (e) { validate(e.target); }, true);
      root.addEventListener("change", function (e) { validate(e.target); }, true);
    }
    liveRegion(root);
    return root;
  }

  /* ---------- clearing a form (4.1) ---------- */
  function formFields(root) {
    return Array.prototype.filter.call(root.querySelectorAll("input,select,textarea"), function (e) {
      return !e.closest(".tool-results") && !e.closest("[data-keep]") && !e.hasAttribute("data-keep") &&
        e.type !== "hidden" && e.type !== "button" && e.type !== "submit" && e.type !== "search";
    });
  }
  function clearField(e) {
    if (e.type === "checkbox" || e.type === "radio") e.checked = false;
    else if (e.tagName === "SELECT") {
      var blank = Array.prototype.findIndex.call(e.options, function (o) { return o.value === "" || /^choose/i.test(o.textContent.trim()); });
      if (blank > -1) e.selectedIndex = blank;
    } else e.value = "";
    e.removeAttribute("aria-invalid");
    var b = errFor(e); if (b) { b.textContent = ""; b.hidden = true; }
  }
  function isBlank(root) {
    return formFields(root).every(function (e) {
      if (e.type === "checkbox" || e.type === "radio") return !e.checked;
      if (e.tagName === "SELECT") {
        var hasBlank = Array.prototype.some.call(e.options, function (o) { return o.value === "" || /^choose/i.test(o.textContent.trim()); });
        return !hasBlank || e.value === "" || /^choose/i.test((e.options[e.selectedIndex] || {}).textContent || "");
      }
      return String(e.value).trim() === "" || e.hasAttribute("data-default");
    });
  }

  /* ---------- wire a template tool ---------- */
  function wire(opts) {
    var root = document.querySelector(opts.root || ".tool-page");
    var key = opts.key;
    var results = function () { return root.querySelector(".tool-results"); };
    enhance(root);
    var status = root.querySelector(".tool-saved");
    if (status) { status.setAttribute("role", "status"); status.setAttribute("aria-live", "polite"); }
    var EXAMPLE_TEXT = "Showing an example. Change any answer and the results update.";
    var emptyText = opts.emptyText || "Enter your numbers to see results.";

    function setStatus(html) { if (status) status.innerHTML = html; }
    var CLEAR_BTN = ' <button type="button" class="tool-linkbtn" data-clear-example>Clear the example</button>';
    var exLeft = null, exFlag = 0; /* exFlag: 0 none, 1 untouched example, 2 partly example */
    function bannerExample() {
      setStatus((exFlag === 2 ? "Some of these answers are still the example's." : EXAMPLE_TEXT) + CLEAR_BTN);
    }
    function exampleNote() {
      return exFlag === 1 ? "Example numbers from the tool, not real answers.\n" : exFlag === 2 ? "Some answers may still be the tool's example numbers.\n" : "";
    }
    function tagExample() {
      root.querySelectorAll("tbody tr").forEach(function (tr) { if (!tr.closest(".tool-results")) tr.setAttribute("data-example", "1"); });
      root.setAttribute("data-example-loaded", "1");
      exFlag = 1;
      exLeft = formFields(root).filter(function (e) { return e.type === "checkbox" || e.type === "radio" ? e.checked : String(e.value).trim() !== ""; });
    }
    /* Called when the visitor changes an answer: the example label goes once none of its answers are left */
    function touchExample(el) {
      if (!exFlag) return;
      exFlag = 2;
      if (exLeft) {
        exLeft = exLeft.filter(function (e) { return e !== el && root.contains(e) && !(el.type === "radio" && e.type === "radio" && e.name === el.name); });
        if (!exLeft.length) { untagExample(); return; }
      }
      bannerExample();
    }
    function untagExample() {
      root.removeAttribute("data-example-loaded");
      exFlag = 0; exLeft = null;
      root.querySelectorAll("tr[data-example]").forEach(function (tr) { tr.removeAttribute("data-example"); });
      var p = root.querySelector(".tool-keep-example"); if (p) p.remove();
    }

    // state from a shared link (#s=...) wins, then this browser's saved answers, then the example
    var fromLink = null;
    try { var m = location.hash.match(/[#&]s=([^&]+)/); if (m) fromLink = JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch (e) { fromLink = null; }
    var saved = fromLink || store.get(key);
    var seeded = false;
    if (saved && saved.__example && opts.example) { try { opts.example(); seeded = true; } catch (e) {} saved = null; }
    else if (saved && opts.restore) {
      opts.restore(saved.__state || saved);
      if (saved.__ex) { root.setAttribute("data-example-loaded", "1"); exFlag = saved.__ex === 1 ? 1 : 2; bannerExample(); }
    }
    else if (opts.example && !opts.blankFirst && !root.querySelector("#aq-link")) { try { opts.example(); seeded = true; } catch (e) {} }
    if (seeded) { tagExample(); bannerExample(); }

    function collect() { var o = opts.collect(); if (exFlag && o && typeof o === "object" && !Array.isArray(o)) o.__ex = exFlag; return o; }
    function save() {
      var ok = store.set(key, collect());
      if (status && !exFlag) status.textContent = ok ? "Saved in this browser" : "";
    }
    function empty() { return opts.isEmpty ? opts.isEmpty() : isBlank(root); }
    function paintEmpty(on, why) {
      var r = results(); if (!r) return;
      var p = r.querySelector(".tool-empty");
      if (!p) { p = document.createElement("p"); p.className = "tool-empty"; p.setAttribute("role", "status"); var h = r.querySelector("h2"); if (h) h.insertAdjacentElement("afterend", p); else r.prepend(p); }
      p.textContent = why || (typeof emptyText === "function" ? emptyText() : emptyText);
      r.classList.toggle("is-empty", !!on);
      if (on) r.querySelectorAll("ol.tool-fixes, ul.tool-fixes").forEach(function (l) { l.innerHTML = ""; }); /* old advice goes with the old answers */
    }
    /* A reason not to show results: a refused value, or an answer the sums can't do without (opts.need) */
    function hold() {
      if (anyInvalid(root)) return "Fix the highlighted answer to see your results.";
      if (empty()) return typeof emptyText === "function" ? emptyText() : emptyText;
      return opts.need ? opts.need() || "" : "";
    }
    function show() {
      var r = results(), why = hold();
      if (why) { paintEmpty(true, why); if (r) r.hidden = false; sync(); return; }
      paintEmpty(false);
      try { opts.compute(); if (r) r.hidden = false; sync(); } catch (e) {}
    }
    var timer = null;
    function liveRun() { clearTimeout(timer); timer = setTimeout(show, 250); }
    function link() {
      try { var u = location.href.split("#")[0]; return u + "#s=" + btoa(unescape(encodeURIComponent(JSON.stringify(collect())))); } catch (e) { return location.href; }
    }
    /* The enquiry brief: stays under ~1,800 characters, cut at a line, never cut mid-line, link always kept */
    function brief() {
      var text = exampleNote() + (opts.brief ? opts.brief() : opts.summary());
      var l = link(), budget = 1800 - l.length - 40;
      if (text.length > budget) {
        var lines = text.split("\n"), out = [], n = 0, cut = 0;
        for (var i = 0; i < lines.length; i++) { if (n + lines[i].length + 1 > Math.max(budget, 300)) { cut = lines.length - i; break; } out.push(lines[i]); n += lines[i].length + 1; }
        text = out.join("\n") + (cut ? "\n(" + cut + " more lines: see link)" : "");
      }
      return text + "\nLink: " + l;
    }
    function sync() {
      var send = root.querySelector("[data-send]");
      if (send && opts.summary) {
        try {
          var href = send.getAttribute("data-base") || send.getAttribute("href") || "/contact/";
          if (!send.getAttribute("data-base")) send.setAttribute("data-base", href);
          if (hold()) { send.setAttribute("href", href); return; }
          send.setAttribute("href", href + (href.indexOf("?") < 0 ? "?" : "&") + "brief=" + encodeURIComponent(brief()));
        } catch (e) {}
      }
    }

    /* Start over: clear everything, no example, no reload (4.1) */
    function clearAll() {
      if (opts.clear) opts.clear();
      formFields(root).forEach(clearField);
      untagExample();
      store.set(key, collect());
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
      setStatus("Cleared. Enter your own answers.");
      if (opts.live) opts.live();
      show();
      var first = formFields(root).filter(function (e) { return e.offsetParent !== null; })[0];
      if (first) { try { first.focus({ preventScroll: false }); } catch (e) { first.focus(); } }
    }

    /* Example rows never mix with yours (4.2) */
    root.addEventListener("input", function (e) {
      var tr = e.target.closest && e.target.closest("tr[data-example]");
      if (!tr) return;
      var name = tr.querySelector("input[type=text]");
      if (e.target !== name) return;
      tr.removeAttribute("data-example");
      tr.querySelectorAll("input,select,textarea").forEach(function (f) {
        if (f === name || f.tagName === "SELECT") return;
        if (f.type === "checkbox" || f.type === "radio") f.checked = false; else f.value = "";
      });
      var hint = document.createElement("small"); hint.className = "tool-hint";
      var nm = name.value.trim() || "this row";
      hint.textContent = opts.rowHint ? opts.rowHint(nm) : "Fill in the rest of this row for " + nm + ".";
      var old = tr.querySelector(".tool-hint"); if (old) old.remove();
      name.insertAdjacentElement("afterend", hint);
      name.addEventListener("input", function () { if (opts.rowHint) hint.textContent = opts.rowHint(name.value.trim() || "this row"); });
      if (!root.querySelector("tr[data-example]")) untagExample();
    }, true);
    root.addEventListener("click", function (e) {
      var add = e.target.closest && e.target.closest("[data-addrow], #addrow");
      if (!add || !root.querySelector("tr[data-example]") || root.querySelector(".tool-keep-example") || root.hasAttribute("data-keep-asked")) return;
      var table = root.querySelector("tr[data-example]").closest("table");
      var bar = document.createElement("p"); bar.className = "tool-keep-example"; bar.setAttribute("role", "status");
      bar.innerHTML = 'Keep the example rows? <button type="button" class="tool-btn" data-rm-example>Remove them</button> <button type="button" class="tool-btn" data-keep-example>Keep</button>';
      var holder = table.closest(".article-table-scroll") || table;
      holder.insertAdjacentElement("beforebegin", bar);
    }, true);
    root.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest("[data-rm-example]")) {
        root.querySelectorAll("tr[data-example]").forEach(function (tr) { tr.remove(); });
        untagExample(); save(); show();
        var f = root.querySelector("tbody tr input[type=text]"); if (f) f.focus();
      } else if (t.closest("[data-keep-example]")) {
        root.setAttribute("data-keep-asked", "1");
        var p = root.querySelector(".tool-keep-example"); if (p) p.remove();
      } else if (t.closest("[data-clear-example]")) {
        clearAll();
      }
    });

    root.addEventListener("input", function (e) { if (e.isTrusted && !(e.target.closest && e.target.closest(".tool-results"))) touchExample(e.target); save(); if (opts.live) opts.live(); liveRun(); });
    root.addEventListener("change", function (e) { save(); if (opts.live) opts.live(); liveRun(); });
    var run = root.querySelector("[data-run]");
    if (run) run.addEventListener("click", function () { save(); show(); scrollTo(results()); });
    var reset = root.querySelector("[data-reset]");
    if (reset) reset.addEventListener("click", clearAll);
    var ex = root.querySelector("button[data-example], a[data-example]");
    if (ex && opts.example) ex.addEventListener("click", function () {
      if (opts.clear) opts.clear();
      root.querySelectorAll('[aria-invalid="true"]').forEach(function (e) { e.removeAttribute("aria-invalid"); var b = errFor(e); if (b) { b.textContent = ""; b.hidden = true; } });
      opts.example(); tagExample(); store.set(key, { __example: 1 }); bannerExample(); if (opts.live) opts.live(); show();
    });
    var cp = root.querySelector("[data-copy]");
    if (cp) cp.addEventListener("click", function () { var why = hold(); if (why) { show(); setStatus(why); return; } copy(exampleNote() + opts.summary(), cp); });
    var dl = root.querySelector("[data-csv]");
    if (dl && opts.csv) dl.addEventListener("click", function () { var why = hold(); if (why) { show(); setStatus(why); return; } download(opts.csvName || "lowob-tool.csv", csv((exFlag ? [[exampleNote().trim()]] : []).concat(opts.csv())), "text/csv"); });
    var send = root.querySelector("[data-send]");
    if (send) {
      send.innerHTML = "Send these results to <b>lowob</b> →";
      send.addEventListener("click", function () { sync(); });
      var note = send.closest(".tool-actions"); note = note && note.nextElementSibling;
      if (note && note.classList.contains("tool-note") && /Send to lowob|copies your results/i.test(note.textContent)) note.textContent = "Opens the brief form with these results filled in.";
    }
    /* Share link sits in the bottom results row on every tool (4.5) */
    if (cp && !root.querySelector("[data-share]")) {
      var sh = document.createElement("button"); sh.type = "button"; sh.className = "tool-btn"; sh.setAttribute("data-share", ""); sh.textContent = "Copy a link to these answers";
      cp.parentNode.insertBefore(sh, cp.nextSibling);
    }
    root.querySelectorAll("[data-share]").forEach(function (b) { b.addEventListener("click", function () { copy(link(), b); }); });
    if (opts.live) opts.live();
    show();
    return { show: show, clear: clearAll, link: link, save: save, isExample: function () { return root.hasAttribute("data-example-loaded"); } };
  }
  window.lowobTools = { store: store, money: money, unit: unit, pct: pct, margin: margin, count: count, num: num, csv: csv, download: download, copy: copy, wire: wire, enhance: enhance, validate: validate, scrollTo: scrollTo, reduced: reduced };
})();
