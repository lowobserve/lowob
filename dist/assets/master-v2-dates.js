(() => {
  function today() {
    const now = new Date();
    return [
      now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")
    ].join("-");
  }

  function refresh() {
    const day = today();
    const archive = document.querySelector(".v2-events-archive");
    for (const row of document.querySelectorAll("[data-v2-date]")) {
      const past = row.dataset.v2End < day;
      const active = row.dataset.v2Date <= day && !past;
      if (past && archive && row.hasAttribute("data-v2-event")) {
        archive.append(row);
        row.hidden = false;
      } else {
        row.hidden = past;
      }
      const status = row.querySelector(".v2-event-state");
      if (status) status.textContent = past ? "Closed" : active ? "On now" : "Upcoming";
    }
    for (const list of document.querySelectorAll("[data-v2-upcoming]")) {
      const children = Array.from(list.children);
      list.hidden = !children.some(item => !item.hidden);
    }
  }

  refresh();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
  setInterval(refresh, 60000);
})();
