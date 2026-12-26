# How to Make Your Website Readable by AI Agents

Source: https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Distribution

> Summary: Agents read your site like a parser. Give every fact a stable place, a date and a source in HTML, Markdown and JSON, to be read and cited correctly.

**To make a website readable by AI agents, give every important fact a stable place, a date and a source, and publish it in forms a program can parse: clean HTML with structured data, a Markdown copy, and JSON for anything that's data.** That helps agents read you correctly. Getting cited is a separate question, and the evidence says content wins it. Files and markup matter far less.

**IN SHORT:** People skim, but agents parse. An agent asked about your pricing or a regulatory date wants the answer, its date and where it came from, without your navigation. The cheap technical layer (Markdown copies, llms.txt, JSON-LD, data files) makes that easy, but none of it is shown to move AI citations. JSON-LD showed no measurable benefit in a matched-control study, and **lowob** hasn't found a study that measures the rest. What does move citations is relevant, current, specific, checkable facts. This is the spec being applied across lowob.com, with each layer labeled for what it actually does.

## Key facts

| Layer | What to publish | What it does | Effect on AI citations (current evidence) |
| --- | --- | --- | --- |
| Page | Answer block, key-facts table, question-shaped H2s, FAQ, sources, dates | Gives people and agents the answer and its proof | The part that matters: relevance, recency, specific facts |
| Structured data | JSON-LD by page type | Search features; unambiguous meaning for parsers | No measurable benefit in a matched-control study |
| Markdown | A `.md` copy of each page with front matter | Clean text without layout | Not measured; cheap |
| Data | JSON files with stable IDs per dataset | Lets agents pull rows directly | Not measured; useful for tools that fetch data |
| Discovery | llms.txt, sitemap with lastmod, feeds | Helps tools find the right page | Not measured, though 97% of llms.txt files got zero traffic |
| Access | robots.txt allowing AI crawlers | Lets them in | Comes first: OpenAI says sites that opt out of OAI-SearchBot aren't shown in ChatGPT search answers |

![Four layers to publish for AI agents. The page has an answer block and key facts, structured data is JSON-LD by page type, Markdown is a .md copy of each page, and data is JSON with stable IDs.](https://lowob.com/assets/research/visuals/how-to-make-your-site-readable-by-ai-agents-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## 1. The page (this is what earns citations)

1. **H1 phrased as the question.**
2. **Answer block** in a section with the id "answer" `<section id="answer">`: 40 to 60 words that answer the H1 on their own.
3. **Key-facts table** of 5 to 10 rows with units and dates.
4. **Question-shaped H2s**, each with a stable `id` and an answer in its first sentence.
5. **Common questions**: real queries from Search Console, answered in 2 to 3 sentences.
6. **Sources** with the date each was checked, and a visible author and "last updated".

The best controlled evidence so far says AI answers favor pages that are relevant to the question, not visibly out of date and full of specific, checkable facts, especially prices, and everything in this section is there to serve that. The [2027 outlook on AI search citations](https://lowob.com/research/ai-search-citations-2027/) has the studies.

## 2. Structured data

Match the JSON-LD to the page type: `Article` or `TechArticle` for essays and explainers, `DefinedTerm` inside one site-wide `DefinedTermSet` for glossary entries, `FAQPage` for Q&A, `Dataset` for statistics, `Event` for events, and `ItemList` of `SoftwareApplication` with `Review` for tool rankings. Always add `BreadcrumbList`, `dateModified` and an `Organization` with `sameAs` links.

Do it for search features and accurate parsing, but don't do it to get cited. Ahrefs tracked 1,885 pages that added JSON-LD against 4,000 matched controls and found citation changes in ChatGPT and Google AI Mode close enough to zero to count as noise. Citations in Google AI Overviews did fall, but the control pages were already falling too, so it isn't proof of harm either.

## 3. Markdown copies

Publish `/research/your-article-slug/index.md` for every article, with front matter (title, type, hub, published, updated, checked, author, summary, sources). Link it from the HTML head with `rel="alternate" type="text/markdown"`, as the llms.txt v2.1 proposal recommends.

## 4. Data files

Anything people compare or look up belongs in JSON, such as deadlines, events, tools, statistics and glossary terms. Give each row an `id`, a date, a `date_status` (confirmed, estimated, not published), a `source_url` and a `last_checked`. An agent can pull a row straight out, while with a paragraph it has to guess which number goes with which date.

```
{"id": "eic-accelerator-2027-01", "name": "EIC Accelerator, first 2027 cut-off", "date": "2027-01-20", "date_status": "confirmed", "last_checked": "2026-11-28"}
```

## 5. Discovery and access

- An llms.txt grouped by topic, with one-line notes for each link. Keep it short, since almost nothing requests it yet.
- A sitemap with real `<lastmod>` dates.
- RSS for news and research, and an `.ics` feed for dated items.
- robots.txt that allows the AI crawlers you want to be quoted by.

## 6. Writing for extraction

Stick to one claim per sentence, give numbers with sources and dates, use tables for comparisons and keep names consistent. You'll also see a "+40% from GEO" figure quoted for this. It comes from a 2024 paper that measured word count inside a simulated answer, not whether a page gets found or cited, and a July 2026 survey of GEO research rejects it as a general claim. So write this way because it's clearer and easier to check, and don't plan around that number.

## What lowob would do

1. Add an answer block and a dated key-facts table to your 10 most important pages this week.
2. Make sure robots.txt lets in the AI crawlers you want to be quoted by.
3. Publish Markdown copies and a short llms.txt, and stop there on that layer.
4. Add JSON-LD by page type for search features.
5. Move any list people look up into a JSON file.
6. Ask three AI assistants questions only your site can answer, and check what they say.

## Common questions

### Do I need all of this for a small site?

No. Start with an answer block and dated, sourced facts on each key page, then add a Markdown copy, an llms.txt and data files when you have the time, since they're cheap and help tools read you correctly.

### Should I block AI crawlers?

Only if you don't want to be quoted. If AI answers are a channel for you, let the search crawlers in through robots.txt. Training is a separate choice, since OpenAI, for one, lets you block GPTBot, its training crawler, and still allow OAI-SearchBot, the one behind ChatGPT search.

### Does structured data get me cited in AI answers?

Not on current evidence. An Ahrefs study of 1,885 pages that added schema, against 4,000 matched controls, found no measurable citation benefit. Keep schema for search features and accurate parsing, but it won't fix AI citation.

### Does llms.txt get me cited?

There's no good evidence that llms.txt gets you cited. The nearest evidence is about traffic and not citations: Ahrefs studied 137,210 domains in May 2026 and found 97% of the llms.txt files there received zero traffic, and a file that isn't being read is unlikely to be earning you citations. It's cheap to publish, so keep one, but don't spend more on it.

### What's the single highest-value change?

Specific, dated, sourced facts near the top of each important page, starting with a 40 to 60 word answer under the H1. The best controlled evidence says AI answers favor pages that are relevant, not out of date and full of checkable facts, especially pricing.

## Next move

Pick the page you most want quoted, and write its 50-word answer block today, with one number, its date and its source.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [llmstxt.org: The /llms.txt file, v2.1](https://llmstxt.org/)
- [Ahrefs: llms.txt study (137,210 domains, May 2026)](https://ahrefs.com/blog/llmstxt-study/)
- [Ahrefs (Linehan and Guan): We tracked 1,885 pages adding schema](https://ahrefs.com/blog/schema-ai-citations/)
- [Martinez: critical survey of GEO research (arXiv 2607.14035, July 2026)](https://arxiv.org/html/2607.14035v1)
- [Schema.org](https://schema.org/)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Make Your Website Readable by AI Agents. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/](https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/)

BibTeX

```
@online{lowob2026howtomakeyoursitereadabl,
  author  = {{lowob RESEARCH}},
  title   = {How to Make Your Website Readable by AI Agents},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/how-to-make-your-site-readable-by-ai-agents/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Clarified that no study has measured whether llms.txt affects citations, added the AI Overviews result from the Ahrefs schema study, and narrowed the point about recent dates.
- Nov 29, 2026: First published.
