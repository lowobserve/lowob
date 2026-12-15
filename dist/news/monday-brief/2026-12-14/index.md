# Monday Morning Brief: December 14, 2026

Source: https://lowob.com/news/monday-brief/2026-12-14/
Publisher: lowob (https://lowob.com)
Published: 2026-12-13 · Updated: 2026-12-14

> Summary: Issue 1: the FDIC GENIUS Act rule, the Supreme Court VPPA ruling and Anthropic's delayed frontier run. One action: OpenAI fine-tuning ends December 15, 2026.

**lowob** NEWSDESK · Issue 1 · Monday, December 14, 2026 · By Chris Wells · 9-minute read

**Three open questions became dates last week. One of them can't wait past December 15.**

In the week of December 7, 2026, a regulator, a court and an AI lab all moved within two days. The FDIC finished its GENIUS Act rule five weeks before the law applies, the Supreme Court brought free newsletter subscribers under video privacy law, and Anthropic pushed its next frontier training run into 2027. The most urgent item is the smallest: OpenAI's self-serve fine-tuning closes on Tuesday, December 15, 2026, three weeks earlier than planned.

## What falls due, and when

- **December 15, 2026:** OpenAI's self-serve fine-tuning API closes, and job status and history go with it.
- **In force since December 9, 2026:** the Supreme Court's VPPA ruling covers newsletter subscribers on sites that play video.
- **January 18, 2027:** the GENIUS Act and the FDIC's final rule take effect. The rule's redemption standard is generally two business days.
- **March 8, 2027:** the date Salesforce set for outside agents already using its data to be registered.
- **Later in 2027 and beyond:** digital euro acceptance rules for merchants, and Anthropic's next frontier training run.

![Signal map: the issue's six lead items placed by how soon they bite and how many companies they reach. Only the Supreme Court VPPA ruling is both in force and wide.](https://lowob.com/news/visuals/brief-2026-12-14-signal-map.svg)

*Chart: **lowob** RESEARCH. Source: dates from the stories in this issue; reach placement is the **lowob** NEWSDESK editorial judgment.*

The map ranks by reach, so the VPPA ruling sits alone in the top-left corner: it touches the most companies and is already in force. The one item with a hard date this week reaches fewer teams and comes first for them.

---

## The one thing to do this week

### December 15, 2026 is the last day to fine-tune on OpenAI

OpenAI moved its self-serve fine-tuning shutdown up by three weeks, from January 6, 2027 to December 15, 2026. Models already trained keep serving until their base model retires. The record of how they were trained does not survive.

- **What stops:** new jobs, the dashboard Fine-tuning tab, and the endpoints for jobs, checkpoint permissions, graders and model limits.
- **What keeps working:** existing fine-tuned models, until their base model retires.
- **What disappears:** job status and job history, so save job IDs, file IDs and checkpoint details first.
- **Who should care:** ML engineers and product teams that train on OpenAI, and anyone who has to show an auditor how a model was built.

**The lowob take:** The real loss on December 15 is the paper trail, not the models, so the export matters more than one last training run.

![AI model retirements from December 15, 2026 to February 26, 2027, in three vendor lanes. OpenAI's fine-tuning shutdown on December 15 is the first of ten.](https://lowob.com/news/visuals/brief-2026-12-14-retirements.svg)

*Chart: **lowob** RESEARCH. Source: **lowob** RESEARCH AI model retirement calendar, checked December 13, 2026, from vendor deprecation pages.*

> **[AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)**
> Every announced retirement date through May 2028, with the replacement each vendor names, plus a JSON feed and a calendar file to subscribe to.
> **lowob** RESEARCH · Statistics · 2-minute read

Official notice: [OpenAI's deprecations page](https://developers.openai.com/api/docs/deprecations), the vendor's own list of what shuts down and what keeps running, and the source to cite to an auditor.

Record: event date 2026-12-15 · groundcontrol model retirements · openai-self-serve-fine-tuning-api-2026-12-15 (moved from 2027-01-06)

---

## Last week in five

### Crypto · December 10, 2026

#### Five weeks early, banks get their stablecoin rulebook

On December 10, 2026, the FDIC board approved its final GENIUS Act rule for stablecoin subsidiaries of the banks it supervises, as reported by American Banker. It takes effect January 18, 2027, the same day as the Act, which gives product and treasury leads at FDIC-supervised banks, and the vendors selling them redemption and reserve reporting, a fixed rulebook with five weeks to spare.

- **Redemption:** generally within two business days of a verified request.
- **Capital:** at least $5 million or a higher risk-based amount, plus a backstop equal to 12 months of expenses.
- **Insurance:** none passes through to holders. Reserves held at banks are insured as the issuer's deposits, up to $250,000.

**The lowob take:** Five weeks is enough time to test a two-day redemption path, not to build one. The banks that launch on day one will be the ones that already had it running.

The [full FDIC story](https://lowob.com/news/fdic-genius-act-final-rule-bank-stablecoin-subsidiaries/) has the capital, reserve and reporting details (2-minute read). The [GENIUS Act checklist](https://lowob.com/research/genius-act-checklist/) is the working document: what fintechs and crypto firms need in place before January 18, 2027 (12-minute read).

Record: event date 2026-12-10 · [groundcontrol regulation](https://lowob.com/research/ground-control/regulation/) · 18-january-2027-fdic-genius-act-final-rule-takes-effect (effective 2027-01-18)

### GTM · December 9, 2026

#### Your newsletter list is now a video privacy list

A sports newsletter subscriber watched free clips on the same site, and a Meta pixel reported what he watched. On December 9, 2026, the Supreme Court ruled 9-0 in Salazar v. Paramount Global that subscribing to any good or service from a video provider, a free newsletter included, makes someone a consumer under the Video Privacy Protection Act.

- **The exposure:** $2,500 in liquidated damages per violation, plus possible punitive damages, according to the opinion.
- **Still open on remand:** whether short clips count as "similar" to video tapes, and whether pixel data shows what a person watched.
- **Where it shows up:** on pages that play video and also fire ad-platform tags, for visitors who are on a sign-up list.
- **Who should care:** growth and lifecycle marketers, web and analytics teams, and privacy counsel at any company that plays video and collects sign-ups.

**The lowob take:** The exposure sits in what the page sends, not in the list itself: video titles and URLs passed to ad platforms on pages where subscribers watch. That makes it a question for counsel and the analytics team together.

This is not legal advice; counsel should confirm what the ruling means for a given site.

Read on: [the full VPPA story](https://lowob.com/news/supreme-court-vppa-newsletter-subscribers/), with the two routes the Court named for staying compliant (2-minute read). Or see [how marketing tracking works](https://lowob.com/research/how-marketing-tracking-works/): what a pixel sends, and where server-side tracking changes the picture (7-minute read).

Record: event date 2026-12-09 · no groundcontrol record (in force; no future date to track)

### AI · December 10, 2026

#### Anthropic pushes its next frontier run into 2027

Anthropic's December 10, 2026 risk update rated misalignment risk "low" but higher than in August 2026, and pushed pretraining of its next frontier model from November 2026 to January 2027 at the earliest. CIOs, AI platform owners and procurement teams whose 2027 plans assume a new top-tier Claude model are the readers this changes most.

- **What moved:** the next frontier pretraining run, by at least six weeks, and possibly longer.
- **What didn't:** none of the documents gives a date for customer releases, API access or pricing.
- **Also in the update:** the internal Model 7 hasn't been publicly deployed, and Anthropic doesn't plan to deploy it.

**The lowob take:** The safest 2027 AI plan is one that still works if no new frontier model ships all year.

What changed in each of the three documents is in [the full Anthropic story](https://lowob.com/news/anthropic-risk-report-december-2026/) (2-minute read). For the hedge, the comparison of [the best LLM gateways for 2027](https://lowob.com/research/best-llm-gateways/) covers eight gateways, the layer that keeps a second model vendor one switch away (18-minute read).

Record: event date 2026-12-10 · no groundcontrol record (no release date published)

### Fintech · December 10, 2026

#### The digital euro gets a law, and merchants get an 18-month clock

Early on December 10, 2026, the Council and Parliament reached political agreement on the digital euro. Businesses get 18 months from its first public introduction to accept it at physical points of sale, at capped fees, which puts acceptance on the 2028 to 2029 roadmaps of acquirers, payment service providers and POS vendors in the euro area.

- **Fees:** capped during a transition at levels based on comparable digital payments, then on actual costs.
- **For consumers:** basic use is free. Shops must also keep accepting euro cash, with few exceptions.
- **Still open:** the holding limit. The agreed text sets no figure, the texts still need formal endorsement, and the ECB decides when first issuance happens.

**The lowob take:** For acquirers this reads as a required cost at a capped price. The margin will be in the paid services built on top.

[The full digital euro story](https://lowob.com/news/eu-digital-euro-political-deal/) lists the fee caps and what stays undecided, which is the part to reread once the texts are formally endorsed (2-minute read).

Record: event date 2026-12-10 · no groundcontrol record (first issuance not dated)

### GTM and AI · December 2, 2026

#### $0.01 an action: Salesforce puts a meter on outside agents

Salesforce published pricing on December 2, 2026 for AI agents that reach its data through MCP or APIs. Enterprise agents pay $0.01 for a standard action and $0.10 for an advanced one, and personal agents draw on a pooled allowance. Every agent has to register, and agents already in use have until March 8, 2027.

- **Standard action:** one create, read, update or delete on one object, at 2 Flex Credits ($0.01).
- **Advanced action:** everything else, including any call that triggers a Flow or Apex, at 20 credits ($0.10).
- **Pooled allowance:** 500 to 12,500 actions per licensed user a month, by edition. Metering starts only after 30 days' written notice.
- **Who should care:** Salesforce admins, RevOps leads, and vendors of AI assistants, enrichment and meeting-note tools that write to the CRM.

**The lowob take:** The registration deadline matters more than the price, because most orgs don't yet know how many of their tools already act as agents on their data.

Read on: [the full Salesforce story](https://lowob.com/news/salesforce-outside-agent-data-pricing/), with the allowance tiers and what to inventory before March 8, 2027 (2-minute read). Or work through [Agentforce pricing explained](https://lowob.com/research/salesforce-agentforce-pricing/): Flex Credits, per-conversation and per-user add-ons, with the math (9-minute read).

Record: event date 2026-12-02 · [groundcontrol regulation](https://lowob.com/research/ground-control/regulation/) · 8-march-2027-salesforce-deadline-to-register-personal-agents (deadline 2027-03-08)


---

## This week, day by day

![Seven rows, one per day from December 14 to 20, 2026, with a dot for each dated item. Tuesday has seven, three of which close that day.](https://lowob.com/news/visuals/brief-2026-12-14-week.svg)

*Chart: **lowob** RESEARCH. Source: dates in this issue, from groundcontrol by **lowob** BETA and the primary sources listed below.*

The strip counts every dated item for December 14 to 20, 2026. Beyond the OpenAI shutdown, five are worth a calendar entry:

- **2026-12-15, 11:00 a.m. ET:** Consensus Hong Kong 2027 sale prices end (Pro $699, list $1,299). Pass prices and dates are on the event record, [Consensus Hong Kong 2027 on groundcontrol](https://lowob.com/research/ground-control/events/consensus-hong-kong-2027/).
- **2026-12-15:** temporary AI grounding preferences open in Bing Webmaster Tools for sites using NoArchive or NoCache (record 15-december-2026-bing-temporary-grounding-preferences-open). How the split works: [the Bing opt-out story](https://lowob.com/news/bing-ai-training-answers-opt-out/).
- **2026-12-16:** Google Ads opens crypto exchange and wallet ads in Brazil for certified advertisers. Who qualifies: [the Google Ads Brazil story](https://lowob.com/news/google-ads-crypto-brazil-dec-16/).
- **2026-12-16:** Etsy's updated Terms of Use take effect, including AI training rights over seller content. What the terms allow: [the Etsy terms story](https://lowob.com/news/etsy-ai-training-terms-dec-16/).
- **2026-12-17:** Canada's AI Compute Access Fund statements of interest are due at 11:59 p.m. ET, and the GSMA Innovation Fund for AI-enabled financial health closes at 23:59 UTC (records 2026-12-17-canada-ai-compute-access-fund-statement-of-interest and 2026-12-17-gsma-innovation-fund-for-ai-enabled-financial-health-closes). Who each one fits: [December AI funding deadlines](https://lowob.com/news/december-ai-funding-deadlines-canada-gsma-insead/).

Every other open call is on [groundcontrol deadlines](https://lowob.com/research/ground-control/deadlines/), the list of grants, programs and applications by closing date.

---

## The next five weeks

![A day strip and list of every deadline from December 21, 2026 to January 18, 2027. Dates cluster from December 28 to January 6, then from January 14 to 18.](https://lowob.com/news/visuals/brief-2026-12-14-countdown.svg)

*Chart: **lowob** RESEARCH. Source: groundcontrol by **lowob** BETA deadlines and regulation calendars, and the sources listed below.*

The calendar bunches into two stretches: New Year's week, when state AI laws and a vendor shutdown land together, and January 14 to 18, 2027, when OpenAI's dated GPT-4o and GPT-4.1 versions retire four days before the GENIUS Act applies.

- **2026-12-28:** Inception's Mercury API stops after this date. Export logs and invoices first.
- **2027-01-01:** Colorado's ADMT Act and Chatbot Safety Act take effect.
- **2027-01-06 and 2027-01-14:** OpenAI retires tts-1, tts-1-hd and gpt-4o-mini-tts, then its dated GPT-4o and GPT-4.1 versions.
- **2027-01-15:** FDIC comments on IT examinations are due, and HumanX 2027 pitch applications close.
- **2027-01-18:** the GENIUS Act, the OCC's final rule and the FDIC's final rule take effect.

Each date is a groundcontrol record, and the chart shows the rest: [groundcontrol deadlines](https://lowob.com/research/ground-control/deadlines/) for grants and applications, [groundcontrol regulation](https://lowob.com/research/ground-control/regulation/) for effective dates and comment periods, and the [AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) for vendor shutdowns. [CES](https://lowob.com/research/ground-control/events/ces-2027/) (January 6 to 9, 2027) and [NRF](https://lowob.com/research/ground-control/events/nrf-2027/) (January 10 to 12, 2027) fall inside the window.

---

## Number of the week

![$2,500 per violation under the Video Privacy Protection Act, with three area-proportional squares showing illustrative totals for 100, 1,000 and 10,000 subscriber-viewers.](https://lowob.com/news/visuals/brief-2026-12-14-number.svg)

*Chart: **lowob** RESEARCH. Source: Supreme Court of the United States, Salazar v. Paramount Global, No. 25-459 (December 9, 2026). Totals are illustrative **lowob** arithmetic.*

**$2,500** is the liquidated damages figure per violation under the Video Privacy Protection Act, according to the Supreme Court's opinion. Since December 9, 2026, a newsletter subscriber who watched video on a provider's site can count as a consumer who may seek it.

**The lowob take:** At $2,500 a violation, the size of the list sets the exposure. That makes it an analytics question as much as a legal one.

---

## New from lowob this week

> **[The 2026 AI Deal Log](https://lowob.com/research/ai-deal-log-2026/)**
> 42 AI tool and GTM software deals from 2026, each with a date, price where published and source. 18 had no announced close as of December 13, 2026. Includes a free CSV.
> **lowob** RESEARCH · Dataset · 12-minute read

> **[AI Credit Cost Index, Q1 2027](https://lowob.com/research/ai-credit-cost-benchmarks-2027/)**
> What one AI credit and one AI action cost across 12 vendors: a business-app credit lists at $0.005 to $0.010, and a resolved support chat at $0.50 to $2.00. Free CSV.
> **lowob** RESEARCH · Quarterly index · 10-minute read

---

## Get the next issue

The Monday Morning Brief goes out Sunday night, through [the groundcontrol by **lowob** BETA weekly](https://lowob.com/news/weekly/): what changed in AI, crypto and fintech, and the dates coming up, by email and free. Every tracked date lives in [groundcontrol by **lowob** BETA](https://lowob.com/research/ground-control/).

---

## Sources

All read December 13, 2026.

**Regulators, courts and government**
- [Supreme Court, Salazar v. Paramount Global](https://www.supremecourt.gov/opinions/26pdf/25-459_2d83.pdf): the Court's opinion, including the $2,500 damages figure.
- [Council of the EU on the digital euro](https://www.consilium.europa.eu/en/press/press-releases/2026/12/10/single-currency-package-council-and-parliament-secure-agreement-on-digital-euro-and-cash-safeguards): the Council's own press release on the political agreement.
- [OCC news release 2026-92](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html): the regulator's own release, cited for the January 18 effective date.
- [Federal Register, FDIC IT examinations request for information](https://www.federalregister.gov/d/2026-24372): the official notice and its January 15 comment deadline.
- [Colorado Attorney General, AI laws](https://coag.gov/ai/): the state's own page on its AI laws.
- [ISED, AI Compute Access Fund](https://ised-isde.canada.ca/site/ised/en/canadian-sovereign-ai-compute-strategy/ai-compute-access-fund): the Canadian government's program page.

**Company and program pages**
- [OpenAI API deprecations](https://developers.openai.com/api/docs/deprecations): the vendor's shutdown and retirement dates.
- [Anthropic, Risk Report updates](https://www.anthropic.com/news/risk-report-updates): the lab's own update.
- [Salesforce, agents pricing update](https://salesforce.com/news/stories/agents-pricing-packaging-update): the company's pricing announcement.
- [Microsoft Advertising, Bing grounding preferences](https://about.ads.microsoft.com/en/blog/post/december-2026/geo-in-2026-whats-changed-what-still-works): Microsoft's post on the new opt-outs.
- [Google Ads policy, Brazil crypto](https://support.google.com/adspolicy/answer/18990224): the policy page.
- [Etsy Terms of Use](https://www.etsy.com/legal/terms-of-use): the updated terms.
- [Inception wind-down notice](https://docs.inceptionlabs.ai/support/wind-down): the vendor's shutdown notice.
- [Consensus Hong Kong registration](https://consensus-hongkong.coindesk.com/register/): pass prices and the sale deadline.
- [GSMA Innovation Fund](https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/gsma-innovation-fund/the-gsma-innovation-fund-for-ai-enabled-financial-health/): the fund's call page.
- [HumanX pitch competitions](https://www.humanx.co/us/pitch-competitions): the application page.

**Press reports**
- [American Banker on the FDIC GENIUS Act rule](https://www.americanbanker.com/news/fdic-finalizes-genius-act-stablecoin-rules): trade press report of the board vote.

**Dates shown in the calendar charts**
- [Federal Reserve December 2026 calendar](https://www.federalreserve.gov/newsevents/2026-december.htm): the Board's calendar.
- [CFTC roundtable on 24/7 trading](https://www.cftc.gov/PressRoom/Events/opaeventroundtable121526): the agency's event notice.
- [Accenture Q1 FY2027 results notice](https://newsroom.accenture.com/news/2026/accenture-to-announce-first-quarter-fiscal-2027-results): the company's notice.
- [Micron release via Finviz](https://finviz.com/news/425476/micron-technology-to-report-fiscal-first-quarter-results-on-december-17-2026): the company's release, as republished.
- [PPC Land on Meta UK teen changes](https://ppc.land/meta-hides-up-to-4-million-uk-teens-from-friend-lists-and-suggestions/): press report.
- [Celo forum, Prezenti Season 3](https://forum.celo.org/t/prezenti-season-3-is-open-frontier-anchor-and-boost-grants-for-celo/13714): the program's own post.
- [GazeWire on the White House AI task force](https://gazewire.com/technology-innovation/ai-and-automation/white-house-ai-task-force-sets-first-compliance-deadlines-for-frontier-labs): press report.
- [Law firm summary of California AB 1609 (hlc.com)](https://hlc.com/en/publications/california-enacts-new-human-requirements-for-ai-customer-service): law firm summary.
- [Microsoft, Azure AI Gateway GA](https://techcommunity.microsoft.com/blog/integrationsonazureblog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644): the company's post.
- [CryptoSlate on South Korea crypto reporting](https://cryptoslate.com/south-korea-delays-its-22-crypto-tax-until-2029-but-transaction-reporting-starts-in-2027/): press report.
- [Google for Startups Accelerator: Sovereign AI](https://startup.google.com/programs/accelerator/sovereign-ai/europe-israel/): the program page.

Checked December 13, 2026. Written by Chris Wells for **lowob** NEWSDESK.

The **lowob** NEWSDESK is commentary on public sources. It is not legal, financial, tax or investment advice, and "The **lowob** take" is opinion.
