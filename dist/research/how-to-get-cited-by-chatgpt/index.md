# How to Get Your Brand Cited by ChatGPT and Google's AI in 2027: What the Evidence Says

Source: https://lowob.com/research/how-to-get-cited-by-chatgpt/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-11-30
Updated: 2026-12-09
Function: Distribution

> Summary: A 252,000-trial study found relevance, list position, explicit prices and fresh dates drive AI citations. Wikipedia and Reddit take 25% of ChatGPT's.

*Updated December 9, 2026 · Next review: March 2027*

<section id="answer">

**IN SHORT:** AI answer engines cite pages that answer the question directly, state real numbers and prices, and show a recent date. A May 2026 study of 252,000 controlled trials across six models found those factors, plus where a page sits in the retrieved list, matter most, while formatting tricks barely move anything. First, though, make sure ChatGPT can see you at all: sites that block OpenAI's OAI-SearchBot crawler don't appear in ChatGPT search answers.

</section>

## Key facts

| Fact | As of | Source |
|---|---|---|
| A 252,000-trial study across six LLMs found topical relevance and list position are the largest drivers of being cited first | May 2026 | [arXiv 2605.25517](https://arxiv.org/abs/2605.25517) |
| The same study found explicit price information and a recent timestamp help consistently; formatting-only edits have little impact | May 2026 | [arXiv 2605.25517](https://arxiv.org/abs/2605.25517) |
| Sites that opt out of OAI-SearchBot are not shown in ChatGPT search answers | Nov 2026 | [OpenAI](https://developers.openai.com/api/docs/bots) |
| wikipedia.org took 13.15% and reddit.com 11.97% of ChatGPT web-browsing citations in US prompts | Jan to Feb 2026 | [Similarweb](https://aisearch.similarweb.com/blog/most-cited-domains-llms/) |
| fandom.com (7.16%) and wikipedia.org (5.21%) led Google AI Mode citations in the same period | Jan to Feb 2026 | [Similarweb](https://aisearch.similarweb.com/blog/most-cited-domains-llms/) |
| Brands cited in Google AI Overviews averaged 2.07% organic CTR on informational queries vs 0.94% when not cited | 2025 data | [Seer Interactive](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update) |

## What actually gets a page cited?

The best evidence available comes from a controlled study. Researchers ran 252,000 paired trials across six LLMs in a retrieval setup where two documents competed and each pair differed in exactly one of 18 content factors ([arXiv 2605.25517](https://arxiv.org/abs/2605.25517)). Because only one thing changed per trial, the results point to causes. A correlation scrape can only tell you what tends to sit near a citation.

What they found, in order of size:

1. **Topical relevance.** The page that answers the question asked wins. This sounds obvious until you look at how many pages bury the answer under a 300-word intro.
2. **List position.** Documents placed higher in the retrieved set get cited first. You don't control this directly. Ranking well in the search index an engine pulls from is how you influence it.
3. **Explicit price information.** Stating real prices helped consistently.
4. **A recent timestamp.** A visible, recent date helped consistently.
5. **Completeness and trust cues.** Smaller gains.
6. **Formatting-only edits.** Little effect. Bolding, extra bullet points and FAQ blocks for their own sake don't do much on their own.

The abstract doesn't publish effect sizes, so treat the order as the finding and the exact magnitudes as unknown.

The practical read: most "GEO" advice is formatting advice, and formatting is the part that matters least. The work is writing a page that answers one question well, with numbers, and keeping it dated and current.

## Can ChatGPT see your site?

Check this before anything else. OpenAI runs three separate agents ([OpenAI](https://developers.openai.com/api/docs/bots)):

| Agent | What it does | If you block it |
|---|---|---|
| OAI-SearchBot | Finds and surfaces sites in ChatGPT's search features | You won't be shown in ChatGPT search answers (you can still appear as a navigational link) |
| GPTBot | Crawls content that may be used to train OpenAI's models | Your content is signaled as off-limits for training; search is separate |
| ChatGPT-User | Visits a page when a user or custom GPT asks about it | Not an automatic crawler; robots.txt rules may not apply |

The common mistake is blocking everything from OpenAI in robots.txt because someone was worried about training. You can block GPTBot and still allow OAI-SearchBot. OpenAI says changes take about 24 hours to take effect.

Do the same check for your CDN or bot protection layer. A robots.txt that allows OAI-SearchBot does nothing if your firewall serves the crawler a challenge page.

## Which sites do AI engines cite most?

Similarweb counted citation events in US prompts from January to February 2026 ([Similarweb](https://aisearch.similarweb.com/blog/most-cited-domains-llms/)):

*Chart: **lowob** RESEARCH. Source: [Similarweb](https://aisearch.similarweb.com/blog/most-cited-domains-llms/), US prompts, Jan to Feb 2026.*

![Share of ChatGPT web-browsing citations by domain, US prompts, January to February 2026: wikipedia.org 13.15%, reddit.com 11.97%, openai.com 6.21%, walmart.com 2.90%, youtube.com 2.67%, linkedin.com 2.42%, reuters.com 2.27%, nih.gov 2.22%, google.com 2.17%, media-amazon.com 1.94%.](https://lowob.com/assets/research/charts/how-to-get-cited-by-chatgpt-1.svg)

Chart: **lowob** RESEARCH. [Link to this chart](#figure-1)

Google AI Mode looked different. Its top domains were fandom.com (7.16%), wikipedia.org (5.21%), youtube.com (4.91%) and reddit.com (4.19%). Reddit, Facebook, Instagram and Quora together made up nearly 9% of AI Mode citations.

A caveat on the data: Similarweb's own tables imply about 900,000 ChatGPT citation events and about 590,000 for AI Mode, while the text says nearly 600,000 in total. The shares are useful; the totals don't fully reconcile.

So for your own pages:

- **You'll rarely beat Wikipedia on definitions.** Don't try. Compete on the specific, current, numeric questions Wikipedia doesn't answer well: prices, comparisons, setup steps, benchmarks for the current year.
- **Treat community platforms as a real channel.** If Reddit threads and YouTube videos are cited for your category, being discussed there accurately matters. Similarweb found opinion and comparison prompts lean on community platforms and niche publishers, while decision prompts lean on major publishers, aggregators and brand sites.
- **Homepages are rarely cited.** Most ChatGPT citations point to pages several folders deep. Put the answer on a specific page.

## Is being cited actually worth anything?

For Google's AI Overviews, yes, and there's a number for it. Seer Interactive found that on informational queries in 2025, brands cited inside the Overview averaged 2.07% organic CTR, against 0.94% for brands that weren't cited and 3.35% when no Overview showed ([Seer Interactive](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update)). Citation roughly doubles your clicks on the queries where an Overview appears. The full numbers are in [how much traffic AI Overviews take](https://lowob.com/research/ai-overviews-ctr-impact/).

Clicks from inside an AI answer are still small. Pew found people clicked a link inside Google's AI summary on 1% of visits ([Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)). Much of the value is that your name is in the answer the buyer reads, which shows up later as branded search and direct traffic rather than as a referral.

## A worked example: rewriting one page

Below is a rework of a typical B2B pricing page so it has a better chance of being cited. The "before" is a composite of pages that turn up often; it isn't any one company's.

**Before:**

> Flexible plans that grow with you. Every business is different, so our pricing is tailored to your needs. Contact sales for a custom quote.

That page has no answer, no number and no date. Under the study's findings it loses on relevance, price information and recency all at once.

**After:**

> *Updated November 30, 2026.* Plans start at $49 per user per month on annual billing, or $59 billed monthly. Teams over 50 seats get volume pricing, typically 15 to 25% off list. Every plan includes SSO and API access; audit logs are on the Business plan at $89 per user.

(The prices above are placeholders to show the shape. Use your real ones.)

What changed:

1. The first sentence answers "how much does it cost."
2. Every claim is a number.
3. The page carries a visible date.
4. The answer stands alone. If an engine lifts just those three sentences, they still make sense.

If you can't publish prices, publish ranges and what drives them. "Most customers pay between $X and $Y a year; the main drivers are seats and data volume" beats "contact sales" for both humans and machines.

## What about Perplexity and Gemini?

No controlled 2026 studies specific to each engine turned up that were strong enough to cite. The principle is the same everywhere: each engine retrieves pages from a search index, then a model picks which to cite. The study above tested six models and found the same factors mattered. So the practical work is identical: be crawlable, rank in the underlying index, answer directly, state numbers, keep dates current. Track each engine separately, though, because the domains they favor differ, as the ChatGPT and AI Mode lists show.

## What **lowob** would do

1. **Audit robots.txt and your bot protection today.** Allow OAI-SearchBot. Decide on GPTBot separately.
2. **Pick 10 questions your buyers ask an AI** and run them in ChatGPT, Google AI Mode and Perplexity. Note who gets cited. That's your competitive set, and it often isn't your sales competitors.
3. **Rewrite the matching pages answer-first,** with real numbers and a visible updated date. Start with pricing and comparison pages.
4. **Put the answer on a specific URL.** Homepages rarely get cited.
5. **Set a monthly re-check** of the same 10 prompts. The guide to [measuring AI search visibility](https://lowob.com/research/how-to-measure-ai-search-visibility/) has a simple tracking setup.

The [AI visibility check](https://lowob.com/voice/ai-visibility/) gives you a mention rate and share of voice from ten buyer questions. [More free tools](https://lowob.com/tools/).

## Common questions

**How do I get my website cited by ChatGPT?** Allow OpenAI's OAI-SearchBot in robots.txt, then make your pages answer specific questions directly with real numbers and a visible recent date. A 252,000-trial study in May 2026 found relevance, list position, explicit prices and recency drive citations; formatting changes alone did little.

**Does blocking GPTBot stop my site appearing in ChatGPT?** No. GPTBot is OpenAI's training crawler. ChatGPT search uses OAI-SearchBot, and OpenAI says sites that opt out of OAI-SearchBot won't be shown in ChatGPT search answers. You can block one and allow the other.

**Which websites does ChatGPT cite most?** Similarweb's January to February 2026 data for US prompts put wikipedia.org at 13.15% of ChatGPT citations and reddit.com at 11.97%, followed by openai.com at 6.21%. Google AI Mode leaned more on fandom.com, Wikipedia and YouTube.

**Does formatting help with AI citations?** Not much on its own. A controlled study across six LLMs found formatting-only edits had little impact. Answering the question, stating prices, and showing a recent date mattered more.

**Is it worth being cited in Google's AI Overviews?** Yes. Seer Interactive found cited brands averaged 2.07% organic CTR on informational queries in 2025, against 0.94% for brands that weren't cited. That's about twice the clicks on the same queries.

**Should I publish prices to get cited?** If you can, yes. Explicit price information was one of the factors that consistently helped in the 252,000-trial study. If you can't publish exact prices, publish ranges and the drivers behind them.

**How long does it take for ChatGPT to see robots.txt changes?** OpenAI says it can take about 24 hours from a robots.txt update for its systems to adjust.

## Next move

Open your robots.txt and check that OAI-SearchBot is allowed, then rewrite your pricing page so its first sentence states a price and the page shows today's date.

[Book **lowob** READ →](https://lowob.com/contact/?offer=read&source=article)

[Or connect your tools with **lowob** SYNAPSE →](https://lowob.com/synapse/)

## Sources

- [arXiv 2605.25517: What Gets Cited: Competitive GEO in AI Answer Engines](https://arxiv.org/abs/2605.25517)
- [OpenAI: Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)
- [Similarweb: The most cited domains by LLMs and the signals that get you cited](https://aisearch.similarweb.com/blog/most-cited-domains-llms/)
- [Seer Interactive: AIO impact on Google CTR, 2026 update](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update)
- [Pew Research Center: Google users are less likely to click on links when an AI summary appears in the results](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)

## Changelog

- Dec 9, 2026: Refocused for 2027 planning. Figures are unchanged and keep their original dates.
- Nov 30, 2026: First published.
- **Next review, Mar 2027:** look for engine-specific controlled studies (Perplexity, Gemini), updated citation share data, and any change to OpenAI's crawler documentation.
