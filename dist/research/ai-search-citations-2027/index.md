# Being Found in 2027: What AI Answers Actually Cite

Source: https://lowob.com/research/ai-search-citations-2027/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-11-29
Updated: 2026-12-08
Function: Distribution

> Summary: Most AEO and GEO advice isn't backed by evidence. What controlled studies show actually gets a page cited by AI answers, and what to stop spending on in 2027.

<section id="answer">

**IN SHORT:** AI tools now shape which vendors buyers shortlist, but they send little traffic directly. The best controlled evidence says AI answers favor pages that are relevant, recent, and full of specific, checkable facts, especially pricing. Most of what's sold as AEO (answer engine optimization) or GEO (generative engine optimization), like llms.txt files and extra schema markup, shows little or no effect. In 2027, put facts on the page and get talked about where AI reads.

</section>

## 1. AI is where decisions start, even though it sends little traffic

Two numbers explain the situation.

**AI shapes decisions.** G2 found AI chatbots are now the top source influencing which vendors make B2B software shortlists ([G2](https://learn.g2.com/g2-2026-ai-search-insight-report?rd=1)). Semrush found 66% of US business professionals regularly use AI to research vendors ([Semrush](https://www.semrush.com/blog/how-ai-shapes-b2b-buying/)). See the [B2B buying piece](https://lowob.com/research/b2b-buying-2027/).

**AI sends few clicks.** Ahrefs' tracker of 74,752 websites found all AI chatbots combined sent 3.5 million visitors in March 2026, 0.28% of total web traffic, versus Google at 28.12% ([Ahrefs](https://ahrefs.com/blog/ai-chatbot-traffic/)). SE Ranking found AI referral traffic grew 16 times from 2024 to 2026 but is still a very small share of visits ([SE Ranking](https://seranking.com/blog/ai-traffic-study/)). Similarweb counted 770.7 million AI referral visits per month worldwide between June 2025 and May 2026, more than double the year before ([Similarweb](https://aisearch.similarweb.com/blog/ai-referral-traffic-by-industry/)).

**What it means:** judge AI visibility by whether you're named in the answer. The traffic it sends is a weak signal. A buyer who reads your name in a shortlist answer may come back later through direct or branded search, which your analytics won't credit to AI.

And it's fragmenting. Similarweb found ChatGPT's share of generative AI web visits fell from about 76% in June 2025 to about 53% by May 2026, with Gemini and Claude gaining ([Similarweb](https://aisearch.similarweb.com/blog/gen-ai-stats/)). Optimizing for one assistant isn't enough.

![Bar chart of share of web traffic in March 2026: Google 28.12%, all AI chatbots combined 0.28%.](https://lowob.com/assets/research/2027/ai-search-citations-2027-1.svg)

*Chart: lowob RESEARCH. Source: Ahrefs.* [Link to this chart](#figure-1)

Here's what that looks like in practice. On November 28, 2026 Google AI Mode got this prompt: "What are the best CRM software options for a 50-person B2B company? Give me a shortlist." The answer opened with a recommendation, listed six vendors with strengths and watch-outs for each, and ended with a comparison table covering each vendor's main strength, how much admin effort it needs, and the kind of sales team it suits.

The sources shown beside the answer were two comparison articles from small B2B sites, dated August and October 2026, and a Reddit thread from June 2026. None of the six vendors' own websites was among the three sources shown first. A buyer gets the full comparison without visiting any vendor's site, and what they read is drawn from third parties writing about those vendors. That matches the pattern in the studies below: recent, specific, comparative content and community discussion are what get used.

(One run on one day; results vary. Why that matters is explained in section 7.)

## 2. What the evidence says works

Most AEO and GEO advice comes from vendors with something to sell. A smaller set of controlled studies point in a clearer direction.

The strongest is "What Gets Cited: Competitive GEO in AI Answer Engines," a May 2026 preprint by three researchers at Sprinklr, listed for SIGIR 2026 ([arXiv 2605.25517](https://arxiv.org/html/2605.25517)). It ran 252,000 trials across six models (Gemini 2.5 Flash, GPT-5 Nano, GPT-5 Mini, GPT-5.2, Claude 3.5 Sonnet and Kimi K2 Thinking). In each trial, exactly two candidate sources were injected for a query, and the outcome was which source the first citation pointed to. Brands, products and publishers were replaced with fictional names, and source order was counterbalanced.

Four "gatekeeper" factors were significant across all six models, with very large odds ratios:

1. **Topical relevance** to the question.
2. **Explicit pricing present** on the page.
3. **A recent timestamp.**
4. **First list position** (where an item appears in what the model sees).

The authors say failing on any one of these can eliminate citation odds. Completeness (specifications, depth) and trust cues (evidence, consistency, confident rather than hedged claims) added smaller gains. Structure and formatting edits showed no consistent effect, so the authors suggest deprioritizing them.

How big were the effects? For pricing, odds ratios ranged from about 6 (GPT-5 Mini) to above 10,000 (Gemini 2.5 Flash, Claude 3.5 Sonnet). For specifications versus none, from about 9 to above 10,000. The paper reports extreme values as ">10,000" because preferences were near-deterministic, and some cells carry convergence warnings, so treat the largest numbers with caution.

**Limits to keep in mind.** The study tests pairwise preferences between two injected documents, not many documents competing in a live product. Its corpus is 100 B2C product review blogs, so B2B and research content may behave differently. And the authors work at a company that sells marketing software.

What gets cited in practice backs this up, at least for brand questions. Omniscient Digital ran 240 prompts that each named a specific brand across ChatGPT, Perplexity, Gemini, AI Mode and AI Overviews, collecting 23,387 unique sources. Reviews and social proof made up 57% of citations, directories and reference sites 17%, product and commercial pages 12%, and education and thought leadership 5.4% ([Omniscient Digital](https://beomniscient.com/blog/content-types-cited-in-llms/)). Note that these were branded queries; unbranded category questions may cite educational content more often. Ahrefs' own data shows most of its AI referrals landing on free tools, product pages and its homepage rather than articles ([Ahrefs](https://ahrefs.com/blog/ai-search-traffic-by-page-type-ahrefs/)).

At the domain level, community and reference sites lead. Peec AI's analysis of 30 million citations ranked Reddit first, then YouTube, LinkedIn and Wikipedia ([Peec AI](https://docs.peec.ai/research/most-cited-domains-in-ai-search)). The [community piece](https://lowob.com/research/community-owned-audience-2027/) covers why that matters.

**Plain version:** AI answers reward pages that answer the question, with current, specific, checkable facts, especially price. And they lean on what other people say about you.

If you already know this: this cuts against how most content teams work. Long, unpriced thought leadership is the weakest-performing content type for AI citation in the data above. That includes articles like this one. The way to make research like this useful to AI is to fill it with specific, dated, sourced numbers, which is what this piece tries to do.

![Bar chart of AI citations by content type for branded prompts: reviews and social proof 57%, directory and reference sites 17%, product and commercial pages 12%, education and thought leadership 5.4%.](https://lowob.com/assets/research/2027/ai-search-citations-2027-2.svg)

*Chart: lowob RESEARCH. Source: Omniscient Digital, 2026.* [Link to this chart](#figure-2)

## 3. What the evidence says doesn't work

- **llms.txt.** Ahrefs studied 137,210 domains in May 2026: 28% publish an llms.txt file (a text file meant to guide AI crawlers), and 97% of those files received zero requests of any kind ([Ahrefs](https://ahrefs.com/blog/llmstxt-study/)).
- **Adding schema markup for AI.** Ahrefs tracked 1,885 pages that added JSON-LD (structured data) between August 2025 and March 2026 against 4,000 matched control pages, measuring citations 30 days before and after. Changes in AI Mode and ChatGPT were close enough to zero to count as noise. In Google AI Overviews there was a statistically significant decline, but both the treated and control pages were already on a steep downward trend ([Stan Ventures, on the Ahrefs study](https://www.stanventures.com/news/schema-markup-has-no-meaningful-impact-on-ai-citations-7231/)). So the fair reading is "no measurable benefit," not "schema hurts." Schema still has uses for search features; just don't buy it as an AI citation fix.
- **The "+40% from GEO" claim.** It comes from a 2024 paper (Aggarwal et al.) and mainly measures a rise in position-adjusted word count, from 19.3 to 27.2, for one strategy (adding quotations) in a simulator where the source was already among five documents in context. It doesn't measure whether a page gets retrieved, clicked or visited. Olivier Martinez's July 2026 critical survey of GEO research lists it as "rejected as a general claim" ([arXiv 2607.14035](https://arxiv.org/html/2607.14035v1)).
- **Generic GEO tactics in general.** The same survey points to the C-SEO Bench study (Puerto et al., 2025), where only three of 54 method and domain combinations were significantly positive, and none in question answering. In another benchmark (SAGEO Arena), body-only rewrites reduced a page's top-20 retrieval presence by about 9%, its top-10 presence after reranking by about 16%, and its final citation rate by about 6%. In other words, a rewrite can look good once it's in front of the model while making the page less likely to be found at all. Relevance and position were the most reproducible levers; keyword stuffing showed null or negative effects.
- **Single-answer tracking.** Dmitrij Żatuchin's July 2026 variance study analyzed 12,933 responses about 20 brands, in 8 languages, across three engines. Brand identity explained just 1.5% of the variance in a single answer, and the reliability of a single answer for ranking brands was about 0.01, close to zero ([arXiv 2607.13304](https://arxiv.org/html/2607.13304v1)). Query language was the largest systematic source of variation, at 26.5%. One screenshot of one answer tells you almost nothing. (Caveats: a small set of brands, a sentiment outcome that was 92% neutral, and an author with a commercial interest in measurement.)

## 4. What changes in 2027

- **Ads in the answer.** ChatGPT Ads reached a $1 billion run rate by August 2026 ([OpenAI](https://openai.com/en-US/index/expanding-access-to-ai-with-chatgpt-ads/)). Paid and organic will sit side by side in AI answers, as they do in search. See the [advertising piece](https://lowob.com/research/advertising-2027-ai-answers/).
- **Fewer clicks from Google.** AI Overviews already cut top-result clicks by 58% in Ahrefs' study ([Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/?iframe=yes)).
- **More citations overall.** Similarweb found the share of ChatGPT answers citing a web source rose more than fivefold in a year, to 6.8% ([The Next Web, on Similarweb](https://thenextweb.com/news/similarweb-2026-generative-ai-landscape-ai-search-fragmentation)). There's more room to be cited, and more competition for it.

## 5. The scale of Google's AI search

Most AI search activity still happens inside Google. Chat apps are a smaller share. Google says AI Overviews reach 2.5 billion monthly users and AI Mode passed 1 billion monthly users about a year after launch, with AI Mode queries more than doubling every quarter ([Google](https://business.google.com/in/think/search-and-video/ai-search-proven-roi/); [Google](https://blog.google/products-and-platforms/products/search/ai-mode-us-insights/?afsrc=1)). The average AI Mode query is three times as long as a traditional search, and more than one in six AI Mode searches use voice, images or video ([Search Engine Journal](https://www.searchenginejournal.com/google-shares-first-ai-mode-usage-data-after-one-year/575443/)). Similarweb data reported by TechCrunch found AI Overviews now appear on 43% of searches, up from 15% a year earlier ([TechCrunch](https://techcrunch.com/?p=3146884)).

Monthly users isn't the same as share of searches. Datos clickstream data put AI Mode at 0.16% of US desktop search activity in March 2026 ([Marketing Association NZ](https://marketing.org.nz/resource-hub/ai/the-implications-for-search-googles-ai-mode-hits-one-billion-users)). AI Overviews, which appear on regular results pages, are the bigger practical exposure for most sites today.

**What it means:** "being found by AI" mostly means being found by Google's AI layer. The same fundamentals apply: be relevant, current and specific, and be discussed on the sites these systems cite.

## 6. A warning from Reddit

The most-cited site in AI answers is not immune. Reddit's management said search referrals fell by more than one million per week on average in October 2026 and warned daily users could fall by a low-double-digit percentage in Q4 ([Finimize](https://finimize.com/content/rddt-asset-snapshot)). PPC Land reported that Reddit pages lost visibility in Google's May and June 2026 updates, with Google saying Reddit received no special preference in its rankings or AI features ([PPC Land](https://ppc.land/reddit-ad-revenue-gains-54-to-847m-as-daily-users-stall-at-130-3m/)).

**The lesson:** citation sources shift. Don't build your AI visibility on a single platform, including your own site. Spread it across your site, reviews, community discussion and reference sources.

## 7. How to measure AI visibility properly

Żatuchin's variance study gives a practical recipe for measurement that doesn't fool you ([arXiv 2607.13304](https://arxiv.org/html/2607.13304v1)):

1. **Never judge from single answers.** They carry almost no brand signal.
2. **Spread queries across engines, paraphrases and languages** rather than repeating one prompt. Adding languages reduced error about fifteen times more than five extra repeats of the same prompt.
3. **Stop at about five repeats** of any one prompt. Beyond that, extra runs add very little.
4. **Include the languages your buyers use.** Brand standing shifted with language by 8.6% in that study.

A workable monthly setup for most companies: 30 to 50 category questions buyers actually ask, each in three or four paraphrases, run across ChatGPT, Gemini, Google AI Mode, Perplexity and Claude, in each language you sell in. Track the share of answers that name you, what they say, and which sources they cite.

## 8. A checklist for every important page

Based on the controlled evidence above, every page you want cited should have:

| Element | Why | Evidence strength |
|---|---|---|
| A direct answer in the first lines | Topical relevance is a gatekeeper | Strong (controlled) |
| Visible pricing or a starting price | Explicit pricing is a gatekeeper | Strong (controlled, B2C corpus) |
| A visible "updated" date, kept current | Recency is a gatekeeper | Strong (controlled) |
| Specifications and honest comparisons | Completeness adds smaller gains | Moderate |
| Sourced, specific numbers stated confidently | Trust cues add smaller gains | Moderate |
| Reviews and third-party mentions | Reviews dominate branded citations | Observational |
| Schema markup | Fine for search features, with little effect on AI answers | No measurable AI effect |
| llms.txt | Almost never requested | No effect |

## 9. Three scenarios for 2027

| Scenario | What happens | Signs it's happening |
|---|---|---|
| **Base case (lowob view)** | AI answers keep growing; few clicks; citation favors specific, current, priced pages and community sources | Rising citation share in ChatGPT answers; AI Overviews on more queries |
| **Upside** | AI platforms send more traffic (bigger links, more citations) | AI referral share rising well above 1% of traffic |
| **Downside** | Paid placement crowds out organic citations in AI answers | Ads above or inside most commercial AI answers |

## Key dates to watch

| When | What | Why it matters |
|---|---|---|
| Ongoing | Ahrefs, Similarweb and SE Ranking AI traffic studies | Whether AI referrals grow meaningfully |
| May 2027 | Google I/O | Changes to AI Mode, AI Overviews and ads |
| Through 2027 | Peer-reviewed versions of the 2026 GEO preprints | Whether the findings hold up |
| Through 2027 | Reddit and other community licensing renewals | Which sources AI can draw on |

## The case against this view

The evidence base is thin and young. The strongest controlled study uses a B2C product-review corpus and pairwise tests, its authors work in marketing software, and it hasn't yet been replicated. The variance study has 20 brands. Vendors with much larger proprietary datasets may know things these papers don't. And AI providers change retrieval constantly, so anything that works today may not work in six months. Treat the checklist here as the best current evidence, open to change, and re-test quarterly.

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

## What **lowob** would do

Stop or pause:

1. **llms.txt projects.** Keep the file if it exists; don't spend more on it.
2. **Schema work sold as an AI fix.** Keep schema for search features only.
3. **Long unpriced "thought leadership" as your main AI play.**

Start:

1. **Publish your pricing.** Even a range or a starting price. It's one of the strongest factors in the controlled study.
2. **Put dates and numbers on every key page.** "Updated November 2026" and specific, sourced figures.
3. **Build comparison and spec pages.** Honest ones, including where competitors are better.
4. **Get reviewed and discussed where AI reads.** Review sites, Reddit, LinkedIn, YouTube.
5. **Measure across many prompts and engines monthly.** Track the share of answers that name you. Single screenshots mislead.

## Common questions

### What is AEO or GEO?

Answer engine optimization (AEO) and generative engine optimization (GEO) are names for trying to get your brand cited or mentioned in AI-generated answers from tools like ChatGPT, Gemini and Google AI Overviews.

### What makes a page more likely to be cited by AI?

In a controlled 2026 study of 252,000 trials across six models, the biggest factors were topical relevance, explicit pricing on the page, recency and list position. Formatting and structure changes showed minimal impact.

### Does llms.txt help with AI search?

The evidence says no. Ahrefs found 97% of llms.txt files on 137,210 domains received zero requests of any kind.

### Does schema markup help AI citations?

A matched-control study found no meaningful effect in ChatGPT or AI Mode, and a significant decline in Google AI Overview citations. Schema can still help regular search features.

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

groundcontrol inline package block. Insert immediately BEFORE

so **lowob** READ stays the last CTA on the page.

groundcontrol · Issue 01 · The 2027 Outlook

Take this call into the room.

This piece is free. Subscribers also get its full-form edition, a ready-to-present deck, and the research package behind it: 25 sources and 2 charts, with the method and limits.

Free. One email a month, checked by hand. [See what's in the package →](https://lowob.com/research/ground-control/2027/) Your email is handled under the [Privacy policy](https://lowob.com/privacy/).

## Next move

Add a visible price or starting price and a "last updated" date to your three most important pages this week. It's the cheapest change with the strongest evidence behind it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Method and limits

Controlled evidence on AI citation is still thin; studies with controls (pairwise trials, matched controls, variance decomposition) are weighted above vendor case studies here. Several sources are preprints that haven't been peer reviewed. Citation patterns shift as AI providers change their retrieval, so check findings against your own monthly measurements.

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
24. Finimize, Reddit's growth is slowing. https://finimize.com/content/rddt-asset-snapshot
25. PPC Land, Reddit ad revenue and search visibility. https://ppc.land/reddit-ad-revenue-gains-54-to-847m-as-daily-users-stall-at-130-3m/

## Changelog

- Nov 29, 2026: First published.
