/* lowob MATCH v2 engine. No dependencies. Works in the browser (window.LM2) and in Node (require).
 *
 *   match(profile, tools, opts) -> { results, out, near, ties, route, profile }
 *   parse(text, jobs)           -> profile built from one plain sentence (no LLM call)
 *   costFor(tool, profile)      -> what the tool costs this team a month, and how sure we are
 *   matchDatasets(profile, datasets)
 *
 * Ranking rules (approved, enforced here):
 *   1. A tool lowob reviewed and didn't pick never leads when another fits as well, except for companies over 200 people.
 *   2. Retiring and advised-against tools go last.
 *   3. Nobody can pay for a better spot. `sponsored`, `cta`, `disclosure` and commissions are never read by the scorer.
 *   4. A fact a vendor confirms can change fit in either direction (opts.vendorFacts).
 * Plus: a lowob client's tool ranks on the same scoring as every other tool (no boost, no penalty) and always carries its disclosure. (Chris, Dec 20 2026: not held back from the top spot.)
 */
(function (g, f) { if (typeof module !== 'undefined' && module.exports) module.exports = f(); else g.LM2 = f(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- words ----------
  var CAP = {
    free: 'a free plan', self_serve: 'buying without a sales call', monthly_billing: 'monthly billing', sso: 'single sign-on (SSO)', scim: 'user provisioning (SCIM)',
    audit_log: 'an audit log', roles: 'roles and permissions', soc2: 'a SOC 2 report', iso27001: 'ISO 27001', hipaa: 'HIPAA support', gdpr: 'GDPR terms', eu_data: 'data stored in the EU',
    no_training: 'no training on your data', export: 'data export', spend_cap: 'a spending cap', human_approval: 'a person approving before it acts', acts_alone: 'acting on its own',
    self_hosted: 'self-hosting', open_source: 'open source code', api: 'an API', mcp: 'an MCP server', white_label: 'white labeling', mobile_app: 'a mobile app', offline: 'offline use',
    multi_workspace: 'several brands or clients in one account', agency: 'agency and client work', web3: 'a focus on crypto teams', family: 'cover for a whole household', realtime: 'real-time data',
    free_trial: 'a free trial', no_card: 'a trial with no card', refund: 'refunds', rollover: 'credits that roll over', unlimited_seats: 'unlimited seats'
  };
  var SHORT = { soc2: 'SOC 2', iso27001: 'ISO 27001', hipaa: 'HIPAA', gdpr: 'GDPR terms', eu_data: 'EU data storage', sso: 'SSO', scim: 'SCIM', audit_log: 'an audit log', no_training: 'no training on your data', mcp: 'MCP', api: 'an API', self_hosted: 'self-hosting', open_source: 'open source', white_label: 'white labeling', multi_workspace: 'multi-client workspaces', monthly_billing: 'monthly billing', roles: 'roles and permissions', spend_cap: 'a spending cap', export: 'data export' };
  var WORKS = {
    slack: 'Slack', teams: 'Microsoft Teams', discord: 'Discord', telegram: 'Telegram', whatsapp: 'WhatsApp', sms: 'text messages', phone: 'phone calls', email: 'email', web: 'a website chat',
    x: 'X', instagram: 'Instagram', facebook: 'Facebook', linkedin: 'LinkedIn', tiktok: 'TikTok', youtube: 'YouTube', google: 'Google Workspace', microsoft: 'Microsoft 365', hubspot: 'HubSpot',
    salesforce: 'Salesforce', shopify: 'Shopify', stripe: 'Stripe', notion: 'Notion', github: 'GitHub', zapier: 'Zapier', wordpress: 'WordPress', warehouse: 'a data warehouse', iphone: 'iPhone',
    android: 'Android', mac: 'Mac', windows: 'Windows', linux: 'Linux', alexa: 'Alexa', postgres: 'Postgres', zoom: 'Zoom', meet: 'Google Meet'
  };
  var BANDS = { solo: 'one person', small: 'teams of 2 to 20', mid: 'teams of 21 to 200', large: 'teams over 200' }, ORDER = ['solo', 'small', 'mid', 'large'];
  var MARKET = { crypto: 'crypto teams', ecommerce: 'online stores', agency: 'agencies', household: 'households', bank: 'banks', fintech: 'fintech teams', health: 'health teams', nonprofit: 'nonprofits', creator: 'creators', saas: 'software companies' };

  // ---------- weights: the whole formula lives here ----------
  var W = { need: 10, job: 30, size: 15, price: 15, free: 10, channels: 15, stack: 10, must: 10, autonomy: 15, market: 5, skill: 5, verdict: 10 };
  var PRIOR = 0.5;
  // a few synonyms so request words find tool descriptions (stems)
  var SYN = { credential: ['identit', 'auth', 'secret', 'vault'], vault: ['secret', 'credential'], token: ['credential', 'secret'], avatar: ['presenter', 'digital twin'], receptionist: ['phone', 'call'], appointment: ['booking', 'calendar', 'schedul'], notetak: ['meeting', 'transcri'], newsletter: ['email', 'subscriber'], moderat: ['automod', 'spam'], cheapest: [], observabil: ['tracing', 'monitor', 'telemetry'], warm: ['intent', 'signal', 'visitor'], ready: ['intent', 'signal'] };           // an unknown fact counts as a coin flip for ranking, never as a yes or a no
  var TIE = 1;             // rank points: closer than this is a tie
  var AS_WELL = 3;           // "fits as well": within 3 fit points, with at least medium confidence (40)
  var PICK = function (pk) { return pk >= 3 ? 1 : pk === 2 ? 0.9 : pk === 1 ? 0.8 : pk === 0 ? 0.65 : pk === -1 ? 0.35 : 0.1; };

  function band(n) { return n <= 1 ? 'solo' : n <= 20 ? 'small' : n <= 200 ? 'mid' : 'large'; }
  function and(a, w) { a = a.filter(Boolean); return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' ' + (w || 'and') + ' ' + a[a.length - 1]; }
  function money(v) { var r = Math.round(v * 100) / 100; return '$' + r.toLocaleString('en-US', { minimumFractionDigits: r % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
  function ppl(n) { return n === 1 ? '1 person' : n + ' people'; }
  function lc(s) { return /^[A-Z][a-z]/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s; }

  // ---------- facts, with vendor-confirmed overlays ----------
  function fact(t, id, V) {
    var v = V && V.caps && V.caps[id] !== undefined ? V.caps[id] : t.caps ? t.caps[id] : null;
    return v == null ? null : String(v);
  }
  function capYes(v) { return v === 'yes' || (v && v.indexOf('plan:') === 0) || v === 'extra'; }
  function works(t, w, V) {
    var y = (V && V.works && V.works[w]); if (y) return y; // 'yes' | 'no' | 'limited'
    var C = t.channels || {}, S = t.stack || {};
    if ((C.yes || []).concat(S.yes || []).indexOf(w) >= 0) return 'yes';
    if ((C.no || []).concat(S.no || []).indexOf(w) >= 0) return 'no';
    if ((C.limited || []).concat(S.limited || []).indexOf(w) >= 0) return 'limited';
    return null;
  }

  // ---------- cost for this team ----------
  // seats: the people who will log in. Company size stands in only when seats aren't stated
  function seatsOf(p) { return p.users != null ? p.users : p.people != null ? p.people : 1; }
  function planFloor(t, profile, V) {
    var must = profile.must || [], P = (t.price && t.price.plans) || [], fl = -1;
    must.forEach(function (m) { var v = fact(t, m, V); if (v && v.indexOf('plan:') === 0) { var n = v.slice(5).toLowerCase(); P.forEach(function (p, i) { if (String(p.n).toLowerCase() === n && i > fl) fl = i; }); } });
    return fl;
  }
  function onePlan(p, N, bill) {
    if (p.k === 'quote') return { why: 'quote', plan: p.n };
    if (p.mx != null && N > p.mx) return { why: 'max', max: p.mx, plan: p.n };
    if (p.pc != null) return { why: 'pct', plan: p.n, pct: p.pc };
    if (p.k === 'usage') return p.ms != null ? { amt: p.ms, from: true, plan: p.n, why: 'usage' } : { why: 'usage', plan: p.n, rate: p.r, per: p.per };
    if (p.k === 'license') { var u0 = p.m != null ? p.m : p.y; return u0 === 0 ? { amt: 0, plan: p.n, host: true } : { why: 'once', plan: p.n, once: u0 }; }
    var unit = bill === 'mo' ? (p.m != null ? p.m : (p.y === 0 ? 0 : null)) : (p.y != null ? p.y : p.m);
    if (unit == null) return bill === 'mo' && p.y != null ? { why: 'annual', plan: p.n } : { why: 'quote', plan: p.n };
    if (p.k === 'seat') { var seats = Math.max(N, p.mn || 1); return { amt: unit * seats, unit: unit, seats: seats, plan: p.n, min: p.mn && N < p.mn ? p.mn : null, bill: unit ? (bill === 'mo' || p.y == null ? 'mo' : 'yr') : null, from: !!p.fr }; }
    var amt = unit;
    if (p.in != null && N > p.in) { if (p.ex == null) return { why: 'max', max: p.in, plan: p.n }; amt += p.ex * (N - p.in); }
    return { amt: amt, plan: p.n, flat: true, bill: unit ? (bill === 'mo' || p.y == null ? 'mo' : 'yr') : null, from: !!p.fr };
  }
  function costFor(t, profile, V) {
    var N = seatsOf(profile), pr = t.price || {}, P = pr.plans || [], bill = profile.bill || null;
    var o = { amt: null, basis: null, sure: 0, plan: null, note: null, paid: null };
    if (V && V.price_usd_month != null) return { amt: V.price_usd_month * (V.price_unit === 'seat' ? N : 1), basis: 'vendor', sure: 0.9, plan: V.price_plan || null, note: 'confirmed by the vendor' };
    if (P.length) {
      var fl = planFloor(t, profile, V), got = [], skips = [];
      P.forEach(function (p, i) { if (p.ad || (fl >= 0 && i < fl)) return; var c = onePlan(p, N, bill); (c.amt != null ? got : skips).push(c); });
      if (got.length) {
        got.sort(function (a, b) { return a.amt - b.amt; });
        var best = got[0], paid = got.filter(function (c) { return c.amt > 0; })[0] || null;
        o.amt = best.amt; o.plan = best.plan; o.basis = 'review'; o.sure = best.from ? 0.75 : 1; o.from = !!best.from; o.seats = best.seats; o.unit = best.unit; o.min = best.min; o.bill = best.bill; o.host = best.host;
        if (best.amt === 0 && paid) o.paid = { amt: paid.amt, plan: paid.plan };
        return o;
      }
      if (skips.length && skips.every(function (s) { return s.why === 'max'; })) return { amt: null, basis: 'review', sure: 1, why: 'max', max: Math.max.apply(null, skips.map(function (s) { return s.max; })) };
      if (skips.some(function (s) { return s.why === 'annual'; }) && !skips.some(function (s) { return s.why === 'quote' || s.why === 'usage'; })) return { amt: null, basis: 'review', sure: 1, why: 'annual' };
      var u = skips.filter(function (s) { return s.why === 'usage'; })[0], pc = skips.filter(function (s) { return s.why === 'pct'; })[0];
      if (pc && !u) return { amt: null, basis: 'review', sure: 0.8, why: 'pct', pct: pc.pct };
      return { amt: null, basis: 'review', sure: 0.5, why: u ? 'usage' : 'quote', rate: u && u.rate, per: u && u.per };
    }
    if (pr.entry_usd_month != null) {
      var amt = pr.unit === 'seat' ? pr.entry_usd_month * N : pr.entry_usd_month;
      if (amt > 0 && fact(t, 'free', V) === 'yes') return { amt: 0, basis: pr.source, sure: 0.6, from: true, freeUnchecked: true, paid: { amt: amt, plan: null }, fees: !!pr.plus_fees };
      return { amt: amt, basis: pr.source, sure: pr.source === 'two_reads' ? 0.85 : 0.6, from: true, plan: null, fees: !!pr.plus_fees || pr.unit === 'platform', seatEstimate: pr.unit === 'seat', note: pr.unit === 'seat' ? 'entry price × ' + ppl(N) : 'entry price' };
    }
    if (pr.unit === 'usage') return { amt: null, basis: pr.source, sure: 0.4, why: 'usage' };
    if (pr.published === false) return { amt: null, basis: pr.source, sure: pr.source === 'two_reads' ? 0.85 : 0.6, why: 'quote' };
    return { amt: null, basis: null, sure: 0, why: 'unknown' };
  }
  function planPhrase(n) { n = String(n || '').replace(/ plan$/i, ''); return n && n.length <= 22 && n.split(' ').length <= 3 && !/\b(on|for|or|and|to|with|per|at)\b|[,:(]/i.test(n) ? ' on the ' + n + ' plan' : ''; }
  function costText(c, N) {
    if (c.amt === 0 && c.paid && c.limited) return 'free to start; ' + money(c.paid.amt) + ' a month' + (N > 1 ? ' for ' + ppl(N) : '') + planPhrase(c.paid.plan);
    if (c.amt === 0) return c.host ? 'free to self-host' : 'free' + (N > 1 ? ' for ' + ppl(N) : '') + (c.freeUnchecked ? ' (free plan limits not checked)' : '');
    if (c.amt != null) return (c.from ? 'from ' : 'about ') + money(c.amt) + ' a month' + (N > 1 ? ' for ' + ppl(N) : '') + planPhrase(c.plan) + (c.fees ? ', plus usage or sales fees' : '');
    if (c.why === 'max') return 'no plan for ' + ppl(N) + ' (plans stop at ' + c.max + ')';
    if (c.why === 'annual') return 'yearly billing only';
    if (c.why === 'usage') return 'priced by use' + (c.rate != null ? ' (' + money(c.rate) + ' per ' + c.per + ')' : '');
    if (c.why === 'pct') return 'priced as a share of what you bill (' + c.pct + '%)';
    if (c.why === 'quote') return 'sold by quote, no published price';
    return 'price not checked yet';
  }

  // ---------- one tool against one profile ----------
  function judge(t, profile, opts) {
    var V = opts.vendorFacts && opts.vendorFacts[t.id], N = profile.users != null ? profile.users : profile.people, must = profile.must || [], ch = profile.channels || [], st = profile.stack || [];
    var j = { t: t, comp: [], out: [], missing: [], checks: [], vendor: !!V };
    var add = function (k, v, known, say) { j.comp.push({ k: k, w: W[k], v: v, known: known, say: say || null }); };
    var jobs = profile.jobs && profile.jobs.length ? profile.jobs : [profile.job];
    // job: always known
    var jv = 0, jsay = null;
    jobs.forEach(function (id, qi) { (t.jobs || []).forEach(function (x) { if (x.id !== id) return; var v = (x.rank === 0 ? 1 : x.rank === 1 ? 0.8 : 0.65) * (qi === 0 ? 1 : 0.8); if (v > jv) { jv = v; jsay = x.rank === 0 ? 'main' : 'also'; } }); });
    add('job', jv, 1, jsay);
    // the words that make this request specific ("avatar", "credentials", "agent"), matched against what the tool is
    if (opts._terms && opts._terms.length) {
      var tx = opts._text[t.id], hit = opts._terms.filter(function (alts) { return alts.some(function (a) { return tx.indexOf(' ' + a) >= 0; }); }).map(function (a) { return a[0]; });
      add('need', hit.length >= 2 ? 1 : hit.length === 1 ? 0.7 : 0.2, t.desc ? 1 : 0.6, hit.length ? hit : null);
    }
    // cost (used by price, free, filters)
    var c = j.cost = costFor(t, profile, V), fitAmt = c.amt;
    var wantFree = profile.free_needed || profile.budget === 0;
    if (c.amt === 0 && c.paid && !wantFree && ((N || 1) > 1 || c.freeUnchecked)) { fitAmt = c.paid.amt; c.limited = true; } // free with limits is a way to start, not the cost of running it
    j.runCost = fitAmt;
    // ---- hard filters: known facts only ----
    var N1 = N || 1;
    if (c.why === 'max') { if (profile.users == null && N1 > 1) { j.checks.push('Plans stop at ' + ppl(c.max) + ', so it fits only if ' + c.max + ' or fewer will log in'); j.seatQuestion = true; } else j.out.push('Its plans stop at ' + ppl(c.max) + '. You have ' + ppl(N1) + '.'); }
    if (c.why === 'annual' && profile.bill === 'mo') j.out.push('Yearly billing only. You asked to pay monthly.');
    if (profile.budget != null && c.amt != null && c.sure >= 0.6 && c.amt > profile.budget) {
      // seat math: if it fits the budget for one login and seats weren't stated, ask instead of ruling it out
      var c1 = profile.users == null && N1 > 1 ? costFor(t, Object.assign({}, profile, { users: 1 }), V) : null;
      if (c1 && c1.amt != null && c1.amt <= profile.budget) { j.checks.push('Fits your budget for 1 login (' + costText(c1, 1) + '); for all ' + N1 + ' it is ' + money(c.amt) + ' a month. How many people will log in?'); j.seatQuestion = true; j.costN = 1; c = j.cost = c1; fitAmt = c1.amt; }
      else j.out.push('Costs ' + costText(c, N1) + ', over your ' + (profile.budget ? money(profile.budget) + ' a month' : 'free-only') + ' budget.');
    }
    if (wantFree && c.amt == null && c.why === 'quote' && c.sure >= 0.6) j.out.push('No free plan we could confirm; it is sold by quote.');
    if (wantFree && fact(t, 'free', V) === 'no') j.out.push('No free plan.');
    ch.forEach(function (w) { if (works(t, w, V) === 'no') j.out.push('Doesn’t work in ' + WORKS[w] + '.'); });
    must.forEach(function (m) { if (fact(t, m, V) === 'no') j.out.push('Doesn’t offer ' + CAP[m] + '.'); });
    if (profile.skill === 'none' && t.skill === 'engineer') j.out.push('Needs a developer to set up.');
    // ---- weighted fit ----
    // team size
    if (N != null) {
      var b = band(N), sz = (V && V.sizes) || t.sizes, sv = null, ssay = null;
      if (sz && sz.length) { var d = Math.min.apply(null, sz.map(function (x) { return Math.abs(ORDER.indexOf(x) - ORDER.indexOf(b)); })); sv = d === 0 ? 1 : d === 1 ? 0.5 : 0.15; if (d === 0) ssay = b; else j.checks.push('Reviewed as a fit for ' + and(sz.map(function (x) { return BANDS[x]; })) + ', not ' + ppl(N)); }
      else if (fact(t, 'self_serve', V) === 'no' && N <= 20) { sv = 0.35; j.checks.push('Sold through a sales team, which usually means a larger contract'); }
      if (c.min) { sv = (sv == null ? 0.6 : sv) * 0.7; j.checks.push(c.min + '-seat minimum: you pay for ' + c.min); }
      if (sv == null) j.missing.push('Which team sizes it suits');
      add('size', sv == null ? 0 : sv, sv == null ? 0 : 1, ssay);
    }
    // price against the budget
    if (profile.budget != null && profile.budget > 0) {
      var pv = null;
      if (fitAmt === 0) pv = 1; else if (fitAmt != null) pv = fitAmt <= profile.budget ? 0.6 + 0.4 * (1 - fitAmt / profile.budget) : 0.1;
      if (pv == null) j.missing.push(c.why === 'quote' ? 'Its price (sold by quote)' : c.why === 'usage' ? 'What your usage would cost' : 'Its price for ' + ppl(N1));
      add('price', pv == null ? 0 : pv, pv == null ? 0 : c.sure || 0.6, pv != null && pv >= 0.6 ? 'price' : null);
    } else if (c.amt == null && c.why !== 'max') j.missing.push(c.why === 'quote' ? 'Its price (sold by quote)' : 'Its price for ' + ppl(N1));
    // free tier need
    if (wantFree) {
      var fv = c.amt === 0 ? 1 : fact(t, 'free', V) === 'yes' ? 0.8 : null;
      if (fv === 0.8) j.checks.push('Has a free plan, but its limits for ' + ppl(N1) + ' aren’t checked');
      if (fv == null) j.missing.push('Whether it has a free plan');
      add('free', fv == null ? 0 : fv, fv == null ? 0 : 1, fv === 1 ? 'free' : null);
    }
    // channels and stack: each item known or unknown on its own
    function listComp(k, list, sayK) {
      if (!list.length) return;
      var kn = 0, sum = 0, yes = [];
      list.forEach(function (w) { var s = works(t, w, V); if (s === 'yes') { kn++; sum += 1; yes.push(WORKS[w]); } else if (s === 'limited') { kn++; sum += 0.6; j.checks.push('What it can do in ' + WORKS[w]); } else if (s === 'no') { kn++; } else j.missing.push('Whether it ' + (sayK === 'stack' ? 'connects to ' : 'works in ') + WORKS[w]); });
      add(k, kn ? sum / kn : 0, kn / list.length, yes.length ? yes : null);
    }
    listComp('channels', ch, 'ch'); listComp('stack', st, 'stack');
    // must-haves
    if (must.length) {
      var mk = 0, ms = 0, my = [];
      must.forEach(function (m) {
        var v = fact(t, m, V);
        if (v == null) { j.missing.push('Whether it has ' + CAP[m]); return; }
        mk++; if (v === 'yes') { ms += 1; my.push(SHORT[m] || CAP[m]); }
        else if (v.indexOf('plan:') === 0) { ms += 0.85; my.push(SHORT[m] || CAP[m]); j.checks.push(cap1(SHORT[m] || CAP[m]) + ' needs the ' + v.slice(5) + ' plan'); }
        else if (v === 'extra') { ms += 0.7; my.push(SHORT[m] || CAP[m]); j.checks.push(cap1(SHORT[m] || CAP[m]) + ' costs extra'); }
      });
      add('must', mk ? ms / mk : 0, mk / must.length, my.length ? my : null);
    }
    // autonomy: how much the tool may do alone
    if (profile.autonomy) {
      var al = fact(t, 'acts_alone', V), ha = fact(t, 'human_approval', V), av = null, asay = null;
      if (profile.autonomy === 'alone') { av = capYes(al) ? 1 : al === 'no' ? 0.2 : null; if (av === 1) asay = 'alone'; if (av == null) j.missing.push('Whether it can act on its own'); }
      else if (profile.autonomy === 'approve') { av = capYes(ha) ? 1 : ha === 'no' ? (capYes(al) ? 0.2 : 0.4) : null; if (av === 1) asay = 'approve'; if (av == null) j.missing.push('Whether a person approves before it acts'); }
      else { av = capYes(ha) || al === 'no' ? 1 : capYes(al) && ha === 'no' ? 0.3 : null; if (av === 1) asay = 'assist'; if (av == null) j.missing.push('Whether it only suggests, or acts on its own'); }
      add('autonomy', av == null ? 0 : av, av == null ? 0 : 1, asay);
    }
    // market
    if (profile.market && profile.market.length) {
      var mv = null, mm = profile.market[0];
      var mkf = { crypto: 'web3', agency: 'agency', household: 'family' }[mm];
      if (mkf) { var f = fact(t, mkf, V); if (mm === 'agency' && f == null) f = fact(t, 'multi_workspace', V); mv = capYes(f) ? 1 : f === 'no' ? 0.5 : null; }
      else if (mm === 'ecommerce') { var s2 = works(t, 'shopify', V); mv = s2 === 'yes' ? 1 : s2 === 'no' ? 0.4 : null; }
      else if (mm === 'bank' || mm === 'fintech' || mm === 'health') { var tr = ['soc2', 'sso', 'audit_log'].map(function (x) { return fact(t, x, V); }).filter(function (x) { return x != null; }); mv = tr.length ? tr.filter(capYes).length / tr.length : null; }
      if (mv != null) add('market', mv, 1, mv === 1 ? mm : null); else if (mkf || mm === 'ecommerce') add('market', 0, 0);
    }
    // skill
    if (profile.skill && t.skill) {
      var sk = { none: { none: 1, some: 0.6, engineer: 0 }, some: { none: 1, some: 1, engineer: 0.6 }, engineer: { none: 0.8, some: 0.9, engineer: 1 } }[profile.skill][t.skill];
      add('skill', sk, 1, null);
    } else if (profile.skill) add('skill', 0, 0);
    // lowob's own verdict
    if (t.reviewed && t.verdict) add('verdict', PICK(t.verdict.pick), 1, t.verdict.pick >= 2 ? 'pick' : null); else { add('verdict', 0, 0); j.missing.push('A lowob review'); }
    // ---- totals ----
    var Wt = 0, Wk = 0, S = 0;
    j.comp.forEach(function (x) { Wt += x.w; Wk += x.w * x.known; S += x.w * x.known * x.v; });
    j.fit = Wk ? Math.round(100 * S / Wk) : 0;                         // how well it fits, on what we know
    j.confidence = Math.round(100 * Wk / Wt);                          // how much of the picture we know
    j.rank = Math.round(1000 * (S + (Wt - Wk) * PRIOR) / Wt) / 10;     // for ordering: unknowns count as 50/50
    if (c.sure && c.sure < 1 && c.amt != null) j.checks.push('Price ' + (c.basis === 'live_text' ? 'from one read of the vendor page' : 'from two agreeing reads') + '; confirm before you buy');
    var pk = t.verdict ? t.verdict.pick : null;
    j.notPicked = t.reviewed && pk != null && pk < 0;
    j.group = t.status === 'retiring' ? 'retiring' : (pk != null && pk <= -2) ? 'advised_against' : 'match';
    return j;
  }
  function cap1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // ---------- one plain sentence per match ----------
  var JL = {};
  function reason(j, profile) {
    var t = j.t, N = j.costN || seatsOf(profile), bits = [], c = j.cost;
    var strong = j.comp.filter(function (x) { return x.known && x.say && x.v >= 0.8 && x.k !== 'job' && x.k !== 'price' && x.k !== 'free'; }).sort(function (a, b) { return b.w * b.v - a.w * a.v; }).slice(0, 2);
    strong.forEach(function (x) {
      if (x.k === 'size') bits.push('suits ' + (t.side === 'personal' && x.say !== 'solo' ? 'a household or small group' : BANDS[x.say]));
      else if (x.k === 'channels') bits.push('works in ' + and(x.say));
      else if (x.k === 'stack') { var cs = x.say.filter(function (w) { return t.name.toLowerCase().indexOf(w.toLowerCase()) < 0; }); if (cs.length) bits.push('connects to ' + and(cs)); }
      else if (x.k === 'must') bits.push('has ' + and(x.say));
      else if (x.k === 'autonomy') bits.push(x.say === 'alone' ? 'can act on its own' : x.say === 'approve' ? 'waits for a person to approve before it acts' : 'suggests and leaves the acting to you');
      else if (x.k === 'market') bits.push('is built for ' + MARKET[x.say]);
      else if (x.k === 'verdict') bits.push('is a lowob pick' + (t.verdict.text && /pick for ([^:;.]{3,44})/i.exec(t.verdict.text) ? ' for ' + /pick for ([^:;.]{3,44})/i.exec(t.verdict.text)[1] : ''));
    });
    if (!bits.length) { var jc = j.comp[0]; bits.push(jc.say === 'main' ? 'is built for this job' : 'also covers this job'); }
    var N1 = N || 1, cost;
    if (c.amt === 0 && c.limited) cost = 'is free to start, then ' + money(c.paid.amt) + ' a month' + (N1 > 1 ? ' for ' + ppl(N1) : '');
    else if (c.amt === 0) cost = 'is ' + costText(c, N1);
    else if (c.amt != null) cost = 'costs ' + costText(c, N1);
    else if (c.why === 'unknown') cost = 'its price isn’t checked yet';
    else if (c.why === 'max' || c.why === 'annual') cost = 'has ' + costText(c, N1);
    else cost = 'is ' + costText(c, N1);
    if (!bits.length) bits.push('fits this job');
    return t.name + ' ' + and(bits) + ', and ' + cost + '.';
  }

  // ---------- ordering ----------
  function sortByRank(L) {
    return L.sort(function (a, b) {
      return b.rank - a.rank || b.confidence - a.confidence || ((a.runCost == null ? 1e12 : a.runCost) - (b.runCost == null ? 1e12 : b.runCost)) || (a.t.name < b.t.name ? -1 : 1);
    });
  }
  function frontRule(L, profile) {
    if (L.length < 2 || !L[0].notPicked || (profile.people || 0) > 200) return L;
    for (var i = 1; i < L.length; i++) {
      var x = L[i];
      if (!x.notPicked && x.fit >= L[0].fit - AS_WELL && x.confidence >= 40) { x.lifted = L[0].t.name; L.unshift(L.splice(i, 1)[0]); break; }
    }
    return L;
  }
  function clientRule(L) {
    // Chris, Dec 20 2026: clients are not held back. They rank on merit like any tool; the disclosure label is what protects the reader.
    return L;
  }
  function diversity(L, top) {
    // at most one result per vendor in the top 3 and two in the top `top`. Extras move down; nothing is dropped
    var rest = L.slice(), outL = [], cnt = {};
    while (rest.length) {
      var pos = outL.length, idx = -1;
      for (var i = 0; i < rest.length; i++) { var n = cnt[rest[i].t.vendor || rest[i].t.name] || 0; if (pos < 3 ? n < 1 : pos < top ? n < 2 : true) { idx = i; break; } }
      if (idx < 0) idx = 0;
      for (var k = 0; k < idx; k++) rest[k].movedForVariety = true;
      var j = rest.splice(idx, 1)[0], v = j.t.vendor || j.t.name; cnt[v] = (cnt[v] || 0) + 1; outL.push(j);
    }
    return outL;
  }
  function decider(a, b) {
    var best = null, gap = 0;
    a.comp.forEach(function (x) { var y = b.comp.filter(function (z) { return z.k === x.k; })[0]; if (!y) return; var d = x.w * (x.known * x.v + (1 - x.known) * PRIOR) - y.w * (y.known * y.v + (1 - y.known) * PRIOR); if (d > gap) { gap = d; best = x.k; } });
    return best;
  }
  var DECIDE = { need: 'what the tool is built for', job: 'how closely it matches the job', size: 'team-size fit', price: 'price', free: 'the free plan', channels: 'where it works', stack: 'your current apps', must: 'your must-haves', autonomy: 'how much it does on its own', market: 'your market', skill: 'setup skill', verdict: 'the lowob review' };

  // ---------- routing to lowob services ----------
  function route(profile, R) {
    var r = [], job = profile.job || '', side = profile.side;
    var ads = /^ad-|^ads$|attr/.test(job), voice = /social|comm|w3grow|ad-influencer/.test(job);
    if (side === 'personal' || /^(passwords|budgeting|family|tasks|email-and-calendar|notes)/.test(job)) r.push({ to: 'CORTEX', why: 'Personal setup: CORTEX sets up and connects a personal stack.' });
    else {
      if ((profile.stack || []).length >= 2 || (profile.people || 0) > 20 || /entag|ebrain|data|sem|gov|auto|crm/.test(job)) r.push({ to: 'SYNAPSE', why: 'Several tools have to work together: a SYNAPSE tooling audit checks the whole stack.' });
      if (ads) r.push({ to: 'REACH', why: 'Paid media: REACH runs ad platforms and spend.' });
      if (voice) r.push({ to: 'VOICE', why: 'Community, social and KOL work: VOICE runs PR, social and events.' });
      if (!R.length || R[0].confidence < 40 || /seo|aeo|email|write|web|intent|seng|sdata/.test(job)) r.push({ to: 'READ', why: 'No clear winner, or the question is bigger than one tool: READ is the full commercial audit.' });
      if (!r.length) r.push({ to: 'SYNAPSE', why: 'Fitting a new tool into how the team already works: SYNAPSE checks the stack.' });
    }
    var BTN = {"CORTEX": "Want this set up for your life? Book lowob CORTEX", "SYNAPSE": "Want this set up for your team? Book lowob SYNAPSE", "REACH": "Want us to run the ads? Book lowob REACH", "VOICE": "Want help with the people side? Book lowob VOICE", "READ": "Not sure which way to go? Book lowob READ"};
    var TOPIC = { REACH: 'ads', SYNAPSE: 'ai-transformation' }; // the live /contact/ page reads only `topic`; offer and source are kept for future attribution
    if ((profile.users != null ? profile.users : profile.people) === 1) BTN.SYNAPSE = 'Want this set up for your business? Book lowob SYNAPSE';
    r.forEach(function (x) { x.button = BTN[x.to]; x.url = '/contact/?' + (TOPIC[x.to] ? 'topic=' + TOPIC[x.to] + '&' : '') + 'offer=' + x.to.toLowerCase() + '&source=match'; });
    return r.slice(0, 2);
  }

  // ---------- main ----------
  function match(profile, tools, opts) {
    opts = opts || {}; profile = Object.assign({}, profile);
    if (!profile.job && profile.jobs && profile.jobs.length) profile.job = profile.jobs[0];
    var jobs = profile.jobs && profile.jobs.length ? profile.jobs : [profile.job];
    var pool = tools.filter(function (t) { return (t.jobs || []).some(function (x) { return jobs.indexOf(x.id) >= 0; }); });
    // keep only request words that tell tools in this pool apart
    opts = Object.assign({}, opts); opts._text = {}; opts._terms = [];
    pool.forEach(function (t) { opts._text[t.id] = ' ' + [t.name, t.category, t.desc, t.verdict && t.verdict.best_for, t.verdict && t.verdict.text].join(' ').toLowerCase().replace(/[^a-z0-9 ]/g, ' ') + ' '; });
    (profile.terms || []).forEach(function (w) {
      var alts = [w].concat(SYN[w] || []), has = function (t) { return alts.some(function (a) { return opts._text[t.id].indexOf(' ' + a) >= 0; }); };
      var df = pool.filter(has).length; if (df > 0 && df <= Math.max(1, pool.length * 0.6)) opts._terms.push(alts);
    });
    var J = pool.map(function (t) { return judge(t, profile, opts); });
    var ok = J.filter(function (j) { return !j.out.length; }), out = J.filter(function (j) { return j.out.length; });
    var main = diversity(clientRule(frontRule(sortByRank(ok.filter(function (j) { return j.group === 'match'; })), profile)), opts.top || 10);
    var last = sortByRank(ok.filter(function (j) { return j.group === 'advised_against'; })).concat(sortByRank(ok.filter(function (j) { return j.group === 'retiring'; })));
    var L = main.concat(last), ties = [];
    L.forEach(function (j, i) {
      j.reason = reason(j, profile);
      var n = L[i + 1];
      if (n && i < 10 && j.group === n.group && Math.abs(j.rank - n.rank) < TIE) { var d = decider(j, n); ties.push({ a: j.t.name, b: n.t.name, decided_by: d ? DECIDE[d] : 'confidence and price' }); j.tie = n.t.name; }
    });
    // the closest miss: one rule-out away, cheapest fix first
    var near = null, ones = out.filter(function (j) { return j.out.length === 1 && j.group === 'match'; }).sort(function (a, b) { return b.rank - a.rank; });
    if (ones.length) near = { name: ones[0].t.name, blocked_by: ones[0].out[0], fit: ones[0].fit };
    var results = L.map(function (j, i) {
      return {
        pos: i + 1, id: j.t.id, name: j.t.name, vendor: j.t.vendor, group: j.group, fit: j.fit, confidence: j.confidence,
        confidence_label: j.confidence >= 70 ? 'high' : j.confidence >= 40 ? 'medium' : 'low', rank: j.rank,
        cost: { month: j.cost.amt, run_month: j.runCost, text: costText(j.cost, j.costN || seatsOf(profile)), basis: j.cost.basis, seat_question: !!j.seatQuestion },
        reason: j.reason, missing: j.missing, checks: j.checks, reviewed: !!j.t.reviewed,
        labels: [j.t.sponsored ? 'Sponsored' : null, j.group === 'retiring' ? 'Retiring' : null, j.group === 'advised_against' ? 'lowob advises against' : null, j.notPicked ? 'Reviewed, not our pick' : null, j.t.client ? 'lowob client' : null, j.vendor ? 'Vendor-confirmed facts' : null].filter(Boolean),
        disclosure: j.t.disclosure || null, status_note: j.group === 'retiring' ? j.t.status_note : null,
        lifted_over: j.lifted || null, held_back: !!j.heldBack, moved_for_variety: !!j.movedForVariety, tie_with: j.tie || null,
        components: j.comp.map(function (x) { return { k: x.k, w: x.w, v: Math.round(x.v * 100) / 100, known: Math.round(x.known * 100) / 100 }; })
      };
    });
    // one honest line above the list
    var lead = [], t3 = results.filter(function (r) { return r.group === 'match'; }).slice(0, 3);
    (profile.must || []).forEach(function (m) { if (t3.length && t3.every(function (r) { return r.missing.some(function (x) { return x.indexOf(CAP[m]) >= 0; }); })) lead.push(CAP[m]); });
    var summary = !results.length ? 'Nothing fits every rule you set. The closest miss is shown below.' :
      lead.length ? 'None of the top matches has ' + and(lead) + ' confirmed yet. Ask before you buy, or tell us if you know.' :
      t3.length && t3[0].confidence < 40 ? 'These fit on what we know, but we know little about them yet.' : null;
    return { profile: profile, pool: pool.length, summary: summary, results: results, out: out.map(function (j) { return { name: j.t.name, why: j.out }; }), near: near, ties: ties, route: route(profile, results) };
  }

  // ---------- free-text intake: rules and keyword maps, no LLM ----------
  var JOBKW = {
    sdata: 'contact details emails phone numbers enrichment prospect list leads database find emails', intent: 'warm leads buying signals intent ready to buy hot leads website visitors who is visiting',
    seng: 'cold email outreach sequences sales emails follow up', aisdr: 'ai sdr ai sales agent outbound agent book meetings automatically', crm: 'crm pipeline deals contacts customers track customers',
    revint: 'call coaching review sales calls revenue intelligence forecasting', meet: 'notetaker meeting notes transcribe meetings record calls minutes transcript', book: 'scheduling booking link proposals e-sign signatures contracts',
    seo: 'seo google ranking keywords backlinks search ranking site audit crawler', aeo: 'aeo geo ai answers chatgpt visibility ai search llm visibility perplexity mentions', email: 'newsletter email marketing customer email lifecycle',
    social: 'social media scheduling posts listening mentions instagram tiktok linkedin posts', ads: 'paid ads meta ads google ads creative analytics ad performance', attr: 'attribution analytics which marketing works product analytics',
    comm: 'community discord telegram moderation forum members mods', support: 'customer support help desk tickets support agent chatbot inbox customer service', voice: 'phone receptionist answer calls voice agent ai phone',
    w3grow: 'quests token community growth onchain campaign airdrop', write: 'write content blog copy research assistant writing', image: 'images design logo graphics', video: 'video avatar ai video generation avatars',
    audio: 'voice over music podcast audio', edit: 'edit video clips slides presentations deck', appb: 'app builder vibe coding no code app', web: 'website builder landing page site',
    cms: 'headless cms content management', host: 'hosting deploy server edge', bill: 'billing invoices subscriptions payments usage based billing metering credits stripe billing',
    nocode: 'ai agent assistant coworker no code agent', entag: 'roll out agents company wide enterprise agents copilot rollout employees agents', auto: 'automation zapier connect apps workflow automate steps',
    code: 'coding assistant ide copilot write code agentic ide', frame: 'agent framework sdk build agents in code', tools: 'browser for agents sandbox tool calling web browsing agents',
    models: 'llm provider model api which model', data: 'warehouse etl pipeline cdp move data', sem: 'semantic layer metrics definitions', vec: 'vector database rag search documents embeddings',
    mem: 'agent memory remember long term memory', ingest: 'parse pdfs crawl web scrape documents', ebrain: 'enterprise search company knowledge search everything glean',
    gate: 'llm gateway model router inference routing failover', eval: 'llm observability evals monitoring tracing prompts testing llm', gov: 'ai governance ai security guardrails prompt injection agent credentials token vault secrets agent identity access control permissions policy enforcement',
    w3data: 'onchain data wallet tracking blockchain analytics', 'saas-spend': 'saas spend software spend saas management renewals procurement subscriptions licenses vendor contracts negotiate software costs', 'passwords-and-privacy': 'password manager passwords data broker privacy', 'budgeting-and-money': 'budget spending money finances',
    'family-organizers': 'family calendar kids organizer household calendar', 'tasks-and-planning': 'to do list tasks planner'
  };
  var CH_RE = { slack: /\bslack\b/, teams: /\bmicrosoft teams\b|\bms teams\b|\bin teams\b|\bon teams\b/, discord: /\bdiscord\b/, telegram: /\btelegram\b/, whatsapp: /\bwhatsapp\b/, sms: /\bsms\b|\btext messages?\b|\btexting\b/, phone: /\bphone\b|\bcalls?\b(?! notes)/, email: /\bemail\b|\binbox\b/, web: /\bwebsite chat\b|\bon our (web)?site\b|\blive chat\b|\bchat widget\b/, x: /\btwitter\b|\bon x\b/, instagram: /\binstagram\b/, linkedin: /\blinkedin\b/, tiktok: /\btiktok\b/, youtube: /\byoutube\b/, zoom: /\bzoom\b/, meet: /\bgoogle meet\b/ };
  var ST_RE = { google: /\bgoogle workspace\b|\bgmail\b/, microsoft: /\bmicrosoft 365\b|\boffice 365\b|\boutlook\b/, hubspot: /\bhubspot\b/, salesforce: /\bsalesforce\b/, shopify: /\bshopify\b/, stripe: /\bstripe\b/, notion: /\bnotion\b/, github: /\bgithub\b/, zapier: /\bzapier\b/, wordpress: /\bwordpress\b/, warehouse: /\bsnowflake\b|\bbigquery\b|\bwarehouse\b|\bdatabricks\b/, postgres: /\bpostgres\b/ };
  var MUST_RE = { soc2: /\bsoc ?2\b/, iso27001: /\biso ?27001\b/, hipaa: /\bhipaa\b|\bphi\b|\bpatient data\b/, gdpr: /\bgdpr\b/, eu_data: /\beu data\b|\bdata (in|stays in) (the )?eu\b|\bdata residency\b|\beu-hosted\b|\bhosted in (the )?eu\b/, sso: /\bsso\b|\bsingle sign.?on\b|\bokta\b|\bentra\b/, scim: /\bscim\b|\bprovisioning\b/, audit_log: /\baudit (log|trail)s?\b/, no_training: /\b(not|never|no|don.?t|doesn.?t) train\w*\b|\bno training\b/, self_hosted: /\bself.?host\w*\b|\bon.?prem\w*\b/, open_source: /\bopen.?source\b/, mcp: /\bmcp\b/, api: /\b(an |has an |with an )api\b/, white_label: /\bwhite.?label\b/, monthly_billing: /\bmonth.to.month\b|\bmonthly billing\b|\bno annual\b/, multi_workspace: /\bmultiple (brands|clients)\b|\bseveral clients\b|\bclient (accounts|workspaces)\b/, roles: /\broles? and permissions\b|\brbac\b/ };
  var MKT_RE = [['crypto', /\bcrypto\b|\bweb3\b|\btoken (launch|holders|project|sale|community)\b|\btokenomics\b|\bdefi\b|\bdao\b|\bblockchain\b|\bnft\b|\bonchain\b/], ['ecommerce', /\becommerce\b|\be-commerce\b|\bonline (shop|store)\b|\bshopify\b|\bdtc\b|\bstore\b/], ['agency', /\bagency\b|\bagencies\b|\bour clients\b/], ['bank', /\bbank\b|\bbanking\b|\bcredit union\b/], ['fintech', /\bfintech\b|\bpayments company\b/], ['health', /\bclinic\b|\bhealth\w*\b|\bpatients?\b|\bmedical\b|\bdental\b/], ['household', /\bfamily\b|\bhousehold\b|\bkids\b/], ['nonprofit', /\bnon.?profit\b|\bcharity\b/], ['creator', /\bcreator\b|\byoutuber\b|\binfluencer\b/], ['saas', /\bsaas\b|\bb2b software\b/]];
  var REGULATED = { bank: ['soc2', 'sso', 'audit_log', 'no_training'], fintech: ['soc2', 'sso'], health: ['hipaa'] };
  var STOP = 'a an the and or for to of in on with my our we i need want looking find tool tools app apps software help me some that can do is it at by from under up per month person people team best good get more new use using us which what platform platforms offers offer most options place one keep keeping should would could does how much who whose where when why are was were be been has have had this these those your you their them they all any also across into than then there just only own like make makes way ways top vs versus alternative alternatives worth really actually recommend'.split(' ');
  var NAME_STOP = 'make kit later loops unify fin meet front motion dust signal forest session strong balance calm notion stripe zoom slack discord telegram whatsapp google microsoft apple amazon meta x copilot claude gemini chatgpt grok luma clay apollo granola otter retell bland vapi hunter lusha airtable linear figma canva arc brave opera safari tiller empower pillow skylight cozy waze moovit strava headspace insight hevy busuu memrise libby kobo anki quizlet photomath mathway rover tractive fi whistle buffer later publer metricool sprout hootsuite typefully circle skool mighty bevy commsor substack beehiiv kit brevo resend loops'.split(' ');
  function nameIndex(tools) {
    var I = [];
    (tools || []).forEach(function (t) {
      var n = t.name.toLowerCase().replace(/\s*\(.*\)$/, '').trim();
      if (n.length < 4 || NAME_STOP.indexOf(n) >= 0 && n.split(' ').length === 1) return;
      I.push({ re: new RegExp('(^|[^a-z0-9])' + n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-z0-9])'), t: t });
    });
    return I;
  }
  var NI = null, NIsrc = null, BG = null, BGsrc = null;
  function stem(x) { return x.replace(/(ings|ing|ers|er|es|s)$/, ''); }
  // a word bag per job: the keyword map and job label (weight 2) plus the categories of the tools in that job (weight 1)
  function bags(jobs, tools) {
    if (BG && BGsrc === (tools || jobs)) return BG;
    var bag = {};
    var put = function (id, text, w) { String(text || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).forEach(function (x) { if (x.length < 3 || STOP.indexOf(x) >= 0) return; var y = stem(x); bag[id] = bag[id] || {}; bag[id][y] = Math.max(bag[id][y] || 0, w); }); };
    Object.keys(jobs || {}).forEach(function (id) { put(id, JOBKW[id], 2); put(id, jobs[id].label, 2); });
    (tools || []).forEach(function (t) { (t.jobs || []).slice(0, 1).forEach(function (j) { if (jobs[j.id]) put(j.id, t.category, 1); }); });
    var df = {}; Object.keys(bag).forEach(function (id) { Object.keys(bag[id]).forEach(function (y) { df[y] = (df[y] || 0) + 1; }); });
    var NJ = Object.keys(bag).length;
    BG = { bag: bag, idf: function (y) { var d = df[y]; if (!d) for (var k in df) if (y.length >= 4 && k.length >= 4 && (k.indexOf(y) === 0 || y.indexOf(k) === 0)) d = Math.max(d || 0, df[k]); return Math.log(1 + NJ / (d || NJ)); } };
    BGsrc = tools || jobs; return BG;
  }
  function parse(text, jobs, tools) {
    var s = ' ' + String(text || '').toLowerCase().replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/[’']/g, "'") + ' ', m, o = { text: text };
    if ((m = /(\d+) (?:seats?|users?|logins?|people will (?:use|log in))\b/.exec(s))) o.users = +m[1];
    if ((m = /(\d+)[- ]?(?:people|person|persons|staff|employees|of us|reps?|mods?|moderators?|agents|member)\b/.exec(s)) || (m = /team of (\d+)/.exec(s)) || (m = /family of (\d+)/.exec(s))) o.people = +m[1];
    else if (o.users != null) o.people = o.users;
    if (o.people === 0) delete o.people; if (o.users === 0) delete o.users;
    else if (/\b(just me|solo|on my own|by myself|freelancer?|one.person|indie|i'm a creator)\b/.test(s)) o.people = 1;
    if ((m = /\$ ?(\d+(?:\.\d+)?)( ?k)?\b/.exec(s)) || (m = /(?:under|below|up to|budget of|max|less than) (\d+(?:\.\d+)?)( ?k)? ?(?:dollars|usd|a month|\/mo|per month)/.exec(s))) {
      o.budget = Math.round(m[1] * (m[2] ? 1000 : 1) / (/\b(a|per) year|yearly|annual|\/yr/.test(s) ? 12 : 1));
    }
    if (/\bfree\b(?! trial)/.test(s) && !/\bfree trial\b/.test(s)) { o.free_needed = /\b(free only|only free|must be free|has to be free|for free|free plan|free tool|free options?)\b/.test(s) || o.budget == null; if (o.free_needed && o.budget == null) o.budget = 0; }
    o.channels = Object.keys(CH_RE).filter(function (k) { return CH_RE[k].test(s); });
    o.stack = Object.keys(ST_RE).filter(function (k) { return ST_RE[k].test(s); });
    o.must = Object.keys(MUST_RE).filter(function (k) { return MUST_RE[k].test(s); });
    if (/\b(on its own|autonomous\w*|without (a )?(human|person|review)|hands.?off|fully automat\w*|act alone|auto.?reply|automatically (reply|answer|respond))\b/.test(s)) o.autonomy = 'alone';
    else if (/\b(approv\w*|review (it |them )?before|human in the loop|check (it )?before|sign.?off)\b/.test(s)) o.autonomy = 'approve';
    else if (/\b(suggest\w*|drafts? (only|for)|assist\w*|never send|copilot for)\b/.test(s)) o.autonomy = 'assist';
    o.market = MKT_RE.filter(function (x) { return x[1].test(s); }).map(function (x) { return x[0]; });
    if (o.market.indexOf('ecommerce') >= 0 && o.stack.indexOf('shopify') < 0 && /\bshopify\b/.test(s)) o.stack.push('shopify');
    o.suggested_must = []; o.market.forEach(function (k) { (REGULATED[k] || []).forEach(function (x) { if (o.must.indexOf(x) < 0 && o.suggested_must.indexOf(x) < 0) o.suggested_must.push(x); }); });
    if (/\b(no (developer|engineer|dev)s?|non.?technical|no.?code|not technical|(nobody|no one|none of us)( here| on (the|our) team)? (is|are) (an? )?(engineers?|developers?|technical)|without (any )?(code|coding))\b/.test(s)) o.skill = 'none'; else if (/\b(developers?|engineers?|engineering team|platform team|dev team|devs)\b/.test(s)) o.skill = 'engineer';
    // job: each word scores by how rare it is across jobs (so "track" counts less than "notetaker"); phrases add 3
    var s2 = s.replace(/\bsingle sign.?on\b|\bsso\b/g, ' ').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ');
    var toks = s2.split(' ').filter(function (x) { return x.length > 1 && STOP.indexOf(x) < 0; });
    if (o.budget != null) toks = toks.filter(function (x) { return x !== 'budget'; }); /* "budget of $300" says what you can spend, not that the job is budgeting */
    var B = bags(jobs, tools), sc = [];
    var FILL = 'month year under over budget person persons people team teams must need needs want wants cheap cheapest small large company startup growing free price prices cost costs using used work works working find found help with without someone something anything everything sure able also into able about around'.split(' ');
    var chw = Object.keys(WORKS).concat(['microsoft', 'google', 'workspace']);
    o.terms = toks.filter(function (x) { return x.length >= 4 && !/^\d/.test(x) && FILL.indexOf(x) < 0 && chw.indexOf(x) < 0; }).map(stem).filter(function (x, i, a) { return x.length >= 4 && a.indexOf(x) === i; });
    Object.keys(jobs || {}).forEach(function (id) {
      var J = jobs[id], bag = B.bag[id] || {}, v = 0;
      (JOBKW[id] || '').split(/\s+/).forEach(function (w, i, a) { if (i + 1 < a.length && s2.indexOf(' ' + w + ' ' + a[i + 1] + ' ') >= 0) v += 3; });
      toks.forEach(function (x) {
        if (x === id) { v += 4; return; }
        var y = stem(x); if (y.length < 3) return;
        var w = bag[y] || 0;
        if (!w) for (var k in bag) if (y.length >= 4 && k.length >= 4 && (k.indexOf(y) === 0 || y.indexOf(k) === 0)) { w = Math.max(w, bag[k]); }
        if (w) v += w * B.idf(y);
      });
      if (J.side === 'personal' && o.market.indexOf('household') < 0 && o.people !== 1) v -= 1;
      if (/^ad-/.test(id) && !/\b(ads?|advertis\w*|media buy\w*|sponsor\w*|billboards?|cpm|campaigns?)\b/.test(s)) v -= 2;
      if (v > 2) sc.push([id, Math.round(v * 10) / 10]);
    });
    // tool names in the sentence ("glean alternative", "langsmith vs langfuse") point at their job
    if (tools) {
      if (NIsrc !== tools) { NI = nameIndex(tools); NIsrc = tools; }
      var named = NI.filter(function (x) { return x.re.test(s); }).map(function (x) { return x.t; });
      o.named = named.map(function (t) { return t.id; });
      if (named.length >= 2 || /\b(vs|versus|compare|alternatives?)\b/.test(s)) o.compare = named.length >= 2 ? o.named.slice(0, 3) : null;
      named.forEach(function (t) { var id = t.jobs && t.jobs[0] && t.jobs[0].id; if (!id) return; var hit = sc.filter(function (x) { return x[0] === id; })[0]; if (hit) hit[1] += 8; else sc.push([id, 8]); });
    }
    // support intent ("support", "tickets", "answer customers", "help desk") outranks channel words like instagram or email: those say where, not what
    if (jobs && jobs.support && /^ support for\b|\b((customer|client|ai|tech|technical|live|chat|email|our|my|answer|handle|automate|for) support|support (agents?|team|inbox|tickets?|bots?|chatbot|requests?|emails?|desk|queue|tools?|software|apps?|platforms?|systems?)|tickets?|help ?desk|(answer|answering|reply to|replying to|respond to) (our |my |the )?(customers?|clients?|buyers?|shoppers?))\b/.test(s2)) {
      var top = sc.reduce(function (m, x) { return Math.max(m, x[1]); }, 0), sh = sc.filter(function (x) { return x[0] === 'support'; })[0];
      if (sh) sh[1] = Math.max(sh[1], top) + 2; else sc.push(['support', Math.max(top, 3) + 2]);
    }
    sc.sort(function (a, b) { return b[1] - a[1]; });
    o.jobs = sc.slice(0, 3).filter(function (x, i) { return i === 0 || x[1] >= sc[0][1] - 2; }).map(function (x) { return x[0]; });
    o.job = o.jobs[0] || null;
    if (o.job && jobs[o.job]) o.side = jobs[o.job].side;
    if (o.people == null) delete o.people; if (o.budget == null) delete o.budget;
    return o;
  }

  // ---------- datasets ----------
  function matchDatasets(profile, ds) {
    var R = ds.filter(function (d) { return !profile.data || d.topic === profile.data; }).map(function (d) {
      var yes = [], ask = [], no = [];
      if (profile.use) { if (d.use.indexOf(profile.use) >= 0) yes.push('use'); else if ((d.cu || []).indexOf(profile.use) >= 0) ask.push('use, with some work'); else no.push('use'); }
      if (profile.region) { if (d.reg.indexOf(profile.region) >= 0) yes.push('region'); else no.push('region'); }
      return { id: d.id, url: d.url, yes: yes, ask: ask, no: no, ours: !!d.own, fit: no.length ? 0 : Math.round(100 * (yes.length + 0.5 * ask.length) / Math.max(1, yes.length + ask.length)) };
    });
    // v2: no own-first tie-break. Ours is labelled, and ties go to the open, agent-readable source
    return R.filter(function (r) { return !r.no.length; }).sort(function (a, b) { return b.fit - a.fit || a.ask.length - b.ask.length || a.id.localeCompare(b.id); });
  }

  return { match: match, parse: parse, costFor: costFor, costText: costText, matchDatasets: matchDatasets, W: W, PRIOR: PRIOR, CAP: CAP, WORKS: WORKS, JOBKW: JOBKW };
});
