# Gemini 3.5 Flash-Lite and 3.1 Flash-Lite

Source: https://lowob.com/research/gemini-flash-lite/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-24
Function: Strategy

> Summary: Gemini 3.5 Flash-Lite ($0.30 in, $2.50 out) and 3.1 Flash-Lite ($0.25 / $1.50) are Google's cheapest Gemini models. 3.1 may shut down from May 7, 2027.

**Gemini 3.5 Flash-Lite and Gemini 3.1 Flash-Lite are Google's lowest-cost Gemini large language models, built for high-throughput work.** 3.5 Flash-Lite (GA July 21, 2026) costs $0.30 in, audio included, and $2.50 out per million tokens. 3.1 Flash-Lite (GA May 7, 2026) costs $0.25 in ($0.50 for audio) and $1.50 out. Google lists May 7, 2027 as the earliest possible shutdown date for 3.1 Flash-Lite, with 3.5 Flash-Lite as the named replacement.

**IN SHORT:** Flash-Lite is Google's budget tier for big piles of simple requests. The older 3.1 version is cheaper per token for everything except audio input, but it has a shutdown date coming, so don't start new builds on it. Plan your move to 3.5 before May 2027, and expect your output bill to go up.

## Key facts

| Fact | Detail |
| --- | --- |
| Model IDs | gemini-3.5-flash-lite, gemini-3.1-flash-lite ([Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)) |
| Release dates | 3.5: July 21, 2026 GA. 3.1: May 7, 2026 GA, after a March 3, 2026 preview ([Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)) |
| 3.5 price | $0.30 in (text, image, video and audio) / $2.50 out per 1M tokens ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| 3.1 price | $0.25 in (text, image, video; $0.50 audio) / $1.50 out per 1M tokens ([Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)) |
| Batch and cache | 3.5: Batch $0.15 / $1.25, cache $0.03. 3.1: Batch $0.125 / $0.75, cache $0.025 ($0.05 audio) ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)) |
| 3.1 shutdown | Earliest possible date May 7, 2027; replacement gemini-3.5-flash-lite ([Google deprecations](https://ai.google.dev/gemini-api/docs/deprecations), via the **lowob** retirement calendar, checked December 13, 2026) |
| Free tier | Both have free tiers in the Gemini API; free-tier data is used to improve Google's products ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Input types | Text, image, video and audio in (audio priced separately on 3.1, same rate as text on 3.5); text out |
| Context, max output, cutoff | Not confirmed on a Google page. Third-party lists show about 1M tokens in and 65,536 out |
| Where to run it | Gemini API; Vertex AI appears on a third-party list only |

## What are Gemini Flash-Lite models?

Flash-Lite is the cheapest, fastest tier of Gemini, made for bulk work such as tagging, summarizing, classifying and short rewrites. Google calls 3.5 its "fastest, most cost-effective" 3.5 model for throughput.

It's not as simple as an old version and a better-priced new one. 3.1 is older but cheaper on text input and on output, while 3.5 is newer and costs more on both, but it's the cheaper one for audio input.

Say you run a podcast app that already uses 3.1 Flash-Lite to tag each episode's topics straight from its audio. That input costs $0.50 per million audio tokens, and on 3.5 it would be $0.30. Output costs $1.00 more per million on 3.5, so moving saves money as long as your output stays under a fifth of your audio input, which short tags should. Or say a news app summarizes 100,000 headlines a day. If each headline takes 200 input and 100 output tokens (**lowob**'s assumption), that's about $20 a day on 3.1 and about $31 on 3.5 at list prices.

Gemini 3.8 Flash is a different thing, since it's the next tier up, and so is Nano Banana 2 Lite (gemini-3.1-flash-lite-image), which is an image model.

![Gemini Flash-Lite is the budget tier below Flash, with 3.1 on a shutdown clock. The term Gemini 3.5 Flash-Lite and 3.1 Flash-Lite sits in the middle, linked to Gemini 3.8 Flash, Small language model, Model deprecation, Batch API.](https://lowob.com/assets/research/visuals/gemini-flash-lite-4.svg)

Gemini Flash-Lite is the budget tier below Flash, with 3.1 on a shutdown clock

Text version of this visual

- The term: Gemini 3.5 Flash-Lite and 3.1 Flash-Lite
- Related: Gemini 3.8 Flash: next tier up
- Related: Small language model: budget tier
- Related: Model deprecation: 3.1 earliest shutdown May 7, 2027
- Related: Batch API: half price

## How did Flash-Lite come about?

Google has offered a Lite tier since gemini-2.0-flash-lite went GA on February 25, 2025, and the point of it is to have the cheapest, fastest Gemini for bulk work.

| Date | Milestone | Source |
| --- | --- | --- |
| February 25, 2025 | gemini-2.0-flash-lite GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| July 22, 2025 | gemini-2.5-flash-lite | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| March 3, 2026 | 3.1 Flash-Lite preview | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 7, 2026 | 3.1 Flash-Lite GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| July 21, 2026 | 3.5 Flash-Lite GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 7, 2027 | 3.1 Flash-Lite earliest shutdown | [Google deprecations](https://ai.google.dev/gemini-api/docs/deprecations), via the **lowob** calendar |

Both are still current, and no price change has been announced for either one.

## What do they cost?

3.5 Flash-Lite costs $0.30 per million input tokens, audio included, and $2.50 per million output tokens. 3.1 Flash-Lite costs $0.25 in (audio $0.50) and $1.50 out. 3.1 is cheaper on text input and on output, by about 17% and 40%, while 3.5 is 40% cheaper on audio input.

Each row below prices a job of 20,000 input and 2,000 output tokens, which is the standard **lowob** task, at standard rates. There's no caching in it and thinking tokens aren't counted. It's arithmetic on list prices, and **lowob** confirmed the Anthropic and OpenAI ones on December 20, 2026.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Gemini 3.5 Flash-Lite | $0.30 / $2.50 | $0.011 |
| Gemini 3.1 Flash-Lite | $0.25 / $1.50 | $0.0080 |
| GPT-6 Luna | $0.10 / $0.50 | $0.0030 |
| Claude Haiku 5.5 | $0.10 / $0.50 (prompts up to 100K tokens) | $0.0030 |

![One standard task costs $0.011 on 3.5 Flash-Lite and $0.0080 on 3.1, against $0.0030 on Luna and Haiku 5.5. Bars: Gemini 3.5 Flash-Lite 0.011; Gemini 3.1 Flash-Lite 0.008; GPT-6 Luna 0.003; Claude Haiku 5.5 0.003.](https://lowob.com/assets/research/visuals/gemini-flash-lite-3.svg)

One standard task costs $0.011 on 3.5 Flash-Lite and $0.0080 on 3.1, against $0.0030 on Luna and Haiku 5.5

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Gemini 3.5 Flash-Lite: $0.0110 [highlighted]
3. Gemini 3.1 Flash-Lite: $0.0080 [highlighted]
4. GPT-6 Luna: $0.0030
5. Claude Haiku 5.5: $0.0030

On that task, 3.5 Flash-Lite costs about 3.7 times what Luna and Haiku 5.5 do, and 3.1 about 2.7 times. Price isn't everything, and **lowob** hasn't tested quality, but if raw token cost is your only filter, the OpenAI and Anthropic small models are cheaper at list price.

Batch roughly halves your bill, to $0.15 / $1.25 on 3.5 and $0.125 / $0.75 on 3.1.

## When does Gemini 3.1 Flash-Lite shut down?

Google lists May 7, 2027 as the earliest possible shutdown date, according to the December 13, 2026 check in **lowob**'s [retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/). "Earliest possible" means Google hasn't set an exact date, so it could come later than that. The named replacement is gemini-3.5-flash-lite.

If you move, output goes from $1.50 to $2.50 per million tokens, a 67% increase, and text input goes from $0.25 to $0.30, while audio input drops from $0.50 to $0.30. Follow [how to migrate off a deprecated AI model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/) and keep an eye on the [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/).

## What are they best and worst at?

**Strongest at**

- **Throughput and price (fact plus Google's claim).** These are the lowest Gemini prices on the groundcontrol list, and Google calls 3.5 its "fastest, most cost-effective" 3.5 model.

**Weakest at**

- **Not yet tested.** Neither model appears on Arena's visible boards, and **lowob** found no independent capability scores it can quote. [Artificial Analysis](https://artificialanalysis.ai/) has a current third-party ranking, though its figures aren't republished here.

**lowob**'s planned tests are **not yet run**. They are triage-support-tickets, write-meta-titles-descriptions, code-open-text-responses, fact-check-against-sources and categorize-business-expenses.

| Pick Flash-Lite when | Skip Flash-Lite when |
| --- | --- |
| You make huge volumes of simple calls | You're starting a new build on 3.1 (shutdown possible from May 7, 2027) |
| You need audio input on a budget (3.5 is the cheaper one, at $0.30) | The task needs heavy reasoning |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| Gemini Flash-Lite | gemini-3.5-flash-lite; gemini-3.1-flash-lite | Google | 3.5: July 21, 2026; 3.1: May 7, 2026 | 3.5 | Gemini 3.8 Flash, small language model, Batch |

## What lowob would do

1. Find every call to gemini-3.1-flash-lite.
2. Run 100 real prompts on gemini-3.5-flash-lite, and mark each output as accept or edit.
3. Recompute your monthly bill with output at $2.50 rather than $1.50, and use Batch pricing if the work can wait.
4. Change the ID well before May 7, 2027.
5. Check Google's data terms for your tier. On the paid tier, prompts and responses are "not used to improve our products", but on the free tier they are used. **lowob** hasn't read the Vertex AI terms.

## Common questions

### Does Flash-Lite support Batch?

Yes, Batch is $0.15 / $1.25 on 3.5 and $0.125 / $0.75 on 3.1.

### Which Flash-Lite is cheaper?

3.1 Flash-Lite is cheaper on output ($1.50 against $2.50) and on text input ($0.25 against $0.30). For audio input it's the other way around, at $0.50 on 3.1 and $0.30 on 3.5.

### When will Gemini 3.1 Flash-Lite shut down?

Google lists May 7, 2027 as the earliest possible shutdown date, with gemini-3.5-flash-lite as the replacement.

### Is Flash-Lite free?

Both have free tiers in the Gemini API, and what you send on the free tier is used to improve Google's products.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Count your monthly output tokens on gemini-3.1-flash-lite and multiply by the extra $1.00 per million you'd pay on 3.5. That's most of what the move will cost you.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-gemini-flash-lite) Starts with a free one-hour consultation.

## Sources

- [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/), [Gemini tool profile](https://lowob.com/cortex/tools/gemini/), [Google Workspace Gemini pricing](https://lowob.com/research/google-workspace-gemini-pricing-2027/)

Checked December 20, 2026, with Google's prices reread December 23 and its audio rates December 24. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Gemini 3.5 Flash-Lite and 3.1 Flash-Lite. **lowob**. Published December 20, 2026, updated December 24, 2026. [https://lowob.com/research/gemini-flash-lite/](https://lowob.com/research/gemini-flash-lite/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 24, 2026: Added that 3.5 Flash-Lite charges the same $0.30 for audio as for text, which makes it cheaper than 3.1 for audio input.
- December 23, 2026: Added the 3.1 release date to the names table and reread Google's prices, which haven't changed.
- December 20, 2026: First published.
