# Claude Sonnet 5.5

Source: https://lowob.com/research/claude-sonnet-5-5/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Claude Sonnet 5.5, released Sept 28, 2026: $2 in, $10 out per 1M tokens, 1M context. Sonnet 5.6 replaced it on December 21, 2026. Dated facts and evidence.

**Claude Sonnet 5.5 is Anthropic's previous Sonnet model. Claude Sonnet 5.6 replaced it on December 21, 2026 at the same price, $2 per million input tokens and $10 per million output tokens, so use 5.6 for new work.** Sonnet 5.5 came out on September 28, 2026. It reads text and images and writes text, with a 1 million token context window (how much it can take in at once) and up to 128,000 output tokens. Anthropic says its output is more than 30% faster than Sonnet 5's.

**IN SHORT:** Sonnet is Anthropic's fast, mid-priced model for everyday work, at half the price of Opus. Version 5.5 still works, and 5.6 scores higher on Anthropic's tests but can use more tokens per job, so check your cost per task when you switch. **lowob** hasn't tested either.

**lowob** sells no model and doesn't favor a vendor here. Claims from a maker are labeled that way, independent results carry a date, and if there's no evidence for something, it reads "not yet tested by **lowob**".

## Key facts

| Field | Value |
| --- | --- |
| Term | Claude Sonnet 5.5 (API ID `claude-sonnet-5-5`) |
| Also called | Sonnet |
| Created by | Anthropic |
| First released | September 28, 2026 ([Anthropic](https://www.anthropic.com/news/claude-sonnet-5-5)) |
| Current version | Sonnet 5.6, released December 21, 2026. This page covers 5.5 |
| Status | Available, replaced as the newest Sonnet by [Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |
| Positioning | At launch, Anthropic's best combination of speed and intelligence ([models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Context window and max output | 1M tokens in; 128K tokens out ([models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Modalities | In: text, image. Out: text |
| API price | $2 in / $10 out per 1M tokens ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing); matches the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch and cache | Batch $1 / $5. Cache write $2.50 (5-minute) or $4 (1-hour); cache hit $0.10 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Fast mode | None listed on Anthropic's pricing page |
| Where to run it | Claude API, and per Anthropic also AWS, Google Cloud and Azure. Check each cloud's catalog for the model ID and price |
| Knowledge cutoff | June 2026 |
| Data and retention | Available with zero data retention, per Anthropic |
| Related terms | Sonnet 5.6, Sonnet 5, Opus 5.6, Haiku 5.5, prompt caching, effort setting |
| Checked | December 23, 2026 |

## What is Claude Sonnet 5.5?

Claude Sonnet 5.5 is a model for work you can describe clearly and want done quickly, and it sits in the faster, cheaper tier below Opus.

Anthropic says its output is 30% or more faster than Sonnet 5's, and that tasks cost up to 30% less because it uses fewer tokens. **lowob** hasn't measured either claim.

Say an ops lead asks it to turn a messy CSV of weekly orders into a clean summary table with formulas. The job is clear and repeats every week, so there's no reason to pay Opus rates, which are double.

## What changes if you move to Sonnet 5.6?

You pay the same token price and the scores go up, but each job can use more tokens. The numbers below are Anthropic's, from [its launch page](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6):

| What | Sonnet 5.5 | Sonnet 5.6 |
| --- | --- | --- |
| Model ID | `claude-sonnet-5-5` | `claude-sonnet-5-6` |
| Price per 1M tokens | $2 in / $10 out | $2 in / $10 out |
| FrontierCode 2.0 at medium effort (a coding test) | 15% | 47% |
| Cost of one FrontierCode run at medium effort | $0.37 | $0.59 |
| Thinking | Can be switched off | Always on |

So at medium effort one run costs about 60% more. If you set effort to Low, Sonnet 5.6 still scores 42% on that test, at $0.48 a run, and in Claude Code Anthropic says it uses about 10% more than 5.5 at the default setting.

Several things can break when you move. A request that turns thinking off now returns an error, so set effort to Low and raise `max_tokens` instead. If your request never mentions thinking, it ran without it on 5.5 and runs with it on 5.6, with no error to warn you. Forced tool choice and settings such as `temperature` now return errors too, and default effort drops from High to Medium ([migration guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide)). Structured outputs, which are answers forced into a fixed format, also no longer guarantee a match, so check the format in your own code ([Claude changelog](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6)).

## How did Sonnet 5.5 come about?

Anthropic released Sonnet 5.5 on September 28, 2026, six days after Opus 5.5. It raised scores and speed while keeping Sonnet 5's price, and it cut cache-read prices in half.

| Date | Milestone | Source |
| --- | --- | --- |
| Mar 4, 2024 | Claude 3 Sonnet, the first Sonnet | Anthropic SDK changelog |
| Before Sep 2026 | Sonnet 5 ships at $2 / $10 | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview) |
| Sep 28, 2026 | Sonnet 5.5 launches with 30%+ faster output, and cache reads drop to $0.10 | [Anthropic](https://www.anthropic.com/news/claude-sonnet-5-5) |
| Nov 30, 2026 | `claude-sonnet-4-5` retires on the Claude API; Sonnet 5.5 was the named replacement | [**lowob** retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) (checked December 13, 2026) |
| Dec 21, 2026 | Sonnet 5.6 launches at the same $2 / $10 | [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |

Right now Sonnet 5.5 is still available, one version behind, and Sonnet 5 and Sonnet 4.6 are still listed. Sonnet 4.5 retired from the Claude API on November 30, 2026, though **lowob**'s calendar says it's still on Bedrock.

## What does it cost?

You pay $2 per million input tokens and $10 per million output tokens, the same as for Sonnet 5 and Sonnet 5.6. Cache reads, the discounted rate for text you send again, are $0.10, half what Sonnet 5 charged, and Batch jobs that wait in a queue cost $1 / $5.

The table below prices **lowob**'s standard task, 20,000 tokens in and 2,000 out at list price with no caching. Your real tasks will cost more, since thinking tokens bill as output and aren't counted here. This is arithmetic from list prices and not a measurement.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |
| Claude Opus 5.5 | $4 / $20 | $0.12 |
| Claude Haiku 5.5 | $0.10 / $0.50 | $0.0030 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |

Sonnet 5.6 costs the same as Sonnet 5.5 here, and Opus 5.6 the same as Opus 5.5. Haiku 5.5's rate applies to prompts up to 100,000 tokens; see [its profile](https://lowob.com/research/claude-haiku-5-5/) for the higher tier. Sources: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/).

![One standard task, 20,000 tokens in and 2,000 out. Bars: Claude Sonnet 5.5 $0.06, Claude Opus 5.5 $0.12, Claude Haiku 5.5 $0.003, GPT-6.2 Sol $0.06, Gemini 4 Hydrogen $0.045.](https://lowob.com/assets/research/visuals/claude-sonnet-5-5-3.svg)

One standard task: 20,000 tokens in, 2,000 out

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Claude Sonnet 5.5: $0.0600 [highlighted]
3. Claude Opus 5.5: $0.1200
4. Claude Haiku 5.5: $0.0030
5. GPT-6.2 Sol: $0.0600
6. Gemini 4 Hydrogen: $0.0450

## What is it best and worst at?

**Strongest at**

- **Clear coding and computer tasks (maker claim).** 70.6% on Terminal-Bench 4.0, a test of work in a command line (Sonnet 5: 10.3%), 80.1% on OSWorld 2.1, a test of operating a computer, and 55.5% on CursorBench 4.0 (Anthropic, September 28, 2026).
- **Office documents (maker claim).** Anthropic notes it's strong at polished documents, slides and spreadsheets and has a good eye for design.
- **Agent tasks (independent).** #9 on [Arena's Agent Arena Index](https://arena.ai/leaderboard) at Max effort, score 1,291, read December 23, 2026. Sonnet 5.6 is #5 at 1,344.

**Weakest at**

- **Complex, open-ended work (maker).** Anthropic says Opus 5.5 is clearly stronger here.
- **Max effort can underperform (maker).** It scored lower than Xhigh on FrontierCode, because some runs made edits nobody asked for or ran out of time, so try more than one effort setting.
- **False flags (maker).** Biology safeguards may wrongly flag some microbiology and virology requests. Higher-risk cyber requests fall back to Sonnet 5.

The [Artificial Analysis models leaderboard](https://artificialanalysis.ai/leaderboards/models) is another independent view worth a look. Its terms bar republishing, so you won't find its scores repeated here.

## Sonnet 5.5 vs Opus 5.5 vs Haiku 5.5

Use Sonnet for clear, everyday jobs, Opus for open-ended ones and Haiku for bulk sorting. For anything new, that means Sonnet 5.6, Opus 5.6 and Haiku 5.5.

| Stay on Sonnet 5.5 when | Move on when |
| --- | --- |
| Your cost per task is tight and Sonnet 5.6's extra tokens would push it up | You're starting something new: Sonnet 5.6 has the same token price |
| You rely on structured outputs that must match your format | The project is long and ambiguous: use Opus 5.6 |
| You call it with thinking switched off, which Sonnet 5.6 rejects | You run millions of classification calls: use Haiku 5.5 |

The names are easy to mix up, and Sonnet 5.6, 5.5 and 5 share a price but are different models. On Terminal-Bench 4.0, Sonnet 5.5 scored above Opus 5.5 in Anthropic's own table (70.6% against 66.4%), though that's one test, and Anthropic still rated Opus stronger on complex, open-ended work.

For matching skills, [write-a-qbr](https://lowob.com/research/ground-control/skills/write-a-qbr/) covers finished docs, [spreadsheet-formula-helper](https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/) helps with spreadsheets, [support-reply-drafts](https://lowob.com/research/ground-control/skills/support-reply-drafts/) writes grounded replies at volume, and [humanize-ai-drafts](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/) cleans up tone.

Sonnet 5.6 rejects the `between_tools` setting, so if you've moved, start at Low or Medium effort there. For Sonnet 5.5, this is Anthropic's effort tip from September 28, 2026:

```
Effort tip (Anthropic, Sept 28, 2026): if you ran Sonnet with thinking off,
switch to the new between_tools setting. Test Xhigh before Max: Max scored
lower on FrontierCode in Anthropic's own runs.
```

See also [Claude Opus 5.5](https://lowob.com/research/claude-opus-5-5/) and [Claude Haiku 5.5](https://lowob.com/research/claude-haiku-5-5/).

## Where can you run it?

It's available on the Claude API, and Anthropic says it's on all platforms, including AWS, Google Cloud and Azure. Check Bedrock, Vertex AI or Azure for the model ID and price before you plan around one.

## What lowob would do

1. Pick one repeated, well-scoped task, such as a weekly report or small bug fixes.
2. Run it on Sonnet 5.6 at Low effort and on Opus 5.6, with the same checklist.
3. Keep Sonnet if both pass, since its tokens cost half as much. Compare the cost per finished task too.
4. Raise the effort setting only if the work fails your checklist.
5. If you still call Sonnet 4.5 on the Claude API, move now, because it retired there on November 30, 2026. Go straight to Sonnet 5.6.

## Common questions

### Is Claude Sonnet 5.5 better than Opus 5.5 at coding?

On one Anthropic benchmark, Terminal-Bench 4.0, Sonnet 5.5 scored 70.6% to Opus 5.5's 66.4%. Anthropic still says Opus 5.5 is clearly stronger at complex, open-ended work, and Sonnet costs half as much per token.

### How much does Claude Sonnet 5.5 cost?

$2 per million input tokens and $10 per million output tokens. Cache reads are $0.10, and Batch is $1 / $5 (Anthropic pricing, read December 23, 2026).

### Is Sonnet 5.5 faster than Sonnet 5?

Anthropic states its output is 30% or more faster than Sonnet 5's, and tasks cost up to 30% less because it uses fewer tokens.

### Does Sonnet 5.5 have a fast mode?

No. Anthropic's pricing page doesn't list a fast mode for Sonnet 5.5.

### What is Sonnet 5.5's context window?

1 million tokens, with up to 128,000 output tokens.

### Is Sonnet 5.5 on Bedrock?

Anthropic notes it's on all platforms, including AWS. Check the Bedrock catalog for the model ID and price.

### Did Sonnet 5.5 raise prices?

No. It kept Sonnet 5's $2 / $10 and halved cache reads to $0.10. Sonnet 5.6 keeps the same $2 / $10.

### Should I switch from Sonnet 5.5 to Sonnet 5.6?

For most work, yes. Start at Low effort, where Anthropic reports 42% on FrontierCode 2.0 against 15% for Sonnet 5.5 at Medium, but measure your cost per task first, because 5.6 can use more tokens.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Take a task you run every week on Sonnet 5.5, try it on Sonnet 5.6 at Low effort, and compare both the result and the bill. If you want it wired into the tools you already use, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-claude-sonnet-5-5) Starts with a free one-hour consultation.

## Sources

- [Anthropic: Claude Sonnet 5.5 (September 28, 2026)](https://www.anthropic.com/news/claude-sonnet-5-5)
- [Anthropic: Claude Opus 5.6 and Claude Sonnet 5.6 (December 21, 2026)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Claude changelog: Opus 5.6 and Sonnet 5.6](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6)
- [Anthropic: Sonnet 5.6 migration guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Arena: Agent Arena Index leaderboard (read December 23, 2026)](https://arena.ai/leaderboard)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [**lowob**: AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

Checked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Claude Sonnet 5.5. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/claude-sonnet-5-5/](https://lowob.com/research/claude-sonnet-5-5/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Updated the Arena ranks, added more of the changes that can break when you move to Sonnet 5.6, and reread the prices.
- December 20, 2026: First published.
