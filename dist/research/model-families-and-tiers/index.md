# Model Families and Tiers: What Flagship, Mid and Small Mean

Source: https://lowob.com/research/model-families-and-tiers/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: A model tier ranks AI models in a family by capability, speed and price. Flagship, mid and small tiers at three makers, with Dec 2026 prices.

**A model family is a maker's set of related AI models sold under one brand and generation, and a model tier is a model's rank inside that family by capability, speed and price.** Most makers sell a top model for hard work, a middle model for everyday work and a small, fast model for high-volume tasks. Tier names are not standardized, so the same word means different things at different makers. On December 20, 2026, list input prices per million tokens ran from $0.10 for the smallest Anthropic and OpenAI tiers to $8 for their flagships, an 80-fold gap.

**IN SHORT:** AI companies sell their models in sizes, with a big, costly one for hard jobs and a small, cheap, fast one for easy jobs, and the tier is that size. Compare tiers by price and by your own test results, not by name.

## Key facts

| Field | Value |
| --- | --- |
| Term | Model family and model tier |
| Also called | Model lineup, model line, size class, good-better-best |
| Created by | No single creator. Anthropic's Claude 3 family, announced March 4, 2024, is a clear example of three-tier naming; who copied whom **lowob** hasn't confirmed ([Anthropic](https://www.anthropic.com/news/claude-3-family)) |
| First released | March 4, 2024: Claude 3 Haiku, Sonnet and Opus, per Anthropic ([Anthropic](https://www.anthropic.com/news/claude-3-family)) |
| Current state* | Anthropic: Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5 ([Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview)). OpenAI: GPT-6.3 Astra, 6.2 Sol, 6.1 Terra, 6 Luna ([OpenAI docs](https://developers.openai.com/api/docs/models)). Google: the Gemini 4 family plus Gemini 3.8 Flash and 3.5 Flash-Lite ([groundcontrol by **lowob**](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Standard body | None. Tiers are a commercial convention, not a standard |
| Related terms | Flagship, frontier model, small language model, model routing, model version |
| Price gap, Anthropic* | Fable 5.2 at $8 input and $40 output vs Haiku 5.5 at $0.10 and $0.50 per million tokens: 80x on both, for prompts up to 100K tokens ([Claude pricing](https://claude.com/pricing)) |
| Price gap, OpenAI* | GPT-6.3 Astra at $8 and $40 vs GPT-6 Luna at $0.10 and $0.50 per million tokens: 80x on both ([OpenAI pricing](https://developers.openai.com/api/docs/pricing)) |
| Context window | 1 million tokens for all four current Anthropic models ([Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Checked | December 23, 2026 for Anthropic's lineup, December 20, 2026 for the rest |

*Rows marked with an asterisk change fastest. Recheck those first.

## How it came about

Model tiers grew out of the simple fact that a bigger model usually costs more to run, so makers sell more than one size. The dated record **lowob** can source is short.

| Date | Milestone | Source |
| --- | --- | --- |
| May 28, 2020 | The GPT-3 paper reports results across several model sizes, up to 175 billion parameters, which set the idea that capability rises with size. **lowob** didn't read the full list of smaller sizes. | [Brown et al., arXiv:2005.14165](https://arxiv.org/abs/2005.14165) |
| Mar 4, 2024 | Anthropic announces Claude 3 as three models: Haiku, its fastest and most compact; Sonnet; and Opus, the most capable. | [Anthropic](https://www.anthropic.com/news/claude-3-family) |
| Dec 2026 | OpenAI lists four GPT-6 tiers (Astra, Sol, Terra, Luna) with one-line positioning. Anthropic lists four models, with Fable 5.2 above Opus 5.6, which replaced Opus 5.5 on December 21, 2026. | [OpenAI docs](https://developers.openai.com/api/docs/models), [Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview), [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |
| Dec 15, 2026 | Google's Gemini 4 Argon is retired on the Gemini API and its requests go to Gemini 4 Carbon, one more sign that tier names change as often as models. | [groundcontrol by **lowob**](https://lowob.com/research/ground-control/prices/) |

How other makers adopted the flagship, mid and small ladder between 2023 and 2025 is not confirmed here, because **lowob** didn't read those launch posts.

**Where it stands today (December 23, 2026):** Right now tiers are the main way buyers choose a model, and if you're comparing across makers, go by price and not by name. Lineups change every few months. Anthropic replaced both its Opus and Sonnet tiers on December 21, 2026 and kept the prices the same, so the Key facts table is the part to recheck.

![Term map: model tier in the center, linked to flagship, mid, small, version, small language model, routing, frontier model and context window.](https://lowob.com/assets/research/visuals/model-families-and-tiers-1.svg)

A tier is a rung on a maker's price ladder, and routing chooses the rung per request

Text version of this visual

- The term: Model family and model tier
- Related: Flagship: top tier: hardest tasks, highest price
- Related: Mid tier: everyday work, balanced
- Related: Small tier: high volume, lowest price
- Related: Model version: a release inside a tier (Sonnet 5.6 vs 5.5)
- Related: Small language model: a size class, not a price tier
- Related: Model routing: picks a tier per request
- Related: Frontier model: usually the flagship tier
- Related: Context window: often equal across tiers now

## What is a model family?

A family is the set of models a maker releases together under one name and generation, such as Claude 3 or GPT-6. The members are related but differ in size, speed and price. OpenAI's GPT-6 family, for example, has four models named Astra, Sol, Terra and Luna.

A family isn't a product, though. ChatGPT and Claude are products that run models from a family.

## What is a model tier?

A tier is a model's rank inside its family. The usual pattern is a flagship for the hardest work, a mid tier for everyday work and a small tier for simple tasks you run in high volume, though Anthropic and OpenAI each have four models right now. It isn't the same as a model version, which is the release number (the 5.6 in Sonnet 5.6), and a new version can move a model to a new price.

## What do flagship, mid and small mean at each maker?

The names differ, and the lineups are not all the same shape. This table shows what each maker's own pages say, with prices read on December 23, 2026 for Anthropic and December 20, 2026 for OpenAI.

| Maker | Tier (as the maker positions it) | Model | Input / output per million tokens |
| --- | --- | --- | --- |
| Anthropic | Top: demanding reasoning and long-horizon agentic work | Fable 5.2 | $8 / $40 |
| Anthropic | Long-running agentic coding and knowledge work | Opus 5.6 | $4 / $20 |
| Anthropic | Best combination of speed and intelligence | Sonnet 5.6 | $2 / $10 |
| Anthropic | High-volume, latency-sensitive tasks | Haiku 5.5 | $0.10 / $0.50 for prompts up to 100K tokens; $0.50 / $2.50 above |
| OpenAI | Flagship, for the hardest projects | GPT-6.3 Astra | $8 / $40 (prompts over 272K tokens: $16 / $60 for the whole request) |
| OpenAI | Everyday model, from coding to powering agents at scale | GPT-6.2 Sol | $2 / $10 |
| OpenAI | Fast, efficient visual reasoning | GPT-6.1 Terra | $1 / $5 |
| OpenAI | Most efficient, focused high-volume tasks | GPT-6 Luna | $0.10 / $0.50 |

Sources: [Anthropic docs](https://platform.claude.com/docs/en/about-claude/models/overview), [Claude pricing](https://claude.com/pricing), [OpenAI docs](https://developers.openai.com/api/docs/models) and [OpenAI pricing](https://developers.openai.com/api/docs/pricing).

Notice that OpenAI's lineup isn't a clean set of three. Terra is described by its visual reasoning instead of its rank, and Sol is pitched as the everyday model even though Terra and Luna both cost less. That's what "names aren't standardized" means in practice.

## How much do other makers' tiers cost?

Google and Mistral prices below come from groundcontrol, checked December 14 to 15, 2026. Google's launch posts put [Gemini 4 Carbon](https://lowob.com/research/gemini-4-carbon/) at the top for the deepest reasoning, [Neon](https://lowob.com/research/gemini-4-neon/) below it as the faster frontier model, and [Hydrogen](https://lowob.com/research/gemini-4-hydrogen/) as the everyday one. **lowob** couldn't read Google's live models page, so go by the launch posts for now.

| Maker | Model | Input / output per million tokens |
| --- | --- | --- |
| Google | Gemini 4 Carbon | $4 / $20 |
| Google | Gemini 4 Neon | $3 / $15 |
| Google | Gemini 4 Hydrogen | $1.50 / $7.50 |
| Google | Gemini 3.8 Flash and 3.6 Flash | $0.75 / $3.75, doubling on January 1, 2027 |
| Google | Gemini 3.5 Flash-Lite | $0.30 / $2.50 |
| Google | Gemini 3.1 Flash-Lite | $0.25 / $1.50 |
| Mistral | Large 4 | $0.70 / $2.10 |
| Mistral | Small 4 | $0.15 / $0.60 |
| Mistral | Ministral 3 14B, 8B and 3B | $0.20, $0.15 and $0.10 (input and output the same) |

Source: [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/). The Gemini Flash price doubling is the first thing that'll put this page out of date.

## Is a small tier the same as a small language model?

No. A small tier is a product label in a maker's lineup, like Haiku or Luna, so it tells you where the model ranks on price. A small language model is a size class, often under about 10 billion parameters, that can run on your own hardware. **lowob** covers that one in [what is a small language model?](https://lowob.com/research/what-is-a-small-language-model/)

## How do you pick a tier for a task?

Start small and only move up when your own test fails. Here's how that works:

```
Tier test (run before you choose):
1. Write 30 real tasks with the answer you would accept.
2. Run all 30 on the small, mid and flagship tier of one maker.
3. Pick the cheapest tier that passes at least 28 of 30.
4. Write down the model ID and the date. Re-run when the maker changes prices or retires a model.
```

![Decision tree: try the small tier first, then mid, then flagship, moving up only when your own test set fails.](https://lowob.com/assets/research/visuals/model-families-and-tiers-2.svg)

Pick the smallest tier that passes your own test

Text version of this visual

- Start on the small tier; move up only when your test fails.

The saving is large. Take Quillmoor, **lowob**'s 12-person example company, with a support inbox that gets 5,000 emails a day. Sorting them is easy work. Assume 1,000 input and 100 output tokens per email (an assumption, not a measurement). On Haiku 5.5 that's about $0.00015 an email, or $0.75 a day. Only the 50 angry or complicated emails go to Fable 5.2, at about $0.012 each, or $0.60 a day. Total: $1.35. Sending all 5,000 to Fable 5.2 would be about $60 a day. Whether Haiku can sort your emails well enough is something only your test can say. It's not yet tested by **lowob**.

For the head-to-head method, see [how to compare two AI models on your own tasks](https://lowob.com/research/how-to-compare-two-ai-models-on-your-own-tasks/). For why the cheapest sticker price isn't always the cheapest bill, see [a cheaper AI model is not always the cheaper choice](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/).

## How often do tiers change?

Every few months, as makers release new versions and rename or retire old ones. Google retired Gemini 4 Argon on the Gemini API on December 15, 2026 and now routes those requests to Gemini 4 Carbon. So pin the exact model ID in your code and keep an eye on each maker's deprecation page.

## Where do routing and cost tradeoffs fit?

Routing means you pick a tier for each request instead of one for the whole company. The tiers are what you're choosing between, and [model routing](https://lowob.com/research/what-is-model-routing/) is how you decide which to use each time. Cost per request then follows [AI inference cost](https://lowob.com/research/what-is-ai-inference-cost/).

If you want an outside view of which models lead on public benchmarks, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/). **lowob** doesn't repeat its scores here.

## What lowob would do

1. List the three or four tasks your team runs most often with AI.
2. For each, write 30 real examples with the answer you'd accept.
3. Run them on the small, mid and flagship tiers of one maker, and record the cost and how many pass.
4. Choose the cheapest tier that passes, and only send the failures up to a bigger one.
5. Save the model ID and today's date in your notes.
6. Recheck on January 20, 2027, and whenever a maker announces a price change.

## Common questions

### What are the tiers of AI models?

Most makers sell a flagship, a mid tier and a small tier. Anthropic's December 2026 lineup has four: Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5.

### Is the flagship always the best choice?

No. It costs more and it's usually slower, so only use it for the tasks a cheaper tier fails on your own test.

### Do tier names mean the same at every maker?

No, names aren't standardized, so compare by price and your own test results.

### How much cheaper is a small tier?

At Anthropic and OpenAI the flagship costs 80 times as much per token as the smallest tier, on both input and output. At Anthropic that only holds for prompts up to 100K tokens. Above that Haiku 5.5 goes up to $0.50 and $2.50, and the gap drops to 16 times.

In this series · AI terms

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Collect 30 real examples of the AI task you run most, each with the answer you'd accept, and try them on the smallest tier first. Bring the ones it got wrong to a call, and you can figure out whether a bigger model is worth paying for.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-model-families-and-tiers) Starts with a free one-hour consultation.

## Sources

- [Anthropic, Introducing the Claude 3 model family](https://www.anthropic.com/news/claude-3-family), March 4, 2024
- [Anthropic docs, Models overview](https://platform.claude.com/docs/en/about-claude/models/overview), read December 23, 2026, and [Claude Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), December 21, 2026
- [Claude pricing](https://claude.com/pricing) and [Anthropic pricing docs](https://platform.claude.com/docs/en/about-claude/pricing), confirmed December 20, 2026
- [OpenAI docs, Models](https://developers.openai.com/api/docs/models) and [OpenAI pricing](https://developers.openai.com/api/docs/pricing), December 20, 2026
- [Brown et al., Language Models are Few-Shot Learners, arXiv:2005.14165](https://arxiv.org/abs/2005.14165)
- [groundcontrol AI prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- [Artificial Analysis](https://artificialanalysis.ai/)

Book **lowob** SYNAPSE to match tiers to your tasks: [lowob.com/contact/?offer=synapse](https://lowob.com/contact/?offer=synapse).

*Checked December 20, 2026. By* ***lowob*** *RESEARCH.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). Model Families and Tiers: What Flagship, Mid and Small Mean. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/model-families-and-tiers/](https://lowob.com/research/model-families-and-tiers/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Added which Gemini 4 model is Google's top, middle and everyday tier, and how the price gap shrinks on long prompts.
- December 23, 2026: Updated Anthropic's lineup to Opus 5.6 and Sonnet 5.6, which launched on December 21, 2026 at the same prices.
- December 20, 2026: First published.
