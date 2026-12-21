// Weekly signup, 2027 package and listing forms: send to lowob's inbox (Dec 21, 2026).
// Before this version the script cancelled every submit and showed "Preview only".
(() => {
  const ENDPOINT = "https://formspree.io/f/myeyngpb"; // same inbox as the contact form
  const REPLY = "chris@lowob.com";
  const THANKS = {
    weekly: "Thanks. You're on the list for the next issue.",
    package: "Thanks. Your request for the 2027 package reached Chris. It isn't sent automatically, so he'll email you himself.",
    listing: "Thanks. Your listing reached lowob for review. If it's a fit, it goes in a later update."
  };
  // Senders that auto-submit companies to directories. Same list as contact-v3.js; subdomains are covered too.
  const blockedDomains = ["thereisnomoat.fyi"];
  const isBlocked = form => {
    const trap = form.elements.namedItem("_gotcha");
    if (trap && trap.value) return true;
    return Array.from(form.querySelectorAll('input[type="email"], input[name="email"]')).some(input => {
      const host = input.value.trim().toLowerCase().split("@").pop();
      return blockedDomains.some(d => host === d || host.endsWith("." + d));
    });
  };
  const kind = form => {
    const type = (form.elements.namedItem("form_type") || {}).value || "";
    return /listing/i.test(type) ? "listing" : /weekly/i.test(type) ? "weekly" : "package";
  };
  // A field people never see. Only a script fills it, and Formspree drops those messages.
  const addTrap = () => document.querySelectorAll("form[data-review-form]").forEach(form => {
    if (form.elements.namedItem("_gotcha")) return;
    const trap = document.createElement("input");
    trap.type = "text"; trap.name = "_gotcha"; trap.tabIndex = -1; trap.autocomplete = "off";
    trap.setAttribute("aria-hidden", "true"); trap.style.display = "none";
    form.append(trap);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addTrap); else addTrap();
  document.addEventListener("submit", async event => {
    const form = event.target;
    if (!form.matches("form[data-review-form]")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    let status = form.querySelector("[role=status], .gc27-inline-status");
    if (!status) {
      status = document.createElement("p");
      status.setAttribute("role", "status");
      status.style.cssText = "flex-basis:100%;grid-column:1/-1;margin:12px 0 0";
      form.append(status);
    }
    const say = text => { status.hidden = false; status.textContent = text; };
    if (!/^(www\.)?lowob\.com$/.test(location.hostname)) { say("Preview only. Your information was not sent."); return; }
    if (isBlocked(form)) { say("That didn't send. Please email " + REPLY + " instead."); return; }
    const button = form.querySelector('button[type="submit"], button:not([type])');
    if (button && button.disabled) return;
    const label = button && button.textContent;
    if (button) { button.disabled = true; button.textContent = "Sending…"; }
    say("Sending…");
    const data = new FormData(form);
    if (!data.get("page")) data.set("page", location.pathname);
    try {
      const response = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error("not sent");
      form.reset();
      say(THANKS[kind(form)]);
      if (button) button.textContent = "Sent";
    } catch {
      say("That didn't send. Please email " + REPLY + " instead.");
      if (button) { button.disabled = false; button.textContent = label; }
    }
  }, true);
})();
