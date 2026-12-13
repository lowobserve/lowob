(() => {
  const form = document.getElementById("brief-form");
  if (!form) return;
  const query = new URLSearchParams(location.search);
  const fields = form.elements;
  const problem = fields.namedItem("problem");
  const brief = fields.namedItem("brief");
  const button = document.getElementById("send");
  const status = document.getElementById("status");
  const label = document.getElementById("briefLabel");
  const hint = document.getElementById("hint");
  const budget = document.getElementById("budgetWrap");
  const chosen = query.get("offer");

  if (chosen === "review") {
    problem.add(new Option("Submit a tool for directory review", "directory-review"));
    problem.value = "directory-review";
    brief.value = "Directory review request · Category: " + (query.get("category") || "").slice(0, 80) +
      "\n\nWebsite:\nWhat it does:\nStage:";
  } else {
    if (chosen === "read" || chosen === "the-read") problem.value = "the-read";
    else if ((chosen === "synapse" || chosen === "cortex") &&
             Array.from(problem.options).some(option => option.value === chosen)) problem.value = chosen;
    if (query.has("brief")) brief.value = query.get("brief").slice(0, 1500);
  }
  if (query.has("company")) fields.namedItem("company").value = query.get("company").slice(0, 120);
  fields.namedItem("source").value = (query.get("source") || "").replace(/[^a-z0-9-]/gi, "").slice(0, 60);
  fields.namedItem("category").value = (query.get("category") || "").slice(0, 80);

  function sync() {
    const review = problem.value === "directory-review";
    budget.style.visibility = review ? "hidden" : "visible";
    label.textContent = review ? "The tool: website, what it does in one sentence, and its stage (required)" :
      problem.value === "cortex" ? "What would you like your Personal OS to help with? (required)" :
        "Where is the business getting stuck? (required)";
    hint.textContent = review ? "Reviews are free and editorial. Nobody pays for a listing." :
      "Not sure? Pick the closest. We'll sort it out on the call.";
    const subjects = {"directory-review": "Directory review request", synapse: "New lowob SYNAPSE brief",
      cortex: "New lowob CORTEX brief", "the-read": "New lowob READ brief"};
    fields.namedItem("_subject").value = subjects[problem.value] || "New brief from lowob.com";
  }

  function thanks() {
    const panel = document.createElement("div");
    panel.className = "v2-form-success";
    panel.tabIndex = -1;
    panel.setAttribute("role", "status");
    const heading = document.createElement("h2");
    heading.textContent = "Thanks. Your brief is with Chris.";
    const copy = document.createElement("p");
    const email = document.createElement("a");
    email.href = "mailto:" + form.dataset.replyEmail;
    email.textContent = form.dataset.replyEmail;
    copy.append(form.dataset.replyPromise + " If it's urgent, email ", email, ".");
    panel.append(heading, copy);
    form.replaceWith(panel);
    panel.focus();
  }

  problem.addEventListener("change", sync);
  sync();
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.classList.add("on");
    if (form.hasAttribute("data-staging-preview") || !/^(www\.)?lowob\.com$/.test(location.hostname)) {
      status.textContent = "Preview only. The form was checked and nothing was sent.";
      return;
    }
    if (button.disabled) return;
    button.disabled = true;
    button.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {method: "POST", body: new FormData(form), headers: {Accept: "application/json"}});
      if (!response.ok) throw new Error("Form submission failed");
      thanks();
    } catch {
      status.textContent = "That didn't send. Please email " + form.dataset.replyEmail + " and paste your brief.";
      button.disabled = false;
      button.textContent = "Send brief →";
    }
  });
})();
