(() => {
  const nav = document.querySelector(".preview-service-nav");
  if (!nav) return;
  const links = [...nav.querySelectorAll("a[href^='#']")];
  const sections = links.map((link) => document.getElementById(link.hash.slice(1))).filter(Boolean);

  function update() {
    const headerBottom = document.querySelector(".topbar").getBoundingClientRect().bottom;
    const active = sections.filter((section) => section.getBoundingClientRect().top <= headerBottom + 36).at(-1);
    for (const link of links) {
      if (active && link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  let frame;
  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      update();
    });
  };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("hashchange", schedule);
  update();
})();
