/*! lowob globe radar (homepage hero) and site-wide pulse. Option C, 3 Dec 2026.
   Markup: see globe-snippet.html. Styles: lowob-globe.css. No dependencies.
   Data (the 35 picks, descriptors, lowob SYSTEM functions) lives in the constants at the top.
   Fires window event "lowob:radar" with {id,title,url,fn,color} each time the radar locks onto a piece. */
(function () {
'use strict';
class DCLogic { constructor() { this.state = {}; this.props = {}; } setState() {} }

const LR_FB = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 201'><defs><radialGradient id='g' cx='70%25' cy='30%25' r='80%25'><stop offset='0' stop-color='%2339FF14' stop-opacity='.28'/><stop offset='.6' stop-color='%2339FF14' stop-opacity='.04'/><stop offset='1' stop-color='%23080a08' stop-opacity='0'/></radialGradient></defs><rect width='420' height='201' fill='%23080a08'/><rect width='420' height='201' fill='url(%23g)'/></svg>";
const LR_SECTORS = ["AI", "web3", "fintech", "infrastructure", "go-to-market", "enterprise", "media", "community"];
const LR_BTNS = [{"i": 0, "name": "AI", "left": 50.0, "top": 3.2, "c": 3}, {"i": 1, "name": "web3", "left": 83.09, "top": 16.91, "c": 2}, {"i": 2, "name": "fintech", "left": 96.8, "top": 50.0, "c": 2}, {"i": 3, "name": "infrastructure", "left": 83.09, "top": 83.09, "c": 3}, {"i": 4, "name": "go-to-market", "left": 50.0, "top": 96.8, "c": 3}, {"i": 5, "name": "enterprise", "left": 16.91, "top": 83.09, "c": 3}, {"i": 6, "name": "media", "left": 3.2, "top": 50.0, "c": 7}, {"i": 7, "name": "community", "left": 16.91, "top": 16.91, "c": 2}];
const LR_DATA = [{"id": "cb", "type": "series", "sector": "enterprise", "prio": 1, "lead": true, "title": "Build Your Company Brain in 2027", "detail": "Series \u00b7 25 chapters", "url": "/research/company-brain/"}, {"id": "po", "type": "series", "sector": "AI", "prio": 1, "title": "Build Your Personal OS in 2027", "detail": "Series \u00b7 25 chapters", "url": "/research/personal-os/"}, {"id": "cbpre", "type": "research", "sector": "enterprise", "prio": 1, "title": "Company Brain", "detail": "Start here \u00b7 8-minute read", "url": "/research/build-your-company-brain/"}, {"id": "popre", "type": "research", "sector": "AI", "prio": 1, "title": "Personal OS", "detail": "Start here \u00b7 10-minute read", "url": "/research/your-life-is-a-fingerprint/"}, {"id": "bts", "type": "research", "sector": "infrastructure", "prio": 1, "title": "Building the Stack in 2027: Own the Core, Rent the Parts", "detail": "Flagship research", "url": "/research/building-the-stack-2027/"}, {"id": "aicredit", "type": "research", "sector": "AI", "prio": 2, "title": "AI Credit Cost Index, Q1 2027: What One AI Credit and One AI Action Cost", "detail": "Index \u00b7 Q1 2027", "url": "/research/ai-credit-cost-benchmarks-2027/"}, {"id": "posbuilder", "type": "tool", "sector": "AI", "prio": 2, "title": "Personal OS Builder", "detail": "Free tool \u00b7 10 questions", "url": "/cortex/builder/"}, {"id": "stack", "type": "research", "sector": "infrastructure", "prio": 1, "title": "The 2027 Stack Audit", "detail": "Flagship research", "url": "/research/the-2027-stack-audit/"}, {"id": "builder", "type": "tool", "sector": "infrastructure", "prio": 1, "title": "2027 Stack Builder and Tool Directory", "detail": "Free tool \u00b7 573 tools", "url": "/synapse/stack/"}, {"id": "ai27", "type": "outlook", "sector": "AI", "prio": 1, "title": "AI in 2027: The Money Moves From Building to Proving", "detail": "2027 Outlook", "url": "/research/ai-budgets-2027/"}, {"id": "stable27", "type": "outlook", "sector": "fintech", "prio": 2, "title": "Stablecoins in 2027: What Changes on January 18", "detail": "2027 Outlook", "url": "/research/stablecoins-2027-genius-act/"}, {"id": "found27", "type": "outlook", "sector": "go-to-market", "prio": 1, "title": "Being Found in 2027: What AI Answers Actually Cite", "detail": "2027 Outlook", "url": "/research/ai-search-citations-2027/"}, {"id": "tasks", "type": "tool", "sector": "AI", "prio": 2, "title": "What AI Agents Can Do: A Task Directory for Commercial Teams", "detail": "Free directory \u00b7 60 tasks rated", "url": "/research/what-ai-agents-can-do-task-directory/"}, {"id": "renewals", "type": "tool", "sector": "enterprise", "prio": 2, "title": "SaaS Renewal Checker", "detail": "Free tool", "url": "/synapse/renewal-checker/"}, {"id": "b2b27", "type": "outlook", "sector": "go-to-market", "prio": 2, "title": "B2B Buying in 2027: You're Picked Before You're Called", "detail": "2027 Outlook", "url": "/research/b2b-buying-2027/"}, {"id": "ads27", "type": "outlook", "sector": "media", "prio": 2, "title": "Advertising in 2027: When the Answer Becomes the Ad Slot", "detail": "2027 Outlook", "url": "/research/advertising-2027-ai-answers/"}, {"id": "crypto27", "type": "outlook", "sector": "web3", "prio": 2, "title": "Crypto in 2027: Building Without the CLARITY Act", "detail": "2027 Outlook", "url": "/research/crypto-market-structure-2027/"}, {"id": "eb27", "type": "outlook", "sector": "enterprise", "prio": 2, "title": "The Enterprise Brain in 2027: Buyers Pay for Context", "detail": "2027 Outlook", "url": "/research/enterprise-context-layer-2027/"}, {"id": "compute27", "type": "outlook", "sector": "infrastructure", "prio": 2, "title": "Compute in 2027: Power and Memory Set the Pace", "detail": "2027 Outlook", "url": "/research/ai-compute-power-memory-2027/"}, {"id": "comm27", "type": "outlook", "sector": "community", "prio": 2, "title": "Community in 2027: Own the Room, Rent the Feed", "detail": "2027 Outlook", "url": "/research/community-owned-audience-2027/"}, {"id": "sdrindex", "type": "research", "sector": "go-to-market", "prio": 2, "title": "AI SDR Pricing Index, Q1 2027: What AI SDR Tools Charge per Contact", "detail": "Index \u00b7 Q1 2027", "url": "/research/ai-sdr-pricing-compared/"}, {"id": "monbrief", "type": "research", "sector": "AI", "prio": 2, "title": "Monday Morning Brief: December 14, 2026", "detail": "NEWSDESK \u00b7 Issue 1", "url": "/news/monday-brief/2026-12-14/"}, {"id": "calc", "type": "tool", "sector": "media", "prio": 2, "title": "First-Order Contribution: How to Set a Paid Acquisition Ceiling", "detail": "Free calculator", "url": "/research/first-order-contribution-calculator/"}, {"id": "bo-fin", "type": "guide", "sector": "fintech", "prio": 2, "title": "The Build Order for Financial Services and Fintech", "detail": "Playbook", "url": "/research/the-build-order-for-financial-services-and-fintech/"}, {"id": "bo-crypto", "type": "guide", "sector": "web3", "prio": 3, "title": "The Build Order for Crypto and Digital Assets", "detail": "Playbook", "url": "/research/the-build-order-for-crypto-and-digital-assets/"}, {"id": "stophold", "type": "guide", "sector": "media", "prio": 3, "title": "Stop, Hold or Scale? How to Decide What to Do With a Paid Campaign", "detail": "Playbook \u00b7 paid media", "url": "/research/stop-hold-scale-paid-campaign/"}, {"id": "community", "type": "guide", "sector": "community", "prio": 3, "title": "Building a Community That Lasts", "detail": "Guide", "url": "/research/building-a-community-that-lasts/"}, {"id": "roas", "type": "research", "sector": "media", "prio": 2, "title": "When a High-ROAS Campaign Still Loses Money", "detail": "Analysis \u00b7 paid media", "url": "/research/high-roas-negative-contribution/"}, {"id": "dsp", "type": "guide", "sector": "media", "prio": 3, "title": "Managed vs Self-Serve DSP: Which One Fits Your Budget", "detail": "Playbook \u00b7 paid media", "url": "/research/managed-vs-self-serve-dsp/"}, {"id": "agency50k", "type": "research", "sector": "media", "prio": 2, "title": "The Agency You Hired Spent $50K. What Did You Actually Get?", "detail": "Analysis \u00b7 paid media", "url": "/research/the-agency-spent-50k-and-i-have-nothing-to-point-at/"}, {"id": "rfp", "type": "tool", "sector": "media", "prio": 3, "title": "Marketing RFP Template", "detail": "Free template", "url": "/research/marketing-rfp-template/"}, {"id": "judgment", "type": "research", "sector": "AI", "prio": 2, "title": "AI Is Making Execution Cheap. Judgment Is Becoming the Marketing Moat.", "detail": "Research \u00b7 8-minute read", "url": "/research/judgment-is-the-moat/"}, {"id": "deallog", "type": "research", "sector": "enterprise", "prio": 2, "title": "The 2026 AI Deal Log: Who Bought the AI Tools and GTM Software", "detail": "Deal log \u00b7 42 deals", "url": "/research/ai-deal-log-2026/"}, {"id": "attrib", "type": "research", "sector": "media", "prio": 2, "title": "Attribution vs Incrementality: What Did Your Marketing Actually Cause?", "detail": "Research \u00b7 7-minute read", "url": "/research/attribution-vs-incrementality/"}, {"id": "positioning", "type": "research", "sector": "go-to-market", "prio": 2, "title": "Positioning for Complex Markets", "detail": "Research \u00b7 9-minute read", "url": "/research/positioning-for-complex-markets/"}, {"id": "bo-ind", "type": "guide", "sector": "infrastructure", "prio": 3, "title": "The Build Order for Industrial Distribution", "detail": "Playbook \u00b7 13-minute read", "url": "/research/the-build-order-for-industrial-distribution/"}, {"id": "confroi", "type": "tool", "sector": "media", "prio": 3, "title": "Conference ROI Calculator", "detail": "Free calculator", "url": "/research/ground-control/conference-roi/"}, {"id": "nlrates", "type": "research", "sector": "media", "prio": 3, "title": "Newsletter Sponsorship Rates in 2027: CPMs and Flat Fees", "detail": "Research \u00b7 12-minute read", "url": "/research/newsletter-sponsorship-rates/"}, {"id": "token", "type": "research", "sector": "web3", "prio": 2, "title": "Token or No Token", "detail": "Research", "url": "/research/token-or-no-token/"}, {"id": "events27", "type": "research", "sector": "community", "prio": 3, "title": "groundcontrol Events Index, Q1 2027", "detail": "Index \u00b7 285 events", "url": "/research/ground-control/events-index-q1-2027/"}, {"id": "top100ai", "type": "research", "sector": "AI", "prio": 3, "title": "The Top 100 AI Companies to Watch in 2027, by Category", "detail": "Top 100 \u00b7 ten groups", "url": "/research/top-100-ai-companies-2027/"}];
const LC_DESC = {"cb": "How to build the shared layer your people and agents work from, one part at a time.", "stack": "What to keep, cut and connect in the commercial stack before next year.", "builder": "Pick tools by job and put together your 2027 stack, free.", "ai27": "Where AI budgets go next, and what buyers will ask you to prove.", "stable27": "What the new US rules mean for issuers, exchanges and the companies that pay with them.", "found27": "Which sources AI answers pull from, and what it takes to be one of them.", "tasks": "What AI agents can do today, listed task by task.", "b2b27": "Most buyers have a shortlist before they talk to sales. How to be on it.", "ads27": "Paid placement is moving into AI answers. What that does to search budgets.", "crypto27": "What to build in crypto without waiting for the CLARITY Act.", "eb27": "Why enterprise buyers will pay for context as well as models.", "compute27": "Why power and memory, as much as chips, decide what gets built next year.", "comm27": "Why to own the room where your community meets and treat social feeds as rented.", "calc": "Work out what each channel actually added, free.", "bo-fin": "What to build first, and in what order, for financial services and fintech.", "roas": "How a campaign can show strong ROAS and still lose money.", "agency50k": "A clearer way to ask what a marketing agency delivered and what to improve next.", "bo-crypto": "What to build first, and in what order, for crypto and digital assets.", "stophold": "A simple way to decide whether to stop, hold or scale a paid campaign.", "community": "How to build a community that is still active a year later.", "rfp": "A ready-to-use template for briefing and hiring a marketing partner.", "judgment": "When every team can produce more with AI, output stops being an advantage.", "attrib": "Attribution assigns credit for conversions. Incrementality tests what the spend caused.", "positioning": "How to position a B2B offer when buying committees are large and the main rival is no decision.", "bo-ind": "How a distributor should sequence an AI build: quoting, ERP and the data that supports it.", "token": "Whether a crypto product needs a token at all, and what changes if it has one.", "po": "How to build a personal AI setup you own, from your calendar to your health records, with a firewall from work.", "cbpre": "Your company already has a brain. It's just scattered. The plain-English version, with five things to do this week.", "popre": "Your life is a fingerprint. Build one that fits, instead of buying one that doesn't.", "bts": "What your company should own, what it should rent, and a seven-pass audit to tell the two apart.", "posbuilder": "Answer ten quick questions and get a starting setup for your personal OS, with the option to go deeper.", "aicredit": "What one AI credit and one resolved AI action list at across the big business apps, on a fixed method with a free CSV.", "renewals": "Sort each software contract by exposure before it renews, with notice dates, a 90-day calendar and a build-versus-buy check.", "sdrindex": "What AI SDR tools list per contact at 1,000 contacts a month, nine vendors on one method, with a free CSV.", "monbrief": "Issue 1: the FDIC's GENIUS Act rule, the Supreme Court on newsletter subscribers, Anthropic's delayed run, and the week ahead day by day.", "dsp": "What a managed DSP desk adds over self-serve, the minimums each DSP publishes, and where a fee stops paying for itself.", "deallog": "42 AI tool and GTM software deals from 2026 in one sourced table, with dates, prices where published, and what changes for buyers.", "confroi": "Compare two 2027 conferences on trip cost, qualified meetings, win rate and profit per win, free in your browser.", "nlrates": "How newsletter CPMs and flat fees work, published placement prices, tier ratios and how to test a sponsorship.", "events27": "285 conferences on the 2027 calendar, 247 with dates confirmed by the organizer, by month, region and sector.", "top100ai": "100 AI companies in ten groups, from model labs to GPU clouds, evals and AI billing, with the 2026 deals for each."};
const LC_FNMAP = {"cb": "Strategy", "ai27": "Strategy", "stable27": "Strategy", "tasks": "Strategy", "crypto27": "Strategy", "eb27": "Strategy", "compute27": "Strategy", "found27": "Growth", "comm27": "Growth", "community": "Growth", "ads27": "Distribution", "calc": "Distribution", "roas": "Distribution", "agency50k": "Distribution", "stophold": "Distribution", "rfp": "Distribution", "stack": "Revenue", "builder": "Revenue", "b2b27": "Revenue", "bo-fin": "Revenue", "bo-crypto": "Revenue", "judgment": "Strategy", "attrib": "Growth", "positioning": "Strategy", "bo-ind": "Revenue", "token": "Strategy", "po": "Strategy", "cbpre": "Strategy", "popre": "Strategy", "bts": "Strategy", "posbuilder": "Strategy", "aicredit": "Revenue", "renewals": "Revenue", "sdrindex": "Revenue", "monbrief": "Strategy", "dsp": "Distribution", "deallog": "Strategy", "confroi": "Distribution", "nlrates": "Distribution", "events27": "Growth", "top100ai": "Strategy"};
const LC_X = {"cb": ["Leaders planning company AI", "25 chapters and one build plan"], "stack": ["Teams reviewing tools for 2027", "A keep, cut and connect list"], "builder": ["Anyone choosing commercial tools", "A stack you can save and share"], "ai27": ["Founders and budget owners", "Where AI money goes next"], "stable27": ["Issuers, exchanges and payment teams", "What changes, and when"], "found27": ["Marketing and content leads", "How to get cited in AI answers"], "tasks": ["Teams scoping a first agent", "The tasks agents can take on now"], "b2b27": ["Sales and marketing leads", "How to get on the shortlist"], "ads27": ["Media and search buyers", "What it means for search budgets"], "crypto27": ["Crypto founders and operators", "What to build now"], "eb27": ["Enterprise buyers and vendors", "Where the value moves"], "compute27": ["Infrastructure and AI buyers", "What sets the pace next year"], "comm27": ["Community and brand leads", "Where to keep your community"], "calc": ["Anyone running paid media", "Each channel's real contribution"], "bo-fin": ["Financial services and fintech teams", "A build order to follow"], "roas": ["Paid media owners", "How to spot a campaign that loses money"], "agency50k": ["Anyone paying an agency", "Questions to ask before renewing"], "bo-crypto": ["Crypto and digital asset teams", "A build order to follow"], "stophold": ["Paid campaign owners", "A clear stop, hold or scale call"], "community": ["Founders and community leads", "What keeps a community active"], "rfp": ["Teams hiring a marketing partner", "A template you can send today"], "judgment": ["Marketing and brand leads", "Where the edge moves when output is cheap"], "attrib": ["Anyone measuring marketing", "Which method answers which question"], "positioning": ["B2B founders and marketers", "How to win against no decision"], "bo-ind": ["Distributors and their operations teams", "A build order to follow"], "token": ["Crypto founders", "A clearer token decision"], "po": ["Anyone setting up AI for their own life", "25 chapters and a free builder"], "cbpre": ["Founders and small teams", "Five things to do this week"], "popre": ["Anyone curious about a personal AI setup", "Where to start, in plain words"], "bts": ["Teams reviewing tools for 2027", "An own-or-rent list for every part"], "posbuilder": ["Anyone planning a personal OS", "A starter plan you can save"], "aicredit": ["Teams budgeting for AI credits", "A price per credit and per action"], "renewals": ["Teams facing 2027 software renewals", "A renewal map and a 90-day calendar"], "sdrindex": ["Sales leads pricing an AI SDR", "A cost per contact to compare"], "monbrief": ["Operators selling into AI, fintech, crypto and GTM", "The week in one five-minute read"], "dsp": ["Anyone buying programmatic media", "Which buying setup fits your budget"], "deallog": ["Buyers whose vendors changed hands", "Who bought what, and when"], "confroi": ["Anyone deciding which trip to take", "An expected return for each event"], "nlrates": ["Marketers buying newsletter placements", "What a fair rate looks like"], "events27": ["Teams planning 2027 event budgets", "Every event in one index, with a CSV"], "top100ai": ["Buyers and founders tracking AI vendors", "Who owns what after 2026"]};
const LC_FNS = ['Strategy', 'Growth', 'Distribution', 'Revenue'];
const LC_FNC = { Strategy: '168,121,255', Growth: '35,216,255', Distribution: '255,66,208', Revenue: '255,107,53' };
const LC_FNHEX = { Strategy: '#a879ff', Growth: '#23d8ff', Distribution: '#ff42d0', Revenue: '#ff6b35' };
const LC_COUNT = {}; LC_FNS.forEach((f) => { LC_COUNT[f] = Object.values(LC_FNMAP).filter((v) => v === f).length; });
const LC_PCOUNT = { 1: 0, 2: 0, 3: 0 }; LR_DATA.forEach((d) => { LC_PCOUNT[d.prio || 2]++; });
const LR_BANDS = [[0, 0.19], [7, 0.3], [30, 0.5], [90, 0.74], [365, 1]];
const LR_RINGS = ['', '', '', ''];
const LR_PRIO = { 1: 18, 2: 60, 3: 200 };
const LR_TL = { research: 'Research', outlook: 'Outlook call', series: 'Series', tool: 'Free tool', guide: 'Playbook' };
const LR_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const LR_TILT = Math.PI / 2 - 0.32;
const LR_TILT_COS = Math.cos(LR_TILT);
const LR_TILT_SIN = Math.sin(LR_TILT);
const LR_ROLL_COS = Math.cos(0.41);
const LR_ROLL_SIN = Math.sin(0.41);
const MAX_GLOBE_BITMAP = 1200;
const WASH_SCALE = 0.5;
const WASH_FRAME_MS = 50;
function lrRadius(days) { days = Math.abs(days); for (let i = 1; i < LR_BANDS.length; i++) { if (days <= LR_BANDS[i][0]) { const a = LR_BANDS[i - 1], b = LR_BANDS[i]; return a[1] + (b[1] - a[1]) * (days - a[0]) / (b[0] - a[0]); } } return 1; }
function lrHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967295; }
function lrNorm(a) { a %= Math.PI * 2; return a < 0 ? a + Math.PI * 2 : a; }
function lrParse(iso) { const p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
class Component extends DCLogic {
  componentDidMount() {
    this.timer = setInterval(() => { if (!(this.state && this.state.paused) && !(this.syncAt && performance.now() - this.syncAt < 7000)) this.step(1); }, 3800);
    this.revealSetup();
  }
  revealSetup() {
    const els = Array.from(document.querySelectorAll('section.rv'));
    if (!('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { els.forEach((e) => e.classList.add('in')); return; }
    this.io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); this.io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((e) => this.io.observe(e));
    const chk = () => els.forEach((e) => { if (!e.classList.contains('in') && e.getBoundingClientRect().top < window.innerHeight * 0.95) e.classList.add('in'); });
    this.rvT = setInterval(chk, 400); window.addEventListener('scroll', chk, { passive: true }); chk();
  }
  step(d) {
    if (!this.cLoop) return;
    const N = this.cN, i = (this.state && this.state.i) || 0;
    if (d < 0 && i === 0) { this.setState({ i: N, still: true }); requestAnimationFrame(() => requestAnimationFrame(() => this.setState({ i: N - 1, still: false }))); return; }
    if (i >= N) return;
    this.setState({ i: i + d, still: false });
  }
  cFilter(all) {
    const f = this.state && this.state.flt;
    const list = !f ? all.filter((c) => c.feat) : all.filter((c) => f.k === 'fn' ? c.fn === f.v : f.k === 'mk' ? c.mk.indexOf(f.v) >= 0 : c.se === f.v);
    this.cN = list.length; this.cLoop = list.length > 3; this.cardTitles = list.map((c) => c.title);
    const hl = (this.state && this.state.hl != null) ? this.state.hl : -1;
    return (this.cLoop ? list.concat(list.slice(0, 3)) : list).map((c, n) => { const on = (n % list.length) === hl; return { ...c, key: (f ? f.k + f.v : 'all') + n, bd: on ? ((this.state && this.state.hlc) || '#39FF14') : '#2c2c2c', glow: on ? '0 0 0 1px ' + ((this.state && this.state.hlc) || '#39FF14') + ', 0 0 28px ' + ((this.state && this.state.hlc) || '#39FF14') + '44' : 'none', onr: on ? 'inline-flex' : 'none' }; });
  }
  pickF(k, v) { const f = this.state && this.state.flt; const same = f && f.k === k && f.v === v; this.setState({ flt: v && !same ? { k, v } : null, i: 0, still: true }); }
  componentWillUnmount() {
    clearInterval(this.timer);
    clearInterval(this.rvT);
    this.io?.disconnect();
    this.lrObserver?.disconnect();
    this.wsObserver?.disconnect();
    this.lrDead = true;
    cancelAnimationFrame(this.lrRaf);
    if (this.lrOnResize) window.removeEventListener('resize', this.lrOnResize);
    if (this.lrOnVisibility) document.removeEventListener('visibilitychange', this.lrOnVisibility);
    if (this.lrOnMotion) this.lrMotion.removeEventListener('change', this.lrOnMotion);
  }
  lrBuild() {
    const now = new Date(), t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()), step = Math.PI / 4;
    this.lrItems = LR_DATA.map((it) => {
      const s = LR_SECTORS.indexOf(it.sector);
      const dated = !!it.date, date = dated ? lrParse(it.date) : null;
      const days = dated ? Math.round((date - t0) / 864e5) : LR_PRIO[it.prio || 2];
      if (dated && days < 0) return null;
      const spread = (lrHash(it.id) - 0.5) * step * 0.72;
      return { raw: it, sector: s, date, dated, days, angle: lrNorm(-Math.PI / 2 + s * step + spread), r: Math.min(0.97, Math.max(0.19, lrRadius(days) + (lrHash(it.id + 'r') - 0.5) * 0.04)), energy: 0, x: 0, y: 0 };
    }).filter(Boolean);
    this.lrItems.sort((a, b) => ((b.raw.lead ? 1 : 0) - (a.raw.lead ? 1 : 0)) || (Math.abs(a.days) - Math.abs(b.days)));
    this.lrSweep = -Math.PI / 2; this.lrLockSince = 0; this.lrHover = 0; this.lrFilter = null;
    this.lrSpin = 0;
    this.lrSpinCos = 1;
    this.lrSpinSin = 0;
    this.lrReticle = { x: 0, y: 0, s: 40 }; this.lrFlip = false;
    this.lrReduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  lrWhen(it) {
    if (it.dated) { const d = it.days; return it.date.getDate() + ' ' + LR_MONTHS[it.date.getMonth()] + ' · ' + (d === 0 ? 'today' : d === 1 ? 'tomorrow' : 'in ' + d + ' days'); }
    return { outlook: 'Read the call', series: 'Start reading', tool: 'Use it free', guide: 'Read the playbook' }[it.raw.type] || 'Read';
  }
  lrVisible() { const f = this.lrFilter; return f == null ? this.lrItems : this.lrItems.filter((i) => i.sector === f); }
  lrSetLock(it, t) {
    if (!it) return;
    const first = !this.lrLock;
    this.lrLock = it; this.lrLockSince = t; it.energy = Math.max(it.energy, 0.9);
    if (first) { this.lrReticle.x = it.x; this.lrReticle.y = it.y; }
    this.lrReticle.s = 56; this.lrFlip = !this.lrFlip;
    const v = this.lrVisible(), idx = v.indexOf(it) + 1;
    this.lrSync(it);
    const fn = LC_FNMAP[it.raw.id] || 'Strategy', xx = LC_X[it.raw.id] || [];
    const picked = this.lrPicked();
    this.setState({ hlc: picked ? LC_FNHEX[fn] : '#39FF14', lr: { meta: LR_TL[it.raw.type] + ' · ' + it.raw.sector + ' · ' + fn + ' · ' + idx + ' of ' + v.length, title: it.raw.title, detail: it.raw.detail, when: this.lrWhen(it) + '  →', sector: it.sector, edge: '#f3f3ef', flip: this.lrFlip, c: LC_FNC[fn], fn, desc: LC_DESC[it.raw.id] || '', x: xx[0] ? 'For: ' + xx[0] + '   ·   You get: ' + xx[1] : '' } });
  }
  lrSync(it) {
    const titles = this.cardTitles || [];
    const k = titles.findIndex((t) => t.slice(0, 24) === it.raw.title.slice(0, 24));
    if (k < 0) { if (this.state && this.state.hl >= 0) this.setState({ hl: -1 }); return; }
    this.syncAt = performance.now();
    if (this.state && this.state.paused) { this.setState({ hl: k }); return; }
    this.setState({ i: k, still: false, hl: k });
  }
  lrSetFilter(i) {
    this.lrFilter = this.lrFilter === i ? null : i;
    this.setState({ lrFilter: this.lrFilter });
    const v = this.lrVisible(); if (v.length) this.lrSetLock(v[0], performance.now());
  }
  lrResize() {
    const c = this.lrCanvas; if (!c) return;
    const w = c.parentElement.clientWidth;
    if (!w) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2, MAX_GLOBE_BITMAP / w);
    this.lrFrameMs = window.innerWidth <= 760 ? 32 : 15;
    this.lrSize = w; this.lrDpr = dpr; c.width = w * dpr; c.height = w * dpr;
    this.lrCx = w / 2; this.lrCy = w / 2; this.lrR = w * 0.4; this.lrSR = w * 0.335; this.lrD = this.lrSR * 3.4;
    if (!this.lrFib) { this.lrFib = []; const N = 1800, ga = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < N; i++) { const y = 1 - (i + 0.5) / N * 2, r = Math.sqrt(1 - y * y), th = ga * i; this.lrFib.push({ v: [r * Math.cos(th), y, r * Math.sin(th)], k: Math.round(lrNorm(th + Math.PI / 2) / (Math.PI / 4)) % 8 }); } }
    if (!this.lrPlaced) { this.lrPlaced = true; const step = Math.PI / 4; for (let k = 0; k < 8; k++) { const c0 = -Math.PI / 2 + k * step, grp = this.lrItems.filter((it) => it.sector === k).sort((a, b) => (a.raw.prio || 2) - (b.raw.prio || 2)), n = grp.length; grp.forEach((it, j) => { it.glon = c0 + (n > 1 ? (j % 2 ? 1 : -1) * step * 0.2 : 0); it.glat = Math.asin(0.8 - 1.6 * (j + 0.5) / n); }); } }
    this.lrItems.forEach((it) => { const p = this.lrS(it.glon, it.glat, this.lrSR); it.x = p[0]; it.y = p[1]; it.sc = p[3]; });
    if (this.lrLock) { this.lrReticle.x = this.lrLock.x; this.lrReticle.y = this.lrLock.y; }
    this.wsResize();
  }
  lrP(x, y, z) {
    const turnedX = x * this.lrSpinCos - z * this.lrSpinSin;
    const turnedZ = x * this.lrSpinSin + z * this.lrSpinCos;
    const depth = y * LR_TILT_COS - turnedZ * LR_TILT_SIN;
    const tiltedY = y * LR_TILT_SIN + turnedZ * LR_TILT_COS;
    const scale = this.lrD / (this.lrD + depth);
    return [this.lrCx + (turnedX * LR_ROLL_COS - tiltedY * LR_ROLL_SIN) * scale,
            this.lrCy + (turnedX * LR_ROLL_SIN + tiltedY * LR_ROLL_COS) * scale, -depth, scale];
  }
  lrS(lon, lat, r) { return this.lrP(Math.cos(lat) * Math.cos(lon) * r, -Math.sin(lat) * r, Math.cos(lat) * Math.sin(lon) * r); }
  lrFn(it) { return LC_FNMAP[it.raw.id] || 'Strategy'; }
  lrPicked() { return !!this.lrLock; }
  lrFrame(t) {
    if (this.lrDead || this.lrReduced || document.hidden) {
      this.lrRaf = 0;
      return;
    }
    if (this.lrOnscreen && (this.lrLast == null || t - this.lrLast >= this.lrFrameMs)) {
      const dt = this.lrLast == null ? 0 : Math.min(0.05, (t - this.lrLast) / 1000);
      this.lrLast = t;
      this.lrT = (this.lrT || 0) + dt * 0.6;
      this.lrSpin += dt * 0.08;
      this.lrSpinCos = Math.cos(this.lrSpin);
      this.lrSpinSin = Math.sin(this.lrSpin);
      const la = 1.25 * Math.sin(this.lrT * 0.24), prev = this.lrLa == null ? la : this.lrLa; this.lrLa = la; this.lrDir = la >= prev ? 1 : -1; this.lrPh = 0;
      const crossed = []; this.lrItems.forEach((it) => { if ((la - it.glat) * (prev - it.glat) < 0) { it.energy = 1; if ((it.dz || 0) > -this.lrSR * 0.2) crossed.push(it); } it.energy *= Math.exp(-dt / 3.6); });
      if (t > this.lrHover && t - this.lrLockSince > 4200) { const v = this.lrVisible(); for (let i = 0; i < crossed.length; i++) if (v.indexOf(crossed[i]) >= 0) { this.lrSetLock(crossed[i], t); break; } }
      this.lrDraw(t);
    }
    if (this.wsLast == null || t - this.wsLast >= WASH_FRAME_MS - 1) {
      this.wsDraw(t);
      this.wsLast = t;
    }
    this.lrRaf = requestAnimationFrame((n) => this.lrFrame(n));
  }
  lrLat(la, r) { const pts = []; for (let i = 0; i <= 96; i++) pts.push(this.lrS(i / 96 * Math.PI * 2, la, r || this.lrSR)); return pts; }
  lrSpoke(lon) { const pts = []; for (let i = 0; i <= 40; i++) pts.push(this.lrS(lon, -Math.PI / 2 + i / 40 * Math.PI, this.lrSR)); return pts; }
  lrPath(ctx, points, color, alpha, width = 1) {
    // Join adjacent segments with similar depth so each line needs only a few strokes.
    let band = -1;
    const stroke = () => {
      const strength = band === 0 ? 0.18 : 0.55 + 0.45 * (band - 0.5) / 6;
      ctx.strokeStyle = `rgba(${color},${alpha * strength})`;
      ctx.stroke();
    };
    ctx.lineWidth = width;
    for (let i = 1; i < points.length; i++) {
      const before = points[i - 1];
      const after = points[i];
      const depth = (before[2] + after[2]) / (2 * this.lrSR);
      const nextBand = depth < 0 ? 0 : Math.min(6, Math.floor(depth * 6) + 1);
      if (band !== nextBand) {
        if (band >= 0) stroke();
        band = nextBand;
        ctx.beginPath();
        ctx.moveTo(before[0], before[1]);
      }
      ctx.lineTo(after[0], after[1]);
    }
    if (band >= 0) stroke();
    ctx.lineWidth = 1;
  }
  lrLoops(ctx, front) {
    const SR = this.lrSR, T = this.lrT || 0, lf = this.lrLock ? this.lrFn(this.lrLock) : '';
    [['Strategy', 1.16, 1.05, 0.35, 0.03], ['Growth', 1.25, -0.8, 0.95, -0.025], ['Distribution', 1.34, 0.5, -1.05, 0.02], ['Revenue', 1.43, -1.2, -0.3, -0.018]].forEach(([fn, rf, tx0, tz, sp]) => {
      const r = SR * rf, tx = tx0 + T * sp, col = LC_FNC[fn], on = fn === lf, sg = sp > 0 ? 1 : -1;
      const sinX = Math.sin(tx), cosX = Math.cos(tx), sinZ = Math.sin(tz), cosZ = Math.cos(tz);
      const pt = (phase) => {
        const x = Math.cos(phase) * r, z = Math.sin(phase) * r;
        const y = x * sinZ;
        return this.lrP(x * cosZ, y * cosX - z * sinX, y * sinX + z * cosX);
      };
      let prev = pt(0);
      let drawing = false;
      ctx.lineWidth = on ? 1.7 : 1;
      ctx.strokeStyle = `rgba(${col},${(on ? 0.9 : 0.3) * (front ? 1 : 0.4)})`;
      ctx.beginPath();
      for (let i = 1; i <= 120; i++) {
        const point = pt(i / 120 * Math.PI * 2);
        const visible = ((point[2] + prev[2]) >= 0) === front;
        if (visible) {
          if (!drawing) ctx.moveTo(prev[0], prev[1]);
          ctx.lineTo(point[0], point[1]);
        }
        drawing = visible;
        prev = point;
      }
      ctx.stroke();
      ctx.lineWidth = 1; const cph = T * (on ? 0.55 : 0.28) * sg + tz * 3;
      for (let k = 0; k < 12; k++) { const p = pt(cph - sg * k * 0.028); if ((p[2] >= 0) !== front) continue; ctx.fillStyle = 'rgba(' + col + ',' + ((on ? 1 : 0.5) * (1 - k / 12)) + ')'; ctx.beginPath(); ctx.arc(p[0], p[1], (on ? 2.8 : 1.8) * (1 - k / 16), 0, Math.PI * 2); ctx.fill(); }
    });
  }
  lrBoost(x, y, t) { const L = this.lrLock; if (!L) return 0; const d = Math.hypot(x - L.x, y - L.y), per = 5600, fin = Math.min(1, (t - (this.lrLockSince || 0)) / 1200); let b = 0; for (let k = 0; k < 2; k++) { const a = (t % per) + k * per, rr = 10 + a * 0.09, dd = (d - rr) / 55; b = Math.max(b, Math.exp(-dd * dd) * Math.exp(-a / 1600)); } const beat = Math.exp(-(t % per) / 900); b = Math.max(b, Math.exp(-(d * d) / (70 * 70)) * (0.35 + 0.65 * beat)); return b * fin; }
  // the surface: dense round dots. They take the color of the featured piece as waves pass, and light green under the scan line
  lrDots(ctx, t, fc, litS, SR) {
    const N = this.lrSize < 480 ? 2100 : 4200;
    if (!this.lrPts || this.lrPts.length !== N) { this.lrPts = []; const ga = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < N; i++) { const y = 1 - (i + 0.5) / N * 2, r = Math.sqrt(1 - y * y), th = ga * i, h = Math.sin(i * 127.1) * 43758.5453; this.lrPts.push({ x: r * Math.cos(th), y, z: r * Math.sin(th), la: -Math.asin(y), k: Math.round(lrNorm(th + Math.PI / 2) / (Math.PI / 4)) % 8, h: h - Math.floor(h) }); } }
    const T = this.lrT || 0, L = this.lrLock, la = this.lrLa == null ? 9 : this.lrLa, B = {}, base = this.lrSize / 736 * 0.98, age = L ? (t - (this.lrLockSince || 0)) / 1000 : 0;
    let lx = 0, ly = 0, lz = 0; if (L) { lx = Math.cos(L.glat) * Math.cos(L.glon); ly = -Math.sin(L.glat); lz = Math.cos(L.glat) * Math.sin(L.glon); }
    const put = (c, a, x, y, r) => { const key = c + '|' + Math.max(1, Math.min(10, Math.round(a * 10))); (B[key] || (B[key] = [])).push(x, y, r); };
    for (const q of this.lrPts) {
      const n = (Math.sin(q.x * 4.2 + T * 0.8) + Math.sin(q.y * 5.1 - T * 0.6 + q.z * 2) + Math.sin(q.z * 4.6 + T * 0.7 + q.x * 1.5)) / 3, hill = Math.max(0, n - 0.12);
      const dl = L ? Math.acos(Math.max(-1, Math.min(1, q.x * lx + q.y * ly + q.z * lz))) : 9;
      const ring = Math.exp(-Math.pow((dl - age * 0.55) / 0.16, 2)) * Math.max(0, 1 - age / 5.5), near = Math.exp(-dl * dl / 0.1);
      const p = this.lrP(q.x * SR, q.y * SR, q.z * SR), dz = p[2] / SR, sc = Math.exp(-Math.pow((q.la - la) / 0.1, 2));
      if (dz < 0) { if (q.h < 0.5) put('255,255,255', 0.13, p[0], p[1], base * 0.7); continue; }
      const tint = Math.max(ring, near, q.k === litS ? 0.5 : 0, hill * 1.5 - q.h * 0.35), tw = 0.75 + 0.25 * Math.sin(t / 700 + q.h * 40);
      if (sc > 0.35) put('57,255,20', 0.35 + 0.6 * sc, p[0], p[1], base * (1 + 0.6 * sc) * p[3]);
      else if (tint > 0.3) put(fc, 0.35 + 0.35 * dz + 0.4 * tint, p[0], p[1], base * (1 + 0.55 * tint) * p[3]);
      else put('255,255,255', (0.26 + 0.56 * dz) * tw, p[0], p[1], base * (0.85 + 0.25 * dz) * p[3]);
    }
    for (const key in B) { const [c, a] = key.split('|'), b = B[key]; ctx.fillStyle = 'rgba(' + c + ',' + a / 10 + ')'; ctx.beginPath(); for (let i = 0; i < b.length; i += 3) { ctx.moveTo(b[i] + b[i + 2], b[i + 1]); ctx.arc(b[i], b[i + 1], b[i + 2], 0, 6.2832); } ctx.fill(); }
  }
  lrDraw(t) {
    const ctx = this.lrCtx, d = this.lrDpr, cx = this.lrCx, cy = this.lrCy, w = this.lrSize, SR = this.lrSR, step = Math.PI / 4;
    if (!ctx || !w) return;
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, w);
    this.lrItems.forEach((it) => { const p = this.lrS(it.glon, it.glat, SR); it.x = p[0]; it.y = p[1]; it.sc = p[3]; it.dz = p[2]; });
    for (const { el, b } of this._btns) {
      const [x, y, depth] = this.lrS(-Math.PI / 2 + b.i * step, 0, SR);
      const dx = x - cx, dy = y - cy;
      const scale = w * 0.465 / Math.hypot(dx, dy);
      el.style.transform = `translate(${dx * scale}px, ${dy * scale}px) translate(-50%, -50%)`;
      el.toggleAttribute('data-lg-back', depth < 0);
    }
    const L = this.lrLock, fc = (L && this.lrPicked()) ? LC_FNC[this.lrFn(L)] : '57,255,20', litS = this.lrFilter != null ? this.lrFilter : (L ? L.sector : -1);
    ctx.beginPath(); ctx.arc(cx, cy, SR, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.stroke();
    this.lrLoops(ctx, false);
    this.lrDots(ctx, t, fc, litS, SR);
    for (let k = 0; k < 8; k++) this.lrPath(ctx, this.lrSpoke(-Math.PI / 2 + k * step + step / 2), '255,255,255', 0.3);
    if (litS >= 0) this.lrPath(ctx, this.lrSpoke(-Math.PI / 2 + litS * step), fc, 0.85, 1.4);
    ctx.font = '10px Arial,Helvetica,sans-serif'; ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    [-1.05, -0.52, 0, 0.52, 1.05].forEach((la) => this.lrPath(ctx, this.lrLat(la), '255,255,255', 0.34));
    { const ms = SR * 0.15 / 33; for (let b = 0; b < 8; b++) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(b * step); ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.fillRect(-3 * ms, -29 * ms, 6 * ms, 22 * ms); ctx.restore(); }
      const Lk = this.lrLock; if (Lk) { const tgt = Math.atan2(Lk.x - cx, -(Lk.y - cy)); if (this.lrNeedle == null) this.lrNeedle = tgt; let dA = tgt - this.lrNeedle; dA = Math.atan2(Math.sin(dA), Math.cos(dA)); this.lrNeedle += dA * 0.06;
        const dist = Math.hypot(Lk.x - cx, Lk.y - cy), tip = 31 * ms; ctx.save(); ctx.translate(cx, cy); ctx.rotate(this.lrNeedle);
        if (dist > tip + 8 && Math.abs(dA) < 0.25) { const gl = ctx.createLinearGradient(0, -tip, 0, -(dist - 10)); gl.addColorStop(0, 'rgba(' + fc + ',0.75)'); gl.addColorStop(1, 'rgba(' + fc + ',0.05)'); ctx.strokeStyle = gl; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, -tip); ctx.lineTo(0, -(dist - 10)); ctx.stroke(); }
        ctx.shadowColor = 'rgba(' + fc + ',0.7)'; ctx.shadowBlur = 8; ctx.fillStyle = 'rgb(' + fc + ')'; ctx.fillRect(-3.4 * ms, -31 * ms, 6.8 * ms, 25 * ms); ctx.restore(); } }
    if (!this.lrReduced && this.lrLa != null) { const dr = this.lrDir || 1; [0, 0.07, 0.14].forEach((lag, i) => { const l = this.lrLa - dr * lag; if (Math.abs(l) >= Math.PI / 2) return; if (!i) { ctx.shadowColor = 'rgba(57,255,20,0.6)'; ctx.shadowBlur = 4; } this.lrPath(ctx, this.lrLat(l), '57,255,20', i ? 0.26 / i : 0.74, i ? 1 : 2); ctx.shadowBlur = 0; }); }
    const vis = this.lrVisible();
    this.lrItems.slice().sort((a, b) => (a.dz || 0) - (b.dz || 0)).forEach((it) => {
      const on = vis.indexOf(it) >= 0, e = this.lrReduced ? 0.55 : it.energy, back = (it.dz || 0) < 0, isNeon = it.raw.type === 'tool' || it.raw.type === 'outlook' || it.raw.type === 'series', alpha = on ? (back ? 0.22 + 0.3 * e : 1) : 0.08, isLock = it === L; if (on && !back) { ctx.shadowColor = isNeon ? 'rgba(57,255,20,0.7)' : 'rgba(255,255,255,0.6)'; ctx.shadowBlur = 3; }
      const ty = it.raw.type, col = (ty === 'tool' || ty === 'outlook' || ty === 'series') ? '57,255,20' : '255,255,255', x = it.x, y = it.y;
      if (on && e > 0.15) { const gg = ctx.createRadialGradient(x, y, 0, x, y, 14); gg.addColorStop(0, 'rgba(' + col + ',' + (0.35 * e) + ')'); gg.addColorStop(1, 'rgba(' + col + ',0)'); ctx.fillStyle = gg; ctx.fillRect(x - 14, y - 14, 28, 28); }
      ctx.fillStyle = 'rgba(' + col + ',' + (isLock ? 1 : alpha) + ')'; ctx.strokeStyle = ctx.fillStyle;
      const sz = (isLock ? 4.8 : 4.4 - (it.raw.prio || 2) * 0.55) * (it.sc || 1);
      if (ty === 'tool') ctx.fillRect(x - sz, y - sz, sz * 2, sz * 2);
      else if (ty === 'guide') { ctx.lineWidth = 1.4; ctx.strokeRect(x - sz, y - sz, sz * 2, sz * 2); ctx.lineWidth = 1; }
      else if (ty === 'outlook' || ty === 'series') { ctx.beginPath(); ctx.arc(x, y, sz + 0.6, 0, Math.PI * 2); ctx.lineWidth = 1.8; ctx.stroke(); ctx.lineWidth = 1; }
      else { ctx.beginPath(); ctx.arc(x, y, sz - 0.6, 0, Math.PI * 2); ctx.fill(); }
      ctx.shadowBlur = 0;
    });
    this.lrLoops(ctx, true);
    if (L) {
      const rt = this.lrReticle; rt.x += (L.x - rt.x) * 0.18; rt.y += (L.y - rt.y) * 0.18; rt.s += (18 - rt.s) * 0.14;
      if (this.lrReduced) { rt.x = L.x; rt.y = L.y; rt.s = 18; }
      const h = rt.s / 2, c = 5; ctx.strokeStyle = 'rgb(' + fc + ')'; ctx.lineWidth = 1.3; ctx.beginPath();
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((q) => { const x0 = rt.x + q[0] * h, y0 = rt.y + q[1] * h; ctx.moveTo(x0, y0 - q[1] * c); ctx.lineTo(x0, y0); ctx.lineTo(x0 - q[0] * c, y0); });
      ctx.stroke(); ctx.lineWidth = 1;
    }
  }
  wsAttach(canvas) {
    this.wsCanvas = canvas;
    this.wsCtx = canvas.getContext('2d');
    this.wsResize();
  }

  wsResize() {
    const canvas = this.wsCanvas;
    if (!canvas?.parentElement || !this.lrCanvas) return;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    const bufferWidth = Math.round(width * WASH_SCALE), bufferHeight = Math.round(height * WASH_SCALE);
    if (canvas.width !== bufferWidth || canvas.height !== bufferHeight) {
      canvas.width = bufferWidth;
      canvas.height = bufferHeight;
    }
    this.wsWidth = width;
    this.wsHeight = height;
    const globe = this.lrCanvas.getBoundingClientRect();
    this.wsCx = globe.left + window.scrollX + globe.width / 2;
    this.wsCy = globe.top + window.scrollY + globe.height / 2;
    this.wsSc = globe.width / (this.lrSize || globe.width || 1);
    const host = canvas.parentElement;
    const bounds = host.getBoundingClientRect();
    const centerX = globe.left - bounds.left + globe.width / 2;
    const centerY = globe.top - bounds.top + globe.height / 2;
    this.wsReach = Math.hypot(Math.max(centerX, host.clientWidth - centerX),
                              Math.max(centerY, host.scrollHeight - centerY));
    this.wsLast = undefined;
  }

  wsDraw(time) {
    const ctx = this.wsCtx, width = this.wsWidth, height = this.wsHeight;
    if (!ctx || !width || !height) return;
    ctx.setTransform(WASH_SCALE, 0, 0, WASH_SCALE, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Keep the wash in page coordinates and paint only its visible area.
    const x = this.wsCx - window.scrollX, y = this.wsCy - window.scrollY;
    const paintGradient = (cx, cy, inner, outer, stops) => {
      const left = Math.max(0, cx - outer), top = Math.max(0, cy - outer);
      const right = Math.min(width, cx + outer), bottom = Math.min(height, cy + outer);
      if (right <= left || bottom <= top) return;
      const gradient = ctx.createRadialGradient(cx, cy, inner, cx, cy, outer);
      for (const [position, rgb, alpha] of stops) {
        gradient.addColorStop(position, `rgba(${rgb},${alpha})`);
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(left, top, right - left, bottom - top);
    };

    const green = '57,255,20';
    const pick = this.lrLock;
    const target = (pick ? LC_FNC[this.lrFn(pick)] : green).split(',').map(Number);
    const elapsed = Math.max(0, time - (this.wsLast ?? time));
    const blend = 1 - Math.pow(0.955, elapsed / (1000 / 60));
    this.wsColor = (this.wsColor ?? target).map((value, i) => value + (target[i] - value) * blend);
    const color = this.wsColor.map(Math.round).join(',');

    const period = 4.6, speed = 340;
    this.wsStartedAt ??= time;
    const phase = (Math.max(0, time - this.wsStartedAt) * 0.0006) % period;
    const beat = Math.exp(-phase / 1.1);
    const ambient = 0.055 * (1 + beat);
    const outerTint = 0.03 * (1 + beat);
    const reach = this.wsReach;
    const radius = Math.min(reach, Math.max(width, 900) * 0.95) * (0.9 + 0.1 * beat);
    paintGradient(x, y, 0, radius, [
      [0, green, ambient], [0.3, green, ambient * 0.5],
      [0.55, color, ambient * 0.35], [0.8, color, ambient * 0.12], [1, color, 0],
    ]);
    paintGradient(x, y, radius * 0.6, reach, [
      [0, color, outerTint], [0.5, green, outerTint * 0.7], [1, green, outerTint * 0.35],
    ]);

    if (pick) {
      const px = x + (pick.x - this.lrCx) * this.wsSc;
      const py = y + (pick.y - this.lrCy) * this.wsSc;
      const age = Math.max(0, time - this.lrLockSince);
      const pickPhase = time % 5600;
      const fade = Math.min(1, age / 1500);
      const pickBeat = Math.exp(-pickPhase / 1050);
      paintGradient(px, py, 0, 320, [
        [0, color, (0.042 + 0.077 * pickBeat) * fade],
        [0.45, color, (0.0175 + 0.028 * pickBeat) * fade], [1, color, 0],
      ]);
      const ripple = 60 + pickPhase * 0.15;
      const spread = 120 + ripple * 0.45;
      const alpha = 0.07 * Math.exp(-pickPhase / 1600) * fade;
      if (alpha >= 0.004) {
        paintGradient(px, py, Math.max(0, ripple - spread), ripple + spread * 0.25, [
          [0, color, 0], [0.55, color, alpha * 0.45], [0.8, color, alpha], [1, color, 0],
        ]);
      }
    }

    const near = Math.hypot(Math.max(0, -x, x - width), Math.max(0, -y, y - height));
    const far = Math.hypot(Math.max(Math.abs(x), Math.abs(width - x)), Math.max(Math.abs(y), Math.abs(height - y)));
    const spacing = period * speed;
    const firstRing = this.lrSR * 0.57 + phase * speed;
    for (let ring = firstRing; ring <= far + 900; ring += spacing) {
      const spread = 380 + ring * 0.08;
      const inner = Math.max(0, ring - spread), outer = ring + spread * 0.35;
      if (inner > far) break;
      if (outer < near) continue;
      const alpha = 0.091 * Math.min(1, ring / 400) * (0.5 + 0.5 * Math.exp(-ring / 2600));
      paintGradient(x, y, inner, outer, [
        [0, green, 0], [0.45, green, alpha * 0.35], [0.72, green, alpha],
        [0.88, green, alpha * 0.4], [1, green, 0],
      ]);
    }
  }

  lrNearest(x, y, radius) {
    let best = null, distance = radius * radius;
    for (const item of this.lrVisible()) {
      const dx = item.x - x, dy = item.y - y;
      const next = dx * dx + dy * dy;
      if (next < distance) { best = item; distance = next; }
    }
    return best;
  }
  lrAttach(el) {
    if (!el || this.lrCanvas === el) return;
    this.lrCanvas = el; this.lrCtx = el.getContext('2d'); this.lrResize();
    if (!this.lrLock) this.lrSetLock(this.lrItems[0], performance.now());
    const pointer = (event) => {
      const rect = el.getBoundingClientRect();
      const scale = this.lrSize / rect.width;
      return [(event.clientX - rect.left) * scale, (event.clientY - rect.top) * scale];
    };
    el.addEventListener('pointermove', (event) => {
      const [x, y] = pointer(event);
      const item = this.lrNearest(x, y, 24);
      el.style.cursor = item ? 'pointer' : 'default';
      if (item) {
        const now = performance.now();
        this.lrHover = Math.max(this.lrHover, now + 6000);
        if (item !== this.lrLock) this.lrSetLock(item, now);
      }
    });
    el.addEventListener('keydown', (e) => { const v = this.lrVisible(); if (!v.length) return; const i = Math.max(0, v.indexOf(this.lrLock)); if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); this.lrHover = performance.now() + 10000; this.lrSetLock(v[(i + 1) % v.length], performance.now()); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); this.lrHover = performance.now() + 10000; this.lrSetLock(v[(i - 1 + v.length) % v.length], performance.now()); } });
    el.addEventListener('click', (event) => {
      const [x, y] = pointer(event);
      const item = this.lrNearest(x, y, 26);
      const now = performance.now();
      this.lrHover = now + 22000;
      this.lrSetLock(item || this.lrLock, now);
    });
    this.lrOnResize = () => this.lrResize(); window.addEventListener('resize', this.lrOnResize);
    if (!this.lrReduced) this.lrDraw(performance.now());
  }
  renderVals() {
    if (!this.lrItems) this.lrBuild();
    const lr = (this.state && this.state.lr) || {};
    const lf = this.state && this.state.lrFilter;
    const ahead = this.lrItems.filter((x) => x.dated && x.days <= 90).length;
    const radarVals = {
      canvasRef: (el) => this.lrAttach(el),
      lrCount: this.lrItems.length + ' picks · ' + this.lrItems.filter((x) => x.raw.prio === 1).length + ' to start with',
      sectorBtns: LR_BTNS.map((b) => { const lock = lr.sector === b.i, on = lf === b.i; return { ...b, pick: () => this.lrSetFilter(b.i), pressed: String(on), col: lock || on ? '#f3f3ef' : '#858585', ccol: lock || on ? '#39FF14' : '#5a5b57', bd: on ? '#39FF14' : (lock ? 'rgba(57,255,20,.35)' : 'transparent'), op: lf != null && !on ? 0.45 : 1 }; }),
      roBg: '#080808', roC: lr.c || '57,255,20', roDesc: lr.desc || '', roX: lr.x || '', washRef: (el) => this.wsAttach(el), fnKey: LC_FNS.map((f) => ({ name: f + ' · ' + LC_COUNT[f], col: LC_FNHEX[f], c: lr.fn === f ? LC_FNHEX[f] : '#858585', fw: lr.fn === f ? 600 : 400 })),
      roMeta: lr.meta || '', roTitle: lr.title || '', roDetail: lr.detail || '', roWhen: lr.when || '', roEdge: lr.edge || '#f3f3ef', roClass: lr.flip ? 'roA' : 'roB'
    };
    const ci = (this.state && this.state.i) || 0;
    const go = (n) => this.setState({ i: n * 3, still: false });
    const flt = this.state && this.state.flt;
    const chip = (k, v, label, dot) => ({ label, dot: dot || 'transparent', dw: dot ? '6px' : '0', href: '/research/#' + (v ? (v === 'web3' ? 'crypto' : v.toLowerCase().replace(/ /g, '-')) : 'all'), c: '#858585', bd: 'transparent' });
    const show = this.props.showTags ?? false;
        return {
      ...radarVals,
      rootClass: show ? '' : 'notags',
      fns: [
        { name: 'Strategy', svc: ["Commercial strategy", "Go-to-market", "Positioning and messaging", "Market intelligence"], more: '+ ' + (10 - 4) + ' more', short: 'Commercial strategy, go-to-market planning, positioning and market intelligence for companies selling into complex markets. lowob works out where you should play and how you win there.', num: '01', count: 10, sig: '#a879ff', cls: 's1' },
        { name: 'Growth', svc: ["Growth strategy", "Campaign development", "Content strategy", "Social and community"], more: '+ ' + (11 - 4) + ' more', short: 'Growth strategy, campaigns, content and community that build demand your buyers can see, measured in pipeline and sales conversations, with impressions as a side note.', num: '02', count: 11, sig: '#23d8ff', cls: 's2' },
        { name: 'Distribution', svc: ["Media strategy", "Programmatic and media buying", "CTV, video, audio and DOOH", "Publisher and media partnerships"], more: '+ ' + (8 - 4) + ' more', short: 'Media strategy and buying across programmatic, CTV, video, audio and DOOH, plus publisher partnerships, planned so every dollar of reach can show what it paid back.', num: '03', count: 8, sig: '#ff42d0', cls: 's3' },
        { name: 'Revenue', svc: ["Business development", "Enterprise sales strategy", "Channel partnerships", "Pipeline and outbound"], more: '+ ' + (10 - 4) + ' more', short: 'Business development, enterprise sales strategy, channel partnerships and outbound that turn buyer interest into signed deals and a pipeline you can forecast.', num: '04', count: 10, sig: '#ff6b35', cls: 's4' }
      ],
      fchips: [chip('fn', null, 'All', '#39FF14'), chip('fn', 'Strategy', 'Strategy', '#a879ff'), chip('fn', 'Growth', 'Growth', '#23d8ff'), chip('fn', 'Distribution', 'Distribution', '#ff42d0'), chip('fn', 'Revenue', 'Revenue', '#ff6b35')],
      mchips: ['AI', 'web3', 'Fintech', 'Media', 'Commerce', 'Professional services'].map((v) => chip('mk', v, v)),
      schips: ['The Company Brain', '2027 Outlook'].map((v) => chip('se', v, v)),
      hovClass: (this.props.hoverPreview ?? false) ? 'hov' : '',
      cards: this.cFilter([
        { img: "/_blob/f57a84ccf128dcfae34dd68ae54e9dc0", cat: "Strategy \u00b7 AI", time: "8-minute read", title: "AI Is Making Execution Cheap. Judgment Is Becoming the Marketing Moat.", dek: "When every team can produce more with AI, output stops being an advantage." , fn: "Strategy", mk: ["AI"], se: "", feat: true },
        { img: "/_blob/b73adc83d912e69b89896cf2aab2cf21", cat: "Distribution \u00b7 Media", time: "5-minute read", title: "The Agency You Hired Spent $50K. What Did You Actually Get?", dek: "A clearer way to ask what a marketing agency delivered and what to improve next." , fn: "Distribution", mk: ["Media", "Professional services"], se: "", feat: true },
        { img: "/_blob/d4c1932babb2e0791223523a2c9e1313", cat: "Series \u00b7 The Company Brain", time: "25 chapters", title: "The Company Brain, in 25 Chapters", dek: "How to build the shared layer your people and agents work from, part by part." , fn: "Strategy", mk: ["AI"], se: "The Company Brain", feat: true },
        { img: "/_blob/78db6c58e51db9cd4d27ed91f1b73cac", cat: "Strategy \u00b7 AI", time: "6-minute read", title: "The Enterprise Brain Is a Record, Not a Mind", dek: "Company AI needs more than searchable information. It needs current decisions and the evidence behind them." , fn: "Strategy", mk: ["AI"], se: "The Company Brain", feat: true },
        { img: "/_blob/280f2296c8b1c9b36d59057b8643b8a8", cat: "Strategy \u00b7 Media", time: "7-minute read", title: "Attribution vs Incrementality: What Did Your Marketing Actually Cause?", dek: "Attribution assigns credit for conversions. Incrementality tests what the spend caused." , fn: "Growth", mk: ["Media", "Commerce"], se: "", feat: true },
        { img: "/_blob/2eb81c6f21d0c2a07bb3a53512eed49a", cat: "Strategy \u00b7 Go-to-market", time: "9-minute read", title: "Positioning for Complex Markets", dek: "How to position a B2B offer when buying committees are large and the main rival is no decision." , fn: "Strategy", mk: ["Professional services"], se: "", feat: true },
        { img: "/_blob/7ac2a3d5f3085619a193f7e12462f7a3", cat: "Revenue \u00b7 Infrastructure", time: "13-minute read", title: "The Build Order for Industrial Distribution", dek: "How a distributor should sequence an AI build: quoting, ERP and the data that supports it." , fn: "Revenue", mk: ["Commerce"], se: "", feat: true },
        { img: "/_blob/9fe999be9ad3a62edc0bb91548ff93dc", cat: "Strategy \u00b7 Media", time: "7-minute read", title: "An Audience Is Not a Business", dek: "An audience is an asset, not a business. Who pays for access to it, and which part do you own?" , fn: "Strategy", mk: ["Media"], se: "", feat: true },
        { img: "/_blob/7f5ae66e6dd831306de5560373c7f9b3", cat: "2027 Outlook \u00b7 AI", time: "2027 Outlook", title: "AI in 2027: The Money Moves From Building to Proving", dek: "Where AI budgets go next, and what buyers will ask you to prove." , fn: "Strategy", mk: ["AI"], se: "2027 Outlook", feat: true },
        { img: "/_blob/29ced65879724e1f8dfaefbcc092304b", cat: "2027 Outlook \u00b7 Fintech", time: "2027 Outlook", title: "Stablecoins in 2027: What Changes on January 18", dek: "What the new US rules mean for issuers, exchanges and the companies that pay with them." , fn: "Strategy", mk: ["Fintech", "web3"], se: "2027 Outlook", feat: true },
        { img: "/_blob/4c0af31f64eb175718e5fc685b567900", cat: "2027 Outlook \u00b7 Go-to-market", time: "2027 Outlook", title: "B2B Buying in 2027: You're Picked Before You're Called", dek: "Most buyers have a shortlist before they talk to sales. How to be on it." , fn: "Revenue", mk: ["Professional services"], se: "2027 Outlook", feat: true },
        { img: "/_blob/f6ecd312327863c4cea00ee08dc2a270", cat: "2027 Outlook \u00b7 Growth", time: "2027 Outlook", title: "Being Found in 2027: What AI Answers Actually Cite", dek: "Which sources AI answers pull from, and what it takes to be one of them." , fn: "Growth", mk: ["AI", "Media"], se: "2027 Outlook", feat: true },
        { img: "/_blob/1c41e9484c71d100f1c9ae0e249a327a", cat: "2027 Outlook \u00b7 Media", time: "2027 Outlook", title: "Advertising in 2027: When the Answer Becomes the Ad Slot", dek: "Paid placement is moving into AI answers. What that does to search budgets." , fn: "Distribution", mk: ["Media", "Commerce"], se: "2027 Outlook", feat: true },
        { img: "/_blob/408c90567b0b5fd9197cb62f57e099a9", cat: "Revenue \u00b7 AI", time: "Flagship", title: "The 2027 Stack Audit", dek: "What to keep, cut and connect in the commercial stack before next year." , fn: "Revenue", mk: ["AI"], se: "", feat: true },
        { img: "/_blob/e081fe2112057910199c0b40435f9a44", cat: "Distribution \u00b7 Media", time: "7-minute read", title: "How Marketing Tracking Works: Pixels to Server-Side", dek: "Pixels, first-party data, server-side tracking and consent: what a company should own." , fn: "Distribution", mk: ["Media", "Commerce"], se: "", feat: true },
        { img: "/_blob/60a178ac4c7cd3778d4af1537f41ea32", cat: "2027 Outlook \u00b7 Infrastructure", time: "2027 Outlook", title: "Compute in 2027: Power and Memory Set the Pace", dek: "Why power and memory, not chips alone, decide what gets built next year." , fn: "Strategy", mk: ["AI"], se: "2027 Outlook", feat: true },
        {"img": "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 201' width='420' height='201'><rect width='420' height='201' fill='%23080a08'/><rect x='40' y='80' width='48' height='42' fill='none' stroke='%231d4a14' stroke-width='1.2'/><line x1='88' y1='101' x2='108' y2='101' stroke='%231d4a14' stroke-width='1.2'/><rect x='108' y='80' width='48' height='42' fill='none' stroke='%231d4a14' stroke-width='1.2'/><line x1='156' y1='101' x2='176' y2='101' stroke='%231d4a14' stroke-width='1.2'/><rect x='176' y='80' width='48' height='42' fill='none' stroke='%231d4a14' stroke-width='1.2'/><line x1='224' y1='101' x2='244' y2='101' stroke='%231d4a14' stroke-width='1.2' stroke-dasharray='3 4'/><rect x='244' y='80' width='48' height='42' fill='none' stroke='%231d4a14' stroke-width='1.2'/><line x1='292' y1='101' x2='312' y2='101' stroke='%231d4a14' stroke-width='1.2'/><rect x='312' y='80' width='48' height='42' fill='none' stroke='%2339FF14' stroke-width='1.4'/><line x1='40' y1='150' x2='380' y2='150' stroke='%231d4a14' stroke-width='1' stroke-dasharray='2 5'/><circle cx='334' cy='101' r='4' fill='%2339FF14' stroke='%2339FF14' stroke-width='1.4'/></svg>", "cat": "2027 Outlook \u00b7 web3", "time": "2027 Outlook", "title": "Crypto in 2027: Building Without the CLARITY Act", "dek": "How to build and market a crypto business while the US market-structure bill stays stuck.", "fn": "Strategy", "mk": ["web3"], "se": "2027 Outlook", "feat": true},
        {"img": "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 201' width='420' height='201'><rect width='420' height='201' fill='%23080a08'/><rect x='40' y='150' width='56' height='20' fill='none' stroke='%2339FF14' stroke-width='1.4'/><rect x='96' y='130' width='56' height='40' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='152' y='110' width='56' height='60' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='208' y='90' width='56' height='80' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='264' y='70' width='56' height='100' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='320' y='50' width='56' height='120' fill='none' stroke='%231d4a14' stroke-width='1.2'/><circle cx='68' cy='140' r='4' fill='%2339FF14' stroke='%2339FF14' stroke-width='1.4'/><line x1='68' y1='140' x2='350' y2='40' stroke='%231d4a14' stroke-width='1' stroke-dasharray='2 5'/><circle cx='350' cy='40' r='6' fill='none' stroke='%2339FF14' stroke-width='1.4'/></svg>", "cat": "Distribution \u00b7 Crypto", "time": "Playbook", "title": "The Build Order for Crypto and Digital Assets", "dek": "The order to build a crypto company's commercial system in, and where compliance comes first.", "fn": "Distribution", "mk": ["web3"], "se": "", "feat": true},
        {"img": "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 201' width='420' height='201'><rect width='420' height='201' fill='%23080a08'/><rect x='40' y='110' width='18' height='60' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='68' y='125' width='18' height='45' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='96' y='100' width='18' height='70' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='124' y='132' width='18' height='38' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='152' y='118' width='18' height='52' fill='none' stroke='%231d4a14' stroke-width='1.2'/><line x1='200' y1='100' x2='232' y2='100' stroke='%2339FF14' stroke-width='1.4'/><polyline points='224,93 232,100 224,107' fill='none' stroke='%2339FF14' stroke-width='1.4'/><rect x='250' y='140' width='18' height='30' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='278' y='108' width='18' height='62' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='306' y='130' width='18' height='40' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='334' y='75' width='18' height='95' fill='none' stroke='%2339FF14' stroke-width='1.4'/><rect x='362' y='122' width='18' height='48' fill='none' stroke='%231d4a14' stroke-width='1.2'/></svg>", "cat": "2027 Outlook \u00b7 Ecommerce", "time": "2027 Outlook", "title": "Marketing in 2027 for Ecommerce: What Deserves More Spend", "dek": "Where an ecommerce brand's marketing budget should move next year, and what to cut.", "fn": "Growth", "mk": ["Commerce"], "se": "2027 Outlook", "feat": true},
        {"img": "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 201' width='420' height='201'><rect width='420' height='201' fill='%23080a08'/><polyline points='60,140 130,95 200,120 270,70 350,90' fill='none' stroke='%231d4a14' stroke-width='1.2'/><circle cx='60' cy='140' r='14' fill='none' stroke='%2339FF14' stroke-width='1.4'/><circle cx='130' cy='95' r='8' fill='none' stroke='%231d4a14' stroke-width='1.2'/><circle cx='200' cy='120' r='8' fill='none' stroke='%231d4a14' stroke-width='1.2'/><circle cx='270' cy='70' r='8' fill='none' stroke='%231d4a14' stroke-width='1.2'/><circle cx='350' cy='90' r='8' fill='none' stroke='%231d4a14' stroke-width='1.2'/><circle cx='60' cy='140' r='4' fill='%2339FF14' stroke='%2339FF14' stroke-width='1.4'/><circle cx='60' cy='140' r='24' fill='none' stroke='%231d4a14' stroke-width='1'/></svg>", "cat": "Strategy \u00b7 AI", "time": "Playbook", "title": "The Build Order for Professional Services Firms", "dek": "How law, accounting and consulting firms should sequence an AI build: start at the pitch.", "fn": "Strategy", "mk": ["Professional services"], "se": "", "feat": true},
        {"img": "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 201' width='420' height='201'><rect width='420' height='201' fill='%23080a08'/><rect x='70' y='110' width='72' height='60' fill='none' stroke='%231d4a14' stroke-width='1.2'/><rect x='170' y='75' width='72' height='95' fill='none' stroke='%2339FF14' stroke-width='1.4'/><rect x='270' y='40' width='72' height='130' fill='none' stroke='%231d4a14' stroke-width='1.2'/><line x1='40' y1='92' x2='380' y2='92' stroke='%231d4a14' stroke-width='1' stroke-dasharray='2 5'/><circle cx='206' cy='75' r='4' fill='%2339FF14' stroke='%2339FF14' stroke-width='1.4'/></svg>", "cat": "Revenue", "time": "Playbook", "title": "Pricing Architecture for Services Firms", "dek": "How services firms should structure pricing: the fee model, packages, discount rules and pocket price.", "fn": "Revenue", "mk": ["Professional services"], "se": "", "feat": true}
      ]),
      trackRef: (el) => { if (el && el !== this.track) { this.track = el; const m = () => this.setState({ cw: el.querySelector('a').offsetWidth + 26 }); requestAnimationFrame(m); window.addEventListener('resize', m); } },
      tx: `${-ci * ((this.state && this.state.cw) || 0)}px`,
      trans: (this.state && this.state.still) ? 'none' : 'transform 1.1s cubic-bezier(.45,.05,.25,1)',
      settle: () => { if (this.cLoop && ((this.state && this.state.i) || 0) >= this.cN) this.setState({ i: 0, still: true }); },
      dots: Array.from({ length: this.cLoop ? Math.ceil(this.cN / 3) : 0 }, (_, n) => { const g = Math.floor((ci % (this.cN || 1)) / 3); return { label: `Show set ${n + 1}`, go: () => go(n), w: n === g ? "28px" : "10px", bg: n === g ? "#39FF14" : "#2c2c2c" }; }),
      cEmpty: this.cN === 0, cCount: this.cN,
      prev: () => this.step(-1), next: () => this.step(1),
      pause: () => this.setState({ paused: true }), resume: () => this.setState({ paused: false }),
      news: [
        { date: 'Effective 2 Dec 2026 · Regulation', title: 'EU AI Act: AI-Generated Content Must Be Marked From December', src: 'ec.europa.eu' },
        { date: '28 Nov 2026 · Markets', title: 'Model Retirements Hit Between Nov 30 and Jan 22: OpenAI, Anthropic and Inception', src: 'developers.openai.com' },
        { date: '27 Nov 2026 · Markets', title: 'Google Moves AI Agents Onto Its Own Workspace Connectors on February 1', src: 'developers.google.com' }
      ],
      outlook: [
        { cat: 'Capital', title: 'Raising in 2027: What VCs and Family Offices Want' },
        { cat: 'AI', title: 'AI in 2027: The Money Moves From Building to Proving' },
        { cat: 'Ecommerce', title: 'Marketing in 2027 for Ecommerce: What Deserves More Spend' }
      ],
      strip: [
        { label: 'SYSTEM', c: '#a879ff' },
        { label: 'RESEARCH', c: '#23d8ff' },
        { label: 'groundcontrol', c: '#ff42d0' },
        { label: 'NEWSDESK', c: '#ff6b35' }
      ]
    };
  }
}

/* ---- adapter: runs the globe outside the design tool ---- */
function lgPaint(c) {
  const root = c._root, st = c.state || {}, lr = st.lr || {}, lf = st.lrFilter;
  const box = root.querySelector('[data-g-readout]');
  if (box) {
    box.style.setProperty('--rc', lr.c || '57,255,20');
    box.classList.toggle('lg-flipA', Boolean(lr.flip));
    box.classList.toggle('lg-flipB', !lr.flip);
    const L = c.lrLock; if (L && L.raw.url) box.setAttribute('href', L.raw.url);
    const set = (k, v) => { const e = root.querySelector('[data-g-' + k + ']'); if (e) e.textContent = v || ''; };
    set('meta', lr.meta); set('when', lr.when); set('title', lr.title); set('desc', lr.desc); set('x', lr.x);
  }
  root.querySelectorAll('[data-g-fn]').forEach((e) => { const f = e.getAttribute('data-g-fn'), on = lr.fn === f; e.style.color = on ? LC_FNHEX[f] : ''; e.style.fontWeight = on ? 600 : ''; });
  (c._btns || []).forEach(({ el, b }) => { const lock = lr.sector === b.i, on = lf === b.i; el.setAttribute('aria-pressed', String(on)); el.style.color = lock || on ? '#f3f3ef' : '#858585'; el.lastChild.style.color = lock || on ? '#39FF14' : '#5a5b57'; el.style.borderColor = on ? '#39FF14' : (lock ? 'rgba(57,255,20,.35)' : 'transparent'); el.style.setProperty('--lg-sector-opacity', lf != null && !on ? 0.45 : 1); });
}
class LowobGlobe extends Component {
  setState(p) { this.state = Object.assign({}, this.state, p); lgPaint(this); }
  lrSetLock(item, time) {
    super.lrSetLock(item, time);
    if (this.lrReduced && this.lrCtx) {
      this.lrNeedle = null;
      this.lrDraw(time);
    }
  }
  lrResize() {
    super.lrResize();
    if (this.lrLock && this.lrCtx) this.lrDraw(performance.now());
  }
  updateAnimation() {
    if (this.lrReduced || document.hidden) {
      cancelAnimationFrame(this.lrRaf);
      this.lrRaf = 0;
    } else if (!this.lrRaf) {
      this.lrLast = undefined;
      this.wsLast = undefined;
      this.lrRaf = requestAnimationFrame((time) => this.lrFrame(time));
    }
  }
  lrSync(item) {
    const { id, title, url } = item.raw;
    const fn = this.lrFn(item);
    window.dispatchEvent(new CustomEvent('lowob:radar', {
      detail: { id, title, url: url || null, fn, color: LC_FNHEX[fn] },
    }));
  }
}
function lowobGlobeMount(root) {
  if (root._lg) return root._lg;
  const c = new LowobGlobe({}); c.props = {}; c.state = {}; c._root = root; root._lg = c;
  c.lrBuild();
  const holder = root.querySelector('[data-g-globe]'), canvas = holder.querySelector('canvas');
  c._btns = LR_BTNS.map((b) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'lg-sector';
    el.setAttribute('aria-pressed', 'false');
    el.innerHTML = '<span></span><b></b>';
    el.firstChild.textContent = b.name;
    el.lastChild.textContent = c.lrItems.filter((item) => item.sector === b.i).length;
    el.addEventListener('click', () => c.lrSetFilter(b.i));
    holder.appendChild(el);
    return { el, b };
  });
  const count = root.querySelector('[data-g-count]'); if (count) count.textContent = c.lrItems.length + ' picks · ' + c.lrItems.filter((x) => x.raw.prio === 1).length + ' to start with';
  root.querySelectorAll('[data-g-fn]').forEach((e) => { const f = e.getAttribute('data-g-fn'), n = e.querySelector('[data-g-fn-count]'); if (n) n.textContent = LC_COUNT[f]; });
  const host = document.querySelector('[data-lowob-wash]') || document.body;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const wash = document.createElement('canvas'); wash.className = 'lg-wash'; wash.setAttribute('aria-hidden', 'true'); host.insertBefore(wash, host.firstChild);
  c.lrAttach(canvas); c.wsAttach(wash);
  c.lrOnscreen = true;
  if ('IntersectionObserver' in window) {
    c.lrObserver = new IntersectionObserver(([entry]) => {
      c.lrOnscreen = entry.isIntersecting;
      c.lrLast = undefined;
    });
    c.lrObserver.observe(canvas);
  }
  if ('ResizeObserver' in window) {
    c.wsObserver = new ResizeObserver(() => c.wsResize());
    c.wsObserver.observe(host);
  }
  c.lrMotion = matchMedia('(prefers-reduced-motion: reduce)');
  c.lrOnMotion = ({ matches }) => {
    c.lrReduced = matches;
    if (matches) {
      c.lrNeedle = null;
      c.lrDraw(performance.now());
      if (c.wsCtx) {
        c.wsCtx.resetTransform();
        c.wsCtx.clearRect(0, 0, wash.width, wash.height);
      }
    }
    c.updateAnimation();
  };
  c.lrMotion.addEventListener('change', c.lrOnMotion);
  c.lrOnVisibility = () => c.updateAnimation();
  document.addEventListener('visibilitychange', c.lrOnVisibility);
  c.updateAnimation();
  return c;
}
function lowobGlobeInit() { document.querySelectorAll('[data-lowob-globe]').forEach(lowobGlobeMount); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lowobGlobeInit); else lowobGlobeInit();
window.LowobGlobe = { mount: lowobGlobeMount };

})();
