(() => {
  const panel = document.getElementById("changelog");
  if (!panel) return;

  function reveal() {
    if (location.hash === "#changelog") panel.open = true;
  }

  for (const link of document.querySelectorAll('a[href="#changelog"]')) {
    link.addEventListener("click", () => { panel.open = true; });
  }
  window.addEventListener("hashchange", reveal);
  reveal();
})();
