# How to Get Your Brand Cited by ChatGPT and Google's AI in 2027: What the Evidence Says

Source: https://lowob.com/research/how-to-get-cited-by-chatgpt/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-23
Function: Distribution

> Summary: In a 252,000-trial study, relevance, list position, prices and a current date drove AI citations. Wikipedia and Reddit take 25% of ChatGPT's.

*Updated December 23, 2026 · Next review: March 2027*

**IN SHORT:** AI answer engines cite pages that answer the question directly, state real numbers and prices, and aren't visibly out of date. A May 2026 study of 252,000 controlled trials across six models found those factors, plus where a page sits in the retrieved list, matter most, while formatting tricks barely move anything. Before any of that, though, make sure ChatGPT can see you at all, since sites that block OpenAI's OAI-SearchBot crawler don't appear in ChatGPT search answers.

## Key facts

| Fact | As of | Source |
| --- | --- | --- |
| A 252,000-trial study across six LLMs found topical relevance and list position are the largest drivers of being cited first | May 2026 | [arXiv 2605.25517](https://arxiv.org/abs/2605.25517) |
| The same study found that stating a price, and carrying a 2026 date instead of a 2019 one, helped in all six models; formatting-only edits had little impact | May 2026 | [arXiv 2605.25517](https://arxiv.org/abs/2605.25517) |
| Sites that opt out of OAI-SearchBot are not shown in ChatGPT search answers | Nov 2026 | [OpenAI](https://developers.openai.com/api/docs/bots) |
| wikipedia.org took 13.15% and reddit.com 11.97% of ChatGPT web-browsing citations in US prompts | Jan to Feb 2026 | [Similarweb](https://aisearch.similarweb.com/blog/most-cited-domains-llms/) |
| fandom.com (7.16%) and wikipedia.org (5.21%) led Google AI Mode citations in the same period | Jan to Feb 2026 | [Similarweb](https://aisearch.similarweb.com/blog/most-cited-domains-llms/) |
| Brands cited in Google AI Overviews averaged 2.07% organic CTR on informational queries vs 0.94% when not cited | 2025 data | [Seer Interactive](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update) |

## What actually gets a page cited?

The best evidence available comes from a controlled study. Researchers ran 252,000 paired trials across six LLMs in a retrieval setup where two documents competed and each pair differed in exactly one of 18 content factors ([arXiv 2605.25517](https://arxiv.org/abs/2605.25517)). Only one thing changed per trial, so the results point to causes, while a correlation scrape can only tell you what tends to sit near a citation. The test pages were consumer product reviews with made-up brands, so if you sell to businesses, treat it as a strong hint and not proof.

What they found, roughly in order of size:

1. **Topical relevance.** The page that answers the question being asked wins. That sounds obvious until you see how many pages bury the answer under a 300-word intro.
2. **List position.** Documents placed higher in the retrieved set get cited first. You don't control this directly, but you can influence it by ranking well in the search index an engine pulls from.
3. **Explicit price information.** Stating real prices helped consistently.
4. **A current date.** Pages dated 2026 beat pages dated 2019 in all six models. A recent date against no date at all was mixed, so the safe reading is that looking out of date hurts you.
5. **Completeness and trust cues.** Smaller gains in most of the models.
6. **Formatting-only edits.** These have little effect, so bolding, extra bullet points and FAQ blocks added for their own sake don't do much on their own.

The size varies a lot by model. In the [full paper](https://arxiv.org/html/2605.25517), a page with a price had about 6 times the odds of being cited first over the same page without one in GPT-5 Mini, about 30 times in GPT-5.2 and more than 10,000 times in Gemini 2.5 Flash and Claude 3.5 Sonnet, while tidier formatting only moved the odds by 1.1 to 3.9 times. Don't expect those numbers on a live engine, since the test put two pages side by side and the authors say real systems often pull in five to ten or more.

A lot of "GEO" advice is about formatting, which is the part that mattered least in this study. The work is writing a page that answers one question well, with numbers, and keeping it dated and current.

## Can ChatGPT see your site?

Check this before anything else. OpenAI runs three separate agents ([OpenAI](https://developers.openai.com/api/docs/bots)):

| Agent | What it does | If you block it |
| --- | --- | --- |
| OAI-SearchBot | Finds and surfaces sites in ChatGPT's search features | You won't be shown in ChatGPT search answers (you can still appear as a navigational link) |
| GPTBot | Crawls content that may be used to train OpenAI's models | Your content is signaled as off-limits for training; search is separate |
| ChatGPT-User | Visits a page when a user or custom GPT asks about it | Not an automatic crawler; robots.txt rules may not apply |

The common mistake is blocking everything from OpenAI in robots.txt because someone was worried about training, when you can block GPTBot and still allow OAI-SearchBot. OpenAI says changes take about 24 hours to take effect.

Do the same check on your CDN or bot protection layer, because allowing OAI-SearchBot in robots.txt does nothing if your firewall serves the crawler a challenge page.

## Which sites do AI engines cite most?

Similarweb counted citation events in US prompts from January to February 2026 ([Similarweb](https://aisearch.similarweb.com/blog/most-cited-domains-llms/)):

*Chart: **lowob** RESEARCH. Source: [Similarweb](https://aisearch.similarweb.com/blog/most-cited-domains-llms/), US prompts, Jan to Feb 2026.*

![Share of ChatGPT web-browsing citations by domain, US prompts, January to February 2026: wikipedia.org 13.15%, reddit.com 11.97%, openai.com 6.21%, walmart.com 2.90%, youtube.com 2.67%, linkedin.com 2.42%, reuters.com 2.27%, nih.gov 2.22%, google.com 2.17%, media-amazon.com 1.94%.](https://lowob.com/assets/research/charts/how-to-get-cited-by-chatgpt-1.svg)

Chart: **lowob** RESEARCH.

Google AI Mode looked different. Its top domains were fandom.com (7.16%), wikipedia.org (5.21%), youtube.com (4.91%) and reddit.com (4.19%). Reddit, Facebook, Instagram and Quora together made up nearly 9% of AI Mode citations.

There's a catch in the data. Similarweb's own tables imply about 900,000 ChatGPT citation events and about 590,000 for AI Mode, while the text says nearly 600,000 in total, so the shares are useful but the totals don't fully reconcile.

Here's what that means for your own pages:

- **You'll rarely beat Wikipedia on definitions.** Don't try. Compete on the specific, current questions with numbers in them that Wikipedia doesn't answer well, like prices, comparisons, setup steps and benchmarks for the current year.
- **Treat community platforms as a real channel.** If Reddit threads and YouTube videos are cited for your category, being discussed there accurately matters. Similarweb found opinion and comparison prompts lean on community platforms and niche publishers, while decision prompts lean on major publishers, aggregators and brand sites.
- **Homepages are rarely cited.** Most ChatGPT citations point to pages several folders deep, so put the answer on a specific page.

## Is being cited actually worth anything?

For Google's AI Overviews, yes, and there's a number for it. Seer Interactive found that on informational queries in 2025, brands cited inside the Overview averaged 2.07% organic CTR, against 0.94% for brands that weren't cited and 3.35% when no Overview showed ([Seer Interactive](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update)). So cited brands got about twice the clicks on those queries, though that's a correlation and stronger brands are cited more. You'll find the full numbers in [how much traffic AI Overviews take](https://lowob.com/research/ai-overviews-ctr-impact/).

Clicks from inside an AI answer are still small. When a Google results page showed an AI summary, Pew found people clicked a link inside it on 1% of those visits ([Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)). The bigger value may be that your name is in the answer the buyer reads, which can show up later as branded search and direct traffic rather than as a referral.

## A worked example: rewriting one page

Here's a typical B2B pricing page, reworked so it has a better chance of being cited. The "before" is a composite of pages that turn up often, so it isn't any one company's.

**Before:**

> Flexible plans that grow with you. Every business is different, so our pricing is tailored to your needs. Contact sales for a custom quote.

That page has no answer, no number and no date, so going by the study's findings it loses on relevance, price information and recency all at once.

**After:**

> *Updated December 23, 2026.* Plans start at $49 per user per month on annual billing, or $59 billed monthly. Teams over 50 seats get volume pricing, typically 15 to 25% off list. Every plan includes SSO and API access; audit logs are on the Business plan at $89 per user.

(The prices above are placeholders to show the shape. Use your real ones.)

What changed:

1. The first sentence answers "how much does it cost."
2. The price and the discount are real numbers instead of promises.
3. The page carries a visible date.
4. The answer stands alone, so if an engine lifts just those three sentences, they still make sense.

If you can't publish prices, publish ranges and what drives them. Something like "Most customers pay between $X and $Y a year; the main drivers are seats and data volume" beats "contact sales" for people and machines alike.

## What about Perplexity and Gemini?

**lowob** hasn't found a controlled 2026 study of either live engine that's strong enough to cite. The closest is the study above, which included Gemini 2.5 Flash among its six models, but in a test setup and not inside the Gemini app or Google Search. Each engine retrieves pages from a search index and then a model picks which to cite, so the practical work is likely the same: be crawlable, rank in the underlying index, answer directly, state numbers and keep dates current. Do track each engine separately, though, because the domains they favor differ, as the ChatGPT and AI Mode lists show.

## What lowob would do

1. **Audit robots.txt and your bot protection today.** Allow OAI-SearchBot. Decide on GPTBot separately.
2. **Pick 10 questions your buyers ask an AI** and run them in ChatGPT, Google AI Mode and Perplexity. Note who gets cited. That's your competitive set, and it often isn't your sales competitors.
3. **Rewrite the matching pages answer-first,** with real numbers and a visible updated date. Start with pricing and comparison pages.
4. **Put the answer on a specific URL.** Homepages rarely get cited.
5. **Set a monthly re-check** of the same 10 prompts. The guide to [measuring AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/) has a simple tracking setup.

The [AI visibility check](https://lowob.com/voice/ai-visibility/) gives you a mention rate and share of voice from ten buyer questions. [More free tools](https://lowob.com/tools/).

Related research: [How to get a small business recommended by ChatGPT](https://lowob.com/research/how-to-get-a-small-business-recommended-by-chatgpt/).

## Common questions

**How do I get my website cited by ChatGPT?** Allow OpenAI's OAI-SearchBot in robots.txt, then make your pages answer specific questions directly with real numbers and a current date. A 252,000-trial study in May 2026 found relevance, list position, explicit prices and a current date over an old one drive citations, while formatting changes alone did little.

**Does blocking GPTBot stop my site appearing in ChatGPT?**
No. GPTBot is OpenAI's training crawler. ChatGPT search uses OAI-SearchBot, and OpenAI says sites that opt out of OAI-SearchBot won't be shown in ChatGPT search answers. You can block one and allow the other.

**Which websites does ChatGPT cite most?**
Similarweb's January to February 2026 data for US prompts put wikipedia.org at 13.15% of ChatGPT citations and reddit.com at 11.97%, followed by openai.com at 6.21%. Google AI Mode leaned more on fandom.com, Wikipedia and YouTube.

**Does formatting help with AI citations?** Not much on its own. A controlled study across six LLMs found formatting-only edits had little impact. Answering the question, stating prices and not looking out of date mattered more.

**Is it worth being cited in Google's AI Overviews?** Yes, as far as the data goes. Seer Interactive found cited brands averaged 2.07% organic CTR on informational queries in 2025, against 0.94% for brands that weren't cited. That's about twice the clicks, though it's a correlation, and stronger brands are cited more.

**Should I publish prices to get cited?**
If you can, yes. Explicit price information was one of the factors that consistently helped in the 252,000-trial study. If you can't publish exact prices, publish ranges and the drivers behind them.

**How long does it take for ChatGPT to see robots.txt changes?**
OpenAI says it can take about 24 hours from a robots.txt update for its systems to adjust.

## Next move

Open your robots.txt and check that OAI-SearchBot is allowed. Then rewrite your pricing page so its first sentence states a price and the page shows the date you updated it.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article) Starts with a free one-hour consultation. [Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [arXiv 2605.25517: What Gets Cited: Competitive GEO in AI Answer Engines](https://arxiv.org/abs/2605.25517)
- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Similarweb: The most cited domains by LLMs and the signals that get you cited](https://aisearch.similarweb.com/blog/most-cited-domains-llms/)
- [Seer Interactive: AIO impact on Google CTR, 2026 update](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update)
- [Pew Research Center: Google users are less likely to click on links when an AI summary appears in the results](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). How to Get Your Brand Cited by ChatGPT and Google's AI in 2027: What the Evidence Says. **lowob**. Published November 30, 2026, updated December 23, 2026. [https://lowob.com/research/how-to-get-cited-by-chatgpt/](https://lowob.com/research/how-to-get-cited-by-chatgpt/)

BibTeX

```
@online{lowob2026howtogetcitedbychatgpt,
  author  = {{lowob RESEARCH}},
  title   = {How to Get Your Brand Cited by ChatGPT and Google's AI in 2027: What the Evidence Says},
  organization = {lowob},
  date    = {2026-11-30},
  urldate = {2026-11-30},
  url     = {https://lowob.com/research/how-to-get-cited-by-chatgpt/}
}
```

Using a chart? Each chart has its own link (for example [https://lowob.com/research/how-to-get-cited-by-chatgpt/#figure-1](https://lowob.com/research/how-to-get-cited-by-chatgpt/#figure-1)). If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added effect sizes and limits from the full study, narrowed what it found about recent dates, and clarified that Pew's 1% covers only visits with an AI summary.
- Dec 9, 2026: Refocused for 2027 planning. Figures are unchanged and keep their original dates.
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** look for engine-specific controlled studies (Perplexity, Gemini), updated citation share data, and any change to OpenAI's crawler documentation.
