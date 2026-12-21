(() => {
  const root = document.querySelector(".preview-research-library");
  if (!root) return;

  const panels = [...root.querySelectorAll("[data-library-panel]")];
  const viewButtons = [...root.querySelectorAll("[data-library-view]")];
  const functionButtons = [...root.querySelectorAll("[data-library-function]")];
  const marketButtons = [...root.querySelectorAll("[data-library-market]")];
  const topic = root.querySelector("#preview-library-topic");
  const query = root.querySelector("#preview-library-query");
  const status = root.querySelector("#preview-library-status");
  const empty = root.querySelector("#preview-library-empty");
  const more = root.querySelector("#preview-library-more");
  const canShowFeatured = panels.some((panel) => panel.dataset.libraryPanel === "featured");
  const cards = new Map(panels.map((panel) => [panel, [...panel.querySelectorAll("[data-library-card]")]]));
  const pageSize = 20;
  let view = canShowFeatured && location.hash !== "#all" ? "featured" : "all";
  let commercialFunction = "";
  let market = "";
  let limit = pageSize;

  function updateButtons(buttons, key, value) {
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset[key] === value)));
  }

  function render() {
    // Every word has to appear, in any order; small words and endings are ignored.
    const small = new Set(["a", "an", "and", "are", "for", "how", "in", "is", "of", "on", "or", "the", "to", "what", "with"]);
    const typed = (query?.value.toLowerCase().match(/[a-z0-9]+/g) || []);
    const kept = typed.filter((word) => !small.has(word));
    const search = (kept.length ? kept : typed).map((word) => word.length > 4 ? word.replace(/(ings?|ies|es|s|e)$/, "") : word.replace(/s$/, "") || word);
    const selectedTopic = topic?.value;
    let matches = 0;
    for (const panel of panels) {
      panel.hidden = panel.dataset.libraryPanel !== view;
      if (panel.hidden) continue;
      for (const card of cards.get(panel)) {
        const tags = card.dataset.tags.split("|");
        const content = (card.textContent + " " + tags.join(" ")).toLowerCase();
        const accepted = (!commercialFunction || tags.includes(commercialFunction)) &&
          (!market || tags.includes(market)) &&
          (!selectedTopic || tags.includes(selectedTopic)) &&
          search.every((word) => content.includes(word));
        if (accepted) matches++;
        card.hidden = !accepted || matches > limit;
      }
      for (const heading of panel.querySelectorAll("[data-series-heading]")) {
        heading.hidden = !cards.get(panel).some((card) => !card.hidden && card.dataset.outlookSeries === heading.dataset.seriesHeading);
      }
    }
    updateButtons(viewButtons, "libraryView", view);
    updateButtons(functionButtons, "libraryFunction", commercialFunction);
    updateButtons(marketButtons, "libraryMarket", market);
    const category = view === "featured" ? "featured" : root.dataset.libraryKind || "research";
    status.textContent = `Showing ${Math.min(matches, limit)} of ${matches} ${category} ${matches === 1 ? "article" : "articles"}.`;
    more.hidden = matches <= limit;
    empty.hidden = matches !== 0;
  }

  const token = value => value.toLowerCase().replace(/\s+/g, "-");
  const functions = new Map(functionButtons.filter(b => b.dataset.libraryFunction)
    .map(b => [token(b.dataset.libraryFunction), b.dataset.libraryFunction]));
  const markets = new Map(marketButtons.filter(b => b.dataset.libraryMarket)
    .map(b => [token(b.dataset.libraryMarket), b.dataset.libraryMarket]));
  if (markets.has("crypto")) markets.set("web3", markets.get("crypto"));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function scrollToLibrary(smooth) {
    const target = root.querySelector("#all") || root;
    target.scrollIntoView({ block: "start", behavior: smooth && !reduceMotion.matches ? "smooth" : "auto" });
  }

  function readHash(event) {
    const hash = location.hash.slice(1).toLowerCase();
    let subject = "";
    if (hash.startsWith("subject=")) {
      const wanted = hash.slice(8);
      subject = [...(topic?.options || [])].map(option => option.value).find(value => value && token(value.replace("topic:", "")).replace(/,/g, "") === wanted) || "";
      if (!subject) return;
      commercialFunction = market = "";
      view = "all";
    } else if (hash === "all" || hash === "featured" || !hash) {
      view = hash === "all" || !canShowFeatured ? "all" : "featured";
      commercialFunction = market = "";
    } else {
      const parts = hash.split("+");
      if (!parts.every(part => functions.has(part) || markets.has(part))) return;
      commercialFunction = parts.map(part => functions.get(part)).find(Boolean) || "";
      market = parts.map(part => markets.get(part)).find(Boolean) || "";
      view = "all";
    }
    if (query) query.value = "";
    if (topic) topic.value = subject;
    limit = pageSize;
    render();
    if (commercialFunction || market || subject) scrollToLibrary(Boolean(event));
  }

  function writeHash() {
    const parts = [commercialFunction, market].filter(Boolean).map(token);
    const hash = "#" + (parts.length ? parts.join("+") : view);
    if (location.hash !== hash) history.pushState(null, "", hash);
  }

  function filterChanged() {
    if (commercialFunction || market || query?.value.trim() || topic?.value) view = "all";
    limit = pageSize;
    render();
  }

  for (const button of viewButtons) {
    button.addEventListener("click", () => {
      view = button.dataset.libraryView;
      commercialFunction = "";
      market = "";
      if (query) query.value = "";
      if (topic) topic.value = "";
      limit = pageSize;
      writeHash();
      render();
    });
  }
  for (const button of functionButtons) {
    button.addEventListener("click", () => {
      const selected = button.dataset.libraryFunction;
      commercialFunction = selected === commercialFunction ? "" : selected;
      filterChanged();
      writeHash();
    });
  }
  for (const button of marketButtons) {
    button.addEventListener("click", () => {
      const selected = button.dataset.libraryMarket;
      market = selected === market ? "" : selected;
      filterChanged();
      writeHash();
    });
  }
  query?.addEventListener("input", filterChanged);
  topic?.addEventListener("change", filterChanged);
  more.addEventListener("click", () => {
    limit += pageSize;
    render();
  });
  window.addEventListener("hashchange", readHash);
  function applyCatalogMix() {
    const config = document.getElementById('research-catalog-mix');
    if (!config) return;

    const { startAt, endAt, order, hidden } = JSON.parse(config.textContent);
    const now = Date.now();
    if (now < startAt || now >= endAt) return;

    const original = new Map(cards);
    const omitted = new Set(hidden);
    const cardPath = (card) => card.getAttribute('href');

    function display(panel, orderedCards) {
      panel.replaceChildren(...orderedCards);
      cards.set(panel, orderedCards);
    }

    for (const [panel, originalCards] of original) {
      const paths = order[panel.dataset.libraryPanel];
      if (!paths) continue;
      const selected = new Set(paths);
      const cardsByPath = new Map(originalCards.map((card) => [cardPath(card), card]));
      const reordered = paths.map((path) => cardsByPath.get(path)).filter(Boolean);
      let index = 0;
      const arranged = originalCards.map((card) => selected.has(cardPath(card)) ? reordered[index++] : card);
      display(panel, arranged.filter((card) => !omitted.has(cardPath(card))));
    }

    window.setTimeout(() => {
      for (const [panel, originalCards] of original) display(panel, originalCards);
      render();
    }, endAt - now);
  }

  applyCatalogMix();
  render();
  readHash();
})();
