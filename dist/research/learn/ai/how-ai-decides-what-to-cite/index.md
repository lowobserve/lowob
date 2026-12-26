# Module 10: How AI decides what to recommend and cite

Source: https://lowob.com/research/learn/ai/how-ai-decides-what-to-cite/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-14
Updated: 2026-12-23

> Summary: AI assistants cite pages that answer the exact question with dated, specific facts a crawler can reach. A 15-minute self-check for any small business.

So far this course has been about you using AI, but your customers use it too. Ask ChatGPT for "the best bookkeeper for a small bakery" and it'll search the web, name a few businesses and link a few pages. The pages it leans on tend to be the ones that answer the exact question with specific, dated facts and that its crawler can reach. This module covers why some businesses show up and others don't, and what you can check about your own in fifteen minutes.

**IN SHORT:** AI assistants with search turn a question into several web searches, read the pages that come back and cite the ones that best answer it. Pages that answer the exact question with specific, dated facts, and that a crawler can reach, do best. Studies so far show no real citation gain from llms.txt or schema, and a single visibility score is unstable because answers change daily. Fix access and content first, then measure trends.

## How does an AI assistant choose its sources?

There are two ways an assistant can know about your business.

**From training.** A language model learns patterns from a huge amount of text gathered before its cutoff date. That can include your business's name and reputation, but the model can't point to the page a fact came from, and nothing you do this month changes it.

**From search at answer time.** Many assistants also search the web when the question is asked, then write the answer from what they find. This route, called retrieval (see [what is retrieval-augmented generation?](https://lowob.com/research/what-is-retrieval-augmented-generation/)), is the one that produces links and citations. The assistant does not run your customer's question as one search. It breaks it into several smaller searches and runs them at once. Google's documentation calls this "query fan-out."

Fan-out is the key idea. "Best bookkeeper for a small bakery" might turn into searches for bookkeeping costs, bakery accounting needs, local firms and reviews, and the answer then cites whichever pages best answer those smaller questions.

| Route | Where the answer comes from | Can it link to a page? | What a business controls |
| --- | --- | --- | --- |
| Training | Text gathered before the model's cutoff | No | Very little, and only over years |
| Search at answer time | Pages a search system finds right now | Yes | Crawl access, page content, accuracy |

The full mechanism is in **lowob** RESEARCH's [How AI answer engines choose which sources to cite](https://lowob.com/research/how-llms-choose-sources/).

## Why do some businesses get recommended and others don't?

There are five ordinary reasons, listed in the order you should check them.

**1. The assistant can reach the site.** Crawl access is set engine by engine. OpenAI runs a search crawler, OAI-SearchBot, separately from GPTBot, its training crawler, and says sites that opt out of OAI-SearchBot will not be shown in ChatGPT search answers, apart from navigational links. Anthropic documents the same split for Claude: ClaudeBot for training, Claude-SearchBot for search and Claude-User for fetching a page when a user asks. A site can block training and still allow search. Google says that to appear in its generative AI features, a page must be "indexed and eligible to be shown in Google Search with a snippet."

**2. A page answers the exact question.** A May 2026 study ran 252,000 controlled trials across six AI models, changing one thing about a page at a time. Topical relevance and the page's position in the retrieved list were the biggest drivers of being cited first.

**3. The page states specific, current facts.** In the same study, explicit prices and a recent, visible date helped consistently. "Plans from $49 a month, updated November 2026" beats "contact us for a quote."

**4. Other sites talk about the business.** Assistants lean heavily on third-party sources. Similarweb found wikipedia.org took 13.15% and reddit.com 11.97% of ChatGPT's web citations in US prompts in January and February 2026. So what forums, review sites and reference pages say about your business can matter as much as your own website.

**5. Being cited isn't the same as being named.** Ahrefs found that when a site was cited, its brand wasn't named in the answer 54% to 84% of the time, depending on the tool. Your page can supply the facts while a competitor gets the recommendation.

That matters because few people click through. Pew Research Center tracked 900 US adults' Google searches in March 2025 and found an AI summary on 18% of them, and users clicked a link inside the summary on about 1% of those visits. Often the name in the answer is all anyone sees.

## Why do AI recommendations change every time?

Each answer is generated fresh from live search results, and those keep moving. Ahrefs tracked about 37,500 citations daily for 20 days across five AI tools, and by the next day half or more of the cited sources had changed. About 75% of the ones that dropped out came back at some point, so a page that's missing today may come back without you touching it.

Brand recommendations are just as jumpy. In research run by SparkToro and Gumshoe and reported by Search Engine Journal, there was less than a 1 in 100 chance of getting the same list of brands twice from ChatGPT or Google's AI for the same prompt.

The rule is to **never act on one check.** Any single "AI visibility score," from one check or one tool run, is unstable. What actually tells you something is how often your business appears across many runs, many questions and many weeks. [How to measure your visibility in AI search](https://lowob.com/research/how-to-measure-ai-search-visibility/) sets out a monthly method.

## What doesn't work?

A lot of "AI optimization" advice gets sold as a shortcut. Here's where **lowob** RESEARCH stands on it, and why.

| Tactic | What the evidence says | The **lowob** position |
| --- | --- | --- |
| **llms.txt** (a file listing a site's key pages for AI tools) | Ahrefs found 97% of llms.txt files on 137,210 domains received zero traffic in May 2026. Google says sites don't need to create "new machine readable files, AI text files, markup, or Markdown" to appear in Google Search. | Not a citation tactic. A short one is cheap to keep; [what is llms.txt?](https://lowob.com/research/what-is-llms-txt/) shows one. |
| **Adding schema markup** (hidden labels that describe a page to search engines) | In an Ahrefs study, 1,885 pages that added schema saw "no major uplift in citations on any platform" against matched pages that didn't. Google says "structured data isn't required for generative AI search." | Not a citation tactic. Keep it for ordinary search features. |
| **Formatting tweaks** (extra bold, bullets, FAQ blocks for their own sake) | The May 2026 study found formatting-only edits had little effect. | Write a better answer instead. |
| **Keyword stuffing** | In the original 2024 GEO study, it offered little to no improvement, and on the study's word-count visibility measure it scored below the unoptimized baseline. | Never. |
| **A one-off visibility score** | Citations and brand lists change daily. | Read trends across repeated runs only. |

You'll often see the first study of [generative engine optimization](https://lowob.com/research/what-is-generative-engine-optimization/) quoted for boosting visibility "by up to 40%." **lowob** RESEARCH's reading is that the figure measured something narrow in a simulated engine and doesn't hold as a general claim. What the evidence does support is relevant, current, specific, checkable content that a crawler can reach. [How to get cited by ChatGPT](https://lowob.com/research/how-to-get-cited-by-chatgpt/) has the full evidence and a worked page rewrite.

## What can you check today? The 15-minute self-check

| Time | Step | What to look for |
| --- | --- | --- |
| 2 min | Open **yoursite.com/robots.txt** in a browser. | A **Disallow: /** under **User-agent: ***, **OAI-SearchBot** or **Claude-SearchBot** blocks AI search. Blocking **GPTBot** or **ClaudeBot** only affects training. |
| 2 min | Search Google for **site:yoursite.com**. | Your key pages should appear. If they're missing, check Google Search Console: a page that isn't indexed can't appear in Google's AI features. |
| 1 min | Open your main service page, right-click and choose "View page source." | Can you find your main text in the code? If it's missing, some crawlers may not see it either. |
| 6 min | In two assistants, with search on and in a fresh chat, ask three questions a buyer would ask, such as "best [service] in [town] for [need]." | Note for each: were you named, was your site linked, were you recommended, and who was cited instead? |
| 2 min | Ask: "What does [business] do, what does it charge and where is it?" | Is anything wrong or out of date? Wrong answers usually trace back to an old page or listing. |
| 2 min | Look at the pages cited instead of yours. | What do they have that yours lacks: prices, a date, a direct answer, reviews? |

Before you draw conclusions, run the same questions again on two more days. The free [AI visibility check](https://lowob.com/voice/ai-visibility/) turns ten questions into mention, citation and recommendation rates, and keeps the answers in the browser.

## Worked example: the grooming shop nobody named

The story here is illustrative. You own a two-person grooming shop, you ask ChatGPT and Gemini for "a dog groomer in [town] good with anxious dogs," and neither one names you. The sources they cite are a local forum thread, a review site and a competitor's page that lists prices and describes a calm-handling service. When you run the self-check, you find a website plugin blocking every crawler and a services page that says "call for prices." You can fix both in an afternoon by allowing the search crawlers, publishing prices with a "last updated" date, and describing the anxious-dog service on its own page. Then a month of re-checks shows whether anything moved.

> **Good vs bad**
>
> **Bad:** Buy an llms.txt generator and a schema plugin, run one paid "AI visibility score," panic at the number, and rewrite the homepage with the town name twelve times.
>
> **Good:** Check robots.txt and indexing, put a direct, dated, priced answer on the page that matches each buyer question, earn honest mentions on the review sites and forums that get cited, and re-run the same questions monthly.

## Hand over, check, keep

- **Hand over:** running the same buyer questions across assistants and logging who was named, linked and recommended.
- **Check yourself:** robots.txt, indexing, and whether what the assistants say about your prices, services and location is still true.
- **Keep by hand:** the facts on your own pages. An assistant can only repeat a price, a date or a service if you've published it where a crawler can read it.

**Practice: add to your list.** Write down three questions a customer asks before choosing a business like yours. Ask each one in two assistants today, then again on two more days this week, and record who is named and who is cited each time. Add one line to your list under Check: "how AI describes us, monthly." Ten minutes a day.

Check your result against the [workbook answer key for Module 10](https://lowob.com/research/learn/ai/workbook/#module-10-three-buyer-questions-three-days).

## Common questions

### How does ChatGPT decide which businesses to recommend?

When search is on, it runs web searches, reads the pages that come back and builds an answer from the ones that best fit the question. The pages that do best answer the exact question, state specific facts such as prices, carry a recent date and rank in the underlying search index. Without search, it relies on patterns from training.

### Why doesn't AI mention my business?

The usual causes are ordinary ones. Your site blocks AI search crawlers, the main text loads only by script, no page answers the question buyers ask, the facts are out of date, or other sources cover the topic better. Answers also change daily, so check across several days before you conclude anything.

### Does llms.txt help my business get cited by AI?

Not on current evidence. Ahrefs found 97% of llms.txt files on 137,210 domains received zero traffic in May 2026, and Google says sites don't need to create "AI text files" to appear in Google Search. A short one is cheap to keep, but it isn't a citation tactic.

### Does schema markup help AI citations?

There is no measured citation benefit. In an Ahrefs study of 1,885 pages that added schema markup, compared with matched pages that didn't, adding schema "produced no major uplift in citations on any platform." Google says there is "no special schema.org markup" needed for its generative AI search. Keep schema for ordinary search features.

### Why does the AI recommend different businesses each time I ask?

The answers are generated fresh, and they draw on live search results that change. Ahrefs found half or more of AI citations had changed by the next day across five AI tools, and a SparkToro study found less than a 1 in 100 chance of getting the same brand list twice. So track how often you appear over many runs.

### Can I pay to be recommended by ChatGPT?

Not in the answer itself. ChatGPT does show ads now, but OpenAI says they are "clearly labeled as sponsored and visually separated from the organic answer," and that "ads do not influence the answers ChatGPT gives you." Which sources get cited in the answer depends on the content that's available and how well it fits the question.

## Sources

- [Google's guide to optimizing for generative AI features on Google Search (Google Search Central, last updated December 2, 2026)](https://developers.google.com/search/docs/appearance/ai-features), accessed December 14, 2026
- [Overview of OpenAI crawlers (OpenAI developer docs)](https://developers.openai.com/api/docs/bots), accessed December 14, 2026
- [Does Anthropic crawl data from the web, and how can site owners block the crawler? (Claude Help Center)](https://support.claude.com/en/articles/8896518), accessed December 14, 2026
- [How stable are AI citations? (Ahrefs, October 29, 2026)](https://ahrefs.com/blog/how-stable-are-ai-citations/), accessed December 14, 2026
- [We analyzed 137K sites: 97% of llms.txt files never get read (Ahrefs, June 15, 2026)](https://ahrefs.com/blog/llmstxt-study/), accessed December 14, 2026
- [We tracked 1,885 pages adding schema. AI citations barely moved (Ahrefs, May 11, 2026)](https://ahrefs.com/blog/schema-ai-citations/), accessed December 14, 2026
- [What gets cited: competitive GEO in AI answer engines (arXiv 2605.25517, May 2026)](https://arxiv.org/abs/2605.25517), accessed December 14, 2026
- [GEO: Generative Engine Optimization (Aggarwal et al., KDD 2024, arXiv 2311.09735)](https://arxiv.org/abs/2311.09735), accessed December 14, 2026
- [AI recommendations change with nearly every query: SparkToro (Search Engine Journal, January 30, 2026)](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/566242/), accessed December 14, 2026
- [The most cited domains by LLMs and the signals that get you cited (Similarweb, April 14, 2026)](https://aisearch.similarweb.com/blog/most-cited-domains-llms/), accessed December 14, 2026
- [Testing ads in ChatGPT (OpenAI, February 9, 2026, updated August 11, 2026)](https://openai.com/index/testing-ads-in-chatgpt/), accessed December 14, 2026
- [Google users are less likely to click on links when an AI summary appears in the results (Pew Research Center, July 22, 2025)](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/), accessed December 14, 2026

Going deeper: [How AI answer engines choose sources](https://lowob.com/research/how-llms-choose-sources/) · [How to get cited by ChatGPT](https://lowob.com/research/how-to-get-cited-by-chatgpt/) · [How to measure AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/)

Free first step: the [AI visibility check](https://lowob.com/voice/ai-visibility/) turns ten buyer questions into mention, citation and recommendation rates.

## Next move

Want AI answers to name your business? Visibility in AI search is part of the **lowob** VOICE Retainer, starting from $5,000 a month, set by scope on a free one-hour consultation.

[Book **lowob** VOICE →](https://lowob.com/voice/)
