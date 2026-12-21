// lowob AI free mode: the same search the server uses, run in the browser. No question leaves the page.
// Search over knowledge.json, then read the full text of the best lowob.com pieces.
const STOP = new Set('cannot tell works working work spend spending the a an and or of to in for on with by is are be as at from that this it its your you we our how what why when which who not can will into than more most their they them do does about i me my us get need want should could would'.split(' '));
export const words = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => (w.length > 2 || w === 'ai') && !STOP.has(w));

const BOOST = [
  [/\b(grant|grants|fund|funding|accelerator|incubator|pitch|competition|deadline|sbir|non-?dilutive)\b/, { deadline: 6, grant: 5, directory: 4, outside: 2 }],
  [/\b(investor|investors|invest|vc|vcs|venture|angel)\b/, { investor: 4, page: 2 }],
  [/\b(event|events|conference|summit|meetup|week)\b/, { event: 6 }],
  [/\b(regulat|law|act|rule|compliance|deadline for|sec|mica|eu ai)\w*/, { regulation: 6, news: 2 }],
  [/\b(news|latest|this week|this month|changed|just announced)\b/, { news: 5 }],
  [/\b(price|cost|how much|fee|book|hire|work with)\b/, { page: 3 }],
];

const SYN = {
  web3: ['crypto'], crypto: ['web3'], vc: ['venture', 'investor'], vcs: ['venture', 'investor'], invest: ['investor'], pr: ['press', 'coverage'],
  ads: ['advertising', 'paid', 'media'], ad: ['advertising', 'paid'], meta: ['paid', 'social'], facebook: ['meta', 'paid', 'social'],
  raise: ['fundraising', 'investors', 'raising'], raising: ['fundraising', 'investors'], seed: ['fundraising'], investors: ['raise', 'fundraising'],
  press: ['coverage', 'media'], cited: ['citations', 'citation'], chatgpt: ['answer', 'search'], crms: ['crm'],
  assistant: ['personal'], grants: ['grant', 'funding'], measure: ['measurement', 'attribution', 'incrementality'],
};
const MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
// True when a dated deadline, event or outside listing has passed, so it never takes a slot in the answer.
export function passed(it, now = new Date()) {
  if (!['deadline', 'event', 'outside'].includes(it.kind) || !it.date) return false;
  const m = /^(\d{1,2}) (\w{3})\w* (\d{4})$/.exec(String(it.date).trim());
  if (!m || !(m[2].toLowerCase() in MON)) return false;
  const end = new Date(Date.UTC(+m[3], MON[m[2].toLowerCase()], +m[1], 23, 59));
  return end < now;
}
const TOOLQ = /\b(best|which|what) .{0,40}\b(tool|tools|app|apps|crm|platform|software|stack|manager|use)\b|\b(alternative|alternatives|vs|review|pick|picks)\b/;
export function search(kn, query, n = 8) {
  let q = words(query);
  q = [...new Set(q.concat(...q.map((w) => SYN[w] || [])))];
  if (!q.length) return [];
  const lq = query.toLowerCase();
  const boost = {};
  for (const [re, b] of BOOST) if (re.test(lq)) for (const k in b) boost[k] = (boost[k] || 0) + b[k];
  const scored = [];
  const now = new Date();
  for (const it of kn.items) {
    if (passed(it, now)) continue;
    const t = it.title.toLowerCase();
    const kw = it.kw;
    let s = 0;
    for (const w of q) {
      if (w.length < 3) {
        // Short words like "ai" match whole words only, or "chain" would count as "ai".
        const re = new RegExp('\\b' + w + '\\b');
        if (re.test(t)) s += 3;
        else if (re.test((it.text || '').toLowerCase())) s += 1;
        continue;
      }
      if (w === 'crm' ? /\bcrms?\b/.test(t) : t.includes(w)) s += 3;
      if (kw.includes(w)) s += 1;
      if (it.pick && (it.tags || '').toLowerCase().includes(w)) s += 3; // a tool picked for exactly this job
    }
    if (!s) continue;
    s += boost[it.kind] || 0;
    // Tool questions go to the directory and review pages first: they're what people search lowob for.
    if (TOOLQ.test(lq) && /\/(synapse|cortex)\/(stack|tools)\//.test(it.url)) s += 3;
    if (it.kind === 'research' && it.date) s += 0.2; // a dated piece over an undated hub, on ties
    scored.push([s, it]);
  }
  scored.sort((a, b) => b[0] - a[0]);
  // At most four of one kind, so a pile of near-identical listings can't crowd out a better fit of another kind.
  const out = [], urls = new Set(), perKind = {};
  for (const [s, it] of scored) {
    if (urls.has(it.url + it.title)) continue;
    if ((perKind[it.kind] = (perKind[it.kind] || 0) + 1) > 4) continue;
    urls.add(it.url + it.title);
    out.push({ ...it, score: s });
    if (out.length >= n) break;
  }
  return out;
}

// Full text: the Markdown copy every lowob research page publishes at <url>index.md
