/* lowob free tools: shared helpers. Answers are saved in this browser only. */
(function () {
  "use strict";
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem("lowob-tool:" + k) || "null"); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem("lowob-tool:" + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    clear: function (k) { try { localStorage.removeItem("lowob-tool:" + k); } catch (e) {} }
  };
  function money(n, d) {
    if (!isFinite(n)) return "n/a";
    return (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  }
  function pct(n, d) { return isFinite(n) ? (n * 100).toFixed(d == null ? 0 : d) + "%" : "n/a"; }
  function num(el) { var v = parseFloat(String(el && el.value || "").replace(/[$,%\s]/g, "")); return isFinite(v) ? v : NaN; }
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
  /* Wire the standard actions on a tool: save, copy summary, send to lowob. */
  (function () {
    try {
      var st = document.createElement("style");
      st.textContent = ".article-table-scroll{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}.tool-results table:not(.article-table-scroll table){display:block;max-width:100%;overflow-x:auto}.tool-results pre{max-width:100%;overflow-x:auto}";
      document.head.appendChild(st);
    } catch (e) {}
  })();
  function wire(opts) {
    var root = document.querySelector(opts.root || ".tool-page");
    var key = opts.key;
    var results = function () { return root.querySelector(".tool-results"); };
    // state from a shared link (#s=...) wins, then this browser's saved answers, then the example
    var fromLink = null;
    try { var m = location.hash.match(/[#&]s=([^&]+)/); if (m) fromLink = JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch (e) { fromLink = null; }
    var saved = fromLink || store.get(key);
    var seeded = false;
    if (saved && opts.restore) opts.restore(saved);
    else if (opts.example && !root.querySelector("#aq-link")) { try { opts.example(); seeded = true; } catch (e) {} }
    var status = root.querySelector(".tool-saved");
    if (status && seeded) status.textContent = "Showing an example. Change any number and the results update.";
    function save() { var ok = store.set(key, opts.collect()); if (status) status.textContent = ok ? "Saved in this browser" : ""; }
    function show() { try { opts.compute(); var r = results(); if (r) r.hidden = false; sync(); } catch (e) {} }
    var timer = null;
    function liveRun() { clearTimeout(timer); timer = setTimeout(show, 250); }
    function link() {
      try { var u = location.href.split("#")[0]; return u + "#s=" + btoa(unescape(encodeURIComponent(JSON.stringify(opts.collect())))); } catch (e) { return location.href; }
    }
    function sync() {
      var send = root.querySelector("[data-send]");
      if (send && opts.summary) {
        try {
          var href = send.getAttribute("data-base") || send.getAttribute("href") || "/contact/";
          if (!send.getAttribute("data-base")) send.setAttribute("data-base", href);
          var brief = opts.summary() + "\nLink: " + link();
          send.setAttribute("href", href + (href.indexOf("?") < 0 ? "?" : "&") + "brief=" + encodeURIComponent(brief.slice(0, 1500)));
        } catch (e) {}
      }
    }
    root.addEventListener("input", function () { save(); if (opts.live) opts.live(); liveRun(); });
    root.addEventListener("change", function () { save(); if (opts.live) opts.live(); liveRun(); });
    var run = root.querySelector("[data-run]");
    if (run) run.addEventListener("click", function () { save(); show(); var r = results(); if (r) r.scrollIntoView({ behavior: "smooth", block: "start" }); });
    var reset = root.querySelector("[data-reset]");
    if (reset) reset.addEventListener("click", function () { store.clear(key); location.href = location.href.split("#")[0]; });
    var ex = root.querySelector("[data-example]");
    if (ex && opts.example) ex.addEventListener("click", function () { opts.example(); save(); show(); });
    var cp = root.querySelector("[data-copy]");
    if (cp) cp.addEventListener("click", function () { copy(opts.summary(), cp); });
    var dl = root.querySelector("[data-csv]");
    if (dl && opts.csv) dl.addEventListener("click", function () { download(opts.csvName || "lowob-tool.csv", csv(opts.csv()), "text/csv"); });
    var send = root.querySelector("[data-send]");
    if (send) {
      send.textContent = "Get a second opinion on this \u2192";
      send.addEventListener("click", function () { sync(); copy(opts.summary()); });
    }
    if (cp && !root.querySelector("[data-share]") && !root.querySelector("#aq-link")) {
      var sh = document.createElement("button"); sh.type = "button"; sh.className = "tool-btn"; sh.setAttribute("data-share", ""); sh.textContent = "Copy a link to these answers";
      sh.addEventListener("click", function () { copy(link(), sh); });
      cp.parentNode.insertBefore(sh, cp.nextSibling);
    }
    function labelAll() {
      root.querySelectorAll("input:not([type=hidden]),select,textarea").forEach(function (e) {
        if ((e.labels && e.labels.length) || e.getAttribute("aria-label")) return;
        var name = e.getAttribute("placeholder") || "";
        var td = e.closest("td"), table = e.closest("table");
        if (td && table) {
          var th = table.querySelectorAll("thead th")[td.cellIndex];
          var tr = e.closest("tr"), rows = tr && tr.parentNode ? Array.prototype.indexOf.call(tr.parentNode.children, tr) + 1 : 0;
          name = (th ? th.textContent.trim() : name || "Value") + (rows ? ", row " + rows : "");
        }
        if (name) e.setAttribute("aria-label", name);
      });
    }
    labelAll();
    try { new MutationObserver(labelAll).observe(root, { childList: true, subtree: true }); } catch (e) {}
    if (opts.live) opts.live();
    if (saved || seeded) show();
  }
  window.lowobTools = { store: store, money: money, pct: pct, num: num, csv: csv, download: download, copy: copy, wire: wire };
})();
