/* lowob investors hub: filter the firm tables by stage, type, region and name. Plain DOM, no storage. */
(() => {
  const bar = document.querySelector("[data-inv-filter]");
  if (!bar) return;
  const rows = [...document.querySelectorAll("tr[data-inv-id]")];
  const fields = {
    stage: bar.querySelector("[name=inv-stage]"),
    type: bar.querySelector("[name=inv-type]"),
    region: bar.querySelector("[name=inv-region]"),
    q: bar.querySelector("[name=inv-q]")
  };
  const status = bar.querySelector("[data-inv-count]");
  const tables = [...new Set(rows.map(r => r.closest("table")))];
  const apply = () => {
    const stage = fields.stage.value, type = fields.type.value, region = fields.region.value;
    const q = (fields.q.value || "").trim().toLowerCase();
    const shown = new Set();
    rows.forEach(r => {
      const ok = (!stage || (" " + r.dataset.stages + " ").indexOf(" " + stage + " ") !== -1) &&
        (!type || r.dataset.type === type) &&
        (!region || r.dataset.region === region) &&
        (!q || r.dataset.name.indexOf(q) !== -1);
      r.hidden = !ok;
      const next = r.nextElementSibling;
      if (next && next.hasAttribute("data-inv-detail")) next.hidden = !ok;
      if (ok) shown.add(r.dataset.invId);
    });
    tables.forEach(t => {
      const visible = t.querySelectorAll("tr[data-inv-id]:not([hidden])").length;
      const note = t.parentElement.querySelector("[data-inv-empty]");
      if (note) note.hidden = visible !== 0;
    });
    const filtered = stage || type || region || q;
    status.textContent = filtered ? `${shown.size} ${shown.size === 1 ? "firm matches" : "firms match"}` : "";
  };
  Object.values(fields).forEach(f => f && f.addEventListener("input", apply));
  bar.querySelector("[data-inv-reset]").addEventListener("click", () => {
    Object.values(fields).forEach(f => { if (f) f.value = ""; });
    apply();
  });
  apply();
})();
