(() => {
  const boot = document.querySelector(".gc-boot");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (boot) {
    if (reducedMotion || document.documentElement.classList.contains("gc-boot-seen")) {
      boot.remove();
    } else {
      document.body.classList.add("gc-booting");
      try {
        window.sessionStorage.setItem("lowob-gc-entry-seen", "1");
      } catch {}
      window.setTimeout(() => {
        boot.remove();
        document.body.classList.remove("gc-booting");
      }, 1750);
    }
  }

  const form = document.querySelector("#gc-beta-form, #gc-form");
  if (form?.hasAttribute("data-staging-preview")) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = form.querySelector("[role=status]");
      const picked = new FormData(form).get("markets_selected");
      if (!status) return;
      const count = picked ? String(picked).split(",").length : 0;
      const calendar = document.createElement("a");
      calendar.href = "/assets/ics/ground-control-2027.ics";
      calendar.download = "ground-control-2027.ics";
      calendar.textContent = "Download your calendar";
      const result = count
        ? `Preview selection confirmed for ${count} ${count === 1 ? "market" : "markets"}.`
        : "Preview signup confirmed for the 2027 package.";
      status.replaceChildren(result + " ", calendar);
    });
    return;
  }
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const status = document.querySelector("#gc-beta-status");
    if (!button || !status) return;

    const label = button.textContent;
    let sent = false;
    button.disabled = true;
    button.textContent = "Joining…";
    status.textContent = "";
    status.classList.remove("success", "error");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Beta signup failed");
      sent = true;
      form.reset();
      status.textContent = "You’re in. Issue 01 and your 2027 package are on the way.";
      status.classList.add("success");
      button.textContent = "Joined";
    } catch {
      status.textContent = "Couldn’t subscribe. Please try again.";
      status.classList.add("error");
    } finally {
      if (!sent) {
        button.disabled = false;
        button.textContent = label;
      }
    }
  });
})();
