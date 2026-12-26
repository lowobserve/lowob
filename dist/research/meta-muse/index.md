# Meta Muse models: Wonder and Spark

Source: https://lowob.com/research/meta-muse/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Meta's Muse API prices per 1M tokens: Muse Wonder $4 in, $20 out, Muse Spark 1.3 $1.25 in, $4.25 out. The $0.10 Contributor price ended Dec 16, 2026.

**Muse is Meta's family of AI models, offered through the Meta Model API as Muse Wonder (top tier), Muse Spark (current version 1.3) and the cheaper Muse Ember 1.1. Muse Spark also powers Meta's Muse personal agent, launched September 8, 2026.** Muse Wonder costs $4 in and $20 out per million tokens, Muse Spark costs $1.25 in and $4.25 out, and Muse Ember costs $0.07 in and $0.35 out. The $0.10 / $0.20 Contributor price on Spark is gone from the API. Meta removed those model IDs on December 16, 2026, and requests to them now fail.

**IN SHORT:** Meta sells its Muse models through an API, and in Standard mode it says your content isn't used for training. The cheap mode where you got a discount by handing over your data is now only in Muse Code subscriptions. **lowob** read these prices on Meta's page on December 23, 2026. The page itself carries no date, so confirm them before you budget.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker | Meta |
| Muse Wonder price | $4 in / $20 out per 1M tokens; cached input $0.20 ([Meta API pricing, read December 23, 2026](https://dev.meta.ai/docs/pricing-rate-limits)) |
| Muse Spark 1.3 price, Standard | $1.25 in / $4.25 out; cached input $0.15 ([Meta API pricing, read December 23, 2026](https://dev.meta.ai/docs/pricing-rate-limits)) |
| Muse Ember 1.1 price | $0.07 in / $0.35 out ([Meta API pricing, read December 23, 2026](https://dev.meta.ai/docs/pricing-rate-limits)) |
| Muse Spark 1.3 price, Contributor | Removed from the API on December 16, 2026. It was $0.10 in / $0.20 out in **lowob**'s stored copy of October 27, 2026 ([Meta API pricing](https://dev.meta.ai/docs/pricing-rate-limits)) |
| Agent launch | September 8, 2026, US ([Meta Newsroom](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)) |
| Arena Text | Muse Wonder #5, 1,514, data as of December 21, 2026 ([Arena](https://arena.ai/leaderboard/text)) |
| Context window, max output, modalities | Not published on the Meta page **lowob** read. A third-party listing gives Wonder a 1M-token context window ([**lowob**'s model comparison](https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/)), and Meta's own figure is not confirmed as of December 20, 2026 |
| Model release dates | Muse Wonder: October 12, 2026 ([Meta](https://about.fb.com/news/2026/10/introducing-muse-wonder-models/)). Spark: not confirmed |

## What are Meta's Muse models?

They're the models behind two things, a paid API and the Muse personal agent that Meta launched in the US on September 8, 2026. The agent is powered by Muse Spark, which Meta called "Meta's most capable model to date".

On the API you pick by model ID: `muse-wonder-1.0` or `muse-spark-1.3` (earlier 1.2 and 1.1 are still listed). There's also a cheaper model, `muse-ember-1.1`, at $0.07 in and $0.35 out. The two `-contributor` versions of Spark were removed on December 16, 2026 ([Meta API pricing](https://dev.meta.ai/docs/pricing-rate-limits)). Meta also sells Muse Image, Muse Video, Muse Voice Transcribe and SAM 3.1, and its API docs list Muse Spark Open and Muse Glimmer as open-weight, with no details on the pricing page. The license for Muse Spark Open only covers companies with up to $20 million in revenue, according to [The Batch](https://www.deeplearning.ai/the-batch/meta-releases-wonder-opens-spark/). **lowob** hasn't read Glimmer's.

Other Meta products share the name, which is where the mix-ups come from. The Muse agent app is a consumer product, Muse Code is a coding command-line tool you buy by subscription, and Meta One is a social-app subscription whose pages list no Muse agent allowance. **lowob**'s page on [Muse, Muse Code and Meta One](https://lowob.com/research/muse-vs-muse-code-vs-meta-one/) covers those subscriptions, while this one is about the API models.

## How did Muse come about?

Muse is the frontier model line Meta moved to after Llama, and it's what runs both the consumer agent and the paid API.

| Date | Milestone | Source |
| --- | --- | --- |
| September 8, 2026 | Muse agent launches in the US, powered by Muse Spark | [Meta Newsroom](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/) |
| September 15, 2026 | Meta One subscription announced (a separate product) | Meta, via **lowob**'s [Muse page](https://lowob.com/research/muse-vs-muse-code-vs-meta-one/) |
| October 12, 2026 | Muse Wonder announced | [Meta](https://about.fb.com/news/2026/10/introducing-muse-wonder-models/) |
| October 27, 2026 | Muse in Singapore | Meta Newsroom, via Meta's Muse post |
| December 7, 2026 | EU launch reported by the press | 9to5Mac, via **lowob**'s Muse page |
| December 16, 2026 | Contributor mode removed from the API | [Meta API pricing](https://dev.meta.ai/docs/pricing-rate-limits) |

Wonder, Spark 1.3 and the cheaper Ember 1.1 are the current token-priced models on Meta's API page, read December 23, 2026.

## What do they cost, and what is Contributor mode?

Contributor mode is a setting where you let Meta use "the prompts, code, files, and context you send, plus the model responses" to train future models, and you get more usage in return. Right now it's only available with a Muse Code subscription, where it's on by default and you can turn it off in settings. It used to be a lower-priced API option too, until Meta removed `muse-spark-1.3-contributor` and `muse-spark-1.2-contributor` on December 16, 2026 ([Meta API pricing](https://dev.meta.ai/docs/pricing-rate-limits)). In Standard mode, Meta says your content "is not used to train Meta models". The Muse agent's training setting is on by default and can be switched off, per Meta's help pages as summarized on **lowob**'s Muse page.

To compare costs, one standard **lowob** task is 20,000 tokens in and 2,000 out with no caching. It's arithmetic on list prices and not a measurement, and thinking tokens aren't counted.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Muse Wonder | $4 / $20 | $0.12 |
| Muse Spark 1.3, Standard | $1.25 / $4.25 | $0.034 |
| Muse Ember 1.1 | $0.07 / $0.35 | $0.0021 |
| Muse Spark 1.3, Contributor (ended December 16, 2026) | $0.10 / $0.20 | $0.0024 |
| Gemini 4 Carbon | $4 / $20 | $0.12 |

For scale, Claude Sonnet 5.6 at $2 / $10 costs $0.06 for the same task ([Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview)). Muse prices aren't on the groundcontrol models list, and Meta's page showed no Batch price.

If you were using Contributor mode for the price, look at Muse Ember 1.1 before you move everything to Spark in Standard mode. At $0.07 in and $0.35 out, the standard task above costs about $0.0021, which is a little under the $0.0024 that Contributor mode used to cost, and Meta says Standard mode doesn't train on your content. Moving the same work to Spark at $0.034 a task would make the bill about 14 times bigger. **lowob** hasn't tested Ember, so run 20 or 30 of your own prompts on both and only pay for Spark where Ember falls short.

![One standard task costs $0.12 on Muse Wonder and $0.0335 on Muse Spark 1.3 in Standard mode. Contributor mode cost $0.0024, about 14 times less than Standard, until Meta removed it from the API on December 16, 2026.](https://lowob.com/assets/research/visuals/meta-muse-3.svg)

Muse Spark in Contributor mode cost about 14 times less than Standard on the same task, until Meta removed it from the API on December 16, 2026

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Muse Wonder: $0.1200 [highlighted]
3. Muse Spark 1.3 (Standard): $0.0335 [highlighted]
4. Muse Spark 1.3 (Contributor, ended December 16, 2026): $0.0024
5. Gemini 4 Carbon: $0.1200

If your code still calls a contributor ID, it needs a new model. Before using the API on client data, check this:

```
Before using Meta Model API on client data: confirm the model ID has no
-contributor suffix. Contributor mode grants Meta training use.
```

## How do they rank?

Muse Wonder was #5 on Arena Text with 1,514, on data as of December 21, 2026 ([Arena](https://arena.ai/leaderboard/text)). That's a crowd vote on which answer people prefer, so it doesn't test accuracy. [Artificial Analysis](https://artificialanalysis.ai/) is a place to look for other independent rankings, though **lowob** doesn't copy its figures.

**Strongest at** chat preference, going by the independent Arena result above, and a mid price on Spark at $1.25 / $4.25.

**Weakest at** published specs, since Meta's pricing page lists no context or output limits. Everything else is untested, and **lowob** read no maker benchmarks.

**Pick** Wonder for chat-style output (#5 on Arena Text), Spark for a mid price, or Ember 1.1 if cost matters most and it holds up on your own prompts. **Skip it when** you need published context and output limits, or when the Contributor discount was the reason you were looking, since the API doesn't have it any more.

![Muse Wonder and Muse Spark connect to the Muse agent, Muse Code, the open-weight Muse Spark Open and Meta One. Contributor mode, which trains Meta's models, is now only in Muse Code.](https://lowob.com/assets/research/visuals/meta-muse-4.svg)

Muse models connect to Contributor mode, the Muse agent, Muse Code and open-weight siblings

Text version of this visual

- The term: Meta Muse models (Muse Wonder and Muse Spark)
- Related: Contributor mode: Muse Code only; trains Meta's models
- Related: Muse agent: consumer product
- Related: Muse Code: coding CLI
- Related: Muse Spark Open: open-weight
- Related: Meta One: social subscription

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| Muse (Meta) | muse-wonder-1.0; muse-spark-1.3 | Meta | September 8, 2026 (agent launch) | Wonder 1.0; Spark 1.3 | Contributor mode, Muse Code, Meta One, open-weight model |

## How does lowob plan to test it?

It hasn't been tested yet. The plan is five tasks from the groundcontrol skills library: humanize-ai-drafts, one-article-to-five-posts, fact-check-against-sources, social-calendar-month and research-a-prospect. Each gets the same input and skill text at the maker's default effort. **lowob** scores accepted without edits, minutes of fixing and dollars per accepted output over three runs, and reports the median. one-article-to-five-posts and social-calendar-month are good ones to try first.

## What lowob would do

1. Read Meta's API pricing page on the day you buy. **lowob** last read it on December 23, 2026, a week after Meta took Contributor mode off the API.
2. Search your code for any model ID ending in `-contributor` and replace it, because those calls now fail.
3. Prototype on non-sensitive text, and run the same prompts on Spark 1.3 and Ember 1.1 to see if the cheaper one is good enough.
4. Ask Meta for context and output limits before you plan anything long.

## Common questions

### Does Meta train on Muse API data?

Not in Standard mode, per Meta's API pricing page, and Contributor mode, which does allow training, was taken off the API on December 16, 2026. It's still part of Muse Code subscriptions, where it's on by default.

### What is Contributor mode?

It's a mode where you let Meta train future models on your prompts, your files and the model's responses, in exchange for more usage. It's now only available with a Muse Code subscription, and you can turn it off in settings. Standard mode doesn't train on your content, per Meta.

### How do Muse Wonder and Muse Spark rank?

Muse Wonder was #5 on Arena Text with 1,514, on data as of December 21, 2026. This page has no independent rank for Muse Spark.

### Are any Muse models open-weight?

Yes. Meta's API docs list Muse Spark Open and Muse Glimmer as open-weight. The Spark Open license only covers companies with up to $20 million in revenue, according to [The Batch](https://www.deeplearning.ai/the-batch/meta-releases-wonder-opens-spark/), so read the license before you use either one.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Run 20 or 30 of your own prompts through Ember 1.1 and Spark 1.3, count how many answers you'd use without edits, and bring the results to a call if you want help picking.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-meta-muse) Starts with a free one-hour consultation.

## Sources

- [Meta Model API pricing and rate limits](https://dev.meta.ai/docs/pricing-rate-limits), read December 23, 2026, with an earlier stored copy dated October 27, 2026
- [Meta Newsroom: Introducing the Muse personal AI agent](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/), read December 20, 2026
- [Arena text leaderboard](https://arena.ai/leaderboard/text), data as of December 21, 2026, as recorded in **lowob**'s [model comparison](https://lowob.com/research/ai-models-strengths-and-weaknesses-2027/)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [The Batch on Muse Wonder and Muse Spark Open](https://www.deeplearning.ai/the-batch/meta-releases-wonder-opens-spark/), read December 23, 2026
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related: [Muse vs Muse Code vs Meta One](https://lowob.com/research/muse-vs-muse-code-vs-meta-one/), [Claude, ChatGPT, Grok and Muse plans](https://lowob.com/research/claude-vs-chatgpt-vs-grok-vs-muse-plans/), [open-weight models](https://lowob.com/research/what-is-an-open-weight-model/), [context windows](https://lowob.com/research/what-is-a-context-window/), [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Meta Muse models: Wonder and Spark. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/meta-muse/](https://lowob.com/research/meta-muse/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Updated Muse Wonder's Arena score to December 21 data, added Muse Ember 1.1 to the cost table and picks, and added the revenue limit in the Muse Spark Open license.
- December 23, 2026: Meta removed the Contributor price from its API on December 16, 2026, so the prices, FAQ and advice now say so. Also corrected which model powers the Muse agent, and added Muse Ember 1.1.
- December 20, 2026: First published.
