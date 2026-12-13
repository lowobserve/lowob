(() => {
  const root = document.querySelector("[data-carousel]");
  if (!root) return;

  const viewport = root.querySelector(".v2-carousel-viewport");
  const track = root.querySelector(".v2-carousel-track");
  const originals = Array.from(track.children);
  const count = originals.length;
  const group = Number(root.dataset.carouselGroupSize || 4);
  const dots = Array.from(root.querySelectorAll("[data-carousel-group]"));
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const optionC = root.hasAttribute("data-lowob-carousel");
  let cursor = group;
  let moving = false;
  let inView = true;
  let settleTimer;
  let cardStep = 0;

  function copy(card) {
    const duplicate = card.cloneNode(true);
    duplicate.classList.add("is-carousel-copy");
    duplicate.tabIndex = -1;
    duplicate.setAttribute("aria-hidden", "true");
    return duplicate;
  }

  track.prepend(...originals.slice(-group).map(copy));
  track.append(...originals.slice(0, group).map(copy));

  function realIndex() {
    return (cursor - group + count) % count;
  }

  function paint() {
    track.style.setProperty("--carousel-offset", `${-cursor * cardStep}px`);
    root.dataset.carouselIndex = String(realIndex());
    for (const dot of dots) {
      if (Number(dot.dataset.carouselGroup) === Math.floor(realIndex() / group)) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    }
  }

  function settle() {
    clearTimeout(settleTimer);
    moving = false;
    track.classList.remove("is-moving");
    cursor = group + realIndex();
    paint();
  }

  function measure() {
    const width = parseFloat(getComputedStyle(originals[0]).width);
    const nextStep = width + (parseFloat(getComputedStyle(track).columnGap) || 0);
    if (nextStep === cardStep) return;
    cardStep = nextStep;
    settle();
  }

  function move(index) {
    if (moving || index === cursor) return;
    if (!motion.matches) {
      moving = true;
      track.classList.add("is-moving");
      settleTimer = setTimeout(settle, 1250);
    }
    cursor = index;
    paint();
    if (motion.matches) settle();
  }

  track.addEventListener("transitionend", event => {
    if (event.target === track && event.propertyName === "transform") settle();
  });
  for (const button of root.querySelectorAll("[data-carousel-step]")) {
    button.addEventListener("click", () => move(cursor + Number(button.dataset.carouselStep)));
  }
  for (const dot of dots) {
    dot.addEventListener("click", () => move(group + Number(dot.dataset.carouselGroup) * group));
  }
  for (const [index, card] of originals.entries()) {
    card.addEventListener("focus", () => {
      const cardRect = card.getBoundingClientRect();
      const bounds = viewport.getBoundingClientRect();
      if (cardRect.left < bounds.left - 1 || cardRect.right > bounds.right + 1) {
        settle();
        cursor = group + index;
        paint();
        viewport.scrollLeft = 0;
      }
    });
  }
  motion.addEventListener("change", settle);
  window.addEventListener("resize", measure);
  new ResizeObserver(measure).observe(viewport);
  if (optionC && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    }).observe(viewport);
  }
  measure();
  setInterval(() => {
    if (motion.matches || document.hidden || !inView) return;
    const paused = optionC ? root.querySelector(":focus-visible") : root.matches(":hover, :focus-within");
    if (!paused) move(cursor + 1);
  }, 3800);
})();
