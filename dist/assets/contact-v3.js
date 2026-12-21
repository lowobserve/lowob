// Contact form: offers prefilled from the link (wave 3, Dec 2026). Tool reviews and story pitches go to chris@lowob.com (Dec 18, 2026).
(() => {
  const form = document.getElementById("brief-form");
  if (!form) return;
  const query = new URLSearchParams(location.search);
  const clip = (v, n) => (v || "").slice(0, n);
  const fields = form.elements;
  const problem = fields.namedItem("problem");
  const brief = fields.namedItem("brief");
  const button = document.getElementById("send");
  const status = document.getElementById("status");
  const label = document.getElementById("briefLabel");
  const hint = document.getElementById("hint");
  const budget = document.getElementById("budgetWrap");

  // Senders that auto-submit companies to directories (One-Click Launch, Dec 2026). Subdomains are covered too.
  const blockedDomains = ["thereisnomoat.fyi"];
  function isBlocked() {
    const host = fields.namedItem("email").value.trim().toLowerCase().split("@").pop();
    const trap = fields.namedItem("_gotcha"); // hidden from people, so only a script fills it
    return Boolean(trap && trap.value) || blockedDomains.some(d => host === d || host.endsWith("." + d));
  }

  // Which option a link selects: ?offer=, or ?topic= for fundraising
  const aliases = {read: "the-read", "the-read": "the-read", synapse: "synapse", cortex: "cortex", reach: "reach", voice: "voice",
    fundraising: "raise", raise: "raise"};
  const pick = aliases[(query.get("offer") || query.get("topic") || "").toLowerCase()];
  if (pick && Array.from(problem.options).some(o => o.value === pick)) problem.value = pick;

  if (query.has("brief")) brief.value = clip(query.get("brief"), 1500);
  else if (query.has("q")) brief.value = clip(query.get("q"), 1500);
  if (query.has("company")) fields.namedItem("company").value = clip(query.get("company"), 120);
  fields.namedItem("source").value = (query.get("source") || "").replace(/[^a-z0-9-]/gi, "").slice(0, 60);
  fields.namedItem("category").value = [query.get("category"), query.get("tier") && "tier: " + query.get("tier"),
    query.get("event") && "event: " + query.get("event")].filter(Boolean).map(v => clip(v, 80)).join(" · ");

  const copy = {
    "the-read": ["Where is the business getting stuck? (required)", "Not sure? Pick the closest. lowob will sort it out on the call.", "New lowob READ brief"],
    synapse: ["Which tools, data or agents aren't working together? (required)", "Tried the free stack builder? Paste what it gave you.", "New lowob SYNAPSE brief"],
    reach: ["What do you want your ads to achieve, and what do you spend now? (required)", "Ad spend stays on your own accounts. lowob will talk budget on the call.", "New lowob REACH brief"],
    voice: ["What story do you want told, and who needs to hear it? (required)", "Press, AI search, founder voice or an event. Pick the closest.", "New lowob VOICE brief"],
    cortex: ["What would you like your Personal OS to help with? (required)", "Tried the free Personal OS builder? Paste what it gave you.", "New lowob CORTEX brief"],
    raise: ["Where are you in the raise: stage, amount and timing? (required)", "Pre-seed to Series A. A few lines is enough.", "New fundraising brief"],
  };
  function sync() {
    const c = copy[problem.value] || ["Where is the business getting stuck? (required)", "Not sure? Pick the closest. lowob will sort it out on the call.", "New brief from lowob.com"];
    label.textContent = c[0]; hint.textContent = c[1]; fields.namedItem("_subject").value = c[2];
    budget.style.visibility = "visible";
  }

  function thanks() {
    const panel = document.createElement("div");
    panel.className = "v2-form-success"; panel.tabIndex = -1; panel.setAttribute("role", "status");
    const heading = document.createElement("h2");
    heading.textContent = "Thanks. Your brief is with Chris.";
    const p = document.createElement("p");
    const email = document.createElement("a");
    email.href = "mailto:" + form.dataset.replyEmail; email.textContent = form.dataset.replyEmail;
    p.append(form.dataset.replyPromise + " If it's urgent, email ", email, ".");
    panel.append(heading, p);
    form.replaceWith(panel); panel.focus();
  }

  problem.addEventListener("change", sync);
  sync();
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.classList.add("on");
    if (isBlocked()) {
      status.textContent = "This wasn't sent. lowob isn't a directory and doesn't take listing submissions. If you have a real brief, email " + form.dataset.replyEmail + ".";
      return;
    }
    if (form.hasAttribute("data-staging-preview") || !/^(www\.)?lowob\.com$/.test(location.hostname)) {
      status.textContent = "Preview only. The form was checked and nothing was sent."; return;
    }
    if (button.disabled) return;
    button.disabled = true; button.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {method: "POST", body: new FormData(form), headers: {Accept: "application/json"}});
      if (!response.ok) throw new Error("Form submission failed");
      thanks();
    } catch {
      status.textContent = "That didn't send. Please email " + form.dataset.replyEmail + " and paste your brief.";
      button.disabled = false; button.textContent = "Send brief →";
    }
  });
})();
