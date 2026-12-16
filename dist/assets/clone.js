/* PostHog web analytics, cookieless mode: no cookies, no local or session storage.
   It lives in this shared script so every page is covered by one copy.
   It runs on lowob.com only, so previews and local copies send nothing. */
(() => {
  try {
    const host = window.location.hostname;
    if (host !== "lowob.com" && host !== "www.lowob.com") return;
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||((p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r));var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],Object.defineProperty(u,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e}}),Object.defineProperty(u.people,"toString",{configurable:!0,enumerable:!0,writable:!0,value:function(){return u.toString(1)+".people (stub)"}}),o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagResult isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
    window.posthog.init("phc_raCVsz82epDEbS7WAyHg5D3RpydXhYXAG7UiqSK4HSY8", {
      api_host: "https://us.i.posthog.com",
      defaults: "2026-08-30",
      cookieless_mode: "always",
    });
  } catch (error) {
    /* Analytics must never break the page. */
  }
})();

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

  const briefForm = document.querySelector("#brief-form:not([data-brief-handler])");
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

/* 13 Dec 2026: keep two dated parts of every page current without republishing it.
   1. "On the calendar" (groundcontrol): hide items whose date has passed; remove the box when none are left.
   2. Footer: show the current year in "© lowob <year>". */
(() => {
  const run = () => {
    const today = new Date();
    const ymd = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    for (const box of document.querySelectorAll('.r2-calendar')) {
      for (const t of box.querySelectorAll('li time[datetime]')) {
        const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(t.getAttribute('datetime') || '');
        if (m && Number(m[1] + m[2] + m[3]) < ymd) t.closest('li').remove();
      }
      if (!box.querySelector('li')) box.remove();
    }
    for (const p of document.querySelectorAll('.footer-copyright')) {
      const last = p.lastChild;
      if (last && last.nodeType === 3 && /\b20\d\d\s*$/.test(last.nodeValue)) {
        last.nodeValue = last.nodeValue.replace(/\b20\d\d(\s*)$/, today.getFullYear() + '$1');
      }
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();

/* 15 Dec 2026: conversion events for PostHog (update 19).
   Sends only which form, which choices and which link: never names, emails or anything typed.
   form_submit is sent when a valid form is submitted (an attempt; the brief form's thank-you shows success).
   Runs only where PostHog is loaded (lowob.com), so previews send nothing. */
(() => {
  const ph = (name, props) => {
    try { if (window.posthog && typeof window.posthog.capture === "function") window.posthog.capture(name, props); } catch (e) { /* never break the page */ }
  };
  const page = location.pathname;

  /* Where the visit came from: an AI tool is marked on every event of this page view. */
  const AI = /(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|you\.com|phind\.com|meta\.ai|grok\.com|chat\.deepseek\.com|chat\.mistral\.ai)$/i;
  let refHost = "";
  try { refHost = document.referrer ? new URL(document.referrer).hostname : ""; } catch (e) { refHost = ""; }
  let utm = "";
  try { utm = new URLSearchParams(location.search).get("utm_source") || ""; } catch (e) { utm = ""; }
  const aiSource = AI.test(refHost) ? refHost : (AI.test(utm) ? utm.toLowerCase() : "");
  try {
    if (window.posthog && typeof window.posthog.register === "function") {
      const props = { site_section: page.split("/")[1] || "home" };
      if (aiSource) props.ai_source = aiSource;
      window.posthog.register(props);
    }
  } catch (e) { /* ignore */ }
  if (aiSource) ph("ai_referral", { ai_source: aiSource, landing_page: page });

  const OFFERS = ["/the-read/", "/synapse/", "/reach/", "/voice/", "/cortex/"];
  const FILE = /\.(csv|xlsx|docx|pdf|md|ics|json|zip)$/i;
  const own = host => host.replace(/^www\./, "") === "lowob.com" || host === location.hostname;

  document.addEventListener("click", event => {
    const target = event.target;
    if (!target || typeof target.closest !== "function") return;
    const link = target.closest("a[href]");
    if (link) {
      let url;
      try { url = new URL(link.href, location.href); } catch (e) { return; }
      const text = (link.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80);
      if (own(url.hostname)) {
        const ext = (url.pathname.match(FILE) || ["", ""])[1].toLowerCase();
        if (ext || link.hasAttribute("download")) ph("file_download", { file: url.pathname, ext, from_page: page });
        else if (url.pathname.indexOf("/contact") === 0) ph("contact_click", { offer: url.searchParams.get("offer") || url.searchParams.get("topic") || "", link_text: text, from_page: page });
        else if (OFFERS.indexOf(url.pathname) !== -1 && url.pathname !== page) ph("offer_click", { offer: url.pathname.replace(/\//g, ""), link_text: text, from_page: page });
      } else if (url.protocol === "https:" || url.protocol === "http:") {
        ph("outbound_click", { domain: url.hostname.replace(/^www\./, ""), from_page: page });
      }
      return;
    }
    const exportButton = target.closest("[data-dl]");
    if (exportButton) ph("tool_export", { kind: exportButton.getAttribute("data-dl") || "", from_page: page });
  }, true);

  document.addEventListener("submit", event => {
    const form = event.target;
    if (!form || form.tagName !== "FORM") return;
    if (typeof form.checkValidity === "function" && !form.checkValidity()) return;
    /* Only fixed choices (selects, radios, hidden routing fields), never typed text. */
    const pick = name => {
      const field = form.elements.namedItem(name);
      if (!field) return "";
      if (typeof RadioNodeList !== "undefined" && field instanceof RadioNodeList) return field.value || "";
      const kind = (field.type || "").toLowerCase();
      if (field.tagName === "SELECT" || kind === "radio" || kind === "hidden") return field.value || "";
      return "";
    };
    ph("form_submit", {
      form: form.id || form.getAttribute("name") || "form",
      from_page: page,
      offer: pick("problem"),
      first_step: pick("first_step"),
      space: pick("space"),
      found_us: pick("found_us"),
      source: pick("source"),
      needs: pick("sounds_familiar")
    });
  }, true);
})();

/* lowob page pictures: loads the moving 3D scene at the top of the page once everything else is ready. */
(() => {
  const go = () => { const s = document.createElement("script"); s.src = "/assets/pictures/page-pictures.js?v=20261217"; s.async = true; document.head.append(s); };
  const idle = () => (window.requestIdleCallback ? requestIdleCallback(go, { timeout: 1500 }) : setTimeout(go, 200));
  document.readyState === "complete" ? idle() : addEventListener("load", idle, { once: true });
})();

/* lowob list pictures: a small picture on each list card. Still until someone points at it. */
(() => { const s = document.createElement("script"); s.src = "/assets/pictures/list-pictures.js?v=20261217"; s.async = true; document.head.append(s); })();
/* lowob article tables: styles first, then number columns and thin bars. */
(() => {
  if (!document.querySelector(".research-article-body table")) return;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "/assets/pictures/tables.css?v=20261217"; document.head.append(l);
  const s = document.createElement("script"); s.src = "/assets/pictures/tables.js?v=20261217"; s.async = true; document.head.append(s);
})();
