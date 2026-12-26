# Being Found in 2027: What AI Answers Actually Cite

Source: https://lowob.com/research/ai-search-citations-2027/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-29
Updated: 2026-12-23
Function: Distribution

> Summary: A 252,000-trial study found AI answers favor pages that are relevant, current and show prices. llms.txt files and schema markup show little or no effect.

**IN SHORT:** AI tools now shape which vendors buyers shortlist, but they send little traffic directly, about 0.28% of web visits in March 2026. The best controlled evidence, 252,000 trials across six models, says AI answers favor pages that are relevant, recent, and full of specific, checkable facts, especially pricing. Most of what's sold as AEO (answer engine optimization) or GEO (generative engine optimization), like llms.txt files and extra schema markup, shows little or no effect. In 2027, put facts on the page and get talked about where AI reads.

## 1. AI is where decisions start, even though it sends little traffic

Right now two things are true at once, and it takes both to make sense of where this is.

**AI shapes decisions.** In March 2026 G2 found AI chatbots were the top source influencing which vendors make B2B software shortlists ([G2](https://learn.g2.com/g2-2026-ai-search-insight-report?rd=1)), and by July it had review sites narrowly ahead, 38% to 37% ([G2](https://company.g2.com/news/buyer-behavior-2026)). Semrush found 66% of US business professionals regularly use AI to research vendors ([Semrush](https://www.semrush.com/blog/how-ai-shapes-b2b-buying/)). See the [B2B buying piece](https://lowob.com/research/b2b-buying-2027/).

**AI sends few clicks.** Ahrefs' tracker of 74,752 websites found all AI chatbots combined sent 3.5 million visitors in March 2026, 0.28% of total web traffic, versus Google at 28.12% ([Ahrefs](https://ahrefs.com/blog/ai-chatbot-traffic/)). SE Ranking found AI referral traffic grew 16 times from 2024 to 2026 but is still a very small share of visits ([SE Ranking](https://seranking.com/blog/ai-traffic-study/)). Similarweb counted 770.7 million AI referral visits per month worldwide between June 2025 and May 2026, more than double the year before ([Similarweb](https://aisearch.similarweb.com/blog/ai-referral-traffic-by-industry/)).

**What it means:** judge AI visibility by whether you're named in the answer, because the traffic it sends is a weak signal. A buyer who reads your name in a shortlist answer may come back later through direct or branded search, and your analytics won't credit that visit to AI. Other studies put the share higher, such as Conductor's 1.08% of sessions in 2025, and the [AI search statistics page](https://lowob.com/research/ai-search-statistics-2026/) compares the two.

It's also splitting across more tools. Similarweb found ChatGPT's share of generative AI web visits fell from about 76% in June 2025 to about 53% by May 2026, with Gemini and Claude gaining ([Similarweb](https://aisearch.similarweb.com/blog/gen-ai-stats/)), so optimizing for one assistant isn't enough.

![Bar chart of share of web traffic in March 2026: Google 28.12%, all AI chatbots combined 0.28%.](https://lowob.com/assets/research/2027/ai-search-citations-2027-1.svg)

*Chart: **lowob** RESEARCH. Source: Ahrefs.*

Here's what that looks like in practice. On November 28, 2026 Google AI Mode got this prompt: "What are the best CRM software options for a 50-person B2B company? Give me a shortlist." The answer opened with a recommendation, listed six vendors with strengths and watch-outs for each, and ended with a comparison table covering each vendor's main strength, how much admin effort it needs, and the kind of sales team it suits.

Beside the answer were two comparison articles from small B2B sites, dated August and October 2026, and a Reddit thread from June 2026, and none of the six vendors' own websites was among the three sources shown first. So a buyer gets the full comparison without visiting any vendor's site, and what they're reading is drawn from third parties writing about those vendors. That matches the pattern in the studies below, where recent, specific, comparative content and community discussion are what get used.

(This was one run on one day and results vary, which matters for reasons section 7 explains.)

## 2. What the evidence says works

Much of the AEO and GEO advice you'll see comes from vendors with something to sell, but there's a smaller set of controlled studies that point in a clearer direction.

The strongest is "What Gets Cited: Competitive GEO in AI Answer Engines," a May 2026 preprint by three researchers at Sprinklr, listed for SIGIR 2026 ([arXiv 2605.25517](https://arxiv.org/html/2605.25517)). It ran 252,000 trials across six models (Gemini 2.5 Flash, GPT-5 Nano, GPT-5 Mini, GPT-5.2, Claude 3.5 Sonnet and Kimi K2 Thinking). In each trial, exactly two candidate sources were injected for a query, and the outcome was which source the first citation pointed to. Brands, products and publishers were replaced with fictional names, and source order was counterbalanced.

Four factors acted as "gatekeepers". They were significant across all six models, with very large odds ratios:

1. **Topical relevance** to the question.
2. **Explicit pricing present** on the page.
3. **A recent timestamp**, tested as content dated 2026 against content dated 2019.
4. **First list position** (where an item appears in what the model sees).

According to the authors, failing on any one of these can eliminate citation odds. Dates come with a catch, though. A recent date beat an old one in all six models, but a recent date against no date at all was only significant in some of them, so the strong result is about not looking out of date. Completeness (specifications, depth) and trust cues (evidence, consistency, confident rather than hedged claims) added smaller gains, while structure and formatting edits showed no consistent effect, so the authors suggest putting those lower on the list.

How big were the effects? For pricing, odds ratios ranged from about 6 (GPT-5 Mini) to above 10,000 (Gemini 2.5 Flash, Claude 3.5 Sonnet). For specifications versus none, from about 9 to above 10,000. The paper reports extreme values as ">10,000" because preferences were near-deterministic, and some cells carry convergence warnings, so treat the largest numbers with caution.

**Limits to keep in mind.** The study tests which of two injected documents a model prefers, which is different from many documents competing in a live product. Its corpus is 100 B2C product review blogs, so B2B and research content may behave differently, and the authors work at a company that sells marketing software.

What gets cited in practice backs this up, at least for brand questions. Omniscient Digital ran 240 prompts that each named a specific brand across ChatGPT, Perplexity, Gemini, AI Mode and AI Overviews, and collected 23,387 unique sources. Reviews and social proof made up 57% of citations, directories and reference sites 17%, product and commercial pages 12%, and education and thought leadership 5.4% ([Omniscient Digital](https://beomniscient.com/blog/content-types-cited-in-llms/)). Keep in mind these were branded queries, and unbranded category questions may cite educational content more often. Ahrefs' own data shows most of its AI referrals landing on free tools, product pages and its homepage rather than articles ([Ahrefs](https://ahrefs.com/blog/ai-search-traffic-by-page-type-ahrefs/)).

Looking at whole domains, community and reference sites lead. Peec AI's analysis of 30 million citations ranked Reddit first, then YouTube, LinkedIn and Wikipedia ([Peec AI](https://docs.peec.ai/research/most-cited-domains-in-ai-search)), and the [community piece](https://lowob.com/research/community-owned-audience-2027/) covers why that matters.

**Plain version:** AI answers reward pages that answer the question with current, specific, checkable facts, especially price, and they lean on what other people say about you.

If you already know this, you'll see it cuts against how most content teams work, because long, unpriced thought leadership is the weakest-performing content type in the brand-question data above. That includes articles like this one. The way to make research like this useful to AI is to fill it with specific, dated, sourced numbers, which is what this piece tries to do.

![Bar chart of AI citations by content type for branded prompts: reviews and social proof 57%, directory and reference sites 17%, product and commercial pages 12%, education and thought leadership 5.4%.](https://lowob.com/assets/research/2027/ai-search-citations-2027-2.svg)

*Chart: **lowob** RESEARCH. Source: Omniscient Digital, 2026.*

## 3. What the evidence says doesn't work

- **llms.txt.** Ahrefs studied 137,210 domains in May 2026: 28% publish an llms.txt file (a text file meant to guide AI crawlers), and 97% of those files received zero traffic ([Ahrefs](https://ahrefs.com/blog/llmstxt-study/)). That counts visits to the file and not citations, but a file nobody opens is unlikely to be getting you cited.
- **Adding schema markup for AI.** Ahrefs tracked 1,885 pages that added JSON-LD (structured data) between August 2025 and March 2026 against 4,000 matched control pages, and measured citations 30 days before and after. Changes in AI Mode and ChatGPT were close enough to zero to count as noise. Google AI Overviews did show a statistically significant decline, but both the treated and control pages were already on a steep downward trend ([Stan Ventures, on the Ahrefs study](https://www.stanventures.com/news/schema-markup-has-no-meaningful-impact-on-ai-citations-7231/)), so the fair reading is "no measurable benefit," not "schema hurts." Schema is still useful for search features, just don't buy it as an AI citation fix.
- **The "+40% from GEO" claim.** It comes from a 2024 paper (Aggarwal et al.), and what it mainly measures is position-adjusted word count rising from 19.3 to 27.2 for one strategy (adding quotations), in a simulator where the source was already among five documents in context. It doesn't tell you whether a page gets retrieved, clicked or visited, and Olivier Martinez's July 2026 critical survey of GEO research lists it as "rejected as a general claim" ([arXiv 2607.14035](https://arxiv.org/html/2607.14035v1)).
- **Generic GEO tactics in general.** The same survey points to the C-SEO Bench study (Puerto et al., 2025), where only three of 54 method and domain combinations were significantly positive, and none in question answering. In another benchmark (SAGEO Arena), body-only rewrites reduced a page's top-20 retrieval presence by about 9%, its top-10 presence after reranking by about 16%, and its final citation rate by about 6%. So a rewrite can look good once it's in front of the model while making the page less likely to be found at all. The levers that reproduced most reliably were relevance and position, and keyword stuffing showed null or negative effects.
- **Single-answer tracking.** Dmitrij Żatuchin's July 2026 variance study analyzed 12,933 responses about 20 brands, in 8 languages, across three engines. Brand identity explained just 1.5% of the variance in a single answer, and the reliability of a single answer for ranking brands was about 0.01, close to zero ([arXiv 2607.13304](https://arxiv.org/html/2607.13304v1)), while query language was the largest systematic source of variation at 26.5%. So one screenshot of one answer tells you almost nothing. (There are caveats: it's a small set of brands, the sentiment outcome was 92% neutral, and the author has a commercial interest in measurement.)

## 4. What changes in 2027

- **Ads in the answer.** ChatGPT Ads reached a $1 billion run rate by August 2026 ([OpenAI](https://openai.com/en-US/index/expanding-access-to-ai-with-chatgpt-ads/)), and paid and organic will sit side by side in AI answers the way they do in search. See the [advertising piece](https://lowob.com/research/advertising-2027-ai-answers/).
- **Fewer clicks from Google.** AI Overviews already cut top-result clicks by 58% in Ahrefs' study ([Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/?iframe=yes)).
- **More citations overall.** Similarweb found the share of ChatGPT answers citing a web source rose about fourfold in a year, to 6.8% ([The Next Web, on Similarweb](https://thenextweb.com/news/similarweb-2026-generative-ai-landscape-ai-search-fragmentation)), which means there's more room to be cited and more competition for it.

## 5. The scale of Google's AI search

Most AI search activity still happens inside Google, with chat apps a smaller share. Google says AI Overviews reach 2.5 billion monthly users and AI Mode passed 1 billion monthly users about a year after launch, with AI Mode queries more than doubling every quarter ([Google](https://business.google.com/in/think/search-and-video/ai-search-proven-roi/); [Google](https://blog.google/products-and-platforms/products/search/ai-mode-us-insights/?afsrc=1)). The average AI Mode query is three times as long as a traditional search, and more than one in six AI Mode searches use voice, images or video ([Search Engine Journal](https://www.searchenginejournal.com/google-shares-first-ai-mode-usage-data-after-one-year/575443/)). Similarweb data reported by TechCrunch found AI Overviews now appear on 43% of searches, up from 15% a year earlier ([TechCrunch](https://techcrunch.com/?p=3146884)).

Keep in mind that monthly users isn't the same as share of searches. Datos clickstream data put AI Mode at 0.16% of US desktop search activity in March 2026 ([Marketing Association NZ](https://marketing.org.nz/resource-hub/ai/the-implications-for-search-googles-ai-mode-hits-one-billion-users)), and for most sites today the bigger practical exposure is AI Overviews, which appear on regular results pages.

**What it means:** "being found by AI" mostly means being found by Google's AI layer, and the same fundamentals apply there. Be relevant, current and specific, and get discussed on the sites these systems cite.

## 6. A warning from Reddit

Even the most-cited site in AI answers isn't immune. Reddit told shareholders on October 29, 2026 that search traffic had dropped by more than one million referrals a week on average during October, and that daily users could fall in Q4 by a low-double-digit percentage from about 130 million ([FourWeekMBA, quoting the letter](https://fourweekmba.com/ai-reddit-warns-its-130m-daily-users-could-fall-on-search-drop/)). PPC Land reported that Reddit pages lost visibility in Google's May and June 2026 updates, with Google saying Reddit received no special preference in its rankings or AI features ([PPC Land](https://ppc.land/reddit-ad-revenue-gains-54-to-847m-as-daily-users-stall-at-130-3m/)).

**The lesson:** citation sources shift, so don't build your AI visibility on a single platform, including your own site. Spread it across your site, reviews, community discussion and reference sources.

## 7. How to measure AI visibility properly

Żatuchin's variance study gives a practical recipe for measurement that doesn't fool you ([arXiv 2607.13304](https://arxiv.org/html/2607.13304v1)):

1. **Never judge from single answers**, since they carry almost no brand signal.
2. **Spread queries across engines, paraphrases and languages** rather than repeating one prompt. Adding languages reduced error about fifteen times more than five extra repeats of the same prompt.
3. **Stop at about five repeats** of any one prompt, because extra runs beyond that add very little.
4. **Include the languages your buyers use**, since how a brand stood against others changed from one language to the next in that study.

For most companies, a workable monthly setup is 30 to 50 category questions buyers actually ask, each in three or four paraphrases, run across ChatGPT, Gemini, Google AI Mode, Perplexity and Claude in each language you sell in. Then track the share of answers that name you, what they say, and which sources they cite.

## 8. A checklist for every important page

Based on the controlled evidence above, every page you want cited should have:

| Element | Why | Evidence strength |
| --- | --- | --- |
| A direct answer in the first lines | Topical relevance is a gatekeeper | Strong (controlled) |
| Visible pricing or a starting price | Explicit pricing is a gatekeeper | Strong (controlled, B2C corpus) |
| A visible "updated" date, kept current | Recent beat old in every model, while recent against no date was mixed | Strong against old dates, mixed against none |
| Specifications and honest comparisons | Completeness adds smaller gains | Moderate |
| Sourced, specific numbers stated confidently | Trust cues add smaller gains | Moderate |
| Reviews and third-party mentions | Reviews dominate branded citations | Observational |
| Schema markup | Fine for search features, with little effect on AI answers | No measurable AI effect |
| llms.txt | 97% of the files Ahrefs checked got no traffic | Observational, and citations weren't measured |

## 9. Three scenarios for 2027

| Scenario | What happens | Signs it's happening |
| --- | --- | --- |
| **Base case (lowob view)** | AI answers keep growing; few clicks; citation favors specific, current, priced pages and community sources | Rising citation share in ChatGPT answers; AI Overviews on more queries |
| **Upside** | AI platforms send more traffic (bigger links, more citations) | AI referral share rising well above 1% of traffic |
| **Downside** | Paid placement crowds out organic citations in AI answers | Ads above or inside most commercial AI answers |

## Key dates to watch

| When | What | Why it matters |
| --- | --- | --- |
| Ongoing | Ahrefs, Similarweb and SE Ranking AI traffic studies | Whether AI referrals grow meaningfully |
| 2027, dates not announced as of December 20, 2026 | [Google I/O](https://lowob.com/research/ground-control/events/google-i-o-2027/) | Changes to AI Mode, AI Overviews and ads |
| Through 2027 | Peer-reviewed versions of the 2026 GEO preprints | Whether the findings hold up |
| Through 2027 | Reddit and other community licensing renewals | Which sources AI can draw on |

## The case against this view

The evidence base here is thin and young. The strongest controlled study uses a B2C product-review corpus and pairwise tests, its authors work in marketing software, and it's still a single study, and the variance study only has 20 brands. Vendors with much larger proprietary datasets may know things these papers don't. AI providers also change retrieval constantly, so anything that works today may not work in six months. Treat the checklist here as the best current evidence, open to change, and re-test it quarterly.

## Glossary

- **AEO (answer engine optimization):** trying to get your brand cited in AI-generated answers.
- **GEO (generative engine optimization):** a near-synonym for AEO, often used in academic research.
- **Citation:** a link or named source an AI answer points to.
- **Retrieval:** the step where an AI system fetches candidate documents before writing an answer.
- **Reranking:** the step where retrieved documents are reordered before the model uses them.
- **Odds ratio:** how much more likely an outcome is with a factor present than without it.
- **llms.txt:** a proposed text file meant to guide AI crawlers; rarely requested in practice.
- **JSON-LD / schema markup:** structured data added to a page to describe its content to machines.

## The 2027 call

**The call:** by the end of 2027, pages that show explicit pricing and dated, sourced figures will be cited by AI answers measurably more often than comparable pages without them, and the AEO tool market will shift from "optimization" to measurement across many prompts and engines.

**What would prove this wrong:** a replicated controlled study showing structural or markup changes produce large citation gains, or AI providers publicly weighting a specific format or file (such as llms.txt) in their retrieval.

## What lowob would do

Stop or pause:

1. **llms.txt projects.** If you already have the file, keep it, but don't spend more on it.
2. **Schema work sold as an AI fix.** Keep schema for search features only.
3. **Long unpriced "thought leadership" as your main AI play.**

Start:

1. **Publish your pricing**, even if it's a range or a starting price, because it's one of the strongest factors in the controlled study.
2. **Put dates and numbers on every key page**, like "Updated November 2026" and specific, sourced figures, and only change the date when you've really updated the page.
3. **Build comparison and spec pages** that are honest, including about where competitors are better.
4. **Get reviewed and discussed where AI reads.** Review sites, Reddit, LinkedIn, YouTube.
5. **Measure across many prompts and engines monthly** and track the share of answers that name you, since single screenshots mislead.

## Common questions

### What is AEO or GEO?

Answer engine optimization (AEO) and generative engine optimization (GEO) are names for trying to get your brand cited or mentioned in AI-generated answers from tools like ChatGPT, Gemini and Google AI Overviews.

### What makes a page more likely to be cited by AI?

In a controlled 2026 study of 252,000 trials across six models, the biggest factors were topical relevance, explicit pricing on the page, recency and list position. Formatting and structure changes showed minimal impact.

### Does llms.txt help with AI search?

There's no good evidence that it does. Ahrefs studied 137,210 domains and found 28% had an llms.txt file, and 97% of those files received zero traffic. The study counted visits to the file and didn't measure citations.

### Does schema markup help AI citations?

The evidence says no. A matched-control study found no meaningful effect in ChatGPT or AI Mode. Google AI Overview citations did decline, but the control pages were already falling too, so the fair reading is no measurable benefit and no proof of harm. Schema can still help regular search features.

### How much traffic do AI chatbots send to websites?

Not much yet. Ahrefs found all AI chatbots combined sent about 0.28% of web traffic in March 2026, versus about 28% from Google. AI matters more for whether buyers hear your name than for clicks.

### How many people use Google's AI search features?

Google says AI Overviews reach 2.5 billion monthly users and AI Mode passed 1 billion. AI Overviews now appear on about 43% of searches, according to Similarweb data.

### Is the +40% GEO improvement real?

Not as a general claim. It measured word-count share inside an answer when the page was already one of five sources in context. It didn't measure whether pages get retrieved or visited. A 2026 critical survey rejects it as a general result.

### How should I track my brand in AI answers?

Across many prompts, paraphrases, engines and languages, monthly. A 2026 study found single answers carry almost no brand signal; spreading queries across languages and models matters far more than repeating one prompt.

### Do reviews help with AI citations?

For branded questions, yes. Omniscient Digital found reviews and social proof made up 57% of citations when prompts named a specific brand.

### Which matters more for AI search: Google or ChatGPT?

For most sites, Google's AI Overviews and AI Mode, because of their scale. But ChatGPT's share of AI chatbot use is falling as Gemini and Claude grow, so cover several engines.

groundcontrol · Issue 01 · The 2027 Outlook

Take this call into the room.

This piece is free. Subscribers also get its full-form edition, a ready-to-present deck, and the research package behind it: 25 sources and 2 charts, with the method and limits.

Free. One email a month, checked by hand. [See what's in the package →](https://lowob.com/research/ground-control/2027/) Your email is handled under the [Privacy policy](https://lowob.com/privacy/).

## Next move

This week, add a visible price or starting price to your three most important pages, and bring any page with an old date on it up to date. The price is the cheapest change with the strongest evidence behind it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Method and limits

Controlled evidence on AI citation is still thin, and studies with controls (pairwise trials, matched controls, variance decomposition) are weighted above vendor case studies here. Several sources are preprints that haven't been peer reviewed. Citation patterns shift as AI providers change their retrieval, so check findings against your own monthly measurements.

## References

1. G2, 2026 AI Search Insight Report. https://learn.g2.com/g2-2026-ai-search-insight-report?rd=1
2. Semrush, How AI tools shape the B2B buying process. https://www.semrush.com/blog/how-ai-shapes-b2b-buying/
3. Ahrefs, AI chatbot traffic. https://ahrefs.com/blog/ai-chatbot-traffic/
4. SE Ranking, AI traffic grew 16x from 2024 to 2026. https://seranking.com/blog/ai-traffic-study/
5. Similarweb, AI referral traffic by industry. https://aisearch.similarweb.com/blog/ai-referral-traffic-by-industry/
6. Similarweb, AI search stats 2026. https://aisearch.similarweb.com/blog/gen-ai-stats/
7. arXiv 2605.25517, What Gets Cited (252,000 controlled trials). https://arxiv.org/html/2605.25517
8. Omniscient Digital, Content types cited in LLMs. https://beomniscient.com/blog/content-types-cited-in-llms/
9. Ahrefs, AI search traffic by page type. https://ahrefs.com/blog/ai-search-traffic-by-page-type-ahrefs/
10. Peec AI, Most-cited domains in AI search. https://docs.peec.ai/research/most-cited-domains-in-ai-search
11. Ahrefs, llms.txt study. https://ahrefs.com/blog/llmstxt-study/
12. Stan Ventures, Schema markup has no meaningful impact on AI citations. https://www.stanventures.com/news/schema-markup-has-no-meaningful-impact-on-ai-citations-7231/
13. arXiv 2607.14035, Critical survey of GEO methods. https://arxiv.org/html/2607.14035v1
14. arXiv 2607.13304, Variance decomposition of AI answers. https://arxiv.org/html/2607.13304v1
15. OpenAI, ChatGPT Ads milestone. https://openai.com/en-US/index/expanding-access-to-ai-with-chatgpt-ads/
16. Ahrefs, AI Overviews reduce clicks by 58%. https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/
17. The Next Web, on Similarweb 2026 Generative AI Landscape. https://thenextweb.com/news/similarweb-2026-generative-ai-landscape-ai-search-fragmentation
18. Ahrefs (Linehan and Guan), We tracked 1,885 pages adding schema (May 2026). https://ahrefs.com/blog/schema-ai-citations/
19. Google, AI search proven ROI. https://business.google.com/in/think/search-and-video/ai-search-proven-roi/
20. Google, AI Mode US insights. https://blog.google/products-and-platforms/products/search/ai-mode-us-insights/
21. Search Engine Journal, Google shares first AI Mode usage data. https://www.searchenginejournal.com/google-shares-first-ai-mode-usage-data-after-one-year/575443/
22. TechCrunch, AI Overviews now on 43% of searches. https://techcrunch.com/?p=3146884
23. Marketing Association NZ, on Datos AI Mode share. https://marketing.org.nz/resource-hub/ai/the-implications-for-search-googles-ai-mode-hits-one-billion-users
24. FourWeekMBA, on Reddit's Q3 2026 shareholder letter. https://fourweekmba.com/ai-reddit-warns-its-130m-daily-users-could-fall-on-search-drop/
25. PPC Land, Reddit ad revenue and search visibility. https://ppc.land/reddit-ad-revenue-gains-54-to-847m-as-daily-users-stall-at-130-3m/

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Being Found in 2027: What AI Answers Actually Cite. **lowob**. Published November 29, 2026, updated December 23, 2026. [https://lowob.com/research/ai-search-citations-2027/](https://lowob.com/research/ai-search-citations-2027/)

BibTeX

```
@online{lowob2026aisearchcitations2027,
  author  = {{lowob RESEARCH}},
  title   = {Being Found in 2027: What AI Answers Actually Cite},
  organization = {lowob},
  date    = {2026-11-29},
  urldate = {2026-11-29},
  url     = {https://lowob.com/research/ai-search-citations-2027/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/ai-search-citations-2027/#figure-1](https://lowob.com/research/ai-search-citations-2027/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added G2's July 2026 report, which puts review sites narrowly ahead of AI chatbots as the top shortlist source.
- December 23, 2026: Clarified that the llms.txt study counted visits to the file and didn't measure citations.
- December 23, 2026: Corrected what the main study found about dates on a page, Reddit's search referral figures and the Google I/O 2027 date, and clarified the schema markup answer.
- Nov 29, 2026: First published.
