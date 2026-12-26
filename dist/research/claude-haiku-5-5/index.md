# Claude Haiku 5.5

Source: https://lowob.com/research/claude-haiku-5-5/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Claude Haiku 5.5, released Oct 7, 2026: from $0.10 in, $0.50 out per 1M tokens, higher on prompts over 100K tokens. 1M context. Evidence and fit.

**Claude Haiku 5.5 is Anthropic's smallest and, at standard speed, fastest current large language model, released on October 7, 2026, for high-volume, latency-sensitive tasks such as classification, extraction and routing.** It has a 1 million token context window and 128,000 output tokens, and it's the first Haiku-class model with an adjustable effort setting. Its price depends on prompt length: $0.10 in and $0.50 out per million tokens for prompts up to 100,000 tokens, and $0.50 in and $2.50 out above that.

**IN SHORT:** Haiku 5.5 is Anthropic's cheapest AI model and its fastest at standard speed, built to sort, extract and route large amounts of simple work. The low price only holds for prompts up to 100,000 tokens, and above that it costs five times as much.

**lowob** sells no model, so there's no vendor to push here. Anything a maker claims is labeled as theirs, and where there's no evidence you'll see "not yet tested by **lowob**".

## Key facts

| Field | Value |
| --- | --- |
| Term | Claude Haiku 5.5 (API ID `claude-haiku-5-5`) |
| Also called | Haiku |
| Created by | Anthropic |
| First released | October 7, 2026 ([Anthropic](https://www.anthropic.com/news/claude-haiku-5-5)) |
| Current version | 5.5, checked December 23, 2026 |
| Standard body | None |
| Status | Generally available |
| Context window and max output | 1M tokens in; 128K tokens out |
| Modalities | In: text, image. Out: text |
| API price | $0.10 in / $0.50 out per 1M tokens for prompts up to 100K tokens; $0.50 / $2.50 over 100K ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing); [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch and cache | Batch $0.05 / $0.25 (up to 100K) or $0.25 / $1.25 (over). Cache hit $0.01 / $0.05; 5-minute write $0.125 / $0.625 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Where to run it | Claude API. Anthropic says it's on all platforms, including AWS, Google Cloud and Azure. A third-party list shows Bedrock and Azure IDs for `claude-haiku-5-5`, which **lowob** hasn't confirmed |
| Knowledge cutoff | June 2026 |
| Data and retention | Not stated on the Haiku page. It isn't on Anthropic's list of models that require 30-day retention, which names Fable, Mythos and Opus 5.6 ([what is zero data retention?](https://lowob.com/research/what-is-zero-data-retention/)) |
| Speed tier | Anthropic lists it as its "Fastest" latency tier ([models overview](https://platform.claude.com/docs/en/about-claude/models/overview)), though its launch page says the Opus models in fast mode are quicker |
| Related terms | Small language model, Haiku 4.5, Sonnet 5.6, prompt-length pricing, subagent |
| Checked | December 23, 2026 |

## What is Claude Haiku 5.5?

It's the model you give the huge, boring jobs to, like tagging 200,000 product reviews, labeling tickets or pulling fields out of forms. Anthropic's overview lists "classification, extraction, and routing" as its use case.

Picture a help desk that runs every incoming ticket through Haiku 5.5, which labels it billing, bug or how-to and sets an urgency, while a person handles anything marked urgent.

It's a small model, though Anthropic doesn't publish its parameter count, so **lowob** can't say how small. [What is a small language model?](https://lowob.com/research/what-is-a-small-language-model/) covers the general idea. Anthropic reports it works well as a coding subagent next to Opus 5.5 and Sonnet 5.5, but it isn't the choice for complex agentic coding. Its cyber safeguards are stricter than Haiku 4.5's and somewhat looser than Sonnet 5.5's, and they still block penetration testing.

## How did Haiku 5.5 come about?

Anthropic released Haiku 5.5 on October 7, 2026, to take over from Haiku 4.5 in its small, fast tier. It cut prices by about 90% in the common short-prompt tier, added effort control, and moved to a 1M context with a price that depends on length.

| Date | Milestone | Source |
| --- | --- | --- |
| Mar 13, 2024 | Claude 3 Haiku | Anthropic SDK changelog |
| Before Oct 2026 | Haiku 4.5 at $1 / $5 with a 200K context (release date not confirmed) | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview) |
| Oct 7, 2026 | Haiku 5.5 launches with two-tier pricing and effort controls | [Anthropic](https://www.anthropic.com/news/claude-haiku-5-5) |
| Dec 21, 2026 | Opus 5.6 and Sonnet 5.6 launch, and Haiku stays at 5.5 | [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), [models overview](https://platform.claude.com/docs/en/about-claude/models/overview) |

Right now it's Anthropic's budget tier, and Haiku 4.5 is still listed at $1 / $5. The thing to watch is that Haiku 5.5 charges a higher rate once a prompt passes 100,000 tokens.

## How does its two-tier price work?

What you pay depends on how long your prompt is, and the length of the answer doesn't change the rate. Prompts up to 100,000 tokens cost $0.10 in and $0.50 out per million tokens, and longer ones cost $0.50 in and $2.50 out. That's five times as much, and it applies to the whole request, so nobody should budget on the low rate alone.

All input tokens count toward the threshold, including cache reads and writes, and each request is priced on its own. Anthropic states prices are 90% lower than Haiku 4.5's in the short tier and 50% lower above it, and that it costs about 75% less to run on average. Anthropic also notes that its updated tokenizer uses slightly more tokens per task.

If a job runs long, see if you can split it. One request with 150,000 tokens in and 2,000 out costs $0.08, and the same work sent as two requests of 75,000 in and 1,000 out comes to $0.016, because both stay in the cheap tier. That works when each half can be handled separately, like a batch of tickets. If the model has to read one long document whole, price a model with a higher threshold instead.

Copy this guard into your pipeline:

```
Keep Haiku 5.5 in its cheap tier: count tokens before sending.
If prompt_tokens (including cache reads and writes) > 100,000,
  split the input or route to a flat-priced model.
```

At 20,000 tokens in and 2,000 out, list price with no caching, **lowob**'s standard task falls in the cheap tier. The second row prices the same tokens at the over-100K rates, only so you can compare. Thinking tokens aren't counted, and these are sums from the price list, not measurements.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Claude Haiku 5.5 (short prompt) | $0.10 / $0.50 | $0.0030 |
| Claude Haiku 5.5 (over-100K rates, for comparison) | $0.50 / $2.50 | $0.015 |
| GPT-6 Luna | $0.10 / $0.50 | $0.0030 |
| Gemini 3.1 Flash-Lite | $0.25 / $1.50 | $0.0080 |
| Claude Sonnet 5.6 and 5.5 | $2 / $10 | $0.060 |

Sources: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/).

![One standard task: 20,000 tokens in, 2,000 out. Bars: Claude Haiku 5.5 (short prompt) 0.003; Claude Haiku 5.5 (over-100K rates, for comparison) 0.015; GPT-6 Luna 0.003; Gemini 3.1 Flash-Lite 0.008; Claude Sonnet 5.5 0.06.](https://lowob.com/assets/research/visuals/claude-haiku-5-5-3.svg)

One standard task: 20,000 tokens in, 2,000 out

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Claude Haiku 5.5 (short prompt): $0.0030 [highlighted]
3. Claude Haiku 5.5 (over-100K rates, for comparison): $0.0150
4. GPT-6 Luna: $0.0030
5. Gemini 3.1 Flash-Lite: $0.0080
6. Claude Sonnet 5.5: $0.0600

## What is it best and worst at?

**Strongest at**

- **Bulk, simple work (maker claim).** It's pitched for summaries, compaction, database queries and classification, plus live support and browser use.
- **Computer use for its size (maker figures).** OSWorld 2.1 offline at 72.4% (Haiku 4.5: 15.7%) and Terminal-Bench 4.0 at 39.2% (Haiku 4.5: 0.0%).
- **Price (fact).** It ties GPT-6 Luna at $0.10 / $0.50. Mistral's Ministral 3 3B is listed lower, at $0.10 / $0.10.

**Weakest at**

- **Complex agentic coding (maker).** Anthropic's launch page points you to Sonnet 5.5 or Opus 5.5 for this, and both have had a 5.6 version since December 21, 2026.
- **Long prompts (fact).** Over 100,000 tokens the price rises to $0.50 / $2.50.
- **Independent rank.** No independent leaderboard rank for Haiku 5.5 could be cited as of December 20, 2026. Arena's [Agent Arena chart](https://arena.ai/leaderboard) shows it with no rank.

Artificial Analysis scores aren't copied onto this page, as its terms bar **lowob** from republishing them, so read its [models leaderboard](https://artificialanalysis.ai/leaderboards/models) directly if you want them. SWE-bench Verified has no entry for this model.

### What will lowob test?

**lowob** plans to run five tasks from the groundcontrol skills library, the same way for every model, and score each on the skill's own checklist plus accepted without edits, minutes of fixing and dollars per accepted output. So far none has been run.

| Task | What it checks | Result |
| --- | --- | --- |
| [triage-support-tickets](https://lowob.com/research/ground-control/skills/triage-support-tickets/) | Bulk classification, its core job | Not yet tested |
| [code-open-text-responses](https://lowob.com/research/ground-control/skills/code-open-text-responses/) | Themes and counts at volume | Not yet tested |
| [categorize-business-expenses](https://lowob.com/research/ground-control/skills/categorize-business-expenses/) | Structured extraction | Not yet tested |
| [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | The shared accuracy baseline | Not yet tested |
| [extract-numbers-from-a-report](https://lowob.com/research/ground-control/skills/extract-numbers-from-a-report/) | Precision inside the 100K tier | Not yet tested |

## Haiku 5.5 vs GPT-6 Luna vs Gemini 3.1 Flash-Lite

On list price, Haiku 5.5 and GPT-6 Luna tie at $0.10 / $0.50 for short prompts, and Gemini 3.1 Flash-Lite is $0.25 / $1.50. Luna's rate holds up to 272K input tokens, while Haiku's holds to 100K, so the gap opens on longer prompts. That request with 150,000 tokens in and 2,000 out costs $0.08 on Haiku and $0.016 on Luna, without splitting it. On quality, Anthropic's own table puts Haiku ahead of Luna on Terminal-Bench 4.0 (39.2% to 16.4%) and OSWorld 2.1 (72.4% to 48.9%), and **lowob** hasn't tested which one does your task better.

| Pick Haiku 5.5 when | Skip it when |
| --- | --- |
| You run millions of short, simple calls | Prompts often go over 100K tokens (5x price) |
| You need the lowest latency in the Claude family at standard speed | The work is complex coding or open-ended reasoning |
| Your prompts stay under 100K tokens | Your workflow needs pen-testing, which it blocks |

Don't mix these up. Compared with Haiku 4.5, 5.5 is far cheaper on short prompts and has a 1M context instead of 200K. Sonnet is the mid tier, and Sonnet 5.5 beats Haiku on every benchmark in Anthropic's table.

For skills that fit, try [triage-support-tickets](https://lowob.com/research/ground-control/skills/triage-support-tickets/) for routing, [triage-an-inbox](https://lowob.com/research/ground-control/skills/triage-an-inbox/) when you want sorting with drafts only, [code-open-text-responses](https://lowob.com/research/ground-control/skills/code-open-text-responses/) for survey coding, and [clean-crm-records](https://lowob.com/research/ground-control/skills/clean-crm-records/) for checking records in bulk. There's also a page on [Claude Sonnet 5.5](https://lowob.com/research/claude-sonnet-5-5/).

## What lowob would do

1. Pick one bulk job you do today, such as ticket labels or review tags.
2. Count tokens on a sample, so you know which price tier you're in.
3. Run a few hundred items on Haiku 5.5 and on Sonnet 5.6, and have a person check both.
4. If Haiku passes, route that job to it and keep a person on the exceptions.
5. Confirm retention terms with Anthropic before you send anything sensitive, because they aren't stated on the Haiku page.

To set up model routing across your tools, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Why does Haiku 5.5 have two prices?

Anthropic prices Haiku 5.5 by how long your prompt is. Up to 100,000 tokens you pay $0.10 in and $0.50 out per million tokens, and anything longer costs $0.50 in and $2.50 out. Cache reads and writes count toward the length, and each request is priced on its own.

### How much cheaper is Haiku 5.5 than Haiku 4.5?

Anthropic notes prices are 90% lower in the up-to-100K tier and 50% lower above it, and that it costs about 75% less to run on average.

### Is Haiku 5.5 good for coding?

Anthropic says it works well as a coding subagent alongside Opus 5.5 and Sonnet 5.5, but isn't the choice for complex agentic coding.

### Can Haiku 5.5 do penetration testing?

No. Anthropic reports its cyber safeguards are stricter than Haiku 4.5's and block penetration testing.

### What counts toward the 100,000-token threshold?

All input tokens, including cache reads and writes, per Anthropic's pricing page.

### What is Haiku 5.5's context window?

1 million tokens.

### Is Haiku 5.5 available with Batch?

Yes, at half price: $0.05 / $0.25 per million tokens for prompts up to 100K, and $0.25 / $1.25 above that.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Choose one job from this page that your tools could handle without you typing anything in again, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-claude-haiku-5-5) Starts with a free one-hour consultation.

## Sources

- [Anthropic: Claude Haiku 5.5 (October 7, 2026)](https://www.anthropic.com/news/claude-haiku-5-5)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Arena: Agent Arena Index leaderboard (read December 20, 2026)](https://arena.ai/leaderboard)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

Checked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Claude Haiku 5.5. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/claude-haiku-5-5/](https://lowob.com/research/claude-haiku-5-5/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added what splitting a long prompt saves, and updated the comparison to Claude Sonnet 5.6.
- December 23, 2026: Clarified that Haiku 5.5 is Anthropic's fastest model at standard speed, corrected the note on its cyber safeguards, and added what a long prompt costs next to GPT-6 Luna.
- December 20, 2026: First published.
