# **lowob** Batch A: 16 pieces (12 December 2026)

By Chris Wells. 7 rebuilds of live pages plus 9 new research pieces, with 28 charts in the site's dark style, 17 Markdown tables that replace table images, and one data file. Every piece is chosen from Search Console data (28 days to December 10) and every price was checked on December 12.

## What's in the zip

| Folder | Contents |
| --- | --- |
| `articles/` | 16 Markdown files with front matter (title, SEO title, meta description, FAQ, structured-data fields, chart list) |
| `charts/` | 28 SVG charts, already in the dark site style (panel #0e100e, Arial, lime #39FF14). Upload them to `/assets/research/batch-a/` |
| `data/` | `ai-credit-benchmarks-2027.csv`. Upload it to `/assets/research/batch-a/` |
| `ALL-CONTENT-batch-a.md` | Every piece in one file, for checking |

## Rebuilds: replace the live page at the same URL

Keep each page's original published date. The front matter's `datePublished` already has it.

| ID | URL | Impressions, position (28 days) |
| --- | --- | --- |
| R01 | /research/top-5-llm-observability-and-evaluation-platforms/ | 1,063, 26.8 |
| R02 | /research/ai-credits-explained/ | 1,012, 12.6 |
| R03 | /synapse/stack/ (`synapse-stack.md` is a copy pack: new title, description, answer block, FAQ; confirm the 574-tool and 94-review counts at upload) | 999, 9.7, no clicks |
| R04 | /research/opentelemetry-genai-semantic-conventions-explained/ | 674, 21.8 |
| R11 | /research/llm-observability-pricing-compared/ | 273, 17.0 |
| R13 | /research/langfuse-vs-langsmith/ | 228, 13.6 |
| N09 | /research/what-are-ai-credit-overages/ (this was planned as a new page, but the live page already targets the same query, so it replaces that page instead of competing with it) | |

## New pages

- /research/llm-tracing-customer-facing-applications/
- /research/llm-observability-multi-step-agents/
- /research/how-to-migrate-off-a-deprecated-ai-model/
- /research/opentelemetry-for-ai-agents-setup-guide/
- /research/ai-credit-cost-benchmarks-2027/
- /research/per-resolution-vs-per-seat-ai-support-pricing/
- /research/seat-vs-consumption-pricing-budget-predictability/
- /research/claude-vs-chatgpt-vs-grok-vs-muse-plans/ (new on December 12: every Claude, ChatGPT, Grok and Muse plan, who each fits)
- /research/how-much-ai-usage-do-you-get/ (new on December 12: what usage each plan includes, the glass-of-water picture)

## Upload steps

1. Build the pages from `articles/` with the usual research template.
2. Put the charts and the CSV in `/assets/research/batch-a/`.
3. Add the 9 new URLs to `sitemap.xml` and `llms.txt`. Or leave that to the closing pack, as long as the closing pack is built after this batch.
4. Send all 16 URLs through IndexNow.
5. Check three pages on a phone: R01 (comparison table), N11 (line chart) and N07 (code blocks).

## Decisions for Chris before upload

1. **Migration piece dates.** It tells readers to save fine-tuning IDs "before December 15". If it publishes after the 15th, change those lines to the past tense.
2. **Salesforce in N11.** The $2 is modeled as charged on every conversation. The page also gives the lower figure if only handled conversations are billed.
3. **Stack builder title.** "Free AI Stack Builder: 574 Tools, a Plan in 2 Minutes" leads with the builder, not the directory. An alternative without counts is in the copy pack.
4. **Section labels.** The live OpenTelemetry page uses "Operations". The rebuild uses "Strategy".
5. **LangSmith after December 31.** Its free Developer plan for new users runs "through 12/31". Re-check in January.

## Added on December 12 and 13

- **Two new pieces** on AI assistant plans. They link to each other, so publish them together. Prices and limits were read from vendor pages on December 12; these lineups change often, so re-check both pages monthly.
- **Charts are dark.** All 28 match the live article charts (dark panel, off-white bars, lime for the one mark the title is about). 17 table images from the first version are now real tables inside the articles, so they can be read on a phone.
- **Data file.** `ai-credit-benchmarks-2027.csv` now has 41 rows and a `notes` column.
- **Stack builder copy says seven questions.** The live page says ten, but the form asks seven plus an optional company name. Change "ten" on the live page when this copy goes in. This page should go up with or after update 13, because it uses the 574-tool count.
- **Check one article on staging first.** Confirm how the article template frames a dark chart (background and reserved height) before uploading the rest.

## More decisions for Chris

6. **Starting plans in the plans comparison.** The picks by reader type are **lowob**'s view: for developers Claude Max, ChatGPT Pro 100, Grok Premium and Muse Code High; for heavy agent use Claude Ultra, ChatGPT Pro 200, Grok Super and Muse Maximum.
7. **Unconfirmed figures, all labeled in the text.** LangSmith overage of $5 per 1,000 traces (third party). Arize overage rates (docs only). Claude Pro at about 45 short messages per five hours (older help article). ChatGPT extra-usage rate (August post about Business plans). ChatGPT prices come from OpenAI's help and docs pages, because the pricing page did not show dollar figures.
8. **A reported change to watch.** One outlet reports OpenAI plans to merge ChatGPT and Codex limits into one pool in December. If it happens, update the ChatGPT sections of both plan pieces.
