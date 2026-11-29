(() => {
  const trigger = document.querySelector(".index-trigger");
  const layer = document.querySelector("#site-index");

  if (trigger && layer) {
    const label = trigger.querySelector("span");
    const topbar = trigger.closest(".topbar");
    const background = [...layer.parentElement.children].filter((element) =>
      element !== layer && element !== topbar && !element.inert);
    layer.inert = !layer.classList.contains("open");

    const setIndexOpen = (open) => {
      layer.classList.toggle("open", open);
      layer.setAttribute("aria-hidden", String(!open));
      trigger.setAttribute("aria-expanded", String(open));
      layer.inert = !open;
      for (const element of background) element.inert = open;
      if (label) label.textContent = open ? "Close" : "Menu";
      document.body.style.overflow = open ? "hidden" : "";
    };

    trigger.addEventListener("click", () => {
      setIndexOpen(trigger.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && layer.classList.contains("open")) {
        setIndexOpen(false);
        trigger.focus();
      }
    });
  }

  // The four bottom tiles share their destinations and colors with the main menu.
  const bottomDestinations = [
    { href: "/system/", label: "lowob SYSTEM", signal: "#a879ff" },
    { href: "/research/", label: "lowob RESEARCH", signal: "#23d8ff" },
    { href: "/research/ground-control/", label: "Ground Control", signal: "#ff42d0" },
    { href: "/news/", label: "News Desk", signal: "#ff6b35" }
  ];

  if (layer) {
    const nav = layer.querySelector(":scope > nav");
    const destinations = [
      ...bottomDestinations,
      { href: "/the-read/", label: "The Read", signal: "#39FF14" },
      { href: "/about/", label: "About", signal: "#39FF14" },
      { href: "/contact/", label: "Contact", signal: "#39FF14" }
    ];
    if (nav) {
      nav.setAttribute("aria-label", "Site menu");
      const links = destinations.map(({ href, label, signal }) => {
        const link = document.createElement("a");
        link.className = "main-index-destination";
        link.href = href;
        link.style.setProperty("--signal", signal);
        const icon = document.createElement("i");
        icon.className = "nav-cue";
        icon.setAttribute("aria-hidden", "true");
        const title = document.createElement("strong");
        title.textContent = label;
        link.append(icon, title);
        return link;
      });
      nav.replaceChildren(...links);
    }

    const sidebar = layer.querySelector(":scope > aside > div:last-child");
    if (sidebar) {
      const caption = sidebar.querySelector(":scope > span");
      if (caption) caption.innerHTML = "<strong>lowob</strong> / SITE MENU";
      const description = sidebar.querySelector(":scope > p");
      if (description) description.textContent = "Commercial systems, research, deadlines and the news that moves markets.";
      const key = sidebar.querySelector(":scope > .signal-key");
      if (key) {
        key.replaceChildren(...destinations.map(({ href, label, signal }) => {
          const link = document.createElement("a");
          link.href = href;
          link.style.setProperty("--signal", signal);
          const dot = document.createElement("i");
          link.append(dot, document.createTextNode(label));
          return link;
        }));
      }
    }
  }

  // Shared footer destinations on all lowob pages, including generated research.
  document.querySelectorAll('footer.architecture-footer nav[aria-label="Footer navigation"]').forEach((nav) => {
    const destinations = [
      { href: "/system/", label: "lowob SYSTEM" },
      { href: "/the-read/", label: "The Read" },
      { href: "/research/", label: "Research" },
      { href: "/news/", label: "News Desk" },
      { href: "/research/ground-control/", label: "Ground Control" },
      { href: "/about/", label: "About" },
      { href: "/contact/", label: "Contact" }
    ];
    const links = destinations.map(({ href, label }) => {
      const a = [...nav.querySelectorAll("a")].find((link) => link.getAttribute("href") === href);
      const link = a || document.createElement("a");
      link.setAttribute("href", href);
      link.textContent = label;
      return link;
    });
    nav.replaceChildren(...links);
  });

  // Keep four bottom tiles consistent even on older generated article pages.
  document.querySelectorAll("nav.detail-system").forEach((nav) => {
    const links = [...nav.querySelectorAll(":scope > a")];
    if (links.length !== bottomDestinations.length) return;
    links.forEach((link, i) => {
      const destination = bottomDestinations[i];
      link.href = destination.href;
      link.style.setProperty("--item-signal", destination.signal);
      const title = link.querySelector(".preview-footer-label");
      if (title) title.textContent = destination.label;
      else link.textContent = destination.label;
    });
  });

  const nodes = [...document.querySelectorAll(".radar-node")];
  const readout = document.querySelector(".radar-readout");
  const primaryAction = document.querySelector(".hero-actions .primary-action");

  if (nodes.length && readout) {
    const activateNode = (node) => {
      nodes.forEach((item) => item.classList.toggle("active", item === node));

      const code = node.querySelector("small")?.textContent?.trim() || "";
      const name = node.querySelector("strong")?.textContent?.trim() || "";
      const note = (node.getAttribute("aria-label") || "").split(": ").slice(1).join(": ");
      const href = node.getAttribute("href") || "#";
      const signal = node.style.getPropertyValue("--signal");

      readout.setAttribute("href", href);
      readout.style.setProperty("--signal", signal);
      const readoutLabel = readout.querySelector(":scope > span");
      const readoutName = readout.querySelector(":scope > strong");
      const readoutNote = readout.querySelector(":scope > p");
      if (readoutLabel) readoutLabel.textContent = `ACTIVE SIGNAL / ${code}`;
      if (readoutName) readoutName.textContent = name;
      if (readoutNote) readoutNote.textContent = note;

      if (primaryAction) {
        primaryAction.setAttribute("href", href);
        primaryAction.style.setProperty("--signal", signal);
        const actionLabel = primaryAction.querySelector(".primary-action-label");
        if (actionLabel) actionLabel.textContent = `Enter ${name}`;
      }

      const hero = document.querySelector(".hero");
      if (hero) hero.style.setProperty("--signal", signal);
    };

    nodes.forEach((node) => {
      node.addEventListener("mouseenter", () => activateNode(node));
      node.addEventListener("focus", () => activateNode(node));
    });
  }

  const gradientTargets = [...document.querySelectorAll([
    ".hero",
    // Keep the pointer-follow light on Ground Control, not Four Functions.
    ".gc-entry.gc27 .gc-entry-copy",
    ".gc-entry.gc27 .gc27-board",
    ".detail-hero",
    ".research-article-hero",
    ".research-article-body",
    ".legal-page-hero",
    ".closing-dark",
    ".signal-panel",
    ".contact-box",
    ".capability-grid li",
    ".research-card",
    ".research-band",
    ".radar-readout",
    ".research-article-aside",
    ".article-takeaway",
  ].join(","))];

  gradientTargets.forEach((target) => target.classList.add("gradient-motion"));

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!reducedMotion && finePointer) {
    gradientTargets.forEach((target) => {
      const styles = getComputedStyle(target);
      const restX = Number.parseFloat(styles.getPropertyValue("--glow-rest-x")) || 82;
      const restY = Number.parseFloat(styles.getPropertyValue("--glow-rest-y")) || 24;
      const state = { x: restX, y: restY, targetX: restX, targetY: restY, frame: 0 };

      const render = () => {
        state.x += (state.targetX - state.x) * 0.12;
        state.y += (state.targetY - state.y) * 0.12;
        target.style.setProperty("--glow-x", `${state.x}%`);
        target.style.setProperty("--glow-y", `${state.y}%`);

        if (Math.abs(state.targetX - state.x) > 0.04 || Math.abs(state.targetY - state.y) > 0.04) {
          state.frame = requestAnimationFrame(render);
        } else {
          state.frame = 0;
        }
      };

      const animateTo = (x, y) => {
        state.targetX = x;
        state.targetY = y;
        if (!state.frame) state.frame = requestAnimationFrame(render);
      };

      target.addEventListener("pointermove", (event) => {
        const bounds = target.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * 100;
        const y = ((event.clientY - bounds.top) / bounds.height) * 100;
        animateTo(Math.max(4, Math.min(96, x)), Math.max(4, Math.min(96, y)));
      });

      target.addEventListener("pointerleave", () => animateTo(restX, restY));
    });
  }

  const researchFilters = [...document.querySelectorAll("[data-research-filter]")];
  const researchCards = [...document.querySelectorAll("[data-research-card]")];
  const researchEmpty = document.querySelector("[data-research-empty]");

  const applyResearchFilters = () => {
    const activeFunction = researchFilters.find((item) => item.dataset.filterGroup === "function" && item.getAttribute("aria-pressed") === "true")?.dataset.researchFilter || "All";
    const activeMarket = researchFilters.find((item) => item.dataset.filterGroup === "market" && item.getAttribute("aria-pressed") === "true")?.dataset.researchFilter || null;
    let visible = 0;
    researchCards.forEach((card) => {
      const tags = (card.dataset.tags || "").split("|");
      const matchesFunction = activeFunction === "All" || tags.includes(activeFunction);
      const matchesMarket = !activeMarket || tags.includes(activeMarket);
      const matches = matchesFunction && matchesMarket;
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    if (researchEmpty) researchEmpty.hidden = visible !== 0;
  };

  researchFilters.forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.dataset.filterGroup;
      if (group === "function") {
        researchFilters.filter((item) => item.dataset.filterGroup === "function").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
        if (button.dataset.researchFilter === "All") {
          researchFilters.filter((item) => item.dataset.filterGroup === "market").forEach((item) => item.setAttribute("aria-pressed", "false"));
        }
      } else {
        const wasActive = button.getAttribute("aria-pressed") === "true";
        researchFilters.filter((item) => item.dataset.filterGroup === "market").forEach((item) => item.setAttribute("aria-pressed", "false"));
        button.setAttribute("aria-pressed", String(!wasActive));
      }
      applyResearchFilters();
    });
  });

  const briefForm = document.querySelector("#brief-form");
  briefForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = briefForm.querySelector('button[type="submit"]');
    const status = document.querySelector("#brief-form-status");
    if (briefForm.hasAttribute("data-staging-preview")) {
      status.textContent = "Preview only. Form inputs are kept on this page.";
      return;
    }
    const label = button.textContent;
    button.disabled = true;
    button.textContent = "Sending…";
    status.textContent = "";
    status.classList.remove("success", "error");

    try {
      const response = await fetch(briefForm.action, {
        method: "POST",
        body: new FormData(briefForm),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Form submission failed");
      briefForm.reset();
      status.textContent = "Brief sent. We’ll be in touch.";
      status.classList.add("success");
    } catch {
      status.textContent = "Couldn’t send. Please try again.";
      status.classList.add("error");
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
})();


/* Public lowob SYSTEM / RESEARCH navigation. */
(()=>{document.querySelectorAll('#site-index nav a').forEach(a=>{const m=(a.getAttribute('href')||'').match(/^\/(strategy|growth|distribution|revenue)\/?$/);if(m)a.setAttribute('href','/system/#'+m[1]);});document.querySelectorAll('.footer-links-grid nav a').forEach(a=>{const t=(a.textContent||'').trim().toLowerCase();if(t==='services'||t==='the lowob system'||t==='lowob system'){a.setAttribute('href','/system/');a.textContent='lowob SYSTEM';}else if(t==='research'||t==='lowob research'){a.setAttribute('href','/research/');a.textContent='lowob RESEARCH';}});document.querySelectorAll('.detail-system .preview-footer-label').forEach(x=>{if(x.textContent.trim().toLowerCase()==='the lowob system')x.textContent='lowob SYSTEM';});})();

// Load the existing footer animation on pages that use the shared footer.
if (document.querySelector('footer.architecture-footer') &&
    matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  import('/assets/visual-lab-footer.js').catch(() => {});
}


// Brand casing: lowob stays lowercase, even inside uppercase eyebrows and labels.
// Keep the surrounding text, inherited typography and existing markup intact.
(() => {
  const brand = /\blowob\b/i;
  const excluded = 'script, style, noscript, template, textarea, input, pre, code, [contenteditable], lowob-brand';
  const normalize = (node) => {
    const parent = node.parentElement;
    if (!parent || !brand.test(node.data) || parent.closest(excluded)) return;
    const text = node.data.replace(/\blowob\b/gi, 'lowob');
    const transform = getComputedStyle(parent).textTransform;
    if (!/\b(?:uppercase|capitalize)\b/.test(transform) ||
        parent.namespaceURI !== 'http://www.w3.org/1999/xhtml') {
      if (node.data !== text) node.data = text;
      return;
    }

    // A single wrapper preserves the original text run (including flex labels).
    const run = document.createElement('lowob-brand-text');
    const parts = text.split(/(\blowob\b)/g);
    parts.forEach((part, index) => {
      if (!part) return;
      if (index % 2 === 0) {
        run.append(document.createTextNode(part));
      } else {
        const word = document.createElement('lowob-brand');
        word.style.setProperty('text-transform', 'none', 'important');
        word.textContent = 'lowob';
        run.append(word);
      }
    });
    node.replaceWith(run);
  };

  const scan = (root) => {
    if (root.nodeType === Node.TEXT_NODE) {
      normalize(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(excluded)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      if (brand.test(walker.currentNode.data)) nodes.push(walker.currentNode);
    }
    nodes.forEach(normalize);
  };

  const start = () => {
    scan(document.body);
    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === 'characterData') normalize(record.target);
        else record.addedNodes.forEach(scan);
      });
    });
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    // Deferred scripts and responsive rules can change the computed casing.
    window.addEventListener('load', () => scan(document.body), { once: true });
    let resizeFrame = 0;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => scan(document.body));
    }, { passive: true });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
