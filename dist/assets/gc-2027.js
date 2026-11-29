(() => {
  const root = document.querySelector("#ground-control-beta");
  if (!root) return;
  const get = (key) => root.querySelector(`[data-gc27="${key}"]`);
  const picked = new Set();
  const dateLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
  const shortDate = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", timeZone: "UTC" });
  const arrow = " →";
  const field = root.querySelector("[name=markets_selected]");

  function make(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function refreshSelection() {
    const buttons = [...get("chips").querySelectorAll("button[data-market]")];
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(picked.has(button.dataset.market)));
    }
    for (const card of get("calls").querySelectorAll("[data-call]")) {
      const on = picked.has(card.dataset.call);
      card.classList.toggle("is-picked", on);
      card.querySelector("[data-call-status]").textContent = on ? "In your letter" : "Locked";
    }
    const count = picked.size;
    const calls = count === 1 ? "call" : "calls";
    const total = buttons.length;
    get("count").textContent = count ? `${count} of ${total} in your letter` : "Pick a market to choose your calls";
    get("cta").textContent = (count ? `Send me my ${count} ${calls}` : "Send me the 2027 forecast") + arrow;
    get("second-cta").textContent = (count ? `Get my ${count} ${calls}` : "Get the forecast") + arrow;
    field.value = buttons.map((button) => button.dataset.market).filter((id) => picked.has(id)).join(",");
  }

  get("chips").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-market]");
    if (!button) return;
    const id = button.dataset.market;
    if (picked.has(id)) picked.delete(id);
    else picked.add(id);
    refreshSelection();
  });

  function refreshDeadlines() {
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    let shown = 0;
    for (const row of get("closing").querySelectorAll("li[data-date]")) {
      const days = Math.round((Date.parse(row.dataset.date) - today) / 86400000);
      row.hidden = days < 0 || shown >= 4;
      if (row.hidden) continue;
      shown++;
      const label = row.querySelector(".gc27-days");
      label.textContent = days === 0 ? "Today" : days === 1 ? "1 day" : `${days} days`;
      label.classList.toggle("is-soon", days <= 14);
    }
    const empty = get("closing").querySelector(".gc27-empty");
    if (!shown && !empty) get("closing").append(make("li", "New dates are being checked.", "gc27-empty"));
    else if (shown) empty?.remove();
  }

  function renderData(data) {
    get("verified").textContent = `Checked by hand · ${dateLabel.format(new Date(data.verified))}`;
    if (data.issueDate) get("issue").textContent = `Issue 01 · The 2027 forecast · Ships ${dateLabel.format(new Date(data.issueDate))}`;
    get("all-dates").href = data.allDatesUrl;
    const chips = data.markets.map((market) => {
      const button = make("button", market.label, "gc27-chip");
      button.type = "button";
      button.dataset.market = market.id;
      return button;
    });
    const forecasts = data.markets.map((market) => {
      const column = make("li", null, "gc27-call");
      column.dataset.call = market.id;
      const top = make("div");
      const link = make("a", market.label);
      link.href = market.url;
      const status = make("span");
      status.dataset.callStatus = "";
      top.append(link, status);
      const bars = make("span", null, "gc27-redacted");
      bars.setAttribute("aria-hidden", "true");
      column.append(top, bars, make("p", "+ What would prove it wrong"));
      return column;
    });
    const activeMarket = document.activeElement?.dataset.market;
    get("chips").replaceChildren(...chips);
    if (activeMarket) chips.find((button) => button.dataset.market === activeMarket)?.focus({ preventScroll: true });
    get("calls").replaceChildren(...forecasts);
    get("closing").replaceChildren(...data.deadlines.slice().sort((a, b) => a.date.localeCompare(b.date)).map((event) => {
      const row = make("li");
      row.dataset.date = event.date;
      const anchor = make("a", null, "gc27-gate-link");
      anchor.href = event.url;
      const time = make("time", shortDate.format(new Date(event.date)));
      time.dateTime = event.date;
      const detail = make("span", null, "gc27-gate");
      detail.append(make("b", event.name), make("span", event.gate));
      anchor.append(time, detail, make("span", null, "gc27-days"));
      const cal = make("a", "+ Calendar", "gc27-calendar");
      cal.href = event.calendar;
      cal.download = "";
      cal.setAttribute("aria-label", `Add ${event.name} to Calendar`);
      row.append(anchor, cal);
      return row;
    }));
    get("findings").replaceChildren(...data.findings.map((finding) => {
      const row = make("li");
      const link = make("a");
      link.href = finding.url;
      link.append(make("span", finding.tag, "gc27-tag"), make("b", finding.title));
      if (finding.body) link.append(make("span", finding.body));
      row.append(link);
      return row;
    }));
  }

  async function load() {
    try {
      const response = await fetch("/assets/gc-2027.json", { cache: "no-cache" });
      if (response.ok) renderData(await response.json());
    } catch {
      // The initial server-generated board is usable if the data request fails.
    }
    refreshSelection();
    refreshDeadlines();
  }

  refreshSelection();
  refreshDeadlines();
  const dataReady = load();
  const forecastHash = "#ground-control-forecast";
  if (location.hash === forecastHash) {
    const pageReady = document.readyState === "complete" ? Promise.resolve() :
      new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
    // Direct links can scroll before the deadline rows and the page above them settle.
    Promise.all([pageReady, dataReady]).then(() => requestAnimationFrame(() => {
      if (location.hash === forecastHash) get("forecast").scrollIntoView({ block: "start", behavior: "instant" });
    }));
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshDeadlines();
  });
})();
