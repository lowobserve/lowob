# **lowob** Batch B: 16 pieces (13 December 2026)

By Chris Wells. 12 rebuilds of live pages and 4 new pages, with 46 charts in the site's dark style. The rebuilds come from Search Console data (October 29 to December 10). The four new pages explain the Claude, ChatGPT, Grok and Muse plans one vendor at a time and sit under the Batch A comparison.

**Publish Batch A first.** Eight of these pieces link to Batch A pages, and those links 404 until Batch A is live.

## What's in the zip

| Folder | Contents |
| --- | --- |
| `articles/` | 16 Markdown files with front matter (title, SEO title, meta description, FAQ, structured-data fields, chart list) |
| `charts/` | 46 SVG charts, already in the dark site style. Upload them to `/assets/research/batch-b/` |
| `human-check/` | Three reading lists for the two model risk pieces and the AI bill of materials piece. Each lists the sentences to check against the source PDFs before publishing |
| `ALL-CONTENT-batch-b.md` | Every piece in one file, for checking |

## Rebuilds: replace the live page at the same URL

Keep each page's original published date. The front matter's `datePublished` already has it.

| ID | URL | Impressions, position |
| --- | --- | --- |
| BB-R01 | /research/what-is-an-ai-bill-of-materials/ | 624, 37.7 |
| BB-R02 | /research/sr-26-2-vs-sr-11-7/ | 465, 27.5 |
| BB-R03 | /research/what-is-sr-26-2/ | 135, 21.7 |
| BB-R04 | /research/how-to-price-an-ai-product/ | 449, 42.6 |
| BB-R05 | /research/what-is-seat-based-pricing-for-ai/ | 346, 26.6 |
| BB-R06 | /research/usage-based-billing-platforms/ | 131, 26.5 |
| BB-R07 | /research/what-is-marketing-mix-modeling/ | 274, 30.5 |
| BB-R08 | /research/what-is-a-marketing-funnel/ | 131, 21.0 |
| BB-R09 | /research/what-is-customer-health-scoring/ | 147, 38.1 |
| BB-R10 | /research/what-is-a-quarterly-business-review/ | 675, 62.5 |
| BB-R11 | /research/affiliate-vs-partner-vs-referral/ | 399, 48.3 |
| BB-R12 | /research/what-is-a-partner-program/ | 193, 43.7 |

## New pages

- /research/claude-plans-explained/
- /research/chatgpt-plans-explained/
- /research/grok-plans-explained/
- /research/muse-vs-muse-code-vs-meta-one/

All four link to each other and to the Batch A comparison (`/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/`), so publish them together.

## Upload steps

1. Publish Batch A first.
2. Build the pages from `articles/` with the usual research template.
3. Put the charts in `/assets/research/batch-b/`.
4. Add the 4 new URLs to `sitemap.xml` and `llms.txt`.
5. Send all 16 URLs through IndexNow.
6. Check three pages on a phone: the AI bill of materials piece (code block), the usage-based billing piece (hatched chart) and the QBR piece (agenda chart).

## Before publishing

1. **Model risk and AI BOM pieces need a human read.** The source PDFs were read only up to page 12 of the 2026 guidance, and the CISA element list came from a third-party copy. Use the three files in `human-check/`.
2. **The AI BOM sample was validated** against the official CycloneDX 1.7 JSON schema on December 13. The site's own AI BOM generator still writes 1.6; moving it to 1.7 is a separate fix.
3. **Re-check the plan prices** on the four new pages the week they go live. ChatGPT prices came from OpenAI's pricing doc, because the pricing page never loaded its dollar amounts.

## Checks run on December 13

Every claim was checked against its source by a second reader: about 950 claims, 110 fixed, 19 removed. All 16 pass the house voice scan; the two flags left are the setting name "Help improve our AI models" (quoted) and the word "programme" (explained as the British spelling). Every chart passes the theme check on desktop and phone; one label sits over a light shaded band and stays readable. All 145 internal links resolve, counting Batch A pages.
