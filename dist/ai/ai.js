// lowob AI, free mode: searches lowob.com in the browser and links the closest pages.
// Nothing is sent anywhere unless the visitor passes a question to the team.
import { search } from '/ai/search.js?v=2';
const FORMSPREE = 'https://formspree.io/f/myeyngpb';
const log = document.getElementById('ai-log');
const form = document.getElementById('ai-form');
const input = document.getElementById('ai-q');
const send = document.getElementById('ai-send');
const passBtn = document.getElementById('ai-pass');
const passBox = document.getElementById('ai-passbox');
const passForm = document.getElementById('ai-passform');
const asked = [];
let kn = null;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KIND = { research: 'Research', page: 'Page', directory: 'Directory', deadline: 'Deadline', event: 'Event', regulation: 'Regulatory date', news: 'NEWSDESK', investor: 'Investor', grant: 'Grant or program', tool: 'Tool', freetool: 'Free tool', outside: 'Public listing, not yet checked' };
function label(h) {
  if (/\/(synapse|cortex)\/tools\/[^/]+\/$/.test(h.url)) return 'Tool review';
  if (/\/(synapse|cortex)\/stack\/[^/]+\/$/.test(h.url)) return 'Tool category';
  if (/\/(synapse|cortex)\/builder\/$/.test(h.url)) return 'Free tool';
  return KIND[h.kind] || 'Page';
}
function snippet(t) { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > 190 ? t.slice(0, 187).replace(/\s+\S*$/, '') + '…' : t; }
function local(u) { return String(u).replace(/^https:\/\/(www\.)?lowob\.com/, '') || '/'; }
async function load() {
  if (kn) return kn;
  const r = await fetch('/ai/knowledge.json?v=20261216');
  kn = await r.json();
  for (const it of kn.items) if (!it.kw) it.kw = (it.title + ' ' + (it.text || '') + ' ' + (it.tags || '')).toLowerCase();
  return kn;
}
function bubble(cls, html) {
  const d = document.createElement('div');
  d.className = 'ai-msg ' + cls; d.innerHTML = html; log.appendChild(d);
  d.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  return d;
}
async function ask(q) {
  q = String(q || '').trim().slice(0, 500);
  if (!q) return;
  if (form.previousElementSibling !== log) log.after(form);
  document.getElementById('ai-start')?.setAttribute('hidden', '');
  bubble('ai-me', '<p>' + esc(q) + '</p>');
  asked.push(q);
  input.value = ''; send.disabled = true;
  const wait = bubble('ai-ai', '<p class="ai-wait">Searching lowob.com<span>.</span><span>.</span><span>.</span></p>');
  try {
    const k = await load();
    const prev = asked.slice(-3, -1).join(' ');
    let hits = search(k, q, 6);
    if (hits.length < 3 && prev) hits = search(k, q + ' ' + prev, 6);
    const seen = new Set();
    hits = hits.filter((h) => h.url && !seen.has(h.url) && seen.add(h.url));
    if (!hits.length) {
      wait.innerHTML = '<p>Nothing on lowob.com matches that closely yet. Pass it to the team and Chris will answer it himself, or try other words.</p>';
    } else {
      wait.innerHTML = '<p class="ai-found">The closest matches on lowob.com:</p><ol class="ai-results">' + hits.map((h) =>
        `<li><span class="ai-rk">${esc(label(h))}${h.date ? ' · ' + esc(h.date) : ''}</span><a href="${esc(local(h.url))}">${esc(h.title)}</a>${h.text ? `<span class="ai-rt">${esc(snippet(h.text))}</span>` : ''}</li>`).join('') + '</ol>';
    }
    passBtn.hidden = false;
  } catch (e) {
    wait.innerHTML = '<p>Search isn’t loading right now. <a href="/contact/?source=lowob-ai">Start a conversation with the team →</a></p>';
  }
  send.disabled = false;
  input.focus();
}
window.lowobAsk = ask;
form.addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); });
document.querySelectorAll('[data-ask]').forEach((b) => b.addEventListener('click', () => ask(b.getAttribute('data-ask'))));
passBtn.addEventListener('click', () => {
  passBox.hidden = false;
  passForm.problem.value = asked.join('\n').slice(0, 2000);
  passForm.name.focus();
});
passForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const st = document.getElementById('ai-passstatus');
  if (!passForm.consent.checked) { st.textContent = 'Tick the box so lowob can contact you.'; return; }
  if (!/^(www\.)?lowob\.com$/.test(location.hostname)) { st.textContent = 'Preview only. The form was checked and nothing was sent.'; return; }
  st.textContent = 'Sending…';
  const fd = new FormData();
  fd.set('name', passForm.name.value.slice(0, 120)); fd.set('email', passForm.email.value.slice(0, 200));
  fd.set('problem', passForm.problem.value.slice(0, 2000)); fd.set('category', passForm.offer.value.slice(0, 40));
  fd.set('source', 'lowob-ai'); fd.set('_subject', 'lowob AI: a question passed to the team');
  try {
    const r = await fetch(FORMSPREE, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error();
    passForm.hidden = true;
    st.textContent = 'Sent. Chris reads every one and replies within two working days.';
  } catch { st.textContent = 'That didn’t send. Use the contact page instead: lowob.com/contact'; }
});
const q0 = new URLSearchParams(location.search).get('q');
if (q0) ask(q0);
