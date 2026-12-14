# lowob content drop, December 13, 2026: research, lists, SYNAPSE and groundcontrol

Rob, this drop goes up after update 16. It holds 77 articles, a `site/` folder of 883 pages (972 files with assets and data), 176 charts, 15 CSVs, the SYNAPSE catalog, 9 redirects and a new sitemap. Every changed URL is in `URLS.txt`.

## Order

1. **Update 16 first.** It is already with you. Upload it and purge its `PURGE.txt`.
2. **Then this drop.** `site/` is built on top of update 16. Its 19 overlapping files (among them `/synapse/`, `/synapse/stack/`, `/synapse/builder/`, the groundcontrol hub, events, deadlines and directory pages, the stack audit workbook and three CORTEX scripts) replace the update 16 copies.

## What's in it

| Part | What it is |
| --- | --- |
| Batch C | 16 rebuilds of live pages at their current URLs. Four old pages merge into them (see the redirects). |
| Batch D | 28 new research pages, including the conference trip budget ($11,250 all in), AI agent cost per run, and the deal desk and enterprise agent platform comparisons. |
| Batch E | 33 pages: the three top 100 lists, nine top picks pages, the event lists, the 2026 AI deal log (42 deals: 24 closed, 18 open), three kits, the lists, methods and author hubs, and two groundcontrol research pages. Its 47 charts are in the dark site style in `charts/batch-e/`. |
| **lowob** SYNAPSE | Pricing tables on reviews, 12 new reviews with their own cover and share art, the `/synapse/compare/` hub (97 comparisons), picks brought in line on every review and stack page, and the stack builder and `/synapse/builder/` both updated. The panel now reads 93 **lowob** picks. |
| groundcontrol by **lowob** BETA | 333 pages plus their data files. TOKEN2049 New York, Signal Week and TechCrunch Disrupt 2027 are now confirmed, so the calendar reads 247 confirmed, 15 on press or announcements and 23 not yet confirmed. Region and Web3 pages open to indexing, "Plan the trip" cards, a directory of 296 organizations, and links both ways with **lowob** RESEARCH. |
| Live corrections | Live pages corrected for prices, dates, sources, merged-page links and Helicone's December 6 sale (reported). |
| Sitewide | All fixes are already merged into `site/`: update 16 fixes, the sitewide patch, groundcontrol data and alignment, QA, brand, link and font fixes, the new art and the sortable table script. Monospace text is gone from the site CSS. The listing box copy uses third person. |

## Upload steps

1. **`site/`.** Upload it as it is over the repo, `assets/` included. New assets: `review-pricing.css`, `gc-tie-in.css`, `lowob-sortable.js`, `lowob-sortable.css`, 13 cover SVGs in `/assets/article-art/` and the share JPGs in `/assets/synapse/tools/` and `/assets/synapse/compare/`.
2. **groundcontrol data.** The files in `site/research/ground-control/data/` and the event `.ics` files ship with `site/`. Upload them together with the pages. Calendar subscribers will see TOKEN2049 New York and Signal Week turn confirmed, Y Combinator move to February 15 and TechCrunch Disrupt appear.
3. **Articles.** Build the 77 Markdown files in `articles/batch-c|d|e/` with the research template. New pages take their URL from `canonical_candidate` (the two groundcontrol research pages use `url_path`). Rebuilds keep their URL and `datePublished`.
4. **Charts.** Upload `charts/batch-c/` (45), `charts/batch-d/` (84) and `charts/batch-e/` (47) to `/assets/research/batch-c/`, `/assets/research/batch-d/` and `/assets/research/batch-e/`.
5. **CSVs.** Upload each file in `data/` to its exact path, as listed in `CSV-PATHS.tsv`:
   - `/data/top100/`: `top-100-ai-companies-2027.csv`, `top-100-ai-gtm-tools-2027.csv`, `top-100-fintech-companies-2027.csv`
   - `/data/kits/`: `ai-sdr-scoring-rubric.csv`, `intent-data-30-day-lift-test.csv`, `stack-audit-workbook-kit.csv`
   - `/research/ai-credit-cost-benchmarks-2027/data/ai-credit-cost-index-q1-2027.csv`
   - `/research/ai-deal-log-2026/data/ai-deal-log-2026.csv`
   - `/research/ai-sdr-pricing-compared/data/ai-sdr-pricing-index-q1-2027.csv`
   - `/research/ground-control/data/`: `funding-deadlines-q1-2027.csv`, `groundcontrol-events-index-q1-2027.csv` (the same file is also in `site/`)
   - `/assets/research/batch-e/`: `ai-governance-privacy-security-events-2027.csv`, `marketing-advertising-events-2027.csv`, `media-publishing-events-2027.csv`, `startup-investor-events-2027.csv`
   
   Three files the articles link stay as they are on the server: `/data/marketing-rfp-scoring.csv`, `/research/what-is-a-semantic-layer/lowob-semantic-layer.svg` and `/assets/chris-wells.jpeg` (all return 200 today).
6. **`catalog.json`.** This is the SYNAPSE build source for the generator. Feed it to the generator in place of the current catalog and keep it off the public site. It carries the same 93 picks as `/synapse/stack/`.
7. **301s.** Add the 9 rules in `REDIRECTS.txt`, each a single hop:
   - The four merged pages, with and without the trailing slash. The no-slash URLs already 301 to their own slash URL, so point those rules straight at the final target.
   - `how-to-detect-model-drift` goes to the plain `/research/what-is-model-drift/`.
   - Add the old AI credit CSV rule (`/assets/research/batch-a/ai-credit-benchmarks-2027.csv`) only once the new index CSV from step 5 is live.
8. **Sitemap.** Replace `sitemap.xml` with the drop copy: 1,926 URLs, 60 added and the 4 merged URLs removed. `/research/ground-control/events/techcrunch-disrupt-2027/` is in it.
9. **Purge.** Purge every line of `PURGE.txt` in Cloudflare: 1,231 paths, 279 of them assets. That covers every CSS and JS file in `site/assets/`, all 176 charts and all 20 CSVs. The font fix changes nine shared files that keep their old version tags (lowob-nav.css, site.css, dec2.css, ground-control.css, gc-2027-package.css, dec2-shared-shell.css and three CORTEX tool scripts), so the purge is what makes the change show. Real code samples in about 15 technical articles stay in a code font on purpose.
10. **IndexNow.** Submit `NEW-URLS.txt` (60 new indexable pages), then `URLS.txt` (952 changed pages).

## Template changes

1. **Article template.** Load `/assets/lowob-sortable.css` and `<script src="/assets/lowob-sortable.js" defer></script>`. The script does nothing on pages without a `.lowob-sortable` element.
2. **Sortable sections.** The three top 100 tables are pipe tables inside `<section class="lowob-sortable" ...>`, with a blank line after the opening tag and before `</section>`. Confirm the Markdown engine renders a real table there (CommonMark does).
3. **Review generator.** The Key facts label prints `<td><b>lowob</b> verdict</td>`.
4. **CORTEX review generator.** The renewals link prints `<a href="/cortex/renewals/"><b>lowob</b> CORTEX renewals</a>`.
5. **Research template.** The eyebrow prints `<p class="bo-series"><span>Guide</span><a href="/research/"><b>lowob</b> RESEARCH</a></p>`, keeping each page's span text.
6. **groundcontrol event template.** Print "This event has taken place." only when the end date is before the build date, and never as hidden text. It is gone from every upcoming event page in this drop.
7. **News generator.** The label is "Related research". The static `/news/` page already says so.
8. **Research hub.** The hub now says 925 pieces. If the template computes the Latest tile ("New · 121 pieces") or the format counts (Definitions 189, How-to 79 and the rest), regenerate them so they include the new pages. If they are hard-coded, leave them.
9. **index.md twins.** The template should write `/research/<slug>/index.md` for each of the 77 articles. The corrected HTML pages in `site/` ship without twins (the one exception is `/research/top-5-intent-data-providers/index.md`), so their twins on the server still hold the old text. Regenerate them from the new HTML.

## Spot checks after upload

At 1440 and on a phone:

1. `/research/ai-agent-cost-per-run/`: charts load from `/assets/research/batch-d/` in the dark style.
2. `/research/what-is-entity-resolution`: one hop to `/research/what-is-a-golden-record/`. The golden record chart shows its review band as a dark tint.
3. `/research/how-to-detect-model-drift/`: one hop to `/research/what-is-model-drift/`.
4. `/research/top-100-fintech-companies-2027/`: the table sorts by click and keyboard and scrolls inside its own box on a phone. `#62-deutsche-b-rse` jumps to its entry.
5. `/research/ai-deal-log-2026/`: 42 deals, 24 closed and 18 open. The CSV link downloads.
6. `/research/conference-trip-budget/`: $11,250 all in. The Consensus Hong Kong early price note shows.
7. `/research/what-is-ai-governance/`: the eyebrow reads **lowob** RESEARCH, bold and linked. The byline shows "Updated Dec 13, 2026".
8. `/synapse/stack/`: the panel says 93 picks. The builder's Web3 path starts with Layer3 and Zealy, with no Galxe.
9. `/synapse/tools/langsmith/`: its own cover art, the pricing table on desktop and cards on a phone, and "**lowob** verdict" in bold.
10. `/synapse/compare/`: 97 comparisons and its own cover.
11. `/research/ground-control/events/`: the summary reads 247 / 15 / 23, the North America filter shows 109, and the chips use the site sans font.
12. `/research/ground-control/events/techcrunch-disrupt-2027/`: December 6 to 8, 2027, San Francisco. "Add to calendar" downloads the `.ics`. On a phone the "Plan the trip" links read as running text.

## Held on purpose

- **The three voices lists (AI, GTM, crypto).** The live pages stay as they are. The rebuilt drafts are not in the drop, and nothing links to them.
- **Sift.** No change in this drop. The Sift card on `/research/` and the Read next link on `/research/renewal-season/10-ai-site-builders/` stay as they are on live, pending Chris.
- **Klarna, Coinbase and Kraken figures in the fintech top 100.** They keep their November 30 figures until someone checks the live Dealroom table by hand (it shows Klarna at $1.8B and Coinbase at $23B, far from their market values).
- **29 fintech entries on November 30.** 71 of 100 entries say "Rechecked Dec 13, 2026". The other 29, those three included, keep "Checked Nov 30, 2026" until the next recheck.

## Also by hand

- **llms.txt.** Add the six groundcontrol region pages, `/research/ground-control/events/sector/web3/` and the two new groundcontrol research pages.
- **Search Console.** Submit the new `sitemap.xml`, then request indexing for the deal log, `/synapse/compare/` and the fintech top 100.

## To confirm with Chris

Only the Sift item above.
