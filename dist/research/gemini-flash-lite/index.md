# Gemini 3.5 Flash-Lite and 3.1 Flash-Lite

Source: https://lowob.com/research/gemini-flash-lite/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Gemini 3.5 Flash-Lite ($0.30 in, $2.50 out) and 3.1 Flash-Lite ($0.25 / $1.50) are Google's cheapest Gemini models. 3.1 may shut down from May 7, 2027.

<section id="answer">

**Gemini 3.5 Flash-Lite and Gemini 3.1 Flash-Lite are Google's lowest-cost Gemini large language models, built for high-throughput work.** 3.5 Flash-Lite (GA July 21, 2026) costs $0.30 in and $2.50 out per million tokens. 3.1 Flash-Lite (GA May 7, 2026) costs $0.25 in ($0.50 for audio) and $1.50 out. Google lists May 7, 2027 as the earliest possible shutdown date for 3.1 Flash-Lite, with 3.5 Flash-Lite as the named replacement.

</section>

**IN SHORT:** Flash-Lite is Google's budget tier for big piles of simple requests. The older 3.1 version is cheaper per token, but it has a shutdown date coming, so don't start new builds on it. Plan to move to 3.5 before May 2027, and expect your output bill to rise.

## Key facts

| Fact | Detail |
|---|---|
| Model IDs | gemini-3.5-flash-lite, gemini-3.1-flash-lite ([Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)) |
| Release dates | 3.5: July 21, 2026 GA. 3.1: May 7, 2026 GA, after a March 3, 2026 preview ([Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)) |
| 3.5 price | $0.30 in / $2.50 out per 1M tokens ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| 3.1 price | $0.25 in (text, image, video; $0.50 audio) / $1.50 out per 1M tokens ([Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)) |
| Batch and cache | 3.5: Batch $0.15 / $1.25, cache $0.03. 3.1: Batch $0.125 / $0.75, cache $0.025 ($0.05 audio) ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)) |
| 3.1 shutdown | Earliest possible date May 7, 2027; replacement gemini-3.5-flash-lite ([Google deprecations](https://ai.google.dev/gemini-api/docs/deprecations), via the **lowob** retirement calendar, checked December 13, 2026) |
| Free tier | Both have free tiers in the Gemini API; free-tier data is used to improve Google's products ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Input types | Text, image, video and audio in (audio priced separately on 3.1); text out |
| Context, max output, cutoff | Not confirmed on a Google page. Third-party lists show about 1M tokens in and 65,536 out |
| Where to run it | Gemini API; Vertex AI appears on a third-party list only |

## What are Gemini Flash-Lite models?

Flash-Lite is the cheapest, fastest tier of Gemini, made for bulk work: tagging, summarizing, classifying, short rewrites. Google calls 3.5 its "fastest, most cost-effective" 3.5 model for throughput.

The two versions aren't a simple old-and-new pair. 3.1 is older but cheaper on both input and output. 3.5 is newer and costs more.

A plain example: a podcast app tags each episode's topics straight from its audio with 3.1 Flash-Lite, at $0.50 per million audio input tokens. Another: a news app summarizes 100,000 headlines a day. Assuming 200 input and 100 output tokens per headline (**lowob**'s assumption), that's about $20 a day on 3.1 and about $31 on 3.5 at list prices.

Not to be confused with Gemini 3.8 Flash, the next tier up, or Nano Banana 2 Lite (gemini-3.1-flash-lite-image), an image model.

Visual: Gemini Flash-Lite is the budget tier below Flash, with 3.1 on a shutdown clock

- The term: Gemini 3.5 Flash-Lite and 3.1 Flash-Lite
- Related: Gemini 3.8 Flash: next tier up
- Related: Small language model: budget tier
- Related: Model deprecation: 3.1 earliest shutdown May 7, 2027
- Related: Batch API: half price

## How did Flash-Lite come about?

Google has offered a Lite tier since gemini-2.0-flash-lite went GA on February 25, 2025. The point is the cheapest, fastest Gemini for bulk work.

| Date | Milestone | Source |
|---|---|---|
| February 25, 2025 | gemini-2.0-flash-lite GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| July 22, 2025 | gemini-2.5-flash-lite | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| March 3, 2026 | 3.1 Flash-Lite preview | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 7, 2026 | 3.1 Flash-Lite GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| July 21, 2026 | 3.5 Flash-Lite GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 7, 2027 | 3.1 Flash-Lite earliest shutdown | [Google deprecations](https://ai.google.dev/gemini-api/docs/deprecations), via the **lowob** calendar |

Both are current. No price change is announced for either.

## What do they cost?

3.5 Flash-Lite costs $0.30 per million input tokens and $2.50 per million output tokens. 3.1 Flash-Lite costs $0.25 in (audio $0.50) and $1.50 out. 3.1 is cheaper on text input and on output, by about 17% and 40%.

Standard **lowob** task: 20,000 input and 2,000 output tokens, standard rates, no caching, thinking tokens not counted. List-price arithmetic only. Anthropic and OpenAI prices confirmed December 20, 2026.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Gemini 3.5 Flash-Lite | $0.30 / $2.50 | $0.011 |
| Gemini 3.1 Flash-Lite | $0.25 / $1.50 | $0.0080 |
| GPT-6 Luna | $0.10 / $0.50 | $0.0030 |
| Claude Haiku 5.5 | $0.10 / $0.50 (prompts up to 100K tokens) | $0.0030 |

Visual: One standard task costs $0.011 on 3.5 Flash-Lite and $0.0080 on 3.1, against $0.0030 on Luna and Haiku 5.5

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Gemini 3.5 Flash-Lite: $0.0110 [highlighted]
3. Gemini 3.1 Flash-Lite: $0.0080 [highlighted]
4. GPT-6 Luna: $0.0030
5. Claude Haiku 5.5: $0.0030
Both Flash-Lite versions cost about three times what Luna and Haiku 5.5 do on that task. Price isn't everything, and **lowob** hasn't tested quality, but if raw token cost is your only filter, the OpenAI and Anthropic small models are cheaper at list price.

Batch roughly halves the bill: $0.15 / $1.25 on 3.5 and $0.125 / $0.75 on 3.1.

## When does Gemini 3.1 Flash-Lite shut down?

Google lists May 7, 2027 as the earliest possible shutdown date, per **lowob**'s retirement calendar's December 13, 2026 check. "Earliest possible" means Google hasn't confirmed an exact date; it can't happen sooner but could come later. The replacement named is gemini-3.5-flash-lite.

What the move costs: output rises from $1.50 to $2.50 per million tokens, a 67% increase, and text input rises from $0.25 to $0.30. Follow [how to migrate off a deprecated AI model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/) and watch the [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/).

## What are they best and worst at?

**Strongest at**

- **Throughput and price (fact plus Google's claim).** These are the lowest Gemini prices on the groundcontrol list, and Google calls 3.5 its "fastest, most cost-effective" 3.5 model.

**Weakest at**

- **Not yet tested.** Neither model appears on Arena's visible boards, and **lowob** found no independent capability scores it can quote. For a third-party view, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/); its figures aren't republished here.

**lowob**'s planned tests are **not yet run**: triage-support-tickets, write-meta-titles-descriptions, code-open-text-responses, fact-check-against-sources and categorize-business-expenses.


| Pick Flash-Lite when | Skip Flash-Lite when |
|---|---|
| You make huge volumes of simple calls | You're starting a new build on 3.1 (shutdown possible from May 7, 2027) |
| You need audio input on a budget (3.1) | The task needs heavy reasoning |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Gemini Flash-Lite | gemini-3.5-flash-lite; gemini-3.1-flash-lite | Google | 3.5: July 21, 2026 | 3.5 | Gemini 3.8 Flash, small language model, Batch |

## What we'd do

1. Find every call to gemini-3.1-flash-lite.
2. Run 100 real prompts on gemini-3.5-flash-lite and mark each output accept or edit.
3. Recompute the monthly bill with output at $2.50 rather than $1.50, and with Batch if the work can wait.
4. Change the ID well before May 7, 2027.
5. Check Google's data terms for your tier. On the paid tier, prompts and responses are "not used to improve our products". Vertex AI terms weren't read.

## Common questions

### Does Flash-Lite support Batch?

Yes. 3.5 Batch is $0.15 / $1.25, and 3.1 Batch is $0.125 / $0.75.

### Which Flash-Lite is cheaper?

3.1 Flash-Lite, on output ($1.50 against $2.50) and on text input ($0.25 against $0.30). Audio input costs $0.50 on 3.1.

### When will Gemini 3.1 Flash-Lite shut down?

Google lists May 7, 2027 as the earliest possible shutdown date, with gemini-3.5-flash-lite as the replacement.

### Is Flash-Lite free?

Both have free tiers in the Gemini API, and free-tier data is used to improve Google's products.

## Sources

- [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/), [Gemini tool profile](https://lowob.com/cortex/tools/gemini/), [Google Workspace Gemini pricing](https://lowob.com/research/google-workspace-gemini-pricing-2027/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Gemini review 2027: is it worth it?](https://lowob.com/cortex/tools/gemini/)
- [Gemini Enterprise Review (2027)](https://lowob.com/synapse/tools/gemini-enterprise/)
- [Google Workspace Gemini Pricing for 2027: Which Plan Gets What, the AI Expanded Access Add-on, and the Current Promotion](https://lowob.com/research/google-workspace-gemini-pricing-2027/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
