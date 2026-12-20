# Claude Haiku 5.5

Source: https://lowob.com/research/claude-haiku-5-5/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Claude Haiku 5.5, released Oct 7, 2026: from $0.10 in, $0.50 out per 1M tokens, higher on prompts over 100K tokens. 1M context. Evidence and fit.

<section id="answer">

**Claude Haiku 5.5 is Anthropic's smallest and fastest current large language model, released on October 7, 2026, for high-volume, latency-sensitive tasks such as classification, extraction and routing.** It has a 1 million token context window and 128,000 output tokens, and it's the first Haiku-class model with an adjustable effort setting. Its price depends on prompt length: $0.10 in and $0.50 out per million tokens for prompts up to 100,000 tokens, and $0.50 in and $2.50 out above that.

</section>

**IN SHORT:** Haiku 5.5 is Anthropic's cheapest and fastest AI model, built to sort, extract and route large amounts of simple work. Its low price holds only for prompts up to 100,000 tokens. Above that, it costs five times as much.

## Key facts

| Field | Value |
|---|---|
| Term | Claude Haiku 5.5 (API ID `claude-haiku-5-5`) |
| Also called | Haiku |
| Created by | Anthropic |
| First released | October 7, 2026 ([Anthropic](https://www.anthropic.com/news/claude-haiku-5-5)) |
| Current version | 5.5, checked December 20, 2026 |
| Standard body | None |
| Status | Generally available |
| Context window and max output | 1M tokens in; 128K tokens out |
| Modalities | In: text, image. Out: text |
| API price | $0.10 in / $0.50 out per 1M tokens for prompts up to 100K tokens; $0.50 / $2.50 over 100K ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing); [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch and cache | Batch $0.05 / $0.25 (up to 100K) or $0.25 / $1.25 (over). Cache hit $0.01 / $0.05; 5-minute write $0.125 / $0.625 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Where to run it | Claude API. Anthropic says it's on all platforms, including AWS, Google Cloud and Azure. A third-party list shows Bedrock and Azure IDs for `claude-haiku-5-5`, which **lowob** hasn't confirmed |
| Knowledge cutoff | June 2026 |
| Data and retention | Not stated on the Haiku page. Zero data retention availability: not confirmed as of December 20, 2026 |
| Speed tier | Anthropic lists it as its "Fastest" latency tier ([models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Related terms | Small language model, Haiku 4.5, Sonnet 5.5, prompt-length pricing, subagent |
| Checked | December 20, 2026 |

## What is Claude Haiku 5.5?

It's the model you give the boring, huge jobs: tag these 200,000 product reviews, label these tickets, pull these fields out of these forms. Anthropic's overview lists "classification, extraction, and routing" as its use case.

A plain example: a help desk runs every incoming ticket through Haiku 5.5, which labels it billing, bug or how-to and sets an urgency. A person handles anything marked urgent.

It's a small model. Anthropic doesn't publish its parameter count, so **lowob** can't say how small. See [what is a small language model?](https://lowob.com/research/what-is-a-small-language-model/) for the general idea. Anthropic reports it works well as a coding subagent next to Opus 5.5 and Sonnet 5.5, but it isn't the choice for complex agentic coding. Its cyber safeguards are stricter than Haiku 4.5's and block penetration testing.

## How did Haiku 5.5 come about?

Anthropic released Haiku 5.5 on October 7, 2026, as the successor to Haiku 4.5 in its small, fast tier. It cut prices by about 90% in the common short-prompt tier, added effort control, and moved to a 1M context with a length-based price.

| Date | Milestone | Source |
|---|---|---|
| Mar 13, 2024 | Claude 3 Haiku | Not confirmed in **lowob**'s reading |
| Before Oct 2026 | Haiku 4.5 at $1 / $5 with a 200K context (release date not confirmed) | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview) |
| Oct 7, 2026 | Haiku 5.5 launches with two-tier pricing and effort controls | [Anthropic](https://www.anthropic.com/news/claude-haiku-5-5) |
| Dec 20, 2026 | Anthropic lists it as its "Fastest" latency tier | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview) |

Where it stands today: it's Anthropic's budget tier, and Haiku 4.5 is still listed at $1 / $5. Haiku 5.5 was the first Claude model priced by prompt length.

## How does its two-tier price work?

The price depends on how long your prompt is, not on how long the answer is. Prompts up to 100,000 tokens cost $0.10 in and $0.50 out per million tokens. Longer prompts cost $0.50 in and $2.50 out. Five times as much, and nobody should budget on the low rate alone.

All input tokens count toward the threshold, including cache reads and writes, and each request is priced on its own. Anthropic states prices are 90% lower than Haiku 4.5's in the short tier and 50% lower above it, and that it costs about 75% less to run on average. Its updated tokenizer uses slightly more tokens per task, which is Anthropic's own note.

Copy this guard into your pipeline:

```text
Keep Haiku 5.5 in its cheap tier: count tokens before sending.
If prompt_tokens (including cache reads and writes) > 100,000,
  split the input or route to a flat-priced model.
```

**lowob**'s standard task is 20,000 tokens in and 2,000 out at list price, no caching, so it falls in the cheap tier. The second row prices the same tokens at the over-100K rates, for comparison only. Thinking tokens aren't counted, and this is arithmetic, not a measurement.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Claude Haiku 5.5 (short prompt) | $0.10 / $0.50 | $0.0030 |
| Claude Haiku 5.5 (over-100K rates, for comparison) | $0.50 / $2.50 | $0.015 |
| GPT-6 Luna | $0.10 / $0.50 | $0.0030 |
| Gemini 3.1 Flash-Lite | $0.25 / $1.50 | $0.0080 |
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |

Sources: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/).

Visual: One standard task: 20,000 tokens in, 2,000 out

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Claude Haiku 5.5 (short prompt): $0.0030 [highlighted]
3. Claude Haiku 5.5 (over-100K rates, for comparison): $0.0150
4. GPT-6 Luna: $0.0030
5. Gemini 3.1 Flash-Lite: $0.0080
6. Claude Sonnet 5.5: $0.0600

## What is it best and worst at?

**Strongest at**

- **Bulk, simple work (maker claim).** Summaries, compaction, database queries and classification, plus live support and browser use.
- **Computer use for its size (maker figures).** OSWorld 2.1 offline at 72.4% (Haiku 4.5: 15.7%) and Terminal-Bench 4.0 at 39.2% (Haiku 4.5: 0.0%).
- **Price (fact).** It ties GPT-6 Luna for the lowest standard rates on the groundcontrol list: $0.10 / $0.50.

**Weakest at**

- **Complex agentic coding (maker).** Anthropic points you to Sonnet 5.5 or Opus 5.5.
- **Long prompts (fact).** Over 100,000 tokens the price rises to $0.50 / $2.50.
- **Independent rank.** **lowob** has no independent leaderboard rank for Haiku 5.5 that **lowob** can cite as of December 20, 2026. Arena's [Agent Arena chart](https://arena.ai/leaderboard) shows it with no rank.

**lowob** doesn't republish Artificial Analysis scores, because its terms bar it. You can read its [models leaderboard](https://artificialanalysis.ai/leaderboards/models) yourself. SWE-bench Verified has no entry for this model.

### What will **lowob** test?

Five tasks from the groundcontrol skills library, run the same way for every model, scored on the skill's own checklist plus accepted without edits, minutes of fixing and dollars per accepted output. None has been run.

| Task | What it checks | Result |
|---|---|---|
| [triage-support-tickets](https://lowob.com/research/ground-control/skills/triage-support-tickets/) | Bulk classification, its core job | Not yet tested |
| [code-open-text-responses](https://lowob.com/research/ground-control/skills/code-open-text-responses/) | Themes and counts at volume | Not yet tested |
| [categorize-business-expenses](https://lowob.com/research/ground-control/skills/categorize-business-expenses/) | Structured extraction | Not yet tested |
| [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | The shared accuracy baseline | Not yet tested |
| [extract-numbers-from-a-report](https://lowob.com/research/ground-control/skills/extract-numbers-from-a-report/) | Precision inside the 100K tier | Not yet tested |

## Haiku 5.5 vs GPT-6 Luna vs Gemini 3.1 Flash-Lite

On list price, Haiku 5.5 and GPT-6 Luna tie at $0.10 / $0.50 for short prompts, and Gemini 3.1 Flash-Lite is $0.25 / $1.50. Luna's rate holds up to 272K input tokens, where Haiku's holds to 100K. That's a pricing fact. Which one does your task better, **lowob** hasn't tested.

| Pick Haiku 5.5 when | Skip it when |
|---|---|
| You run millions of short, simple calls | Prompts often go over 100K tokens (5x price) |
| You need the lowest latency in the Claude family | The work is complex coding or open-ended reasoning |
| Your prompts stay under 100K tokens | Your workflow needs pen-testing, which it blocks |

Mix-ups to avoid: 5.5 is far cheaper than Haiku 4.5 on short prompts and has a 1M context instead of 200K. Sonnet is the mid tier, and it beats Haiku on every benchmark in Anthropic's table.

Skills that fit: [triage-support-tickets](https://lowob.com/research/ground-control/skills/triage-support-tickets/) for routing, [triage-an-inbox](https://lowob.com/research/ground-control/skills/triage-an-inbox/) for sorting with drafts only, [code-open-text-responses](https://lowob.com/research/ground-control/skills/code-open-text-responses/) for survey coding, and [clean-crm-records](https://lowob.com/research/ground-control/skills/clean-crm-records/) for bulk record checks. See also [Claude Sonnet 5.5](https://lowob.com/research/claude-sonnet-5-5/).

## What we'd do

1. Pick one bulk job you do today, such as ticket labels or review tags.
2. Count tokens on a sample, so you know which price tier you're in.
3. Run a few hundred items on Haiku 5.5 and on Sonnet 5.5, and have a person check both.
4. If Haiku passes, route that job to it and keep a person on the exceptions.
5. Before sending anything sensitive, confirm retention terms with Anthropic, because they aren't stated on the Haiku page.

To set up model routing across your tools, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Why does Haiku 5.5 have two prices?

Anthropic prices Haiku 5.5 by prompt length. Prompts up to 100,000 tokens cost $0.10 in and $0.50 out per million tokens, and longer prompts cost $0.50 in and $2.50 out. Cache reads and writes count toward the length, and each request is priced on its own.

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

Yes, at half price: $0.05 / $0.25 per million tokens for prompts up to 100K.

## Sources

- [Anthropic: Claude Haiku 5.5 (October 7, 2026)](https://www.anthropic.com/news/claude-haiku-5-5)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Arena: Agent Arena Index leaderboard (read December 20, 2026)](https://arena.ai/leaderboard)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
- [Anthropic Review (2027)](https://lowob.com/synapse/tools/anthropic/)
- [Claude Plans Explained: Free, Pro, Max, Ultra, Team and Enterprise (December 2026)](https://lowob.com/research/claude-plans-explained/)
- [What Is a Small Language Model?](https://lowob.com/research/what-is-a-small-language-model/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
