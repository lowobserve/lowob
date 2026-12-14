# lowob update 17, December 13, 2026: NEWSDESK, the Monday Morning Brief, homepage and live fixes

Rob, this goes up tonight, Sunday, December 13, 2026, live for Monday morning in Asia, all in one push: `site/` (1,840 files) holds the live-audit fixes, the groundcontrol week, the homepage and the sitewide copy sweep; `articles/` holds this week's **lowob** NEWSDESK, the first Monday Morning Brief and three research rebuilds.

## What's in it

| Part | What it is |
| --- | --- |
| **lowob** NEWSDESK | 10 pieces: FDIC Finalizes Its GENIUS Act Rule for Bank Stablecoin Subsidiaries; Affirm Wins FDIC Approval for Its Own Nevada Bank; EU Agrees Digital Euro Law: Free for Consumers, Required at Shop Tills; Washington Judge Rules Coinbase Staking Is Not a Security; Supreme Court Rules 9-0 That a Newsletter Sign-Up Can Make a Site Visitor a VPPA Consumer; Rocket Money to Pay $27.5 Million to Settle FTC and State Claims Over Savings Ads and Cancellation; Bing Splits AI Training and AI Answer Opt-Outs, Honored From February 1, 2027; Salesforce Will Meter Outside AI Agents That Touch Its Data; Registration Due March 8, 2027; Anthropic Delays Its Next Frontier Pretraining Run to January and Updates Two Risk Assessments; Google's Gemini Agent Reaches Workspace With Claude Models Now and OpenAI Models in Preview This Week. |
| Monday Morning Brief | Issue 1, a trial, using the existing groundcontrol weekly signup at `/news/weekly/`. Archive at `/news/monday-brief/`. `monday-brief-2026-12-14-email.md` and `-email-plain.txt` are the email and LinkedIn versions (plain text where asterisks would show). |
| Homepage | Globe: 10 nodes swapped in (among them the brief, the deal log and the ROI calculator), 41 nodes and sector balance unchanged, radar "week 51". Four NEWSDESK cards (the brief, FDIC, VPPA, Anthropic), "Checked Dec 13, 2026". Six new research carousel cards. Counts: 925 pieces, 573 tools, 285 events with 259 confirmed. groundcontrol by **lowob** BETA on the strip. |
| Live-audit fixes | Agentforce add-on $150 ($175 Industries) on 12 pages and the pricing index CSV; Fin per-outcome pricing and Salesforce's September 10, 2026 close; Zendesk $1.50 committed, $2.00 pay-as-you-go; Helicone's December 6 sale (reported); 93 **lowob** picks on `/synapse/`; 573 tools; "296 organizations" on `/research/`; hub filter links land on the filter; five CORTEX reviews link new vendor domains. |
| groundcontrol | 12 events confirmed on organizer pages and indexable (split 259 / 9 / 17). Eight sector hubs and the December 2027 month page open to indexing. Directory: all 296 rechecked, 30 cards updated. Deadlines: Cooperative AI PhD Fellowship open to December 20, 2026, plus Entrepreneur First, Founder Institute, Alliance and EDA rows (32 dated gates ahead). Regulation: Colorado plus six dated rows (Bing, FDIC, Salesforce) with `.ics` files. New hub "This week" module, rolling over Sundays at 5 pm New York time. Small grey text now passes contrast. |
| Sitewide | First-person sweep and hand pass across about 600 pages, legal pages included; British spellings to American; visible Updated dates match dateModified. 988 `index.md` twins regenerated, the 235 stale ones included. |
| Art and tools | 37 research covers and share images. Conference ROI calculator rebuilt with 268 events, TechCrunch Disrupt 2027 included (`?v=3`). |

## Upload steps

1. **`site/` as it is** over the live site (696 pages plus their Markdown twins, CSS and JS, art, data and `.ics` files: 1,840 files).
2. **News.** Publish the 12 Markdown files in `articles/news/` through the news template, each at the `url` in its front matter. The brief lives at `/news/monday-brief/2026-12-14/` (nested slug, `type: brief`) and the archive at `/news/monday-brief/`. Confirm the template regenerates `/news/` and `/news/feed.xml` with the new pieces.
3. **Research.** Rebuild the 3 changed articles in `articles/research/`: `ai-deal-log-2026`, `groundcontrol-events-index-q1-2027` and `startup-investor-events-2027`. Then rebuild the 37 pages that now have cover art (the template picks art by file name; dateModified stays): affiliate-commission-rates, ai-agent-cost-per-run, ai-credit-burndown, ai-deal-log-2026, ai-explainability-adverse-action, ai-sdr-scoring-rubric, authors/chris-wells, b2b-marketing-budget-benchmarks-2027, b2b-referral-program-examples, churn-reasons, closed-lost-reasons-report, conference-trip-budget, credit-based-pricing, crypto-conference-side-events, deal-desk-software-compared, enterprise-ai-agent-platforms-compared, ground-control/events-index-q1-2027, ground-control/funding-deadlines-q1-2027, how-to-brief-a-marketing-agency, how-to-validate-an-llm-for-model-risk, intent-data-30-day-lift-test, lists, llm-evaluation-metrics, managed-vs-self-serve-dsp, marketing-spend-not-getting-results, methods, newsletter-sponsorship-rates, operator-advisor-vs-consultant, partner-incentive-programs, pra-ss1-23-ai-models, prompt-management-tools, reduce-ai-seats-before-renewal, renewal-forecasting, seat-to-usage-pricing-migration, sr-11-7-checklist-for-ai-models, stack-audit-workbook-kit, win-loss-interview-questions (all under `/research/`).
4. **Sitemap.** Replace `sitemap.xml`: 1,959 URLs, 33 added.
5. **Purge** every line of `PURGE.txt` (1,905 paths, including the versioned URLs and the rebuilt pages). These files keep their old `?v=` on some pages, so purge those exact URLs too: `ground-control.css?v=20261116` and `?v=20261129`, `gc-events.css?v=1`, `cortex-setup.js?v=2`, `cortex-stack-plan.js?v=1`, `contact-v3.js?v=1`, `/ai/ai.js?v=2`, `research-library.js?v=master-v2-20261202`, `ground-control-entry.js?v=master-v2-20261202` and `lowob-globe.js?v=20261205-series` (on `/ai/`).
6. **IndexNow.** `NEW-URLS.txt` (33), then `URLS.txt` (745).

## Before publishing: two source checks

1. **FDIC.** Open the FDIC press releases for the GENIUS Act final rule and for Affirm Bank (fdic.gov would not load from here). Those details are tagged REPORTED. If the releases match, they can move to CONFIRMED; if they differ, hold the piece.
2. **Washington DFI.** Check dfi.wa.gov for the Coinbase staking order. The piece says DFI has not published it; if it is up, link it in Sources and change that line.

## Hand changes

1. **Cloudflare (dashboard, about two minutes).** Rules, Redirect Rules, Create rule. When: hostname equals `www.lowob.com`. Then: dynamic redirect to `concat("https://lowob.com", http.request.uri.path)`, status 301, preserve query string. This replaces today's two hops from `http://www.lowob.com` with one. The Cloudflare connector here only covers Workers and storage, so this one is by hand.
2. **Article template next-article order.** The shipped `/research/marketing-rfp-template/` already points its next card at "How to Brief a Marketing Agency You Already Hired". If that page is ever rebuilt from Markdown, remove `how-to-run-a-marketing-rfp` from the template order first.
3. **Weekly refresh: no longer needed.** The deadlines page "Closes this week" box and the hub "This week" module now rebuild themselves from `deadlines.json` and the events and regulation data each week (`/assets/gc-this-week.js?v=20261214b`), rolling over Sunday at 5 pm New York. The server-rendered lists stay as the fallback.
4. **Generators.** The review, CORTEX and SYSTEM generators should print the strings already applied, or the next build brings first person back: "How **lowob** reviews tools", "none of these links earn **lowob** a commission", "If **lowob** ever works with a vendor named here, it will say so on the page.", "Know a tool **lowob** should look at", "**lowob** builds your Personal OS with you", "the **lowob** top pick for", "Talk to **lowob**".
5. **News template.** Keep the three `/news/` hub lines when it regenerates ("news **lowob** tracks", "Have news **lowob** should cover?", "Pitch **lowob** your story"). Render `## What **lowob** would do` with the brand bold. Some `key_dates` are not ISO (bare years, "2027-01", "early 2027"); show them as written or pick a format.
6. **Signup source (optional).** A `monday-brief` signup_source on the `/news/weekly/` form.
7. **Cover art.** If the template keeps a list of pages with art, add the 37. The two groundcontrol research pages ship art under both URL-path and slug names.

## Spot checks after upload

At 1440 and on a phone:

1. `/`: week 51, four NEWSDESK cards, "925 library entries", "259 confirmed", BETA on the strip; the brief globe node opens the issue.
2. `/news/monday-brief/2026-12-14/`: renders as issue 1; the signup link goes to `/news/weekly/`.
3. `/news/` and `/news/feed.xml`: the 10 pieces and the brief.
4. `/news/fdic-genius-act-final-rule-bank-stablecoin-subsidiaries/`: "What **lowob** would do" in bold, no raw asterisks.
5. `/research/ground-control/`: "This week" lists EF (Dec 14), Bing (Dec 15), Canada and GSMA (Dec 17), Cooperative AI (Dec 20) and the brief link; stats read 6 and 33.
6. `/research/ground-control/deadlines/`: "Closes this week" lists EF (Dec 14), Canada and GSMA (Dec 17) and Cooperative AI (Dec 20); 32 dated gates ahead.
7. `/research/ground-control/events/`: 259 / 9 / 17; the April filter shows 39; grey chip counts are lighter.
8. `/research/ground-control/events/pay360-2027/`: April 21 to 22, 2027, ExCeL London, indexable, `.ics` downloads.
9. `/research/ground-control/events/sector/ai/`: indexable, with its intro.
10. `/research/ground-control/conference-roi/`: "268 of 268", TechCrunch Disrupt 2027 selectable.
11. `/research/ai-agent-cost-per-run/`: hero cover; og:image is `/assets/research/master/research--ai-agent-cost-per-run.jpg`.
12. `/synapse/`: the tile reads 93 **lowob** picks at label size; `/research/how-much-does-an-ai-agent-cost/` shows $150 and "Updated Dec 13, 2026".

## Decided by Chris tonight

- First-person wording stays where it is a title or illustrative: the REACH card, "Built to Be Kept Without Us", and section headings such as "What we promise, and what we don't" and "How we review tools". Body copy is in the third person.
- Sift is out of this push: the `/contact/` Sift prefill and its topic, the scoping paragraph in renewal chapter 9 and on the Sift article, and the CX benchmark's link to the Sift article are removed. The Sift article itself and the pages that discuss Sift are unchanged.
- Terms and Privacy define **lowob** as Chris Wells, a sole proprietor trading as **lowob**. Update both pages when the LLC is formed.
- Pricing index keeps the $150 Agentforce add-on; its changelog now says the index previously showed $125 (the $125 is Salesforce's separate Flat Fee Access).
- The groundcontrol "a deck for each piece" wording stays.

## Standing publish time for the brief

Sunday at about 5 pm Pacific (8 pm New York): 9 am Monday in Singapore and Hong Kong (8 am under US daylight time). The hub's "This week" module rolls over three hours earlier, so it links the issue as soon as it is up.
