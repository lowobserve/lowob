(() => {
  const root = document.getElementById("gc-package");
  if (!root) return;
  const list = root.querySelector("#outlook");
  const chips = root.querySelector("#chips");
  const note = root.querySelector("#pick-note");
  const submit = root.querySelector("#gc-submit");
  const selection = new Set();
  const fallback = JSON.parse(root.querySelector("#gc-data").textContent);
  const shortDate = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" });
  const labels = new Map([...chips.querySelectorAll("button")].map(b => [b.dataset.m, b.textContent]));

  function element(tag, name, text) {
    const el = document.createElement(tag);
    if (name) el.className = name;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function updateSelection() {
    const buttons = [...chips.querySelectorAll("button")];
    for (const button of buttons) button.setAttribute("aria-pressed", String(selection.has(button.dataset.m)));
    root.querySelector("#markets_selected").value = buttons.filter(b => selection.has(b.dataset.m)).map(b => b.textContent).join(", ");
    list.classList.toggle("filtered", selection.size > 0);
    let count = 0;
    for (const row of list.querySelectorAll("[data-m]")) {
      const hit = selection.has(row.dataset.m);
      row.classList.toggle("on", hit);
      if (hit) count++;
    }
    if (selection.size) {
      const suffix = count === 1 ? "" : "s";
      note.replaceChildren(element("b", "", count + " piece" + suffix), " · " + count + " deck" + suffix + " · " + count + " package" + suffix);
      submit.textContent = "Unlock " + count + " package" + suffix + " →";
    } else {
      note.textContent = "Pick a market to see yours";
      submit.textContent = "Unlock the 2027 package →";
    }
  }

  function render(data) {
    const pieces = data.pieces;
    if (!Array.isArray(pieces) || !pieces.length) return;
    const totals = { pieces: pieces.length, sources: 0, charts: 0 };
    const markets = new Map();
    for (const piece of pieces) {
      markets.set(piece.key, piece.market);
      totals.sources += Number(piece.sources);
      totals.charts += Number(piece.charts);
    }
    for (const el of root.querySelectorAll("[data-n]")) el.textContent = totals[el.dataset.n];
    const marketKeys = [...new Set([...labels.keys(), ...markets.keys()])].filter(k => markets.has(k));
    // Preserve keyboard focus on the selected chip when the network data matches the inline copy.
    if (marketKeys.join("|") !== [...chips.children].map(b => b.dataset.m).join("|")) {
      chips.replaceChildren(...marketKeys.map(key => {
        const button = element("button", "chip", labels.get(key) || markets.get(key));
        button.type = "button"; button.dataset.m = key;
        return button;
      }));
    }
    for (const key of selection) if (!markets.has(key)) selection.delete(key);
    const rows = [list.querySelector(".head")];
    const lock = root.querySelector(".tile .lock svg");
    for (const series of new Set(pieces.map(p => p.series))) {
      const group = pieces.filter(p => p.series === series);
      const heading = element("li", "row series");
      heading.append(element("span", "", data.series[series] || series), element("em", "", group.length + (group.length === 1 ? " piece" : " pieces")));
      rows.push(heading);
      for (const piece of group) {
        const row = element("li", "row");
        row.dataset.m = piece.key;
        const link = element("a", "read", "Read →");
        link.href = /^\/research\/[a-z0-9-]+\/$/.test(piece.url) ? piece.url : "/research/2027-outlook/";
        link.setAttribute("aria-label", "Read " + piece.title);
        const deck = element("span", "locked c-deck", "Deck");
        const pkg = element("span", "locked c-pkg", piece.sources + " sources · " + piece.charts + " ch.");
        deck.prepend(lock.cloneNode(true)); pkg.prepend(lock.cloneNode(true));
        row.append(element("span", "mkt", piece.market), element("span", "title", piece.title), link, deck, pkg);
        rows.push(row);
      }
    }
    list.replaceChildren(...rows);
    updateSelection();

    const today = new Date();
    const midnight = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    const upcoming = [...data.closing].sort((a, b) => a.date.localeCompare(b.date))
      .filter(g => Date.parse(g.date + "T00:00:00Z") >= midnight).slice(0, 4);
    const dates = upcoming.map(g => {
      const start = Date.parse(g.date + "T00:00:00Z");
      const days = Math.round((start - midnight) / 86400000);
      const row = element("li");
      const time = element("time", "", shortDate.format(start)); time.dateTime = g.date;
      const gate = element("a", "g"); gate.href = g.url;
      gate.append(element("b", "", g.name), element("span", "", g.gate));
      const calendar = element("a", "cal", "+ Calendar"); calendar.href = g.calendar; calendar.download = "";
      calendar.setAttribute("aria-label", "Download calendar for " + g.name);
      row.append(time, gate, element("span", "days", days === 0 ? "Today" : days + (days === 1 ? " day" : " days")), calendar);
      return row;
    });
    if (!dates.length) dates.push(element("li", "", "New dates are being checked. The next letter has them."));
    root.querySelector("#gates").replaceChildren(...dates);
  }

  chips.addEventListener("click", event => {
    const button = event.target.closest("button[data-m]");
    if (!button) return;
    const key = button.dataset.m;
    if (selection.has(key)) selection.delete(key);
    else selection.add(key);
    updateSelection();
  });
  root.querySelector("#cta-jump").addEventListener("click", event => {
    event.preventDefault();
    const field = root.querySelector("#gc-email");
    field.focus({ preventScroll: true });
    field.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  });

  render(fallback);
  fetch("/assets/gc-2027.json", { cache: "no-cache" })
    .then(response => response.ok ? response.json() : null)
    .then(data => { if (data && JSON.stringify(data) !== JSON.stringify(fallback)) render(data); })
    .catch(() => {});
})();
