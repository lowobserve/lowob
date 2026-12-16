(function (g, f) { if (typeof module !== 'undefined' && module.exports) module.exports = f(); else g.LM = f(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var CAP = {
  free: 'a free plan', self_serve: 'buying without a sales call', monthly_billing: 'monthly billing', sso: 'single sign-on (SSO)', scim: 'user provisioning (SCIM)',
  audit_log: 'an audit log', roles: 'roles and permissions', soc2: 'a SOC 2 report', iso27001: 'ISO 27001', hipaa: 'HIPAA support', gdpr: 'GDPR terms', eu_data: 'data stored in the EU',
  no_training: 'no training on your data', export: 'a way to export your data', spend_cap: 'a spending cap', human_approval: 'approval by a person before it acts', acts_alone: 'acting on its own',
  self_hosted: 'self-hosting', open_source: 'open source code', api: 'an API', mcp: 'MCP support', white_label: 'white labeling', mobile_app: 'a mobile app', offline: 'offline use',
  multi_workspace: 'several brands or clients in one account', agency: 'support for agency and client work', web3: 'a focus on crypto teams', family: 'cover for a whole household', realtime: 'real-time data',
  free_trial: 'a free trial', no_card: 'a trial with no card', refund: 'refunds', rollover: 'unused credits that roll over', unlimited_seats: 'unlimited seats'
};
var CAPQ = {
  free: 'Has a free plan', self_serve: 'Can buy without a sales call', monthly_billing: 'Can pay month to month', sso: 'Single sign-on (SSO)', scim: 'User provisioning (SCIM)',
  audit_log: 'Audit log', roles: 'Roles and permissions', soc2: 'SOC 2 report', iso27001: 'ISO 27001', hipaa: 'HIPAA', gdpr: 'GDPR terms', eu_data: 'Data stays in the EU',
  no_training: 'Doesn’t train on your data', export: 'Lets you take your data out', spend_cap: 'Spending cap', human_approval: 'A person approves before it acts', acts_alone: 'Can act on its own',
  self_hosted: 'Runs on your own servers', open_source: 'Open source', api: 'Has an API', mcp: 'Works with MCP', white_label: 'White label', mobile_app: 'Mobile app', offline: 'Works offline',
  multi_workspace: 'Several brands or clients', agency: 'Made for agencies', web3: 'Made for crypto teams', family: 'Covers a household', realtime: 'Real-time data',
  free_trial: 'Free trial', no_card: 'Trial with no card', refund: 'Refunds', rollover: 'Credits roll over', unlimited_seats: 'Unlimited seats'
};
var WORKS = {
  slack: 'Slack', teams: 'Microsoft Teams', discord: 'Discord', telegram: 'Telegram', whatsapp: 'WhatsApp', sms: 'text messages', phone: 'phone calls', email: 'email', web: 'your website',
  x: 'X', instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn', tiktok: 'TikTok', youtube: 'YouTube', google: 'Google Workspace', microsoft: 'Microsoft 365', hubspot: 'HubSpot',
  salesforce: 'Salesforce', shopify: 'Shopify', stripe: 'Stripe', notion: 'Notion', github: 'GitHub', zapier: 'Zapier', wordpress: 'WordPress', warehouse: 'a data warehouse', iphone: 'iPhone',
  android: 'Android', mac: 'Mac', windows: 'Windows', linux: 'Linux', alexa: 'Alexa', postgres: 'Postgres', zoom: 'Zoom', meet: 'Google Meet'
};
var SYM = { USD: '$', EUR: '€', GBP: '£' };
var BANDS = { solo: 'one person', small: 'teams of 2 to 20', mid: 'teams of 21 to 200', large: 'teams over 200' };
var NICE = [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];

function and(a, w) { a = a.filter(Boolean); return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + (w || 'and') + ' ' + a[a.length - 1]; }
function band(n) { return n <= 1 ? 'solo' : n <= 20 ? 'small' : n <= 200 ? 'mid' : 'large'; }
function money(v, cur) {
  var s = SYM[cur || 'USD'], r = Math.round(v * 100) / 100, t = r.toLocaleString('en-US', { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 });
  return s ? s + t : t + ' ' + cur;
}
function ppl(n) { return n === 1 ? '1 person' : n + ' people'; }
function capOf(t, id) {
  var c = t.c || {};
  if (id === 'free') {
    if (c.free) return c.free;
    if (t.f) return [t.f[0] ? 'yes' : 'no'];
    return (t.p || []).some(function (p) { return !p.ad && (p.k === 'seat' || p.k === 'flat') && (p.y === 0 || p.m === 0); }) ? ['yes'] : null;
  }
  if (c[id]) return c[id];
  if (id === 'self_serve' && c.sales_only && c.sales_only[0] === 'yes') return ['no'];
  if (id === 'monthly_billing') {
    if (c.annual_only && c.annual_only[0] === 'yes') return ['no'];
    if ((t.p || []).some(function (p) { return !p.ad && p.m != null && p.k !== 'quote' && p.k !== 'license'; })) return ['yes'];
  }
  if (id === 'self_hosted' && c.open_source && c.open_source[0] === 'yes' && t.k === 'engineer' && (t.p || []).some(function (p) { return p.k === 'license'; })) return ['yes'];
  return null;
}
function planIndex(t, name) {
  var P = t.p || [], n = String(name || '').toLowerCase().trim(), i;
  if (!n) return -1;
  for (i = 0; i < P.length; i++) if (String(P[i].n).toLowerCase() === n) return i;
  for (i = 0; i < P.length; i++) { var q = String(P[i].n).toLowerCase(); if (q.indexOf(n) >= 0 || n.indexOf(q) >= 0) return i; }
  return -1;
}
function onePlan(p, A, N) {
  var o = { plan: p.n, kind: p.k, cur: p.c || 'USD', gets: p.g, from: !!p.fr, notes: [], ma: p.ma, mp: p.mp }, y = p.y, m = p.m, unit, vol;
  if (p.k === 'quote') { o.amt = null; o.why = 'quote'; return o; }
  if (p.mx != null && N > p.mx) { var at = onePlan(p, A, p.mx); return { skip: 'max', max: p.mx, plan: p.n, at: at && at.amt ? at : null }; }
  if (p.pc != null) { o.amt = null; o.why = 'pct'; o.pct = p.pc; o.of = p.of; o.fixed = p.fx; return o; }
  if (p.k === 'usage') {
    vol = A.vol && A.vol[p.per];
    o.rate = p.r; o.per = p.per; o.ms = p.ms;
    if (p.r == null) { o.amt = p.ms != null ? p.ms : null; o.why = 'usage'; return o; }
    if (vol != null) { o.amt = Math.max(p.r * vol, p.ms || 0); o.vol = vol; }
    else if (p.ms != null) { o.amt = p.ms; o.from = true; o.why = 'usage'; }
    else { o.amt = null; o.why = 'usage'; }
    return o;
  }
  if (p.k === 'license') {
    unit = m != null ? m : y;
    if (unit === 0) { o.amt = 0; o.host = /self|host|open|communit|weights|source/i.test(p.n); if (o.host) o.notes.push('you pay for your own hosting'); }
    else if (unit != null) { o.amt = null; o.once = unit; o.why = 'once'; }
    else { o.amt = null; o.why = 'quote'; }
    return o;
  }
  if (A.bill === 'mo') {
    if (m == null && y != null && y !== 0) return { skip: 'annual', plan: p.n };
    unit = m != null ? m : y; o.bill = unit ? 'mo' : null;
  } else {
    if (y != null) { unit = y; o.bill = unit ? (m != null && m === y ? null : 'yr') : null; if (m != null && m !== y) o.alt = m; }
    else { unit = m; o.bill = unit ? (p.k === 'seat' || p.k === 'flat' ? 'mo' : null) : null; }
  }
  if (unit == null) { o.amt = null; o.why = 'quote'; return o; }
  if (p.k === 'seat') {
    var seats = Math.max(N, p.mn || 1);
    o.amt = unit * seats; o.unit = unit; o.seats = seats;
    if (o.alt != null) o.alt = o.alt * seats;
    if (p.mn && N < p.mn) o.notes.push(p.mn + '-seat minimum');
  } else {
    o.amt = unit;
    if (p.in != null && N > p.in) {
      if (p.ex != null) { o.amt += p.ex * (N - p.in); if (o.alt != null) o.alt += p.ex * (N - p.in); o.notes.push(p.in + ' included, then ' + money(p.ex, o.cur) + ' a person'); }
      else { var at2 = onePlan(p, A, p.in); return { skip: 'max', max: p.in, plan: p.n, at: at2 && at2.amt ? at2 : null }; }
    }
  }
  return o;
}
function price(t, A, minPlan) {
  var P = t.p || [], N = A.people || 1, base = [], skips = [], i, c, best = null, paid = null;
  var floor = -1, ok = null, up = function (p) { return p.k === 'quote' ? Infinity : p.y != null ? p.y : p.m != null ? p.m : p.ms != null ? p.ms : p.k === 'usage' ? 0 : Infinity; };
  if (minPlan && minPlan.length) {
    for (i = 0; i < minPlan.length; i++) {
      var ix = planIndex(t, minPlan[i]);
      if (ix < 0) return { amt: null, why: 'plan', plan: minPlan[i], cur: 'USD', notes: [] };
      if (floor < 0 || up(P[ix]) > up(P[floor])) floor = ix;
    }
    ok = function (p, i) { return i === floor || (up(p) > up(P[floor])) || (up(p) === up(P[floor]) && i > floor); };
  }
  for (i = 0; i < P.length; i++) {
    if (P[i].ad || (ok && !ok(P[i], i))) continue;
    c = onePlan(P[i], A, N);
    if (c.skip) skips.push(c); else base.push(c);
  }
  if (!base.length) {
    if (skips.length) {
      var mx = 0, ann = 0; skips.forEach(function (s) { if (s.skip === 'max') mx = Math.max(mx, s.max); else ann = 1; });
      return mx ? { amt: null, why: 'max', max: mx, cur: 'USD', notes: [] } : { amt: null, why: ann ? 'annual' : 'none', cur: 'USD', notes: [] };
    }
    return { amt: null, why: 'none', cur: 'USD', notes: [] };
  }
  base.forEach(function (c) {
    if (c.amt != null && (!best || best.amt == null || c.amt < best.amt)) best = c;
    if (c.amt != null && c.amt > 0 && (!paid || c.amt < paid.amt)) paid = c;
  });
  if (!best) best = base.filter(function (c) { return c.why === 'usage' || c.why === 'pct'; })[0] || base.filter(function (c) { return c.why === 'once'; })[0] || base[0];
  best = Object.assign({}, best);
  if (t.pm && best.amt == null) best.pm = 1;
  if (best.amt == null && best.why === 'quote') { var lows = skips.filter(function (s) { return s.skip === 'max' && s.at; }).sort(function (a, b) { return b.max - a.max; }); if (lows.length) best.lower = Object.assign({}, lows[0].at, { max: lows[0].max }); }
  if (best.amt === 0 && paid) best.paid = paid;
  if (best.amt === 0 && !paid) { var u = base.filter(function (c) { return c.amt == null && c.why === 'usage'; })[0]; if (u) best.paidUsage = u; }
  best.minPlan = floor >= 0;
  best.top = P.filter(function (p) { return p.ad && p.k === 'usage' && p.r != null && p.per && !(A.vol && A.vol[p.per] != null); }).slice(0, 2).map(function (p) { return money(p.r, p.c || 'USD') + ' per ' + p.per; });
  best.assumed = A.people == null && (best.kind === 'seat');
  var add = 0, adds = [];
  P.forEach(function (p) {
    if (!p.ad || p.k !== 'usage' || p.r == null || !A.vol || A.vol[p.per] == null) return;
    if ((p.c || 'USD') !== best.cur) return;
    add += p.r * A.vol[p.per]; adds.push(p.n);
  });
  if (add && best.amt != null) { best.base = best.amt; best.amt += add; best.adds = adds; }
  return best;
}
function costText(c, A) {
  var N = A.people || 1, s;
  if (c.amt == null) {
    if (c.why === 'usage') return c.rate != null ? money(c.rate, c.cur) + ' per ' + c.per : c.ma != null ? money(c.ma, c.cur) + ' minimum' + (c.mp ? ' per ' + c.mp : '') : 'Priced by use';
    if (c.why === 'once') return money(c.once, c.cur) + ' one time';
    if (c.why === 'pct') return c.pct + '%' + (c.of ? ' of ' + c.of : '') + (c.fixed ? ' plus ' + money(c.fixed, c.cur) : '');
    if (c.why === 'plan') return c.plan + ' plan: price not published';
    if (c.ma != null) return money(c.ma, c.cur) + ' minimum' + (c.mp ? ' per ' + c.mp : '');
    if (c.why === 'quote' && c.lower) return (c.plan || 'Larger') + ' plan: price not published';
    if (c.pm) return 'Sold by quote';
    if (c.why === 'max') return 'No plan for ' + ppl(N);
    if (c.why === 'annual') return 'Yearly billing only';
    return 'Price not published';
  }
  if (c.amt === 0) return c.kind === 'license' && c.host ? 'Free to self-host' : 'Free';
  s = (c.from ? 'From ' : '') + money(c.amt, c.cur) + ' a month';
  if (c.assumed) s = (c.from ? 'From ' : '') + money(c.unit, c.cur) + ' a person a month';
  return s;
}
function costNote(c, A) {
  var N = A.people || 1, a = [];
  if (c.amt == null) {
    if (c.why === 'usage' && c.ms != null) a.push(money(c.ms, c.cur) + ' a month minimum');
    if ((c.why === 'usage' || c.why === 'pct') && c.plan) a.push(c.plan);
    if (c.lower) a.push(c.lower.plan + ' is ' + lc(costText(c.lower, {})) + ' for up to ' + ppl(c.lower.max));
    if (c.ma != null && c.why === 'usage') a.push('no rate published');
    return a.join(', ');
  }
  if (c.plan) a.push(c.amt === 0 && /free/i.test(c.plan) ? 'Free plan' : /plan$/i.test(c.plan) ? c.plan : c.plan + ' plan');
  if (c.kind === 'seat' && !c.assumed && c.amt) a.push(c.seats + ' × ' + money(c.unit, c.cur));
  if (c.kind === 'flat' && c.amt && A.people) a.push('one price for ' + (N === 1 ? 'you' : 'all ' + N));
  if (c.why === 'usage' && c.amt != null && c.vol == null && c.rate != null) a.push('then ' + money(c.rate, c.cur) + ' per ' + c.per);
  if (c.vol != null) a.push(c.vol.toLocaleString('en-US') + ' × ' + money(c.rate, c.cur) + ' per ' + c.per);
  if (c.adds) a.push('includes ' + and(c.adds));
  if (c.bill === 'yr') a.push('billed yearly' + (c.alt != null ? ' (' + money(c.alt, c.cur) + ' monthly)' : ''));
  if (c.bill === 'mo') a.push('billed monthly');
  (c.notes || []).forEach(function (n) { a.push(n); });
  if (c.cur !== 'USD') a.push('priced in ' + c.cur + ', not converted');
  return a.join(', ');
}
function judge(t, A) {
  var j = { t: t, no: [], ask: [], yes: [], soft: [], fit: 0 }, must = A.must || [], where = A.where || [], N = A.people, need = [], extra = [], i, id, c;
  var ji = (t.j || []).indexOf(A.job);
  j.fit += ji === 0 ? 3 : ji === 1 ? 2 : 1;
  if (t.lo) j.fit -= 6;
  for (i = 0; i < where.length; i++) {
    id = where[i];
    if ((t.wk || []).indexOf(id) >= 0) j.yes.push({ k: 'where', id: id, t: 'Works in ' + WORKS[id] });
    else if ((t.nw || []).indexOf(id) >= 0) j.no.push({ k: 'where', id: id, t: 'Doesn’t work in ' + WORKS[id], fix: 'drop ' + WORKS[id] });
    else j.ask.push({ k: 'where', id: id, t: (t.wa || []).indexOf(id) >= 0 ? 'What it can do in ' + WORKS[id] : 'Whether it works in ' + WORKS[id] });
  }
  for (i = 0; i < must.length; i++) {
    id = must[i]; c = capOf(t, id);
    if (!CAP[id]) continue;
    if (!c) j.ask.push({ k: 'must', id: id, t: 'Whether it offers ' + CAP[id] });
    else if (c[0] === 'no') j.no.push({ k: 'must', id: id, t: id === 'free' ? 'No free plan' : id === 'monthly_billing' ? 'Yearly billing only' : id === 'self_serve' ? 'Sold through a sales team' : 'Doesn’t offer ' + CAP[id], fix: 'drop the need for ' + CAP[id] });
    else {
      if (c[0] === 'plan' && c[1]) need.push(c[1]);
      if (c[0] === 'extra') extra.push(id);
      j.yes.push({ k: 'must', id: id, t: cap1(CAPQ[id]) + (c[0] === 'plan' && c[1] ? ', on the ' + c[1] + ' plan' : c[0] === 'extra' ? ', at extra cost' : '') });
    }
  }
  var AA = A;
  if (must.indexOf('free') >= 0 && A.budget == null) AA = Object.assign({}, A, { budget: 0 });
  if (must.indexOf('monthly_billing') >= 0 && !A.bill) AA = Object.assign({}, AA, { bill: 'mo' });
  c = j.cost = price(t, AA, need);
  j.extra = extra;
  if (c.why === 'max') j.no.push({ k: 'people', t: 'The plans we checked stop at ' + ppl(c.max), max: c.max, fix: 'it fits up to ' + ppl(c.max) });
  else if (c.why === 'annual') { if (must.indexOf('monthly_billing') < 0) j.no.push({ k: 'bill', t: 'Yearly billing only', fix: 'accept yearly billing' }); }
  if (AA.budget != null && c.why !== 'max' && c.why !== 'annual') {
    var freeOnly = AA.budget === 0, hasFreeAns = must.indexOf('free') >= 0;
    if (c.amt != null && c.cur === 'USD') {
      if (c.amt <= AA.budget) { if (!hasFreeAns) j.yes.push({ k: 'budget', t: c.amt === 0 ? 'Free for this' : 'Inside your budget' }); }
      else if (!(hasFreeAns && freeOnly && j.no.some(function (x) { return x.id === 'free'; }))) j.no.push({ k: 'budget', t: freeOnly ? 'No free plan for ' + ppl(A.people || 1) + '. ' + costText(c, AA) : costText(c, AA) + ', over your budget', amt: c.amt, fix: (freeOnly ? 'allow a paid plan at ' : 'raise the budget to ') + money(Math.ceil(c.amt), 'USD') + ' a month' });
    } else if (c.amt != null) j.ask.push({ k: 'budget', t: 'Priced in ' + c.cur + ', so it isn’t compared with a dollar budget' });
    else if (freeOnly && c.why !== 'none' && (c.why === 'quote' || c.why === 'plan' || c.why === 'once' || c.why === 'pct' || (c.why === 'usage' && c.rate))) {
      if (!j.no.some(function (x) { return x.id === 'free'; })) j.no.push({ k: 'budget', t: 'No free plan that we could confirm. ' + costText(c, AA), fix: 'allow a paid plan' });
    }
    else if (c.why === 'usage' && c.ms != null && c.ms > AA.budget) j.no.push({ k: 'budget', t: money(c.ms, c.cur) + ' a month minimum, over your budget', amt: c.ms, fix: 'raise the budget to ' + money(c.ms, 'USD') + ' a month' });
    else j.ask.push({ k: 'budget', t: c.lower ? 'The price of the ' + (c.plan || 'larger') + ' plan. ' + c.lower.plan + ' is ' + lc(costText(c.lower, {})) + ' for up to ' + ppl(c.lower.max) : c.ma != null ? 'What it would cost you. The stated minimum is ' + money(c.ma, c.cur) + (c.mp ? ' per ' + c.mp : '') : c.pm ? 'The price. It is sold by quote' : c.why === 'pct' ? 'What its fees would come to, at ' + costText(c, AA) : c.why === 'usage' ? 'What your volume would cost, at ' + costText(c, AA).replace(/^Priced by use$/, 'its usage rates') : c.why === 'once' ? 'It is a one-time price, ' + money(c.once, c.cur) : c.why === 'plan' ? 'The price of the ' + c.plan + ' plan' : 'The price. It isn’t published' });
  }
  if (extra.length) j.ask.push({ k: 'extra', t: 'What ' + and(extra.map(function (x) { return CAP[x]; })) + ' adds to the price' });
  if (A.skill) {
    if (t.k === 'engineer' && A.skill === 'none') j.no.push({ k: 'skill', t: 'Needs an engineer to set up', fix: 'have a developer set it up' });
    else if (t.k === 'some' && A.skill === 'none') { j.soft.push('Takes some technical skill to set up'); j.fit -= 1; }
    else if (t.k === 'engineer' && A.skill === 'some') { j.soft.push('Built for engineers'); j.fit -= 1; }
    else if (t.k === 'none' && A.skill === 'none') { j.yes.push({ k: 'skill', t: 'No technical skill needed' }); j.fit += 1; }
    else if (t.k === 'engineer' && A.skill === 'engineer') { j.yes.push({ k: 'skill', t: 'Built for developers' }); j.fit += 1; }
  }
  if (N != null && t.z && t.z.length) {
    if (t.z.indexOf(band(N)) >= 0) { j.fit += 2; j.sized = 1; }
    else { j.fit -= 2; j.soft.push('Reviewed as a fit for ' + and(t.z.map(function (b) { return BANDS[b]; })) + ', not ' + ppl(N)); }
  }
  j.conf = (t.wk || []).length + Object.keys(t.c || {}).length + (t.z ? 1 : 0) + (t.k ? 1 : 0) + (t.p || []).length;
  // a free plan with stated limits is a way to start, not the price of running the job: order by the first paid price unless free was asked for
  var askedFree = AA.budget === 0 || must.indexOf('free') >= 0, lim = c.amt === 0 && c.paid && t.f && t.f[1] && !askedFree && (N == null || N > 1 || t.sd !== 'personal');
  j.start = !!lim;
  j.sort = c.amt != null && c.cur === 'USD' ? (lim && c.paid.cur === 'USD' ? c.paid.amt : c.amt) : 1e12;
  return j;
}
function cap1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function near(a, b) { if (a === b) return true; if (a >= 1e12 || b >= 1e12) return false; var m = Math.max(a, b); return Math.abs(a - b) <= Math.max(1, m * 0.1); }
function adv(j) { return (j.t.pk || 0) < -1 ? 1 : 0; }
function non(j) { return (j.t.pk || 0) < 0; }
// a tool lowob reviewed and didn't pick never leads when another fits just as well; large companies are the exception, since several verdicts are written for smaller teams
function front(L, A) {
  if (L.length < 2 || !non(L[0]) || (A.people || 0) > 200) return L;
  for (var i = 1; i < L.length; i++) if (!non(L[i]) && L[i].ask.length <= L[0].ask.length) { L.unshift(L.splice(i, 1)[0]); break; }
  return L;
}
function order(L) {
  L.sort(function (a, b) {
    return adv(a) - adv(b) || a.ask.length - b.ask.length || b.fit - a.fit || a.sort - b.sort || (b.t.pk || 0) - (a.t.pk || 0) || b.conf - a.conf || (a.t.n < b.t.n ? -1 : 1);
  });
  var moved = true, guard = 0;
  while (moved && guard++ < L.length) {
    moved = false;
    for (var i = 0; i + 1 < L.length; i++) {
      var a = L[i], b = L[i + 1];
      if (adv(a) !== adv(b) || a.ask.length !== b.ask.length || a.fit !== b.fit || !near(a.sort, b.sort)) continue;
      var pa = a.t.pk || 0, pb = b.t.pk || 0;
      if (pb > pa) { L[i] = b; L[i + 1] = a; b.tie = a.t.n; moved = true; }
    }
  }
  return L;
}
function pool(profiles, A) { return profiles.filter(function (t) { return (t.j || []).indexOf(A.job) >= 0; }); }
function match(profiles, A) {
  var all = pool(profiles, A), ended = [], live = [], R = { matches: [], out: [], ended: [], near: null, total: all.length };
  all.forEach(function (t) { if (t.e) ended.push(t); else live.push(judge(t, A)); });
  R.ended = ended.map(function (t) { return { t: t, why: t.e, alt: (t.al || [])[0] || null }; });
  R.matches = front(order(live.filter(function (j) { return !j.no.length; })), A);
  R.out = order(live.filter(function (j) { return j.no.length; })).sort(function (a, b) { return a.no.length - b.no.length; });
  var ones = R.out.filter(function (j) { return j.no.length === 1; });
  var bud = ones.filter(function (j) { return j.no[0].k === 'budget' && j.no[0].amt != null; }).sort(function (a, b) { return a.no[0].amt - b.no[0].amt; }), bi = 0;
  ones = ones.map(function (j) { return j.no[0].k === 'budget' && j.no[0].amt != null ? bud[bi++] : j; });
  for (var i = 0; i < ones.length && !R.near; i++) {
    var j = ones[i], B = relax(A, j.no[0], j);
    if (B && !judge(j.t, B).no.length) R.near = { j: j, change: j.no[0].fix, to: B, back: judge(j.t, B) };
  }
  R.matches.forEach(function (j, i) { j.why = why(j, A, i); j.rule = ruleOut(j, A); j.adv = non(j); j.last = adv(j) === 1; });
  return R;
}
function relax(A, n, j) {
  var B = JSON.parse(JSON.stringify(A));
  if (n.k === 'where') B.where = (B.where || []).filter(function (x) { return x !== n.id; });
  else if (n.k === 'must') { B.must = (B.must || []).filter(function (x) { return x !== n.id; }); if (n.id === 'monthly_billing' && B.bill === 'mo') delete B.bill; if (n.id === 'free' && B.budget === 0) delete B.budget; }
  else if (n.k === 'budget') { if (n.amt != null) B.budget = Math.ceil(n.amt); else delete B.budget; }
  else if (n.k === 'people') B.people = n.max;
  else if (n.k === 'skill') B.skill = 'engineer';
  else if (n.k === 'bill') delete B.bill;
  else return null;
  return B;
}
function why(j, A, i) {
  var t = j.t, a = [], s1, s2, c = j.cost, N = A.people;
  var w = j.yes.filter(function (y) { return y.k === 'where'; }).map(function (y) { return WORKS[y.id]; });
  var m = j.yes.filter(function (y) { return y.k === 'must' && y.id !== 'free'; }).map(function (y) { return CAP[y.id]; });
  if (w.length) a.push('works in ' + and(w));
  if (m.length) a.push((w.length ? '' : 'offers ') + and(m));
  if (w.length && m.length) a = ['works in ' + and(w) + ' and offers ' + and(m)];
  if (j.sized) a.push('is reviewed as a fit for ' + (t.sd === 'personal' ? (N > 1 ? 'a household or small group' : 'one person') : BANDS[band(N)]));
  s1 = t.n + ' ' + (a.length ? and(a) : 'covers this job') + '.';
  if (!a.length && t.b) s1 = 'Best for ' + lc(t.b.split(/\. (?=[A-Z])/)[0]).replace(/\.$/, '') + '.';
  if (c.amt === 0 && j.start) s2 = 'It is free to start, with a limit: ' + lc(t.f[1]).split(/[.;] /)[0].replace(/\.$/, '') + '. ' + (N ? 'For ' + ppl(N) + ' the first paid plan costs ' : 'The first paid plan costs ') + lc(costText(c.paid, A)) + planPhrase(c.paid.plan) + '.';
  else if (c.amt === 0) s2 = (N ? 'For ' + ppl(N) + ' it' : 'It') + ' is free' + (c.kind === 'license' && c.host ? ' to self-host' : c.plan && !/free/i.test(c.plan) ? planPhrase(c.plan) : '') + (t.f && t.f[1] ? ', with a limit: ' + lc(t.f[1]) : '') + '.';
  else if (c.amt != null) s2 = (N ? 'For ' + ppl(N) + ' it costs ' : 'It costs ') + lc(costText(c, A)) + planPhrase(c.plan) + (c.bill === 'yr' ? ', billed yearly' : c.bill === 'mo' ? ', billed monthly' : '') + (c.cur !== 'USD' ? ' (' + c.cur + ', not converted)' : '') + '.';
  else if (c.why === 'usage' && c.rate == null && c.ma != null) s2 = 'It is priced by use, with no rate published. The stated minimum is ' + money(c.ma, c.cur) + (c.mp ? ' per ' + c.mp : '') + '.';
  else if (c.why === 'usage') s2 = 'It is priced by use' + (c.rate != null ? ', at ' + money(c.rate, c.cur) + ' per ' + c.per : '') + '.';
  else if (c.why === 'pct') s2 = 'It charges ' + costText(c, A) + ', so the cost depends on your sales.';
  else if (c.why === 'once') s2 = 'It is a one-time purchase of ' + money(c.once, c.cur) + '.';
  else if (c.lower) s2 = (N ? 'For ' + ppl(N) + ' it' : 'It') + ' needs the ' + (c.plan || 'next') + ' plan, which has no published price. ' + c.lower.plan + ' is ' + lc(costText(c.lower, {})) + ' for up to ' + ppl(c.lower.max) + '.';
  else if (c.ma != null) s2 = 'No rate is published. The stated minimum is ' + money(c.ma, c.cur) + (c.mp ? ' per ' + c.mp : '') + '.';
  else if (c.pm) s2 = 'It is sold by quote. The figures we found are in the notes below.';
  else s2 = 'Its price isn’t published, so ask for a quote.';
  return s1 + ' ' + s2;
}
function planPhrase(n) { n = String(n || '').replace(/ plan$/i, ''); return n && n.length <= 22 && n.split(' ').length <= 3 && !/\b(on|for|or|and|to|with|per|at)\b|[,:(]/i.test(n) ? ' on the ' + n + ' plan' : ''; }
function lc(s) { return /^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
function ruleOut(j, A) {
  var t = j.t, a = [], c = j.cost, P = t.p || [], N = A.people || 1, i;
  if (c.amt != null && c.plan) {
    var p = P[planIndex(t, c.plan)];
    if (p && p.mx != null) {
      var bigger = P.some(function (q) { return !q.ad && q !== p && (q.mx == null || q.mx > p.mx) && q.k !== 'usage'; });
      a.push('More than ' + ppl(p.mx) + (bigger ? ': the ' + p.n + ' plan stops there and the price changes' : ': the plans we checked stop there'));
    } else if (p && p.in != null && p.ex == null) a.push('More than ' + ppl(p.in) + ': the ' + p.n + ' plan covers that many');
  }
  var nw = (t.nw || []).filter(function (x) { return (A.where || []).indexOf(x) < 0; }).slice(0, 3).map(function (x) { return WORKS[x]; });
  if (nw.length) a.push('Needing it in ' + and(nw, 'or'));
  var no = Object.keys(t.c || {}).filter(function (k) { return t.c[k][0] === 'no' && CAP[k]; }).slice(0, 2);
  if (no.length) a.push('Needing ' + and(no.map(function (k) { return CAP[k]; }), 'or'));
  if (capOf(t, 'monthly_billing') && capOf(t, 'monthly_billing')[0] === 'no' && A.bill !== 'yr') a.push('Needing to pay month to month');
  if (t.k === 'engineer' && A.skill !== 'engineer') a.push('Having no developer to set it up');
  return a.slice(0, 2);
}
function lead(R, A) {
  var m = R.matches.filter(function (j) { return !non(j); }).slice(0, 3), s = [];
  if (m.length < 2) return '';
  var v = m.map(function (j) { var x = (j.t.pk || 0) >= 2 && /^[\w -]*pick for ([^:;.]{3,44})$/i.exec(j.t.v || ''); return x ? x[1] : null; });
  var conf = m.filter(function (j) { return !j.ask.length; });
  if (conf.length && conf.length < m.length && (A.must || A.where || A.budget != null)) s.push((conf.length === 1 ? 'Only ' + conf[0].t.n + ' has' : and(conf.map(function (j) { return j.t.n; })) + ' have') + ' everything you asked for confirmed.');
  if (v.filter(Boolean).length >= 2 && new Set(v.filter(Boolean)).size === v.filter(Boolean).length) s.push('In our reviews, ' + and(m.map(function (j, i) { return v[i] ? j.t.n + ' is the pick for ' + v[i] : null; })) + '.');
  var c = m.filter(function (j) { return j.cost.amt != null && j.cost.cur === 'USD'; });
  if (c.length >= 2 && c.some(function (j) { return j.cost.amt !== c[0].cost.amt; })) s.push((A.people ? 'For ' + ppl(A.people) + ': ' : 'Starting cost: ') + c.map(function (j) { return j.t.n + ' ' + (j.start ? 'free to start, then ' : '') + lc(costText(j.start ? j.cost.paid : j.cost, A)).replace(' a month', '').replace(' a person', ' a person') ; }).join(', ') + (A.people ? ' a month.' : '.'));
  return s.slice(0, 2).join(' ');
}
function sig(profiles, A) {
  var R = match(profiles, A);
  return { in: R.matches.filter(function (j) { return !j.ask.length; }).map(function (j) { return j.t.n; }), ask: R.matches.filter(function (j) { return j.ask.length; }).map(function (j) { return j.t.n; }), top: R.matches.slice(0, 3).map(function (j) { return j.t.n; }).join('|') };
}
function split(n, k) { if (!n) return 0; var p = k / n; return 2 * p * (1 - p); }
function questions(profiles, A) {
  var all = pool(profiles, A).filter(function (t) { return !t.e; }), base = match(profiles, A), alive = base.matches.map(function (j) { return j.t; }), n = alive.length, Q = [], cur = sig(profiles, A);
  if (n < 2 && !(n === 1 && A.people == null)) { if (n < 1) return Q; }
  function withA(k, v) { var B = JSON.parse(JSON.stringify(A)); B[k] = v; return B; }
  function eff(B) { var s = sig(alive, B), kept = s.in.length + s.ask.length; return { kept: kept, conf: s.in.length, top: s.top, s: s }; }
  // people
  if (A.people == null) {
    var sizes = [1, 3, 8, 15, 40, 120, 400], tops = {}, drops = 0, costs = 0, one = sizes.map(function (z) { return eff(withA('people', z)); });
    one.forEach(function (e) { tops[e.top] = 1; drops += n - e.kept; });
    alive.forEach(function (t) { var a = price(t, withA('people', 1)), b = price(t, withA('people', 15)); if (a.amt !== b.amt || a.plan !== b.plan || a.why !== b.why) costs++; });
    var sc = Math.max(costs / Math.max(n, 1), Object.keys(tops).length > 1 ? 0.5 : 0, drops ? 0.4 : 0);
    var side = (alive[0] || all[0] || {}).sd;
    if (sc > 0) Q.push({ id: 'people', score: 0.5 + sc / 2, type: 'number', picks: side === 'personal' ? [1, 2, 4, 6] : [1, 3, 8, 15, 40, 120] });
  }
  // where
  var seenW = {}, wopts = [];
  alive.forEach(function (t) { (t.wk || []).forEach(function (w) { seenW[w] = (seenW[w] || 0) + 1; }); });
  Object.keys(seenW).forEach(function (w) {
    if ((A.where || []).indexOf(w) >= 0) return;
    var no = alive.filter(function (t) { return (t.nw || []).indexOf(w) >= 0; }).length;
    var s = split(n, seenW[w]);
    if (seenW[w] < n) wopts.push({ v: w, yes: seenW[w], no: no, score: s });
  });
  wopts.sort(function (a, b) { return b.score - a.score || b.yes - a.yes; });
  if (wopts.length) Q.push({ id: 'where', score: wopts[0].score + (wopts.length > 2 ? 0.1 : 0), type: 'multi', options: wopts.slice(0, 14) });
  // must
  var mopts = [];
  Object.keys(CAPQ).forEach(function (id) {
    if ((A.must || []).indexOf(id) >= 0) return;
    if (id === 'free' && A.budget != null) return;
    var yes = 0, no = 0;
    alive.forEach(function (t) { var c = capOf(t, id); if (c && c[0] !== 'no') yes++; else if (c) no++; });
    if (!yes || yes === n) return;
    if (yes + no < 2 && n > 3 && yes < 2) return;
    mopts.push({ v: id, yes: yes, no: no, score: split(n, yes) });
  });
  mopts.sort(function (a, b) { return b.score - a.score || b.yes - a.yes; });
  if (mopts.length) Q.push({ id: 'must', score: mopts[0].score, type: 'multi', options: mopts.slice(0, 12) });
  // budget
  if (A.budget == null) {
    var amts = base.matches.map(function (j) { return j.cost.amt != null && j.cost.cur === 'USD' ? j.cost.amt : null; }), known = amts.filter(function (x) { return x != null; });
    var bo = [], last = -1;
    if (known.some(function (x) { return x === 0; }) && known.some(function (x) { return x > 0; }) || (known.some(function (x) { return x === 0; }) && amts.some(function (x) { return x == null; }))) { bo.push(0); last = known.filter(function (x) { return x === 0; }).length; }
    NICE.forEach(function (b) { var k = known.filter(function (x) { return x <= b; }).length; if (k !== last && k > 0 && k < known.length + (amts.length > known.length ? 1 : 0) && bo.length < 5) { bo.push(b); last = k; } });
    if (bo.length) {
      var bs = 0; bo.forEach(function (b) { bs = Math.max(bs, split(n, known.filter(function (x) { return x <= b; }).length)); });
      Q.push({ id: 'budget', score: Math.max(bs, 0.12) + (A.people != null ? 0.05 : 0), type: 'money', picks: bo });
    }
  }
  // skill
  if (!A.skill) {
    var eng = alive.filter(function (t) { return t.k === 'engineer'; }).length, some = alive.filter(function (t) { return t.k === 'some'; }).length;
    if ((eng && eng < n) || (some && eng + some < n && eng)) Q.push({ id: 'skill', score: split(n, eng) + 0.02, type: 'one', options: [{ v: 'none' }, { v: 'some' }, { v: 'engineer' }] });
    else if (eng && eng === n && n > 0) { /* all need an engineer: asking changes nothing */ }
  }
  // billing
  if (!A.bill && (A.must || []).indexOf('monthly_billing') < 0) {
    var diff = 0; alive.forEach(function (t) { var a = price(t, withA('bill', 'mo')), b = price(t, withA('bill', 'yr')); if (a.amt !== b.amt || a.why !== b.why) diff++; });
    if (diff) { var e1 = eff(withA('bill', 'mo')); Q.push({ id: 'bill', score: Math.min(0.3, diff / n * 0.3) + (e1.top !== cur.top ? 0.1 : 0), type: 'one', options: [{ v: 'mo' }, { v: 'yr' }] }); }
  }
  // volume
  var units = {};
  alive.forEach(function (t) { (t.p || []).forEach(function (p) { if (p.k === 'usage' && p.r != null && p.per && !(A.vol && A.vol[p.per] != null)) { units[p.per] = units[p.per] || { n: 0, main: 0 }; units[p.per].n++; if (!p.ad) units[p.per].main++; } }); });
  var ul = Object.keys(units).map(function (u) { return { v: u, n: units[u].n, main: units[u].main }; }).sort(function (a, b) { return b.main - a.main || b.n - a.n; });
  if (ul.length) Q.push({ id: 'vol', score: Math.min(0.35, 0.1 + ul[0].main / Math.max(n, 1) * 0.4), type: 'volume', options: ul.slice(0, 3) });
  Q.sort(function (a, b) { return b.score - a.score; });
  return Q;
}
// ---- one matcher for every other kind of record: investors, raises, funding, ad vendors, events ----
var MKT = { ai: 'AI', fintech: 'fintech', web3: 'Web3', 'media-commerce-consumer': 'media, commerce and consumer', media: 'media and marketing', commerce: 'commerce', funding: 'funding and startups', security: 'cybersecurity', business: 'business and SaaS', health: 'health', climate: 'climate and energy', edu: 'education' };
var STG = { 'pre-seed': 'pre-seed', seed: 'seed', 'series-a': 'Series A', 'series-b': 'Series B', growth: 'growth (Series C and later)' };
var REG = { us: 'the United States', uk: 'the United Kingdom', europe: 'Europe', asia: 'Asia-Pacific', mideast: 'the Middle East', other: 'somewhere else', remote: 'anywhere (remote)' };
var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function day(d) { if (!d) return ''; var a = String(d).split('-'); return a.length < 2 ? a[0] : MON[+a[1] - 1] + (a[2] ? ' ' + (+a[2]) : '') + ', ' + a[0]; }
function addDays(iso, n) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function big(v) { return v >= 1e9 ? '$' + +(v / 1e9).toFixed(1) + 'B' : v >= 1e6 ? '$' + +(v / 1e6).toFixed(1) + 'M' : v >= 1e3 ? '$' + Math.round(v / 1e3) + 'K' : '$' + v; }
function amount(v) { var m = /^\$?\s*([\d.,]+)\s*(k|m|b)?$/i.exec(String(v).trim()); if (!m) return null; var n = parseFloat(m[1].replace(/,/g, '')); if (!(n >= 0)) return null; return n * ({ k: 1e3, m: 1e6, b: 1e9 }[(m[2] || '').toLowerCase()] || 1); }
function place(r) { return r.rg === 'us' || r.rg === 'uk' ? REG[r.rg] : r.hq; }
function invRounds(r, A, ctx) {
  var since = addDays(ctx.now, -365), all = (r.rd || []).filter(function (x) { return x.d >= since && (!A.market || x.m.indexOf(A.market) >= 0); });
  if (A.market === 'fintech' && A.crypto === 'no') all = all.filter(function (x) { return x.m.indexOf('web3') < 0; });
  var exact = A.stage ? all.filter(function (x) { return x.s && x.s.indexOf(A.stage) >= 0; }) : all;
  return { all: all, exact: exact };
}
function rw(x, A) { return A.market === 'fintech' && A.crypto !== 'yes' && x.m.indexOf('web3') >= 0 ? 0.5 : 1; }
function away(r, A) { return !!(A.market && r.hm && r.hm.indexOf(A.market) < 0); }
function cryptoFirst(r) { return !!(r.hm && r.hm.indexOf('web3') >= 0 && r.hm.indexOf('fintech') < 0); }
function invEvidence(j, A) { var r = j.t; return j.rounds.exact.length > 0 || (!away(r, A) && (!A.stage || (r.st && r.st.indexOf(A.stage) >= 0))); }
var MODES = {
  investors: {
    need: 'market', chunk: function (A) { return A.market ? 'inv-' + A.market : null; },
    keys: [
      { k: 'market', opts: ['ai', 'fintech', 'web3', 'media-commerce-consumer'], lab: MKT, test: function (r, v) { return r.mk.indexOf(v) >= 0 ? { s: 'yes', t: 'Lists ' + MKT[v] + ' as a market it invests in', w: 1 } : { s: 'no', t: 'Doesn’t list ' + MKT[v] }; } },
      { k: 'stage', opts: ['pre-seed', 'seed', 'series-a', 'series-b', 'growth'], lab: STG, test: function (r, v, A, ctx) {
        var did = invRounds(r, A, ctx).exact[0] || (r.ri || []).filter(function (x) { return x.s && x.s.indexOf(v) >= 0; })[0];
        if (did) return { s: 'yes', t: (did.l ? 'Led a ' : 'Joined a ') + STG[v] + ' round we tracked: ' + did.c + (did.d ? ', ' + day(did.d) : ''), w: 0 };
        if (r.st && r.st.indexOf(v) >= 0) return { s: 'yes', t: 'Says it invests at ' + STG[v], w: 1 };
        if (r.st) return { s: 'no', t: 'Lists ' + and(r.st.map(function (s) { return STG[s]; })) + ', not ' + STG[v], fix: 'look at another stage' };
        return { s: 'ask', t: 'Which stages it invests at. It doesn’t say' };
      } },
      { k: 'hq', opts: ['us', 'uk', 'europe', 'asia', 'other'], lab: REG, test: function (r, v, A, ctx) {
        if (r.rg === v) return { s: 'yes', t: 'Based in ' + place(r), w: 1 };
        var b = invRounds(r, A, ctx).all.filter(function (x) { return x.r === v; })[0];
        if (b) return { s: 'yes', t: 'Backed a company based in ' + REG[v] + ': ' + b.c, w: 1 };
        return r.rg ? { s: 'note', t: 'Based in ' + place(r) } : null;
      } },
      { k: 'crypto', opts: ['yes', 'no'], lab: { yes: 'Yes, it involves crypto', no: 'No crypto' }, only: function (A) { return A.market === 'fintech'; }, test: function (r, v, A) {
        if (A.market !== 'fintech') return null;
        if (v === 'yes') return r.mk.indexOf('web3') >= 0 ? { s: 'yes', t: 'Also invests in Web3', w: 2 } : { s: 'ask', soft: 1, t: 'Whether it backs companies that touch crypto. It doesn’t list Web3' };
        return cryptoFirst(r) ? { s: 'no', t: 'A crypto specialist by its own description', fix: 'include crypto' } : null;
      } },
      { k: 'raise', type: 'money', picks: [5e5, 2e6, 5e6, 15e6, 5e7], test: function (r, v) {
        if (r.lo && r.lo > v) return { s: 'no', t: 'Its stated checks start at ' + big(r.lo) + ', more than the round', fix: 'raise a larger round' };
        if (r.hi && r.hi < v * 0.03) return { s: 'no', t: 'Its stated checks stop at ' + big(r.hi) + ', small for this round', fix: 'raise a smaller round' };
        if (r.lo || r.hi) return { s: 'yes', t: 'Stated check size fits a ' + big(v) + ' round', w: 1 };
        return { s: 'ask', soft: 1, t: 'Its check size. ' + (r.cs ? 'It says: ' + r.cs : 'Not published') };
      } },
      { k: 'lead', opts: ['yes', 'no'], lab: { yes: 'Yes, we need a lead', no: 'No, we have one' }, test: function (r, v, A, ctx) {
        if (v !== 'yes') return null;
        var l = invRounds(r, A, ctx).all.filter(function (x) { return x.l; })[0];
        if (l) return { s: 'yes', t: 'Led a round we tracked: ' + l.c + ', ' + day(l.d), w: 2 };
        if (r.sl) return { s: 'yes', t: 'Says it leads rounds', w: 1 };
        return { s: 'ask', soft: 1, t: 'Whether it leads rounds. We found no round it led' };
      } },
      { k: 'rival', type: 'text', test: function (r, v) {
        var q = String(v).toLowerCase().trim(), names = (r.pf || []).concat((r.rd || []).map(function (x) { return x.c; }), (r.ri || []).map(function (x) { return x.c; }));
        var hit = q.length > 1 && names.filter(function (n) { return n.toLowerCase() === q || (q.length > 3 && n.toLowerCase().indexOf(q) === 0); })[0];
        return hit ? { s: 'flag', t: 'Possible conflict: it already backs ' + hit, w: -4 } : null;
      } }
    ],
    fit: function (r, A, ctx, j) {
      var R = invRounds(r, A, ctx), f = 0, o = 0;
      if (A.stage) { R.exact.forEach(function (x) { f += (x.l ? 3 : 2) * rw(x, A); }); f = Math.min(f, 6); R.all.forEach(function (x) { if (R.exact.indexOf(x) < 0) o += (x.l ? 1 : 0.5) * rw(x, A); }); f += Math.min(o, 2); }
      else { R.all.forEach(function (x) { f += (x.l ? 2 : 1) * rw(x, A); }); f = Math.min(f, 6); }
      if (r.hm && A.market) { if (r.hm.indexOf(A.market) >= 0) { f += 2; j.home = 1; } else { f -= 3; j.away = 1; j.notes.push('By its own description it focuses on ' + and(r.hm.map(function (m) { return MKT[m]; })) + ', not ' + MKT[A.market]); } }
      if (A.market === 'fintech' && A.crypto !== 'yes' && cryptoFirst(r)) f -= 1;
      j.rounds = R; j.last = R.exact[0] || R.all[0] || null;
      j.canLead = R.all.some(function (x) { return x.l; }) || !!r.sl;
      j.group = j.canLead ? 'lead' : 'join';
      j.ev = invEvidence(j, A);
      if (!j.ev) f -= 1;
      return f;
    },
    tb: function (a, b) { return (b.rounds.all.length - a.rounds.all.length) || ((b.t.cs ? 1 : 0) - (a.t.cs ? 1 : 0)) || (a.t.n < b.t.n ? -1 : 1); },
    why: function (j, A) {
      var r = j.t, R = j.rounds, s;
      if (R.exact.length && A.stage) s = r.n + ' took part in ' + (R.exact.length === 1 ? 'a ' : R.exact.length + ' ') + STG[A.stage] + ' ' + MKT[A.market] + ' round' + (R.exact.length > 1 ? 's' : '') + ' we tracked in the last 12 months' + (R.exact.some(function (x) { return x.l; }) ? ' and led at least one' : '') + '.';
      else if (R.all.length) s = r.n + ' took part in ' + (R.all.length === 1 ? 'a ' : R.all.length + ' ') + MKT[A.market] + ' round' + (R.all.length > 1 ? 's' : '') + ' we tracked in the last 12 months' + (A.stage ? ', none at ' + STG[A.stage] : '') + '.';
      else s = r.n + (away(r, A) ? ' lists ' : ' says it invests in ') + MKT[A.market] + (A.stage && r.st && r.st.indexOf(A.stage) >= 0 ? ' at ' + STG[A.stage] : '') + '. We found no round to confirm it in the last 12 months.';
      return s;
    }
  },
  raises: {
    need: 'market', chunk: function (A) { return A.market ? 'rd-' + A.market : null; },
    keys: [
      { k: 'market', opts: ['ai', 'fintech', 'web3', 'media-commerce-consumer'], lab: MKT, test: function (r, v) { return r.mk.indexOf(v) >= 0 ? { s: 'yes', t: 'In ' + MKT[v], w: 0 } : { s: 'no', t: 'Not in ' + MKT[v] }; } },
      { k: 'stage', opts: ['pre-seed', 'seed', 'series-a', 'series-b', 'growth'], lab: STG, test: function (r, v) { return !r.st ? { s: 'ask', t: 'The stage. The announcement doesn’t give one' } : r.st.indexOf(v) >= 0 ? { s: 'yes', t: 'A ' + r.sl + ' round', w: 1 } : { s: 'no', t: 'A ' + r.sl + ' round', fix: 'look at another stage' }; } },
      { k: 'hq', opts: ['us', 'uk', 'europe', 'asia', 'mideast', 'other'], lab: REG, test: function (r, v) { return !r.rg ? { s: 'ask', t: 'Where the company is based. We couldn’t confirm it' } : r.rg === v ? { s: 'yes', t: 'Based in ' + place(r), w: 1 } : { s: 'no', t: 'Based in ' + place(r), fix: 'look in another place' }; } }
    ],
    fit: function () { return 0; },
    tb: function (a, b) { return a.t.dt < b.t.dt ? 1 : a.t.dt > b.t.dt ? -1 : 0; },
    why: function (j) { var r = j.t; return r.n + ' announced ' + (r.a ? 'a ' + big(r.a) + ' ' : 'a ') + (r.sl ? r.sl + ' ' : '') + 'round on ' + day(r.dt) + (r.ld ? ', led by ' + and(r.ld) : '') + '.'; }
  },
  funding: {
    chunk: function () { return 'fund'; },
    live: function (r, ctx) { return !r.dt || r.dt >= ctx.now; },
    keys: [
      { k: 'org', opts: ['company', 'nonprofit', 'research', 'news', 'person'], lab: { company: 'A company or startup', nonprofit: 'A nonprofit', research: 'A researcher or university team', news: 'A newsroom or publisher', person: 'One person: a creator, freelancer or fellow' },
        test: function (r, v) { return !r.wh ? { s: 'ask', t: 'Who can apply. The listing doesn’t say' } : r.wh.indexOf(v) >= 0 ? { s: 'yes', t: 'Open to ' + { company: 'companies', nonprofit: 'nonprofits', research: 'researchers', news: 'news organizations', person: 'individuals' }[v] + (r.wt && r.wt.length > 14 ? ': ' + lc(r.wt) : ''), w: 1 } : { s: 'no', t: 'For ' + (r.wt ? lc(r.wt) : 'other kinds of applicant'), fix: 'apply as another kind of organization' }; } },
      { k: 'kind', opts: ['grant', 'program'], lab: { grant: 'Money with no equity taken', program: 'A program: accelerator, fellowship or studio' }, test: function (r, v) { var k = r.kd === 'pitch' ? 'grant' : r.kd; return k === v ? { s: 'yes', t: r.kl, w: 0 } : { s: 'no', t: 'It is ' + (r.kd === 'program' ? 'a program' : 'a grant or prize'), fix: 'include ' + (v === 'grant' ? 'programs' : 'grants') }; } },
      { k: 'market', opts: ['ai', 'web3', 'fintech', 'media', 'health', 'security', 'edu', 'climate', 'commerce'], lab: MKT, test: function (r, v) { return r.mk.indexOf(v) >= 0 ? { s: 'yes', t: 'Covers ' + MKT[v], w: 2 } : r.any ? { s: 'yes', t: 'Open to any field', w: 0 } : !r.mk.length ? { s: 'ask', t: 'Which fields it covers' } : { s: 'no', t: 'Covers ' + and(r.mk.map(function (m) { return MKT[m]; })), fix: 'look at another field' }; } },
      { k: 'stage', opts: ['pre-seed', 'seed', 'series-a'], lab: { 'pre-seed': 'Idea or pre-seed', seed: 'Seed', 'series-a': 'Series A or later' }, test: function (r, v) { if (r.kd !== 'program') return null; if (!r.st) return { s: 'ask', soft: 1, t: 'Which stage it takes' }; var ok = r.st.indexOf(v) >= 0 || (v === 'series-a' && (r.st.indexOf('series-b') >= 0 || r.st.indexOf('growth') >= 0)); return ok ? { s: 'yes', t: 'Takes ' + STG[v] + ' companies', w: 1 } : { s: 'no', t: 'Takes ' + and(r.st.map(function (s) { return STG[s]; })) + ' companies', fix: 'look at another stage' }; } },
      { k: 'region', opts: ['us', 'uk', 'europe', 'asia'], lab: REG, test: function (r, v) { return !r.pl ? { s: 'ask', t: 'Where applicants must be based' } : r.pl.indexOf(v) >= 0 ? { s: 'yes', t: 'Open to applicants in ' + REG[v] + (r.pt ? ' (' + r.pt + ')' : ''), w: 1 } : r.pl.indexOf('remote') >= 0 ? { s: 'yes', t: 'Remote or open to any place', w: 0 } : { s: 'no', t: 'For applicants in ' + and(r.pl.map(function (p) { return REG[p]; })), fix: 'look in another place' }; } },
      { k: 'by', opts: ['30', '90', '180'], lab: { 30: 'In the next 30 days', 90: 'In the next 3 months', 180: 'In the next 6 months' }, test: function (r, v, A, ctx) { if (!r.dt) return { s: 'ask', soft: 1, t: 'The deadline. None is listed, so check the official page' }; return r.dt <= addDays(ctx.now, +v) ? { s: 'yes', t: 'Closes ' + day(r.dt), w: 1 } : { s: 'no', t: 'Closes ' + day(r.dt) + ', after your window', fix: 'allow a later deadline' }; } }
    ],
    fit: function (r) { return r.cf ? 0.5 : 0; },
    tb: function (a, b) { var x = a.t.dt || '9999', y = b.t.dt || '9999'; return x < y ? -1 : x > y ? 1 : (a.t.n < b.t.n ? -1 : 1); },
    why: function (j) { var r = j.t; return r.n + ' is ' + (/^[aeiou]/i.test(r.kl) ? 'an ' : 'a ') + lc(r.kl) + ' from ' + r.o + '. ' + (r.dt ? 'It closes ' + day(r.dt) + '.' : 'No deadline is listed.'); }
  },
  ads: {
    chunk: function () { return 'ads'; },
    keys: [
      { k: 'format', opts: ['search_social', 'video_tv', 'audio', 'newsletter', 'outdoor', 'display', 'creators', 'retail', 'owned', 'tools'], lab: { search_social: 'Search and social ads', video_tv: 'TV and streaming', audio: 'Podcasts and audio', newsletter: 'Newsletters and publishers', outdoor: 'Billboards and screens', display: 'Display ads across many sites', creators: 'Creators and affiliates', retail: 'Retail sites', owned: 'Email and text messages', tools: 'Tools to make or measure ads' },
        test: function (r, v) { return r.fm.indexOf(v) >= 0 ? { s: 'yes', t: r.cn, w: 1 } : { s: 'no', t: 'It is in ' + lc(r.cn), fix: 'look at another format' }; } },
      { k: 'sells', opts: ['crypto', 'fintech', 'health', 'other'], lab: { crypto: 'Crypto', fintech: 'Financial products', health: 'Health', other: 'Something else' }, test: function (r, v) {
        if (v === 'other') return null; var n = { crypto: 'crypto', fintech: 'financial', health: 'health' }[v], x = r.rc && r.rc[v];
        if (x) return /not allowed|prohibit|blocked|banned|doesn’t accept|does not accept/i.test(x) ? { s: 'no', t: 'Its rule for ' + n + ' ads: ' + x, fix: 'advertise something else' } : { s: 'yes', t: 'Publishes a rule for ' + n + ' ads: ' + x, w: 2 };
        if (r.au && r.au.indexOf('crypto') >= 0 && v === 'crypto') return { s: 'yes', t: 'Built for crypto audiences', w: 2 };
        return { s: 'ask', t: 'Whether it accepts ' + n + ' ads. ' + (r.rx ? 'It says: ' + r.rx : 'Its rules aren’t published') };
      } },
      { k: 'audience', opts: ['b2b', 'consumer', 'crypto', 'local'], lab: { b2b: 'Business buyers', consumer: 'Shoppers and consumers', crypto: 'Crypto users', local: 'People nearby' }, test: function (r, v) { return r.au && r.au.indexOf(v) >= 0 ? { s: 'yes', t: 'Its review mentions ' + { b2b: 'business buyers', consumer: 'consumer brands', crypto: 'crypto audiences', local: 'local reach' }[v], w: 2 } : null; } },
      { k: 'budget', type: 'money', picks: [500, 2000, 10000, 50000], test: function (r, v) { return r.mn == null ? { s: 'ask', soft: 1, t: 'Its minimum spend. Not published' } : r.mn <= v ? { s: 'yes', t: r.mn ? 'Minimum spend ' + money(r.mn) : 'No minimum spend', w: 2 } : { s: 'no', t: 'Minimum spend ' + money(r.mn) + ', over your budget', fix: 'raise the budget to ' + money(r.mn), amt: r.mn }; } },
      { k: 'route', opts: ['self', 'help'], lab: { self: 'Buy it ourselves', help: 'With a sales team or managed service' }, test: function (r, v) { return !r.rt ? { s: 'ask', t: 'How you buy it' } : r.rt.indexOf(v) >= 0 ? { s: 'yes', t: v === 'self' ? 'You can buy it yourself' : 'Sold with a sales or managed team', w: 1 } : { s: 'no', t: v === 'self' ? 'Sold through a sales team only' : 'Self-serve only', fix: v === 'self' ? 'accept a sales process' : 'buy it yourself' }; } }
    ],
    fit: function (r) { return (r.pk ? 1 : 0) + (r.rv ? 0.5 : 0) + (r.mn != null ? 0.5 : 0); },
    tb: function (a, b) { return a.t.n < b.t.n ? -1 : 1; },
    why: function (j) { var r = j.t; return r.d + (r.b ? ' Best for ' + lc(r.b).replace(/\.$/, '') + '.' : ''); }
  },
  events: {
    need: 'market', chunk: function (A) { return A.market ? 'ev-' + A.market : null; },
    live: function (r, ctx) { return (r.e || r.s) >= ctx.now; },
    keys: [
      { k: 'market', opts: ['ai', 'web3', 'fintech', 'media', 'commerce', 'funding', 'security', 'business'], lab: MKT, test: function (r, v) { return r.mk.indexOf(v) >= 0 ? { s: 'yes', t: 'Listed under ' + MKT[v], w: 0 } : { s: 'no', t: 'Not listed under ' + MKT[v] }; } },
      { k: 'region', opts: ['us', 'uk', 'europe', 'asia', 'mideast', 'other'], lab: REG, test: function (r, v) { return !r.rg ? { s: 'ask', t: 'Where it is held' } : r.rg === v ? { s: 'yes', t: 'In ' + [r.c, r.k].filter(Boolean).join(', '), w: 1 } : { s: 'no', t: 'In ' + [r.c, r.k].filter(Boolean).join(', '), fix: 'look in another place' }; } },
      { k: 'when', opts: ['30', '90', '180'], lab: { 30: 'In the next 30 days', 90: 'In the next 3 months', 180: 'In the next 6 months' }, test: function (r, v, A, ctx) { return r.s <= addDays(ctx.now, +v) ? { s: 'yes', t: 'Starts ' + day(r.s), w: 1 } : { s: 'no', t: 'Starts ' + day(r.s) + ', after your window', fix: 'allow a later date' }; } },
      { k: 'budget', type: 'money', picks: [0, 300, 1000, 3000], test: function (r, v) { if (r.pl == null) return { s: 'ask', soft: 1, t: 'The ticket price. Not published' }; if (r.cu !== 'USD') return { s: 'ask', soft: 1, t: 'Tickets from ' + r.pl.toLocaleString('en-US') + ' ' + r.cu + ', not converted' }; return r.pl <= v ? { s: 'yes', t: r.pl ? 'Tickets from ' + money(r.pl) : 'Free to attend', w: 1 } : { s: 'no', t: 'Tickets from ' + money(r.pl) + ', over your budget', fix: 'raise the ticket budget to ' + money(r.pl), amt: r.pl }; } }
    ],
    fit: function (r) { return r.un ? -0.5 : 0; },
    tb: function (a, b) { return a.t.s < b.t.s ? -1 : a.t.s > b.t.s ? 1 : 0; },
    why: function (j) { var r = j.t; return r.n + ' runs ' + day(r.s) + (r.e ? ' to ' + day(r.e) : '') + ' in ' + ([r.c, r.k].filter(Boolean).join(', ') || 'a place not yet announced') + '.' + (r.un ? ' The date isn’t confirmed on the organizer’s own page yet.' : ''); }
  }
};
function gjudge(M, r, A, ctx) {
  var j = { t: r, yes: [], ask: [], no: [], soft: [], notes: [], fit: 0, hard: 0 };
  M.keys.forEach(function (K) {
    var v = A[K.k]; if (v == null || v === '') return;
    var x = K.test(r, v, A, ctx); if (!x) return;
    x.k = K.k;
    if (x.s === 'yes') { j.yes.push(x); j.fit += x.w || 0; }
    else if (x.s === 'no') j.no.push(x);
    else if (x.s === 'ask') { j.ask.push(x); if (!x.soft) j.hard++; else j.fit -= 0.5; }
    else if (x.s === 'flag') { j.flag = x.t; j.fit += x.w; }
    else if (x.s === 'note') j.notes.push(x.t);
  });
  j.fit += M.fit(r, A, ctx, j) || 0;
  return j;
}
function gmatch(mode, recs, A, ctx) {
  var M = MODES[mode], live = recs.filter(function (r) { return !M.live || M.live(r, ctx); }), all = live.map(function (r) { return gjudge(M, r, A, ctx); });
  var srt = function (a, b) { return a.hard - b.hard || b.fit - a.fit || M.tb(a, b); };
  var R = { matches: all.filter(function (j) { return !j.no.length; }).sort(srt), out: all.filter(function (j) { return j.no.length; }).sort(function (a, b) { return a.no.length - b.no.length || srt(a, b); }), near: null, total: live.length, ended: [] };
  var one = R.out.filter(function (j) { return j.no.length === 1 && j.no[0].fix; })[0];
  if (one) { var B = JSON.parse(JSON.stringify(A)); if (one.no[0].amt != null) B[one.no[0].k] = one.no[0].amt; else delete B[one.no[0].k]; var back = gjudge(M, one.t, B, ctx); if (!back.no.length) R.near = { j: one, change: one.no[0].fix, to: B, back: back }; }
  R.matches.forEach(function (j) { j.why = M.why(j, A, ctx); });
  return R;
}
function gquestions(mode, recs, A, ctx) {
  var M = MODES[mode], Q = [];
  if (M.need && A[M.need] == null) { var K0 = M.keys.filter(function (K) { return K.k === M.need; })[0]; return [{ id: K0.k, score: 1, type: 'one', options: K0.opts.map(function (v) { return { v: v, label: K0.lab[v] }; }) }]; }
  var alive = gmatch(mode, recs, A, ctx).matches.map(function (j) { return j.t; }), n = alive.length;
  if (!n) return Q;
  M.keys.forEach(function (K) {
    if (A[K.k] != null && A[K.k] !== '') return;
    if (K.only && !K.only(A)) return;
    var B = JSON.parse(JSON.stringify(A));
    if (K.type === 'text') { Q.push({ id: K.k, score: 0.05, type: 'text' }); return; }
    var vals = K.type === 'money' ? K.picks : K.opts, opts = [], best = 0;
    vals.forEach(function (v) {
      B[K.k] = v; var yes = 0, no = 0, ask = 0;
      alive.forEach(function (r) { var x = K.test(r, v, B, ctx); if (!x || x.s === 'note') return; if (x.s === 'yes') yes++; else if (x.s === 'no') no++; else ask++; });
      var s = Math.max(split(n, no), split(n, yes) * 0.8);
      if (yes + no + ask === 0 || (no === 0 && yes === 0) || (yes === n) ) return;
      opts.push({ v: v, label: K.lab ? K.lab[v] : null, yes: yes, no: no, score: s }); best = Math.max(best, s);
    });
    if (K.type === 'money') { if (opts.length) Q.push({ id: K.k, score: best, type: 'money', picks: opts.map(function (o) { return o.v; }) }); }
    else if (opts.length > 1 || (opts.length === 1 && K.opts.length <= 2)) Q.push({ id: K.k, score: best, type: 'one', options: K.opts.filter(function (v) { return opts.some(function (o) { return o.v === v; }) || K.opts.length <= 5; }).map(function (v) { return { v: v, label: K.lab[v] }; }) });
  });
  Q.sort(function (a, b) { return b.score - a.score; });
  return Q;
}
var ONE = { find: /^(tools|investors|raises|funding|ads|events|datasets)$/, market: /^[a-z0-9-]{1,40}$/, stage: /^(pre-seed|seed|series-a|series-b|growth)$/, hq: /^(us|uk|europe|asia|mideast|other)$/, region: /^(us|uk|europe|asia|mideast|other|world|eu)$/, lead: /^(yes|no)$/, crypto: /^(yes|no)$/, org: /^(company|nonprofit|research|news|person)$/, kind: /^(grant|program)$/, by: /^(30|90|180)$/, when: /^(30|90|180)$/, format: /^[a-z_]{1,20}$/, sells: /^(crypto|fintech|health|other)$/, audience: /^(b2b|consumer|crypto|local)$/, route: /^(self|help)$/, job: /^[a-z0-9-]{1,60}$/, data: /^[a-z]{1,20}$/, use: /^(read|sheet|agent)$/, bill: /^(mo|yr)$/, skill: /^(none|some|engineer)$/ };
function parse(hash, alias) {
  var A = {}, h = String(hash || '').replace(/^#/, '');
  if (h.indexOf('=') < 0) return null;
  h.split('&').forEach(function (kv) {
    var i = kv.indexOf('='); if (i < 0) return;
    var k = kv.slice(0, i), v; try { v = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); } catch (e) { return; }
    if (ONE[k]) { if (ONE[k].test(v)) A[k] = (alias && k === 'job' && alias[v]) || v; }
    else if (k === 'people') { var n = parseInt(v, 10); if (n > 0 && n < 1e6) A.people = n; }
    else if (k === 'budget' || k === 'raise') { var b = amount(v); if (b != null && b < 1e12) A[k] = b; }
    else if (k === 'rival') { A.rival = v.replace(/[<>"&]/g, '').slice(0, 40); }
    else if (k === 'where') { A.where = v.split(',').filter(function (x) { return WORKS[x]; }); }
    else if (k === 'must') { A.must = v.split(',').filter(function (x) { return CAP[x]; }); }
    else if (k === 'vol') { A.vol = {}; v.split(',').forEach(function (x) { var j = x.lastIndexOf(':'), q = parseFloat(x.slice(j + 1)); if (j > 0 && q >= 0 && q < 1e12) A.vol[x.slice(0, j).slice(0, 40)] = q; }); }
  });
  if (!A.find) A.find = A.data ? 'datasets' : 'tools';
  return A;
}
function short(v) { return v >= 1e6 && v % 1e5 === 0 ? v / 1e6 + 'm' : v >= 1e3 && v % 100 === 0 && v >= 1e4 ? v / 1e3 + 'k' : String(v); }
function link(A) {
  var a = [];
  ['find', 'data', 'use', 'job', 'market', 'stage', 'hq', 'region', 'org', 'kind', 'by', 'when', 'format', 'sells', 'audience', 'route', 'lead', 'crypto', 'people', 'bill', 'skill'].forEach(function (k) { if (A[k] != null && A[k] !== '' && !(k === 'find' && A[k] === 'tools')) a.push(k + '=' + encodeURIComponent(A[k])); });
  ['budget', 'raise'].forEach(function (k) { if (A[k] != null) a.push(k + '=' + short(A[k])); });
  if (A.rival) a.push('rival=' + encodeURIComponent(A.rival));
  if (A.where && A.where.length) a.push('where=' + A.where.join(','));
  if (A.must && A.must.length) a.push('must=' + A.must.join(','));
  if (A.vol && Object.keys(A.vol).length) a.push('vol=' + Object.keys(A.vol).map(function (u) { return encodeURIComponent(u) + ':' + A.vol[u]; }).join(','));
  return a.length ? '#' + a.join('&') : '';
}
return { lead: lead, match: match, judge: judge, price: price, questions: questions, costText: costText, costNote: costNote, parse: parse, link: link, capOf: capOf, band: band, money: money, and: and, ppl: ppl, CAP: CAP, CAPQ: CAPQ, WORKS: WORKS, BANDS: BANDS, MODES: MODES, gmatch: gmatch, gquestions: gquestions, MKT: MKT, STG: STG, REG: REG, day: day, big: big, place: place, amount: amount, addDays: addDays };
});
