# What Is Generative Engine Optimization (GEO)?

Source: https://lowob.com/research/what-is-generative-engine-optimization/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-24
Function: Distribution

> Summary: Generative engine optimization (GEO) is shaping content so AI answers cite it. Relevant, current, fact-dense pages do best. llms.txt and schema add little.

**Generative engine optimization (GEO) is the practice of shaping your content so AI assistants and AI search features use and cite it in their answers.** The best evidence so far says what works is content: pages that are relevant, not out of date and full of specific, checkable facts. Two popular technical fixes, llms.txt files and schema markup, show little or no measured effect.

**IN SHORT:** Search sends people to ten links. AI answers write one response and cite a few sources. GEO is about being one of those few. The term comes from a 2024 paper whose "+40%" headline is widely quoted and doesn't hold up as a general claim. The practical version is plain: answer the question early, put dated and sourced numbers on the page, keep it current, and get talked about where AI tools read.

## Key facts

|  |  |
| --- | --- |
| Term introduced | November 2023, arXiv paper "GEO: Generative Engine Optimization" |
| Published | KDD 2024 (ACM SIGKDD Conference) |
| Authors' affiliations | Princeton, IIT Delhi, Georgia Tech, Allen Institute for AI |
| The "+40%" figure | Mostly a rise in position-adjusted word count, 19.3 to 27.2, for one tactic (adding quotations), in a simulator where the page was already among five sources |
| Status of that figure | Listed as "rejected as a general claim" in a July 2026 critical survey of GEO research |
| What evidence supports | Relevance, a recent date over an old one, specific checkable facts, especially pricing |
| What evidence doesn't support | llms.txt (97% of the files got zero traffic in one study, which didn't measure citations), adding schema (no measurable citation gain) |

![Key numbers: November 2023, arXiv paper "GEO: Generative Engine Optimization"; KDD 2024 (ACM SIGKDD Conference); Princeton, IIT Delhi, Georgia Tech, Allen Institute for AI; Mostly a rise in position-adjusted word count, 19.3 to 27.2, for one tactic (adding quotations)](https://lowob.com/assets/research/visuals/what-is-generative-engine-optimization-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the key facts in this piece.*

## How is GEO different from SEO?

|  | SEO | GEO |
| --- | --- | --- |
| Goal | Rank a page in a list of links | Be used or cited inside a written answer |
| Unit that wins | The page | The passage or fact |
| What helps | Relevance, links, technical health | Relevance, recency, specific dated facts, being mentioned in places AI reads |
| Measure | Rankings, clicks | Mentions and citations across assistants, AI referral traffic |

You still need SEO, because AI answers retrieve from pages that a search system can find. What GEO deals with is whether your passage is the one that gets used.

## What does the research say?

**The original paper.** The researchers built a benchmark of queries, GEO-bench, and tested ways of rewriting pages in a simulated generative engine. The headline gain mostly measured how much of the generated answer drew on a page that was already one of five documents in context. That's a useful signal that wording affects how a source gets used, but it isn't evidence that a page gets retrieved, cited or clicked, and a July 2026 critical survey of GEO research rejects the 40% as a general claim.

**Later, more controlled work.** A May 2026 lab study of 252,000 trials (arXiv 2605.25517) found that relevance, a recent date over an old one and stated prices help a page get cited first, and so does being first in the list of sources the model sees. It compared two sources at a time using consumer review blogs, so B2B pages may behave differently. Two popular technical fixes don't show up in the data. Ahrefs looked at 137,210 domains in May 2026, and of the 28% that publish an llms.txt, 97% of the files received zero traffic that month. That measures visits to the file and not citations, but a file nobody fetches can't do much. In a separate Ahrefs study, 1,885 pages that added schema markup showed no measurable citation gain against 4,000 matched controls.

**Rewrites can backfire.** In a benchmark called SAGEO Arena, rewriting only the body text cut a page's presence in the top 20 retrieved results by about 9% and its final citation rate by about 6%, as **lowob**'s [2027 outlook on AI search citations](https://lowob.com/research/ai-search-citations-2027/) covers. So if a page already gets found, keep the wording that's working and add the missing price, date or source, because a full rewrite can make it harder to find.

## The lowob GEO checklist

1. **Answer first.** The first 40 to 60 words under the H1 answer the question completely.
2. **Numbers with sources and dates.** "$0.99 per outcome, checked November 2026" beats "affordable".
3. **Prices on the page.** If buyers ask what something costs, say it.
4. **Keep it current.** Show a "last checked" date and a changelog, and do re-check the page.
5. **Tables for anything compared.** A table is easy to read and easy to check.
6. **Name things.** Products, laws, dates and people, spelled consistently.
7. **Get mentioned where AI reads.** You want comparison articles, forums and industry write-ups that cite you.
8. **Keep the cheap technical layer, and stop there.** A short llms.txt and schema for search features are fine; don't buy more of either as a GEO fix.

## What lowob would do

1. Pick the 10 questions in your category you most want to be the answer to.
2. Ask each question a few times in three AI assistants, since a single answer tells you very little, and note who gets cited and what their pages have that yours don't.
3. Bring your page for each question up to the checklist above, keeping the parts that already get found.
4. Re-run the same prompts monthly and track mentions and citations.

## Common questions

### Is GEO replacing SEO?

No. AI answers still pull from pages that search systems can find and trust, so the basics of SEO still apply. What GEO adds is a second question, which is whether your page is the source the answer uses once it's been found.

### What does GEO actually change on a page?

Mostly writing: a direct answer near the top, and specific, dated, sourced facts, especially prices. The best controlled evidence says AI answers favor pages that are relevant, not out of date and full of checkable facts.

### Is the +40% GEO figure real?

Not as a general claim. It comes from the 2024 paper that coined the term and mainly measures how much of a simulated answer drew on a page that was already one of five sources. It doesn't measure being found, cited or visited. A July 2026 survey of GEO research rejects it as a general claim.

### Do llms.txt or schema markup help GEO?

Not on current evidence. Ahrefs studied 137,210 domains and found that 97% of the llms.txt files on them received zero traffic in a month. It didn't measure citations, but files that aren't fetched are unlikely to help with them. A matched-control study of pages adding schema found no measurable citation benefit.

### Can I buy my way into AI answers?

Not in the organic answer. Some AI products now carry ads, but citations in the answer itself follow the content and its sources.

### How do I measure GEO?

Run a fixed set of prompts across the major assistants each month and count how often you're named or cited, alongside referral traffic from AI tools. The score isn't precise, so treat it as a trend.

### Who coined the term?

Researchers from Princeton, IIT Delhi, Georgia Tech and the Allen Institute for AI, in a paper first posted in November 2023 and published at KDD 2024.

## Next move

Ask an AI assistant the question your best customer would ask first. If you're not in the answer, look at the pages that are, then read the [2027 outlook on AI search citations](https://lowob.com/research/ai-search-citations-2027/) for the full evidence.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [Aggarwal et al., GEO: Generative Engine Optimization (KDD 2024), arXiv 2311.09735](https://arxiv.org/abs/2311.09735)
- [Martinez: critical survey of GEO research (arXiv 2607.14035, July 2026)](https://arxiv.org/html/2607.14035v1)
- [What Gets Cited: Competitive GEO in AI Answer Engines (arXiv 2605.25517, May 2026)](https://arxiv.org/html/2605.25517)
- [Ahrefs: llms.txt study (137,210 domains, May 2026)](https://ahrefs.com/blog/llmstxt-study/)
- [Ahrefs (Linehan and Guan): We tracked 1,885 pages adding schema](https://ahrefs.com/blog/schema-ai-citations/)

*Last checked November 28, 2026. Written by **lowob** RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). What Is Generative Engine Optimization (GEO)?. **lowob**. Published November 29, 2026, updated December 24, 2026. [https://lowob.com/research/what-is-generative-engine-optimization/](https://lowob.com/research/what-is-generative-engine-optimization/)

BibTeX

```
@online{lowob2026whatisgenerativeengineop,
  author  = {{lowob RESEARCH}},
  title   = {What Is Generative Engine Optimization (GEO)?},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/what-is-generative-engine-optimization/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 24, 2026: Added the main study's limits and its list position finding, and evidence that rewriting a page can reduce citations.
- December 23, 2026: Corrected what the llms.txt study measured and what the recency finding covers.
- Nov 29, 2026: First published.
