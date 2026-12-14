# How to Make Your Website Readable by AI Agents

Source: https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Distribution

> Summary: Agents read your site like a parser. Give every fact a stable place, a date and a source in HTML, Markdown and JSON, to be read and cited correctly.

<section id="answer">

**To make a website readable by AI agents, give every important fact a stable place, a date and a source, and publish it in forms a program can parse: clean HTML with structured data, a Markdown copy, and JSON for anything that's data.** That helps agents read you correctly. Getting cited is a separate question, and the evidence says content wins it. Files and markup matter far less.

</section>

**IN SHORT:** People skim; agents parse. An agent asked about your pricing or a regulatory date wants the answer, its date and where it came from, without your navigation. The cheap technical layer (Markdown copies, llms.txt, JSON-LD, data files) makes that easy, but controlled studies find it doesn't move AI citations. What does is relevant, recent, specific, checkable facts. This is the spec being applied across lowob.com's 400+ pages, with each layer labeled for what it actually does.

## Key facts

| Layer | What to publish | What it does | Effect on AI citations (current evidence) |
|---|---|---|---|
| Page | Answer block, key-facts table, question-shaped H2s, FAQ, sources, dates | Gives people and agents the answer and its proof | The part that matters: relevance, recency, specific facts |
| Structured data | JSON-LD by page type | Search features; unambiguous meaning for parsers | No measurable effect in a matched-control study |
| Markdown | A `.md` copy of each page with front matter | Clean text without layout | Not measured; cheap |
| Data | JSON files with stable IDs per dataset | Lets agents pull rows directly | Not measured; useful for tools that fetch data |
| Discovery | llms.txt, sitemap with lastmod, feeds | Helps tools find the right page | llms.txt: 97% of files got zero requests |
| Access | robots.txt allowing AI crawlers | Lets them in | Required: blocked pages can't be cited |

![Key numbers: Page; Structured data; Markdown; Data](https://lowob.com/assets/research/visuals/how-to-make-your-site-readable-by-ai-agents-at-a-glance.svg)

*Chart: **lowob** RESEARCH. Source: the key facts in this piece.* [Link to this chart](#figure-1)

## 1. The page (this is what earns citations)

1. **H1 phrased as the question.**
2. **Answer block** in a ``: 40 to 60 words that answer the H1 on their own.
3. **Key-facts table** of 5 to 10 rows with units and dates.
4. **Question-shaped H2s**, each with a stable `id` and an answer in its first sentence.
5. **Common questions**: real queries from Search Console, answered in 2 to 3 sentences.
6. **Sources** with the date each was checked, and a visible author and "last updated".

The best controlled evidence so far says AI answers favor pages that are relevant to the question, recently updated and full of specific, checkable facts, especially prices. Everything in this section serves that. See the [2027 outlook on AI search citations](https://lowob.com/research/ai-search-citations-2027/) for the studies.

## 2. Structured data

Match the JSON-LD to the page type: `Article` or `TechArticle` for essays and explainers, `DefinedTerm` inside one site-wide `DefinedTermSet` for glossary entries, `FAQPage` for Q&A, `Dataset` for statistics, `Event` for events, and `ItemList` of `SoftwareApplication` with `Review` for tool rankings. Always add `BreadcrumbList`, `dateModified` and an `Organization` with `sameAs` links.

Do it for search features and accurate parsing. Don't do it to get cited: Ahrefs tracked 1,885 pages that added JSON-LD against 4,000 matched controls and found citation changes in ChatGPT and Google AI Mode close enough to zero to count as noise.

## 3. Markdown copies

Publish `/research//index.md` for every article, with front matter (title, type, hub, published, updated, checked, author, summary, sources). Link it from the HTML head with `rel="alternate" type="text/markdown"`, as the llms.txt v2.1 proposal recommends.

## 4. Data files

Anything people compare or look up belongs in JSON: deadlines, events, tools, statistics, glossary terms. Each row gets an `id`, a date, a `date_status` (confirmed, estimated, not published), a `source_url` and a `last_checked`. Rows are what agents want; paragraphs make them guess.

```json
{"id": "eic-accelerator-2027-01", "name": "EIC Accelerator, first 2027 cut-off", "date": "2027-01-20", "date_status": "confirmed", "last_checked": "2026-11-28"}
```

## 5. Discovery and access

- An llms.txt grouped by topic, with one-line notes per link. Keep it short; almost nothing requests it yet.
- A sitemap with real `` dates.
- RSS for news and research, and an `.ics` feed for dated items.
- robots.txt that allows the AI crawlers you want to be quoted by.

## 6. Writing for extraction

One claim per sentence, numbers with sources and dates, tables for comparisons, consistent names. You'll also see a "+40% from GEO" figure quoted for this. It comes from a 2024 paper that measured word count inside a simulated answer, not whether a page gets found or cited, and a July 2026 survey of GEO research rejects it as a general claim. Write this way because it's clearer and easier to check. That number is a side benefit.

## What **lowob** would do

1. Add an answer block and a dated key-facts table to your 10 most important pages this week.
2. Make sure robots.txt lets in the AI crawlers you want to be quoted by.
3. Publish Markdown copies and a short llms.txt, and stop there on that layer.
4. Add JSON-LD by page type for search features.
5. Move any list people look up into a JSON file.
6. Ask three AI assistants questions only your site can answer, and check what they say.

## Common questions

### Do I need all of this for a small site?

No. Start with an answer block and dated, sourced facts on each key page. Add a Markdown copy, an llms.txt and data files when you have the time; they're cheap and help tools read you correctly.

### Should I block AI crawlers?

Only if you don't want to be quoted. If AI answers are a channel for you, allow them in robots.txt.

### Does structured data get me cited in AI answers?

Not on current evidence. An Ahrefs study of 1,885 pages that added schema, against 4,000 matched controls, found no measurable citation benefit. Keep schema for search features and accurate parsing. It won't fix AI citation.

### Does llms.txt get me cited?

Not on current evidence. Ahrefs found 97% of llms.txt files on 137,210 domains received zero requests in May 2026. It's cheap to publish, so keep one, but don't spend more on it.

### What's the single highest-value change?

Specific, dated, sourced facts near the top of each important page, starting with a 40 to 60 word answer under the H1. The best controlled evidence says AI answers favor pages that are relevant, recent and full of checkable facts, especially pricing.

On the calendar · **groundcontrol**

- Nov 30, 2026 [AWS re:Invent](https://lowob.com/research/ground-control/events/#aws-re-invent) Event

[See every date →](https://lowob.com/research/ground-control/)

## Next move

Pick the page you most want quoted. Write its 50-word answer block today, with one number, its date and its source.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [llmstxt.org: The /llms.txt file, v2.1](https://llmstxt.org/)
- [Ahrefs: llms.txt study (137,210 domains, May 2026)](https://ahrefs.com/blog/llmstxt-study/)
- [Ahrefs (Linehan and Guan): We tracked 1,885 pages adding schema](https://ahrefs.com/blog/schema-ai-citations/)
- [Martinez: critical survey of GEO research (arXiv 2607.14035, July 2026)](https://arxiv.org/html/2607.14035v1)
- [Schema.org](https://schema.org/)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*

## Changelog

- Nov 29, 2026: First published.
