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
    const search = query?.value.trim().toLowerCase() || "";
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
          (!search || content.includes(search));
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
      render();
    });
  }
  for (const button of functionButtons) {
    button.addEventListener("click", () => {
      const selected = button.dataset.libraryFunction;
      commercialFunction = selected === commercialFunction ? "" : selected;
      filterChanged();
    });
  }
  for (const button of marketButtons) {
    button.addEventListener("click", () => {
      const selected = button.dataset.libraryMarket;
      market = selected === market ? "" : selected;
      filterChanged();
    });
  }
  query?.addEventListener("input", filterChanged);
  topic?.addEventListener("change", filterChanged);
  more.addEventListener("click", () => {
    limit += pageSize;
    render();
  });
  window.addEventListener("hashchange", () => {
    if (location.hash === "#all" && canShowFeatured) {
      view = "all";
      render();
    }
  });
  render();
})();
