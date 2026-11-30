document.addEventListener("submit", event => {
  const form = event.target;
  if (!form.matches("form[data-review-form]")) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const status = form.querySelector("[role=status], .gc27-inline-status") || document.querySelector("#brief-form-status");
  if (status) {
    status.hidden = false;
    status.textContent = "Preview only. Your information was not sent.";
  }
}, true);
