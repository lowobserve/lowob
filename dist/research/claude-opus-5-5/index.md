# Claude Opus 5.5

Source: https://lowob.com/research/claude-opus-5-5/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Claude Opus 5.5, released Sept 22, 2026: $4 in, $20 out per 1M tokens, 1M context. Opus 5.6 followed on December 21, 2026. Dated facts and evidence.

**Claude Opus 5.5 is Anthropic's previous Opus model. Claude Opus 5.6 replaced it on December 21, 2026 at the same price, $4 per million input tokens and $20 per million output tokens, so start new work on 5.6.** Opus 5.5 came out on September 22, 2026. It reads text and images and writes text, with a 1 million token context window (how much it can take in at once) and up to 128,000 output tokens. Its thinking is always on. Anthropic estimated it costs about 40% less to run than Opus 5 on typical workloads.

**IN SHORT:** If you use Opus 5.5 today, nothing breaks, because it's still available. When you're ready to move, check your data retention terms, rerun a few of your own tasks on Opus 5.6, check the output, then change the model ID. This page covers what 5.5 costs, where it's strong and what changes when you move.

**lowob** sells no model and this page isn't backing a vendor, so you'll see maker claims labeled as the maker's, dates on independent results, and "not yet tested by **lowob**" wherever there's no evidence.

## Key facts

| Field | Value |
| --- | --- |
| Term | Claude Opus 5.5 (API ID `claude-opus-5-5`) |
| Also called | Opus |
| Created by | Anthropic |
| First released | September 22, 2026 ([Anthropic](https://www.anthropic.com/news/claude-opus-5-5)) |
| Current version | Opus 5.6, released December 21, 2026. This page covers 5.5 |
| Status | Available, replaced as the newest Opus by [Claude Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |
| Context window and max output | 1M tokens in; 128K tokens out ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Modalities | In: text, image. Out: text |
| Thinking | Adaptive, always on; it can't be switched off ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| API price | $4 in / $20 out per 1M tokens ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing); matches the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch, cache, fast mode | Batch $2 / $10. Cache write $5 (5-minute) or $8 (1-hour); cache hit $0.20. Fast mode $8 / $40 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Where to run it | Claude API, and per Anthropic also Amazon Web Services, Google Cloud and Microsoft Azure. Check each cloud's catalog for the model ID and price |
| Knowledge cutoff | June 2026 |
| Data and retention | Available with zero data retention, per Anthropic's launch page. A preserved-thinking safeguard against distillation applies to API accounts created on or after August 31, 2026 |
| Related terms | Opus 5.6, Opus 5, Fable 5.2, Sonnet 5.6, fast mode, zero data retention |
| Checked | December 23, 2026 |

## What is Claude Opus 5.5?

From September to December 2026, Claude Opus 5.5 was the model Anthropic told most people to start with. It sat between Sonnet 5.5, which is cheaper and faster, and Fable 5.2, which costs twice as much, and Opus 5.6 now holds that middle spot.

There are two things to know about it. You can't switch thinking off on Opus 5.5, so if you need the shortest wait for an answer, a smaller model may fit better. Anthropic's safeguards also send most cybersecurity tasks to Opus 4.8, though verified practitioners can apply to Anthropic's Cyber Verification Program.

Say a five-person agency has Opus 5.5 set as the default in its coding tool. It can pick ten finished fixes, rerun them on Opus 5.6, compare the changes with what it shipped, and then switch the default.

## What changes if you move to Opus 5.6?

You pay the same price and the coding scores go up. These are Anthropic's figures, from [its launch page](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6):

| What | Opus 5.5 | Opus 5.6 |
| --- | --- | --- |
| Model ID | `claude-opus-5-5` | `claude-opus-5-6` |
| Price per 1M tokens | $4 in / $20 out | $4 in / $20 out |
| FrontierCode 2.0 at medium effort (a coding test) | 31% | 56% |
| Cost per task at default effort | Baseline | Similar or lower |
| Fast mode | $8 in / $40 out | $8 in / $40 out, on Google Cloud first |
| Zero data retention | Available | Available to organizations that qualify, otherwise 30-day retention |

There are three things to check before you switch. Structured outputs, which are answers forced into a fixed format, no longer guarantee a match to your format on 5.6, so add a check in your own code. Thinking summaries also no longer stream while the model works ([Claude changelog](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6)). The third is data retention. Opus 5.5 is available with zero data retention, but Anthropic keeps Opus 5.6 data for 30 days unless your organization qualifies for zero retention, so get that approved first if you've promised it to anyone. **lowob**'s page on [zero data retention](https://lowob.com/research/what-is-zero-data-retention/) explains the rule.

Some requests still land on 5.5. Opus 5.6 can send blocked questions about building large language models, and some code-breaking math, back to Opus 5.5, and on the API that's something you turn on. Blocked biology questions go to Opus 5.

## How did Opus 5.5 come about?

Anthropic released Opus 5.5 on September 22, 2026, as the successor to Opus 5, and it brought near-top capability at a lower price. Anthropic positioned it close to Fable 5.1 at about 40% lower running cost than Opus 5, so teams could default to one model for most work.

| Date | Milestone | Source |
| --- | --- | --- |
| Mar 4, 2024 | Claude 3 Opus, the first model under the Opus name | Anthropic SDK changelog |
| Before Sep 2026 | Opus 4, 4.1, 4.5, 4.6, 4.7, 4.8 and Opus 5 ship. Opus 4.5 was deprecated November 23, 2026 and retires January 22, 2027 | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview); [**lowob** retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) (checked December 13, 2026) |
| Sep 22, 2026 | Opus 5.5 launches at $4 / $20 with fast mode | [Anthropic](https://www.anthropic.com/news/claude-opus-5-5) |
| Nov 9, 2026 | Fable 5.2 launches; Anthropic still calls Opus 5.5 its "strongest daily driver" | [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) |
| Dec 18, 2026 | Anthropic says it will block pretraining research on its next Opus model | [Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research) |
| Dec 21, 2026 | Opus 5.6 launches at the same $4 / $20 | [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) |

Right now Opus 5.5 is still available, one version behind. Opus 5, 4.8, 4.7 and 4.6 are still listed at $5 / $25, so they cost more than either newer model, and Opus 4.5 retires January 22, 2027.

## What does it cost, and what is fast mode?

Opus 5.5 costs $4 per million input tokens and $20 per million output tokens. Compared with Opus 5, input fell from $5 to $4, output from $25 to $20, and cache reads from $0.50 to $0.20, and Anthropic says typical workloads cost about 40% less to run. If you can use Batch, it's half price at $2 / $10.

Fast mode gives you quicker output at double the standard rate: $8 in and $40 out. The prices are from [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), read December 23, 2026.

To put that on one job, **lowob** uses a standard task of 20,000 tokens in and 2,000 out at list price, with no caching. Thinking tokens bill as output but aren't counted, so expect to pay more on real work. This is arithmetic from list prices and not a measurement.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Claude Opus 5.5 | $4 / $20 | $0.12 |
| Claude Fable 5.2 | $8 / $40 | $0.24 |
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| Gemini 4 Neon | $3 / $15 | $0.090 |

Opus 5.6 costs the same as Opus 5.5 here, and Sonnet 5.6 the same as Sonnet 5.5. Sources: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/).

![One standard task: 20,000 tokens in, 2,000 out. Bars: Claude Opus 5.5 0.12; Claude Fable 5.2 0.24; Claude Sonnet 5.5 0.06; GPT-6.2 Sol 0.06; Gemini 4 Neon 0.09.](https://lowob.com/assets/research/visuals/claude-opus-5-5-3.svg)

One standard task: 20,000 tokens in, 2,000 out

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Claude Opus 5.5: $0.1200 [highlighted]
3. Claude Fable 5.2: $0.2400
4. Claude Sonnet 5.5: $0.0600
5. GPT-6.2 Sol: $0.0600
6. Gemini 4 Neon: $0.0900

## What is it best and worst at, by the evidence?

**Strongest at**

- **Agentic coding and computer use (maker claim).** Anthropic reports 66.4% on Terminal-Bench 4.0, a test of work in a command line (Fable 5.1: 55.8%), and 81.8% on OSWorld 2.1, a test of operating a computer (launch page, September 22, 2026).
- **Agent tasks (independent).** It's #3 on [Arena's Agent Arena Index](https://arena.ai/leaderboard) at Max effort, with a score of 1,388, read December 23, 2026. Opus 5.6 is #4 at 1,367, listed at High effort.

**Weakest at**

- **Cyber work is rerouted (maker).** Most cybersecurity tasks go to Opus 4.8 unless you're in the Cyber Verification Program.
- **No thinking-off mode (maker).** For the shortest wait, try Haiku 5.5, or Sonnet 5.5, which still lets you switch thinking off.
- **Value against Sonnet 5.5 (maker figures).** Sonnet 5.5 scored 70.6% on Terminal-Bench 4.0, above Opus 5.5's 66.4%, at half the price. Anthropic still says Opus is clearly stronger at complex, open-ended work.

If you want another independent view, see the [Artificial Analysis models leaderboard](https://artificialanalysis.ai/leaderboards/models). Its terms bar republishing, so its scores aren't repeated here, and **lowob** hasn't tested Opus 5.5 itself.

## Opus 5.5 vs Sonnet 5.5 vs Fable 5.2

For new work, choose between Opus 5.6, Sonnet 5.6 and Fable 5.2. If you're staying on the older models for now, start with Opus 5.5, drop to Sonnet 5.5 when the everyday work is clear-cut, and go up to Fable 5.2 only after Opus fails.

| Stay on Opus 5.5 when | Move on when |
| --- | --- |
| Your prompts and checks are tuned to it and you can't retest yet | You're starting something new: Opus 5.6 costs the same |
| You rely on structured outputs that must match your format, or on zero data retention you don't have approved for 5.6 | The work is clear and everyday: Sonnet 5.6 is half the price |
| Opus 5.6 keeps sending your model-building or code-breaking math requests back to 5.5 anyway | You're running high-volume classification: Haiku 5.5 |

Try not to mix up Opus 5.6, Opus 5.5 and Opus 5, which are three different models. The two newer ones cost $4 / $20 and Opus 5 costs $5 / $25, while Fable 5.2 sits above Opus at twice the price.

Several skills suit it. Use [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) for safe agentic edits, [research-brief-with-citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) for cited research, [write-an-agent-brief](https://lowob.com/research/ground-control/skills/write-an-agent-brief/) to plan agent jobs that Opus or Sonnet will run, and [write-a-qbr](https://lowob.com/research/ground-control/skills/write-a-qbr/) for finished documents.

Copy this routing note. It uses the 5.6 models:

```
Model choice for a new Claude project (Anthropic's guidance, Dec 2026):
- Start: claude-opus-5-6
- Faster or cheaper, well-scoped work: claude-sonnet-5-6
- High-volume classification, extraction, routing: claude-haiku-5-5
- Hardest cases only, after Opus fails: claude-fable-5-2
```

See the profiles for [Claude Sonnet 5.5](https://lowob.com/research/claude-sonnet-5-5/) and [Claude Fable 5.2](https://lowob.com/research/claude-fable-5-2/).

## Where can you run it?

You can run it on the Claude API, and Anthropic says it's on all platforms, including Amazon Web Services, Google Cloud and Microsoft Azure. Check the Bedrock, Vertex AI or Azure catalog for the model ID and regional price before you commit.

## What lowob would do

1. Search your tools and code for `claude-opus-5-5`, and list every place it's set.
2. Take ten finished tasks and write down what made each result acceptable.
3. Rerun them on Opus 5.6 and on Sonnet 5.6. Keep the cheaper one that passes.
4. Move your high-volume sorting and tagging to Haiku 5.5.
5. If you're still using Opus 4.5, plan the move now, because it retires January 22, 2027.

## Common questions

### Which Claude model should I start with?

Claude Opus 5.6, which Anthropic names as the model to start with for most workloads. If speed or cost matters more to you than peak capability, move down to Sonnet 5.6 or Haiku 5.5.

### How much cheaper is Opus 5.5 than Opus 5?

Per million tokens, input fell from $5 to $4, output from $25 to $20, and cache reads from $0.50 to $0.20. Anthropic says typical workloads cost about 40% less to run.

### Can I turn thinking off on Opus 5.5?

No. Anthropic's launch page says thinking can no longer be switched off on Opus 5.5.

### Does Opus 5.5 do cybersecurity work?

Anthropic's safeguards reroute most cybersecurity tasks to Opus 4.8. Verified practitioners can apply to Anthropic's Cyber Verification Program.

### What is the Claude Opus 5.5 model ID?

`claude-opus-5-5` on the Claude Platform.

### Is Opus 5.5 on Google Cloud?

Anthropic says it's on all platforms, including Google Cloud. Check Vertex AI's Model Garden for regional pricing.

### What is Opus 5.5's context window?

1 million tokens, with up to 128,000 output tokens.

### Does Opus 5.5 replace Opus 5?

Yes, and Opus 5.6 has since replaced Opus 5.5. Opus 5 is still listed at $5 / $25, which is more than either newer model.

### Should I switch from Opus 5.5 to Opus 5.6?

For most work, yes. The token price is the same, and Anthropic reports 56% against 31% on FrontierCode 2.0 at medium effort, but test first if your software depends on structured outputs, and check your retention terms if you rely on zero data retention.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Rerun ten finished Opus 5.5 tasks on Opus 5.6 this week and compare the results. If you want it wired into the tools you already use, [book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-claude-opus-5-5) Starts with a free one-hour consultation.

## Sources

- [Anthropic: Claude Opus 5.5 (September 22, 2026)](https://www.anthropic.com/news/claude-opus-5-5)
- [Anthropic: Claude Opus 5.6 and Claude Sonnet 5.6 (December 21, 2026)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Claude changelog: Opus 5.6 and Sonnet 5.6](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Anthropic: Introducing Claude Fable 5.2 and Claude Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [Anthropic: Expanding safeguards for AI research (December 18, 2026)](https://www.anthropic.com/news/expanding-safeguards-ai-research)
- [Arena: Agent Arena Index leaderboard (read December 23, 2026)](https://arena.ai/leaderboard)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [**lowob**: AI model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

Checked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Claude Opus 5.5. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/claude-opus-5-5/](https://lowob.com/research/claude-opus-5-5/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Clarified that Sonnet 5.5, and not Sonnet 5.6, still lets you switch thinking off.
- December 23, 2026: Added the stricter data retention rule on Opus 5.6, corrected where blocked requests go, and reread prices and the Arena leaderboard.
- December 20, 2026: First published.
