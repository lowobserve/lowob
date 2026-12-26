# How AI Answer Engines Choose Which Sources to Cite

Source: https://lowob.com/research/how-llms-choose-sources/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-03-17
Updated: 2026-12-23
Function: Distribution

> Summary: How AI answer engines find and cite sources, explained plainly: training data versus pages retrieved at answer time, and why most marketing is never cited.

AI answer engines draw on two things: what the model learned in training, and pages a search system retrieves when the question is asked. The retrieved sources vary by engine, by question and by day. Ahrefs found half or more of the citations in five AI tools had gone by the next day's answer, and only about 12% of URLs cited by ChatGPT, Gemini and Copilot ranked in Google's top 10 for the same prompt. No single trick guarantees a citation, so the best place to start is useful, specific, verifiable information that a crawler can reach.

![Steps: There is no single formula.; Put the work into substance. Quotations, figures and cited evidence raised visibility in one study.; Crawl access is a decision. Search, training and user retrieval are separate permissions on the main engines.; Measure over time. Repeat the same questions across days and record citations, mentions and accuracy.](https://lowob.com/assets/research/visuals/how-llms-choose-sources-at-a-glance.svg)

*Chart:* ***lowob*** *RESEARCH. Source: the steps in this piece.*

A growing share of the questions people once typed into a search engine now goes to an AI assistant, which answers in a paragraph instead of a list of links. If your business depends on being found, that changes what "being found" means. Pew Research Center tracked 900 US adults' Google searches in March 2025 and found an AI summary on 18% of them, and users clicked a link inside the summary on 1% of those visits.

This article explains, as plainly as the subject allows, how these systems choose what to say and what to cite. A companion piece, the [LLM optimization checklist](https://lowob.com/research/llm-optimization-checklist/), covers what to do about it.

## Two ways a model knows something

**Training.** A model generates responses from patterns learned before its knowledge cutoff. That does not mean it can show which websites supplied a particular claim, or that any one brand mention will make it recommend a company. The explainer on [large language models](https://lowob.com/research/what-is-a-large-language-model/) covers how training works.

**Retrieval.** Many assistants also search a live index at the time of the question and ground the answer in what they find. This is the route that produces citations. Google's documentation says AI Overviews and AI Mode "may use a 'query fan-out' technique, issuing multiple related searches across subtopics and data sources" to build a response. Other products use their own indexes and crawlers; the explainer on [retrieval-augmented generation](https://lowob.com/research/what-is-retrieval-augmented-generation/) covers the mechanism.

| Route | Where the information comes from | Can it be cited? | What a company controls |
| --- | --- | --- | --- |
| Training | Text gathered before the model's cutoff | No direct link to a page | Little, and only over years |
| Retrieval | A search index queried at answer time | Yes, as a linked source | Crawl access, page content, accuracy |
| Both | Model knowledge shaped by retrieved pages | Partly | The retrieved pages |

Much marketing effort isn't aimed at either route, since it goes into persuading a person who has already arrived.

## What the citation studies show

Measurement of AI citations is young and mostly comes from SEO tool vendors, so read the figures as a sign of direction. Three findings are consistent enough to plan around.

**Citations are unstable.** Ahrefs tracked about 37,500 citations daily for 20 days across Google AI Mode, AI Overviews, ChatGPT, Gemini and Copilot, publishing in October 2026. By day two, 50% of AI Overview citations had gone, 58% for AI Mode, 59% for ChatGPT, 81% for Gemini and 83% for Copilot. Only 0.2% to 6.8% were still cited after 20 days. About 75% of dropped citations came back at some point, and citations that lasted eight days or more returned 96% to 99% of the time.

**Ranking in search helps, but is not the same thing.** Ahrefs' study of 15,000 long-tail queries in July 2025 found only about 12% of links cited by ChatGPT, Gemini and Copilot appeared in Google's top 10 for the same prompt. Perplexity was the outlier, at about 29%. For Google's own AI Overviews, a separate Ahrefs study of 863,000 results in March 2026 found about 38% of cited URLs ranked in the top 10, down from about 76% in its July 2025 study, though Ahrefs notes its method changed between the two. Its explanation is fan-out: the engine cites pages that rank for related sub-questions. Ranking still correlates with durability. In the stability study, pages ranking in Google for the question were cited for seven days or more about 28% to 29% of the time in Google's tools, against 4% for pages that did not rank.

**Being cited and being named are different.** In the same stability study, the cited site's brand was not named in the answer 54% to 84% of the time, depending on the tool. A company can supply the facts and receive no mention.

> An answer engine breaks your question into smaller ones and cites pages that help it answer those, and a page written only to persuade often doesn't answer any of them.

## What makes a page easier to discover and use

Start with the basics: make the page accessible to the relevant crawlers, answer a real question clearly, publish specific and accurate information, and link to supporting evidence. Clear headings and a helpful structure improve readability for people too.

A widely cited controlled study of what changes visibility in generated answers points the same way. Pranjal Aggarwal and colleagues built GEO-bench, a benchmark of queries paired with web sources, and tested nine rewriting methods on a simulated engine (published at KDD 2024). Adding quotations improved a source's visibility measure by about 41%, adding statistics by about 31%, and citing sources by about 27%, while keyword stuffing, the oldest SEO habit, lowered it by about 8%. On Perplexity, a live engine, they reported gains of up to 37%. The authors found effects "vary across domains", and this is one research setup with a 2023-era model, so treat it as evidence that substance helps and not as a formula.

Nobody can promise that putting an answer in the opening paragraph or adding schema will earn you an AI citation. [Google's official guidance](https://developers.google.com/search/docs/appearance/ai-features) says "structured data isn't required for generative AI search" and that sites don't need "new machine readable files, AI text files, markup, or Markdown". A page must be "indexed and eligible to be shown in Google Search with a snippet".

Credible third-party reporting and partner documentation can help customers verify important claims, but there's no known universal formula for how every assistant weighs mentions, links or corroboration.

## Why your content might not appear

Usually when you're missing from answers, the cause is something ordinary.

| Cause | How to check | What to do |
| --- | --- | --- |
| Not indexed, or blocked to the engine's crawler | Search Console indexing report; robots.txt rules by user agent | Fix crawl access deliberately, engine by engine |
| Content rendered only by script | View the raw HTML | Serve the main text in HTML |
| Does not answer the question asked | Ask the assistant the question and read what it cites | Write the answer, with evidence, on one page |
| Outdated or contradicted elsewhere | Compare your page with the sources it is cited beside | Update, date and source the claim |
| Outcompeted by stronger resources | Note which sources win, and why | Add what they lack: data, first-hand detail, a usable tool |
| Cited one day, gone the next | Ask the same question across several days | Measure over weeks. Single checks mislead |

That last row is why you have to keep checking. Write down the questions customers ask, note which sources show up across several runs, check what they get right or wrong, and improve the underlying page when there's a real gap in the information. The piece on [content with a job](https://lowob.com/research/content-with-a-job/) sets out how to give each page a reader, a decision and a measure.

The Ahrefs figures help you read what you find. With 59% of ChatGPT's citations gone by day two, being cited on Monday and missing on Tuesday is normal, and about 75% of dropped citations came back at some point, so it's no reason to rewrite the page. If you're missing from every run over a few weeks while the same competitor keeps showing up, that's worth acting on, and the table above is the place to look for the cause.

## What this means for a regulated or restricted-category business

AI answers can become another way for people to find you, but they aren't a guaranteed replacement for search, partnerships or advertising. Crawl permissions are set per engine and per purpose. [OpenAI documents OAI-SearchBot separately from GPTBot](https://developers.openai.com/api/docs/bots): OAI-SearchBot "is used to surface websites in search results in ChatGPT's search features", while disallowing GPTBot "indicates a site's content should not be used in training", and "each setting is independent of the others". Anthropic's help center describes the same split, with ClaudeBot for training, Claude-SearchBot for search indexing and Claude-User for retrieval when a user asks a question. So a site can allow search access without permitting training.

Keep product claims, availability, risk disclosures and contact details current, because an assistant citing an out-of-date page can repeat a withdrawn product to a customer. Make the information clear enough for customers to verify on their own, and don't treat AI visibility as a channel that can't change or be disrupted. The guide to [restricted categories](https://lowob.com/research/what-is-a-restricted-category/) covers the wider distribution problem.

## What lowob would do

- **Don't chase a formula.** Engines retrieve and cite differently, and the same engine changes its sources daily.
- **Put the work into substance.** Quotations, figures and cited evidence raised visibility in the GEO-bench study, while keyword stuffing lowered it.
- **Decide on crawl access.** Search, training and user retrieval are separate permissions on the main engines, so you can allow one without the others.
- **Measure over time.** Repeat the same questions across days and record citations, mentions and accuracy.

The [AI visibility check](https://lowob.com/voice/ai-visibility/) gives you a mention rate and share of voice from ten buyer questions. [More free tools](https://lowob.com/tools/).

## Common questions

### How do AI answer engines decide which sources to cite?

Most retrieve pages from a search index when the question is asked, often by running several related sub-searches, and cite the pages that best support parts of the answer. The selection varies by engine, by question and from day to day.

### Do AI Overviews only cite pages that rank in Google's top 10?

No. Ahrefs found about 38% of AI Overview citations ranked in the top 10 for the query in early 2026, and its likely explanation for many of the rest is that they rank for related sub-queries. Ranking still helps a citation last longer.

### Why does my website not appear in ChatGPT or Perplexity answers?

Common causes are blocked crawlers, content rendered only by script, pages that do not answer the question directly, outdated facts, and stronger competing sources. Citations also change daily, so check across several days.

### Can I block AI training but still appear in AI search?

On the main engines, yes. OpenAI and Anthropic use separate crawlers for search and for training, and each can be allowed or blocked in robots.txt independently.

## In the news

- October 29, 2026 · Ahrefs [Ahrefs measures how stable AI citations are](https://lowob.com/news/#2026-10-29-ahrefs-measures-how-stable-ai-citations-are) About 37,500 citations tracked over 20 days. Being cited once is not the same as being cited next week, so track it.

Tracked on the [**lowob** NEWSDESK](https://lowob.com/news/).

## Sources and notes

- [Google Search Central, Google's guide to optimizing for generative AI features on Google Search](https://developers.google.com/search/docs/appearance/ai-features), last updated December 2, 2026, accessed December 14, 2026. Google's own documentation; its statement that AI Overview clicks are "higher quality" is not backed by published data.
- [Pew Research Center, Google users are less likely to click on links when an AI summary appears](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/), July 22, 2025. Browsing data from 900 US adults, March 2025; consumer searches.
- [Ahrefs, How Stable Are AI Citations?](https://ahrefs.com/blog/how-stable-are-ai-citations/), October 29, 2026. Vendor research; about 37,500 citations over 20 days; correlations only.
- [Ahrefs, Only 12% of AI Cited URLs Rank in Google's Top 10 for the Original Prompt](https://ahrefs.com/fr/blog/ai-search-overlap/), August 11, 2025. Vendor research; 15,000 long-tail queries, July 2025.
- [Ahrefs, Update: 38% of AI Overview Citations Pull From the Top 10](https://ahrefs.com/blog/ai-overview-citations-top-10), March 2, 2026. Vendor research; 863,000 SERPs; method changed from the earlier 76% study.
- [Aggarwal et al., GEO: Generative Engine Optimization](https://arxiv.org/abs/2311.09735), KDD 2024. Peer-reviewed; simulated engine using GPT-3.5 plus a Perplexity test; percentages computed from the paper's Table 1.
- [OpenAI, Overview of crawlers](https://developers.openai.com/api/docs/bots). Vendor documentation.
- [Anthropic, Does Anthropic crawl data from the web?](https://support.claude.com/en/articles/8896518), help center article, accessed November 2026. Vendor documentation; no update date shown.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How AI Answer Engines Choose Which Sources to Cite. **lowob**. Published March 17, 2026, updated December 23, 2026. [https://lowob.com/research/how-llms-choose-sources/](https://lowob.com/research/how-llms-choose-sources/)

BibTeX

```
@online{lowob2026howllmschoosesources,
  author  = {{lowob RESEARCH}},
  title   = {How AI Answer Engines Choose Which Sources to Cite},
  organization = {lowob},
  date    = {2026-03-17},
  urldate = {2026-03-17},
  url     = {https://lowob.com/research/how-llms-choose-sources/}
}
```

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added how to tell a normal day-to-day change in citations from a real problem.
- December 23, 2026: Narrowed the claim that only one controlled study exists.
- Mar 17, 2026: First published.

Dec 14, 2026: Google quote updated to its December 2, 2026 guide, which replaced the page cited before.

## Next move

Pick five questions a buyer asks before contacting you, and put each one to two assistants on three different days this week. Record which sources they cite, whether they name you and what the answer gets wrong.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)
