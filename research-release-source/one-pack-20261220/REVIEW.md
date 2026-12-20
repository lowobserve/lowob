# Final review: one pack for Rob, December 20, 2026

Reviewed from 19:30 UTC on December 20, 2026, against live lowob.com. The reviewer did not build the pack. Scripts and evidence are in /home/claude/review (not part of the pack).

**Verdict: SHIP.** The pack slots cleanly onto live. Nothing in it overwrites a newer live edit, no page is orphaned, and every internal link resolves. All fixes made in this review are listed below. The decisions for Chris (end of this file) don't block the push.

## 1. Live drift: PASS
- All 2,956 files in `undo/` were fetched again from live, with a cache-busting query, and compared after removing Cloudflare's `agent:` meta tags and beacon. **0 drifted.** The pack overwrites no newer edits, and `undo/` didn't need refreshing.
- None of the 1,674 paths in `undo/delete-list.txt` exists live (all returned 404). The list matches the set of new files in `upload/` exactly.

## 2. Things that must never ship
| Check | Result | Action |
|---|---|---|
| Secrets (`sk-`, `ghp_`, private keys, AWS/Google keys, `.env`) | 0 found | none |
| Build scripts, `__pycache__`, `.DS_Store`, test files | 0 found | none |
| `/home/claude`, `briefs/`, internal file names | 1 page and its chart SVGs said "groundcontrol work/out". 1 figure caption pointed to `specs/flagship/...json`. 2 captions were editor notes ("Matches the ... box") | all fixed |
| Brief markers in visible text | 1 `[visual: ...]` placeholder. A chart title on 6 model pages was the template text "(state the point, e.g. 'X costs N times Y')", in HTML, MD and 12 SVGs. 30 "(planned page)" labels and 34 "(coming soon)" labels pointed at pages that ship in this pack | all fixed. The 4 "coming soon" labels left are vendor statements |
| TODO / placeholder / "per brief" | Remaining hits are content (a schema field that really reads "TODO", the Placeholder VC firm, placeholder values in code examples) | none |
| Model-as-author lines | 0 (one hit is a cited paper title) | none |
| Artificial Analysis scores or ranks | 2 pages: the AI terms hub ("62, 61 and 59") and `/research/sovereign-and-open-ai-2027/` (scores 51, 41, 38, 24 and a "4 to 6 points" row) | removed. Both now point readers to Artificial Analysis |
| Client names (Covenant, Northly, Azra, AdLo, Mentat, Xeni, Garagist, AKA, INPUT Global) | 0 | none |
| Sift | 0 links to Sift's site, docs or blog. Every article that names Sift carries the disclosure. 2 non-article mentions have no disclosure: a card teaser on `/research/` and the company directory "S" list. Both are already live | flagged |
| Staff names in article text | 0 in new pages. "Chris" appears only in existing site copy (CTAs, contact, terms, author page) and in the Sift disclosures | none |
| `agent:` meta tags and the cloudflareinsights beacon | 0 | none |
| "AI-assisted" / "reviewed by" labels | 0 used as labels. All 102 hits are topic text | none |

## 3. Structure: PASS after fixes
- 2,896 HTML pages. Each has one canonical pointing to its own path, a title, one meta description, and valid JSON-LD.
  - Fixed: `/news/monday-brief/2026-12-21/` had **no canonical**. Added.
  - Fixed: 6 research pages had two meta descriptions (already true on live). The second was removed.
- Robots: 2,877 pages are `index, follow`. 19 groundcontrol event and sector pages are `noindex, follow`, as they are on live. They are also kept out of the sitemap. They were taken out of `URLS.txt` too, which now lists 2,877 addresses. That brings URLS.txt in line with the html pages that are meant to be indexed.
- All 12 JSON files and every JSON-LD block parse. `sitemap.xml` is valid XML: 2,890 URLs, no duplicates. Every URL is either in the pack or returns 200 live (the 13 not in the pack were checked).
- Internal links: **all 314,331 link instances** in upload/ were checked (9,322 unique targets): 4,114 are in the pack and 5,194 return 200 live. The other 14 are JS template strings, not real links. Both new hubs pass in full: `/research/agents/` (193 links) and `/research/ai-terms/` (142 links). The 2,296 internal paths in JSON and JS data files also resolve.
- Fixed: 93 raw Markdown links (`[text](url)`) were showing as plain text in the HTML of 57 pages. They were converted to real links.
- Fixed: 2 FAQ questions had been split in half by the build ("Do agents run" / "lowob? They draft...", and "Has" / "lowob measured..."). Both were repaired in HTML, JSON-LD and MD.

## 4. Consistency: PASS
- Nav count chips: the 51 labels match on all 175 pages that carry the menu (Deadlines 30, Events 831, Rules 52, Skills 60, All tools 1,025, All **lowob** RESEARCH 1,194 and so on). No live page outside the pack carries this menu.
- Model prices: 259 price mentions match WRITING-SPEC. The 22 that the pattern flagged were checked by hand. They are ranges, cached-input columns or fast-mode figures, and none contradicts the spec.
- Job-description page: the HTML parses and its JSON-LD is valid. It has one plain line on hiring rules ("Rules on using AI in hiring vary by place...", with a link to NYC's page and advice to ask a lawyer). It lists no specific laws. Also fixed on this page: a raw Markdown link in its sources.

## 5. Rendering: PASS
Headless Chrome at 1440 and 390 px, with pack files served over live content. These 15 pages were loaded:
- home, `/research/`, `/research/agents/`, `/research/ai-terms/`
- new articles: claude-opus-5-5, the job-description page, what-is-streaming
- replaced article: top-5-llm-observability-and-evaluation-platforms
- `/news/`, the Monday Brief 2026-12-21, groundcontrol prices
- MATCH with one search: Fin AI Agent 96 first, then Help Scout 87
- skill page triage-an-inbox, `/contact/`, `/synapse/builder/`

All 30 loads showed no sideways scroll, no JS errors and no failed requests. No local server was started: requests were served by Playwright request routing. Screenshots read: Opus 5.5 (1440), MATCH results (1440), home (390), prices (390), job-description (390), AI terms (1440), and the All **lowob** RESEARCH links on home and an article.
- Found and fixed while rendering: the new "All **lowob** RESEARCH" sidebar text ran together as "AlllowobRESEARCH", because its flex layout collapsed the spaces. The text is now wrapped in a span, and it renders as plain underlined text with no box.

## 6. README
Rewritten shorter. The steps are in order: upload, purge, IndexNow (2,877), spot-check, beacon, contact test, then Codestral after Dec 31, and undo. Open items are grouped at the end.

## Chris's lowob rules
| # | Rule | Result |
|---|---|---|
| 1 | **lowob** lowercase and bold | PASS after fixes. 568 plain "lowob" in MD body text were bolded (350 files). HTML body text was already bold. The only plain cases left are the logo, the "Ask lowob AI" button, form `<option>`s and `<title>` tags, which can't be bold. 0 "Lowob" in visible text |
| 2 | Product lockups | PASS after fixes. 155 bare product names in new HTML pages and 154 in MD ("Book SYNAPSE", "SYNAPSE engagements", "see CORTEX", "the NEWSDESK") now read **lowob** SYNAPSE and so on. 0 "lowob Synapse" variants |
| 3 | "All **lowob** RESEARCH" | PASS after fix. 1,269 sidebar links and 176 menu items now read "All **lowob** RESEARCH", as plain text with no box. The home CTA keeps its approved green box, and its CSS shows it as "ALL **lowob** RESEARCH". Its aria-label "Browse all 925 pieces" was stale and now reads "Browse all of lowob RESEARCH" |
| 4 | groundcontrol by **lowob** BETA | PASS, left as is |
| 5 | Book **lowob** READ / SYNAPSE | PASS after fixes. 28 "book a SYNAPSE call/conversation" and "book a READ" lines fixed |
| 6 | No bylines to Chris | PASS. Every byline and JSON-LD author is a **lowob** desk |
| 7 | No AI-assisted / reviewed-by labels | PASS |
| 8 | No we/our/us in article body | PASS after a large automated rewrite. About 1,900 instances across 268 new and replaced articles (522 HTML and MD files) were rewritten to "**lowob**" with verb agreement ("we haven't" became "**lowob** hasn't", "our reading" became "**lowob**'s reading"). Headings, quotes, code, questions in the reader's voice, illustrative sample text and article titles were left alone. After review, 10 sample lines and every changed article title were restored. About 150 hits remain, all in those exempt places. **Note:** WRITING-SPEC allows "we" for **lowob**'s view, so this rule and the spec disagree. Some lines now repeat **lowob** more than a human editor would. See the decisions below |
| 9 | American spelling | PASS after fixes. 21 "cancelled" became "canceled" and 1 "defence" became "defense". The rest are quotes, URLs, search queries and product names |
| 10 | Clients and Sift | PASS (see section 2) |
| 11 | **lowob** prices | PASS after fixes. Every **lowob** price matches: READ $2,000, SYNAPSE audit $1,000, REACH $1,000 a month, VOICE $2,000 a month, CORTEX $500. 207 files had "from $X" without "starting": "REACH is one monthly program from $1,000" (133), "Personal OS with you, from $500" (68) and 6 others. All now say "starting from". There's no pricing on the homepage, no service count, no "never a percentage of spend" line and no "no paid placement" line |
| 12 | No defunct companies in evergreen copy | 1 flag. The new `/research/model-drift-monitoring-tools-compared/` names WhyLabs ("gone as a company") |
| 13 | Homepage must not feature MATCH | 1 flag. The homepage groundcontrol block has a "Find the tool that fits" link to MATCH. It is already live and the pack didn't add it |

## 14. Data: PASS with notes
- Required fields: every record has id, name, an ISO date where one applies, status, confidence (except directory and skills), source_url, checked and `sponsored: false`. The field names differ by dataset: `kind`/`types`/`sector` for type, `url` for lowob_url, `date_published` for changed. Directory records have no confidence field, and regulatory records have no lowob_url. This is the existing live schema, unchanged by the pack.
- 0 duplicate ids and 0 non-ISO dates. CSV and JSON match row for row (deadlines 181, directory 385, events 861, regulatory 52).
- 2 past deadlines still had a legacy `"status": "open"` while `record_status` was `closed` (Alliance ALL19, Nov 18; Consensus Hong Kong gate, Dec 4). This was already true on live. They are now set to closed in `deadlines.json` and `ground-control.json`.
- Counts shown on the site match the records: Deadlines 30 (open records), Events 831 (dated records), Rules 52, Skills 60, and 93 funding deadlines on the data page (64 + 7 + 22).
- The CC BY 4.0 note is in every JSON file and on the data page.
- **What the push changes, by dataset (live → pack):**
  - deadlines: no records added or removed. 122 changed, mostly `checked` dates. Five were closed after passing, Entrepreneur First Bangalore moved to Jan 20, 2027, and Alliance DAO and NiCE were renamed
  - directory: 1 changed (NIH owner added)
  - events-2027: 161 changed
    - 69 confidence or date-status updates
    - 8 new venues
    - 8 new or moved dates: AWS re:Invent, Future Proof Citywide and Future Proof Festival are now scheduled; AI Expo Africa, SAP Sapphire Orlando, Seamless Saudi Arabia and SuperReturn Africa have dates; Crypto Valley Conference moved to June 1
    - prices for 3 events
  - regulatory: 29 → 52. 23 added (Dec 14 to Feb 26 items: OCC GENIUS Act, CMA WhatsApp, SEC lending pools, FTC Gemini, KuCoin ban, OpenAI and Mistral retirements, Shopify IP allowlist and others)
  - skills.json: new, with 60 skills
  - changes.json: 1,194 → 1,378 items
- Tools and investors data files are not in this pack, so the push doesn't change them.

## 15. Copy spot-check
Read in full: 3 news pieces (KuCoin ban, SEC lending pools, FTC/Google Gemini) and these articles:
- claude-opus-5-5
- the job-description page
- what-we-learned-running-lowob-on-agents
- saas-renewal-negotiation-playbook-2027
- best-ai-model-for-coding
- institutional-crypto-and-digital-asset-events-europe-2027
- what-is-streaming
- what-is-an-api

Read in part: chief-of-staff-agent and history-of-apis. Prices carry dates or "as of" lines. Each news piece has a general-information, not-advice line, and the advice stays operational ("check exposure", "get counsel"), not legal.

Fixed:
- the template chart title on the six model pages
- "Here **lowob** means..." and "**lowob** means the third" now read "Here it means..." and "This page means..."
- "**lowob**'s notes" (an internal-notes reference) on history-of-apis
- 4 first-person lines left over ("We cover the protocol in...")
- "Every terms and concepts page" now reads "Every term and concept page"

Bigger items, left for Chris:
- The KuCoin piece says what the Commission's release IP/26/2867 does and doesn't name. The README says that page couldn't be read by script, so the claim rests on a source that wasn't read. Open it before publishing, or soften the line.
- The rule 8 rewrite makes some paragraphs repeat **lowob** ("**lowob** hasn't tested either, so **lowob** doesn't rank them"). It reads correctly but mechanically in places. A human pass on the AGENTS pieces would help.
- In Markdown copies, bold answer paragraphs that contain **lowob** have nested bold markers. The HTML is fine. This affects only the `.md` files that AI readers fetch.

## Decisions for Chris before Rob pushes
1. **The "we" rule versus WRITING-SPEC.** The spec allows "we" for **lowob**'s view, and the rule bans it. The pack now follows the rule. The pre-rewrite copy, which includes this review's other fixes, is at /home/claude/review/upload-before-we if you want to roll this back.
2. **Home MATCH link** ("Find the tool that fits"). It is already live: keep it or remove it?
3. **WhyLabs** in model-drift-monitoring-tools-compared: keep it as a warning, or cut it?
4. **Count mismatches:**
   - MATCH buttons (984 tools, 249 investors, 127 grants, 200 ad vendors) against the menu (1,025, 270, 91, 211)
   - cities: 197 against 200
5. **19 noindex groundcontrol pages:** keep them noindex, and out of the sitemap and IndexNow?
6. **KuCoin source line:** confirm IP/26/2867 in a browser before publishing.
7. **Data schema:** the field names don't match your checklist (type, lowob_url, changed). Rename them in a later release, or accept the current schema?

## Files
- Pack: /home/claude/gc/pack/lowob-one-pack-for-rob-2026-12-20/. 2,170 files differ from the earlier zip: 1,670 HTML, 484 MD, 14 SVG and 2 JSON.
- Zip rebuilt from the folder: /home/claude/gc/pack/lowob-one-pack-for-rob-2026-12-20.zip

> Note, Dec 20 evening: later fixes changed some counts listed above. Current counts are 1,031 tools, 211 ad vendors, 89 open grants and 193 cities. README.md has the current figures.
