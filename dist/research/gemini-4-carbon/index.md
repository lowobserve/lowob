# Gemini 4 Carbon

Source: https://lowob.com/research/gemini-4-carbon/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Gemini 4 Carbon is Google's top Gemini 4 model (GA Nov 10, 2026): $4 in, $20 out per 1M tokens, 1M context. Gemini 4 Argon now routes to it.

**Gemini 4 Carbon is Google's highest-tier Gemini 4 large language model, generally available since November 10, 2026, for tasks that need the deepest reasoning.** It costs $4 per million input tokens and $20 per million output tokens, with a 1 million token context window and implicit-only caching at $0.20. Google first released it about two weeks earlier to cybersecurity defenders through its Fairwind Program. Since December 15, 2026, requests to the retired Gemini 4 Argon route to Carbon at Carbon's price.

**IN SHORT:** Carbon is the most capable Gemini 4 model and also the most expensive. If your code still calls the older gemini-4-argon on the Gemini API, Carbon is now answering it at Carbon's price, so check your bill. For most everyday work, Google itself points to the cheaper Neon.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker and ID | Google (Google DeepMind); API model ID gemini-4-carbon ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)) |
| General availability | November 10, 2026; about two weeks earlier for cyber defenders via Fairwind ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)) |
| Price | $4 in / $20 out per 1M tokens, paid tier only; no free tier ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Introductory price | $2 / $10, ended November 30, 2026 ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)) |
| Caching | $0.20, implicit only. From January 12, 2027, Gemini 4 cache writes cost 1.25x the base input rate ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Batch, Flex, Priority | Batch and Flex $2 / $10, Priority $7.20 / $36, read December 23, 2026 ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Context window | 1M tokens ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)) |
| Max output, input types, knowledge cutoff | Not confirmed on a Google page as of December 20, 2026 |
| Argon routing | Argon deprecated on the Gemini API December 15, 2026; requests route to Carbon at $4 / $20 ([Impress Watch](https://forest.watch.impress.co.jp/docs/news/2161875.html), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Where to run it | Gemini API (paid) in AI Studio and Android Studio; Gemini for business; Gemini app and AI Mode for Google AI Ultra. Vertex AI is not mentioned |
| Independent ranking | Arena text board: #2, 1,528, data as of December 21, 2026 ([Arena](https://arena.ai/leaderboard/text)) |

## What is Gemini 4 Carbon?

Carbon is the deep-reasoning end of the Gemini 4 family, and Google positions it for the hardest, longest-running projects such as big code audits, multi-step research and long agent runs. The tier names and roles here come from Google's launch posts, because **lowob** couldn't read Google's live models page when it checked.

The cheaper siblings are Gemini 4 Neon, the fast frontier model, and Gemini 4 Hydrogen, which is for everyday execution. The original flagship, Gemini 4 Argon, is retired.

Say you're on a security team. You might use Carbon for a long code audit and Hydrogen for routine triage.

It's easy to mix up with Argon, which now routes here, or with Neon, the cheaper and faster tier.

![Gemini 4 Carbon is the top tier; Argon routes to it, Neon and Hydrogen sit below. The term Gemini 4 Carbon sits in the middle, linked to Gemini 4 Argon, Gemini 4 Neon, Gemini 4 Hydrogen, Fairwind, Implicit caching.](https://lowob.com/assets/research/visuals/gemini-4-carbon-4.svg)

Gemini 4 Carbon is the top tier; Argon routes to it, Neon and Hydrogen sit below

Text version of this visual

- The term: Gemini 4 Carbon
- Related: Gemini 4 Argon: retired Dec 15, 2026; routes here
- Related: Gemini 4 Neon: faster, cheaper
- Related: Gemini 4 Hydrogen: everyday execution
- Related: Fairwind: cyber access program
- Related: Implicit caching: no explicit cache

## How did Gemini 4 come about?

Google unveiled Gemini 4 with Argon on September 30, 2026. Carbon went to cyber defenders in late October and reached general availability on November 10. It sits above Argon as the deep-reasoning tier, which is why requests moved up in price when Argon was retired and started routing to Carbon.

| Date | Milestone | Source |
| --- | --- | --- |
| December 13, 2023 | Gemini 1.0 (gemini-pro) released to the API | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 23, 2024 | Gemini 1.5 Pro and Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| June 17, 2025 | Stable Gemini 2.5 Pro and Flash | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 18, 2025 | Gemini 3 Pro Preview | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| September 30, 2026 | Gemini 4 unveiled with Argon | Axios, September 30, 2026 (press); Google's Gemini 4 Argon post |
| October 13, 2026 | Gemini 4 Argon GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| About October 27, 2026 | Carbon released to cyber defenders through the Fairwind Program | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) ("about two weeks earlier") |
| November 10, 2026 | Carbon GA; introductory $2 / $10 until November 30 | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| December 15, 2026 | Argon deprecated on the Gemini API; requests route to Carbon at $4 / $20 | [Impress Watch](https://forest.watch.impress.co.jp/docs/news/2161875.html), citing Google's December 1 release notes |

## What happened to Gemini 4 Argon?

Google deprecated Argon on the Gemini API on December 15, 2026, and requests to it now route to Carbon at Carbon's price. Google gave notice in its December 1 release notes, according to [Impress Watch](https://forest.watch.impress.co.jp/docs/news/2161875.html). The same report says Argon is still listed as generally available on Google's Gemini Enterprise Agent Platform until October 13, 2027, so check which service your code calls. The copy of [Google's deprecations list](https://ai.google.dev/gemini-api/docs/deprecations) that **lowob** could read dates from before the change, so look at the live page for your own account.

In practice, if your code calls gemini-4-argon on the Gemini API, you should expect those requests to bill at $4 / $20 since December 15. Arena's text board still shows an Argon score even though the Gemini API has retired it, so don't read that as proof it's still being served there.

You fix it the same way as any retirement, which means changing the model ID on purpose, retesting and comparing cost per task against gemini-4-neon. **lowob**'s [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) tracks other retirements on the way, and [the Carbon price news piece](https://lowob.com/news/gemini-carbon-price-doubles-amazon-ergo/) covers the earlier price change.

## What does Carbon cost?

Carbon costs $4 per million input tokens and $20 per million output tokens on the paid Gemini API, with implicit caching at $0.20. The introductory rate of $2 / $10 ended November 30, 2026. There's no free tier. If the work can wait, Batch and Flex bring it back down to $2 / $10, which puts the standard task below at $0.06.

These figures use **lowob**'s usual test job, which is 20,000 tokens in and 2,000 out at standard rates, leaving out caching and thinking tokens. They're worked out from list prices, with Anthropic's and OpenAI's confirmed December 20, 2026.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Gemini 4 Carbon | $4 / $20 | $0.12 |
| Gemini 4 Neon | $3 / $15 | $0.090 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |
| Claude Opus 5.6 and 5.5 | $4 / $20 | $0.12 |
| GPT-6.3 Astra | $8 / $40 | $0.24 |

![One standard task costs $0.12 on Carbon, the same as Claude Opus 5.5 and half of GPT-6.3 Astra. Bars: Gemini 4 Carbon 0.12; Gemini 4 Neon 0.09; Gemini 4 Hydrogen 0.045; Claude Opus 5.5 0.12; GPT-6.3 Astra 0.24.](https://lowob.com/assets/research/visuals/gemini-4-carbon-3.svg)

One standard task costs $0.12 on Carbon, the same as Claude Opus 5.5 and half of GPT-6.3 Astra

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Gemini 4 Carbon: $0.1200 [highlighted]
3. Gemini 4 Neon: $0.0900
4. Gemini 4 Hydrogen: $0.0450
5. Claude Opus 5.5: $0.1200
6. GPT-6.3 Astra: $0.2400

A hundred such tasks cost $12 on Carbon and $9 on Neon. Google says Neon costs 32% less per task than Carbon at the default setting. The list-price gap is 25%, so the rest of Google's figure depends on how many tokens each model spends, which **lowob** hasn't measured.

Put one date in your calendar. From January 12, 2027, Gemini 4 cache writes cost 1.25 times the base input rate, while cached reads stay at 0.05 times. On Carbon that's $5 per million tokens to write and $0.20 to read, so a prompt you reuse even once before the cache expires still comes out cheaper, and one you never reuse costs 25% more. Google says you can opt out of cache writes.

## What is Carbon best and worst at?

**Strongest at**

- **Coding and automation (Google's claim).** Google says Carbon ranks first on CursorBench 4.0, Perplexity's WANDR and Zapier's AutomationBench, at over 2x lower cost per task than the next-best external model. It also reports strong cybersecurity results.
- **Chat and writing preference (independent).** #2 on Arena's text board at 1,528, on data as of December 21, 2026, and first on its Creative Writing board at 1,545 on December 17. Arena scores come from crowd votes, so they tell you which answers people liked and not which were right. The [live board](https://arena.ai/leaderboard/text) has the current figure.

**Weakest at**

- **Token use (Google's account).** It uses more tokens than Argon, so a per-token price comparison understates the bill.
- **Prompt injection (Google's account).** Google calls robustness "still an area for improvement".
- **Price.** It's the most expensive Gemini 4 model per token, at a third more than Neon.

Arena has a separate board for agent work, which you can check at [arena.ai/leaderboard](https://arena.ai/leaderboard). If you want a third-party view of cost and capability, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/), since **lowob** doesn't republish its figures.

**lowob** hasn't tested this model **yet**.

## Carbon vs Neon vs Hydrogen: which one?

Start with Neon or Hydrogen, and only move up to Carbon where you can show the work needs it. Google says Neon costs less per task for most software and knowledge work, while Hydrogen is half Neon's token price and built for fast execution.

| Pick Carbon when | Skip Carbon when |
| --- | --- |
| The hardest long-horizon work in a Google stack | Most software and knowledge work: Neon costs less per task, per Google |
| You were on Argon and need its successor | Neon passes your own tests, since it costs 25% less per token |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| Gemini 4 Carbon | gemini-4-carbon | Google | November 10, 2026 (GA) | 4 Carbon | Gemini 4 Argon (retired), Neon, Hydrogen, Fairwind, implicit caching |

## What lowob would do

1. Search your code and logs for gemini-4-argon, and replace the ID with a model you've chosen on purpose.
2. Run 20 real tasks on Carbon and on Neon, then count the accepted outputs and price each run from your invoice.
3. Move only the tasks where Carbon wins to Carbon.
4. Put January 12, 2027 on your calendar if you use caching.
5. Read Google's data terms for your tier. On the paid tier, which is the only one Carbon has, prompts and responses are "not used to improve our products". **lowob** didn't read the Vertex AI terms.

## Common questions

### Is Gemini 4 Carbon on the free tier?

No. AI Studio lists it as not available on the free tier.

### Does Gemini 4 Carbon support explicit caching?

AI Studio lists Carbon's caching as implicit only. A third-party integration note (LiteLLM, checked November 28, 2026) says Gemini 4 models cache implicitly and return an error if you try to create an explicit cache.

### How much does Gemini 4 Carbon cost?

$4 per million input tokens and $20 per million output tokens on the paid Gemini API, with implicit caching at $0.20. Batch and Flex are half that, at $2 / $10.

### Is Gemini 4 Carbon better than Neon?

Google positions Carbon for the hardest long-horizon projects and Neon as the faster model that's cheaper per task, and **lowob** hasn't tested either.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Search your code for gemini-4-argon this week. If it's there, pick 20 real tasks and price them on Carbon and on Neon before you choose the replacement.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-gemini-4-carbon) Starts with a free one-hour consultation.

## Sources

- [Google: Gemini 4 Carbon now available](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [Gemini tool profile](https://lowob.com/cortex/tools/gemini/), [Gemini Enterprise](https://lowob.com/synapse/tools/gemini-enterprise/), [Google Workspace Gemini pricing](https://lowob.com/research/google-workspace-gemini-pricing-2027/)

Checked December 20, 2026, with Google's prices reread December 23. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Gemini 4 Carbon. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/gemini-4-carbon/](https://lowob.com/research/gemini-4-carbon/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Updated Carbon's Arena text score and added its first place on Arena's Creative Writing board.
- December 23, 2026: Added Carbon's Batch, Flex and Priority prices, which Google now lists, and confirmed the Argon retirement, which covers the Gemini API only.
- December 20, 2026: First published.
