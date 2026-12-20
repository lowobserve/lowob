# Claude Sonnet 5.5

Source: https://lowob.com/research/claude-sonnet-5-5/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Claude Sonnet 5.5, released Sept 28, 2026: $2 in, $10 out per 1M tokens, 1M context, 30%+ faster output than Sonnet 5. Evidence and when to use it.

<section id="answer">

**Claude Sonnet 5.5 is a large language model from Anthropic, released on September 28, 2026, that Anthropic describes as its best combination of speed and intelligence.** It reads text and images and writes text, with a 1 million token context window and up to 128,000 output tokens. It costs $2 per million input tokens and $10 per million output tokens, the same list price as Sonnet 5. Anthropic says its output is more than 30% faster.

</section>

**IN SHORT:** Sonnet 5.5 is Anthropic's fast, mid-priced AI model for everyday work. It's cheaper than Opus and still strong at coding on Anthropic's own tests. **lowob** hasn't tested it yet.

## Key facts

| Field | Value |
|---|---|
| Term | Claude Sonnet 5.5 (API ID `claude-sonnet-5-5`) |
| Also called | Sonnet |
| Created by | Anthropic |
| First released | September 28, 2026 ([Anthropic](https://www.anthropic.com/news/claude-sonnet-5-5)) |
| Current version | 5.5, checked December 20, 2026 |
| Standard body | None |
| Status | Generally available |
| Positioning | Anthropic's best combination of speed and intelligence ([models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Context window and max output | 1M tokens in; 128K tokens out ([models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Modalities | In: text, image. Out: text |
| API price | $2 in / $10 out per 1M tokens ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing); matches the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch and cache | Batch $1 / $5. Cache write $2.50 (5-minute) or $4 (1-hour); cache hit $0.10 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Fast mode | None listed on Anthropic's pricing page |
| Where to run it | Claude API. Anthropic reports it's on all platforms, including AWS, Google Cloud and Azure. Cloud model IDs and prices: not confirmed as of December 20, 2026 |
| Knowledge cutoff | June 2026 |
| Data and retention | Available with zero data retention, per Anthropic |
| Related terms | Sonnet 5, Opus 5.5, Haiku 5.5, prompt caching, effort setting |
| Checked | December 20, 2026 |

## What is Claude Sonnet 5.5?

It's the model for work you can describe clearly and want done quickly. Anthropic positions it as the faster, cheaper tier below Opus.

Anthropic states its output is 30% or more faster than Sonnet 5's, and that tasks cost up to 30% less because it uses fewer tokens. Those are Anthropic's claims, and **lowob** hasn't measured them.

A plain example: an ops lead asks Sonnet 5.5 to turn a messy CSV of weekly orders into a clean summary table with formulas. It finishes in a minute, at half of Opus's per-token price.

## How did Sonnet 5.5 come about?

Anthropic released Sonnet 5.5 on September 28, 2026, six days after Opus 5.5. It kept Sonnet 5's price while raising scores and speed, and it halved cache-read prices.

| Date | Milestone | Source |
|---|---|---|
| Mar 4, 2024 | Claude 3 Sonnet, the first Sonnet | Not confirmed in **lowob**'s reading |
| Jun 20, 2024 | Claude 3.5 Sonnet | Not confirmed in **lowob**'s reading |
| Before Sep 2026 | Sonnet 5 ships at $2 / $10 (release date not confirmed) | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview) |
| Sep 28, 2026 | Sonnet 5.5 launches with 30%+ faster output, and cache reads drop to $0.10 | [Anthropic](https://www.anthropic.com/news/claude-sonnet-5-5) |
| Nov 30, 2026 | `claude-sonnet-4-5` retires on the Claude API; Sonnet 5.5 is the named replacement | [lowob retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) (checked December 13, 2026) |

Where it stands today: it's Anthropic's speed-and-value tier. Sonnet 5 and Sonnet 4.6 are still listed. Sonnet 4.5 retired from the Claude API on November 30, 2026, though **lowob**'s calendar says it's still on Bedrock.

## What does it cost?

$2 per million input tokens and $10 per million output tokens, the same as Sonnet 5. Cache reads are $0.10, half what they were on Sonnet 5 according to Anthropic, and Batch is $1 / $5. It didn't raise prices.

**lowob**'s standard task is 20,000 tokens in and 2,000 out at list price, no caching. Thinking tokens bill as output but aren't counted, so real tasks cost more. This is arithmetic, not a measurement.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |
| Claude Opus 5.5 | $4 / $20 | $0.12 |
| Claude Haiku 5.5 | $0.10 / $0.50 | $0.0030 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |

Sources: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/). Haiku 5.5's rate applies to prompts up to 100,000 tokens. See [its profile](https://lowob.com/research/claude-haiku-5-5/) for the higher tier.

Visual: One standard task: 20,000 tokens in, 2,000 out

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Claude Sonnet 5.5: $0.0600 [highlighted]
3. Claude Opus 5.5: $0.1200
4. Claude Haiku 5.5: $0.0030
5. GPT-6.2 Sol: $0.0600
6. Gemini 4 Hydrogen: $0.0450

## What is it best and worst at?

**Strongest at**

- **Well-scoped coding and computer use (maker claim).** Terminal-Bench 4.0 at 70.6% (Sonnet 5: 10.3%), OSWorld 2.1 at 80.1% and CursorBench 4.0 at 55.5% (Anthropic, September 28, 2026).
- **Office documents (maker claim).** Anthropic notes it's strong at polished documents, slides and spreadsheets and has a good eye for design.
- **Agent tasks (independent).** #7 on [Arena's Agent Arena Index](https://arena.ai/leaderboard) at Max effort, score 1,289, read December 20, 2026. Arena scores come from crowd votes.

**Weakest at**

- **Complex, open-ended work (maker).** Anthropic says Opus 5.5 is clearly stronger.
- **Max effort can underperform (maker).** It scored lower than Xhigh on FrontierCode because of out-of-scope edits and timeouts in some runs.
- **False flags (maker).** Biology safeguards may wrongly flag some microbiology and virology requests. Higher-risk cyber requests fall back to Sonnet 5.

**lowob** doesn't republish Artificial Analysis scores, because its terms bar it. You can read its [models leaderboard](https://artificialanalysis.ai/leaderboards/models) yourself. SWE-bench Verified has no entry for this model. Anthropic's own note that Max scored below Xhigh on one test is a reason to try more than one effort setting.

### What will **lowob** test?

Five tasks from the groundcontrol skills library, run the same way for every model, scored on the skill's own checklist plus accepted without edits, minutes of fixing and dollars per accepted output. None has been run.

| Task | What it checks | Result |
|---|---|---|
| [write-a-qbr](https://lowob.com/research/ground-control/skills/write-a-qbr/) | Polished documents, a claimed strength | Not yet tested |
| [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) | Everyday coding edits | Not yet tested |
| [spreadsheet-formula-helper](https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/) | Spreadsheet work | Not yet tested |
| [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | The shared accuracy baseline | Not yet tested |
| [triage-support-tickets](https://lowob.com/research/ground-control/skills/triage-support-tickets/) | Throughput on a batch | Not yet tested |

## Sonnet 5.5 vs Opus 5.5 vs Haiku 5.5

Use Sonnet for clear, everyday jobs, Opus for open-ended ones, and Haiku for bulk sorting.

| Pick Sonnet 5.5 when | Skip it when |
|---|---|
| Everyday, well-scoped tasks where speed matters | The project is long and ambiguous: use Opus 5.5 |
| Bug fixes and small code changes | You run millions of classification calls: use Haiku 5.5 |
| Documents, slides and spreadsheets | You want fast mode, which Sonnet 5.5 doesn't offer |

Mix-ups to avoid: Sonnet 5.5 and Sonnet 5 share a price, but 5.5 is faster, scores higher and has cheaper cache reads. Opus is the deeper model, and Sonnet is the faster, cheaper tier. On Terminal-Bench 4.0, Sonnet 5.5 scored above Opus 5.5 in Anthropic's own table (70.6% against 66.4%), which is one test and doesn't make Sonnet better overall.

Skills that fit: [write-a-qbr](https://lowob.com/research/ground-control/skills/write-a-qbr/) for finished docs, [spreadsheet-formula-helper](https://lowob.com/research/ground-control/skills/spreadsheet-formula-helper/) for spreadsheets, [support-reply-drafts](https://lowob.com/research/ground-control/skills/support-reply-drafts/) for grounded replies at volume, and [humanize-ai-drafts](https://lowob.com/research/ground-control/skills/humanize-ai-drafts/) to clean up tone.

Copy this effort tip, from Anthropic's September 28, 2026 guidance:

```text
Effort tip (Anthropic, Sept 28, 2026): if you ran Sonnet with thinking off,
switch to the new between_tools setting. Test Xhigh before Max: Max scored
lower on FrontierCode in Anthropic's own runs.
```

See also [Claude Opus 5.5](https://lowob.com/research/claude-opus-5-5/) and [Claude Haiku 5.5](https://lowob.com/research/claude-haiku-5-5/).

## Where can you run it?

On the Claude API. Anthropic reports it's on all platforms, including AWS. **lowob** hasn't confirmed the model ID or price in each cloud's catalog, so check Bedrock, Vertex AI or Azure before you plan around one.

## What we'd do

1. Pick one repeated, well-scoped task, such as a weekly report or small bug fixes.
2. Run it on Sonnet 5.5 and on Opus 5.5 with the same checklist.
3. Keep Sonnet if both pass, since it costs half as much.
4. Try Xhigh before Max if you use high effort.
5. If you're still on Sonnet 4.5, you've already lost it on the Claude API as of November 30, 2026. Move to 5.5.

To wire this into your tools, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is Claude Sonnet 5.5 better than Opus 5.5 at coding?

On one Anthropic benchmark, Terminal-Bench 4.0, Sonnet 5.5 scored 70.6% to Opus 5.5's 66.4%. Anthropic still says Opus 5.5 is clearly stronger at complex, open-ended work. Sonnet costs half as much per token.

### How much does Claude Sonnet 5.5 cost?

$2 per million input tokens and $10 per million output tokens. Cache reads are $0.10, and Batch is $1 / $5 (Anthropic pricing, read December 20, 2026).

### Is Sonnet 5.5 faster than Sonnet 5?

Anthropic states its output is 30% or more faster than Sonnet 5's, and tasks cost up to 30% less because it uses fewer tokens.

### Does Sonnet 5.5 have a fast mode?

No. Anthropic's pricing page doesn't list a fast mode for Sonnet 5.5.

### What is Sonnet 5.5's context window?

1 million tokens, with up to 128,000 output tokens.

### Is Sonnet 5.5 on Bedrock?

Anthropic notes it's on all platforms, including AWS. Check the Bedrock catalog for the model ID and price.

### Did Sonnet 5.5 raise prices?

No. It keeps Sonnet 5's $2 / $10 and halves cache reads to $0.10.

## Sources

- [Anthropic: Claude Sonnet 5.5 (September 28, 2026)](https://www.anthropic.com/news/claude-sonnet-5-5)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Arena: Agent Arena Index leaderboard (read December 20, 2026)](https://arena.ai/leaderboard)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [lowob: AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
- [Claude review 2027: is it worth it?](https://lowob.com/cortex/tools/claude/)
- [Claude Plans Explained: Free, Pro, Max, Ultra, Team and Enterprise (December 2026)](https://lowob.com/research/claude-plans-explained/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
