# Claude Opus 5.5

Source: https://lowob.com/research/claude-opus-5-5/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Claude Opus 5.5, released Sept 22, 2026: $4 in, $20 out per 1M tokens, 1M context, Anthropic's recommended default. Dated facts and evidence.

<section id="answer">

**Claude Opus 5.5 is a large language model from Anthropic, released on September 22, 2026, and the model Anthropic recommends as the default starting point for most workloads.** It reads text and images and writes text, with a 1 million token context window and up to 128,000 output tokens. Its thinking is always on. The API price is $4 per million input tokens and $20 per million output tokens; Anthropic estimates it costs about 40% less to run than Opus 5 on typical workloads.

</section>

**IN SHORT:** Opus 5.5 is Anthropic's main high-end AI model, and the one Anthropic tells most people to start with. It's priced at half of Fable 5.2 and, on one of Anthropic's own coding tests, behind the cheaper Sonnet 5.5. **lowob** hasn't tested it yet.

## Key facts

| Field | Value |
|---|---|
| Term | Claude Opus 5.5 (API ID `claude-opus-5-5`) |
| Also called | Opus |
| Created by | Anthropic |
| First released | September 22, 2026 ([Anthropic](https://www.anthropic.com/news/claude-opus-5-5)) |
| Current version | 5.5, checked December 20, 2026 |
| Standard body | None (proprietary) |
| Status | Generally available; Anthropic's recommended default ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Context window and max output | 1M tokens in; 128K tokens out ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Modalities | In: text, image. Out: text |
| Thinking | Adaptive, always on; it can't be switched off ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| API price | $4 in / $20 out per 1M tokens ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing); matches the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch, cache, fast mode | Batch $2 / $10. Cache write $5 (5-minute) or $8 (1-hour); cache hit $0.20. Fast mode $8 / $40 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Where to run it | Claude API. Anthropic says it's on all platforms, including Amazon Web Services, Google Cloud and Microsoft Azure. Third-party price lists show Bedrock, Azure and Databricks IDs at $4 / $20, which **lowob** hasn't confirmed with the clouds |
| Knowledge cutoff | June 2026 |
| Data and retention | Available with zero data retention, per Anthropic's launch page. A preserved-thinking safeguard against distillation applies to API accounts created on or after August 31, 2026 |
| Related terms | Opus 5, Fable 5.2, Sonnet 5.5, fast mode, zero data retention |
| Checked | December 20, 2026 |

## What is Claude Opus 5.5?

It's the model Anthropic tells you to start with. Its models overview says to begin with Opus 5.5 for most workloads and to move down to Sonnet 5.5 or Haiku 5.5 when speed or cost matters more than peak capability.

Two details to know. Thinking can no longer be switched off on Opus 5.5, so if you want the lowest latency, a smaller model may fit better. And Anthropic's safeguards reroute most cybersecurity tasks to Opus 4.8. Verified practitioners can apply to Anthropic's Cyber Verification Program.

A plain example: a five-person agency makes Opus 5.5 the default in its coding tool. It writes landing-page changes and fixes bugs across the whole repository, and the team reviews each change before it ships.

## How did Opus 5.5 come about?

Anthropic released Opus 5.5 on September 22, 2026, as the successor to Opus 5. It brought near-top capability at a lower price. Anthropic positioned it close to Fable 5.1 at about 40% lower running cost than Opus 5, so teams could default to one model for most work.

| Date | Milestone | Source |
|---|---|---|
| Mar 4, 2024 | Claude 3 Opus, the first model under the Opus name | Not confirmed in **lowob**'s reading |
| Before Sep 2026 | Opus 4, 4.1, 4.5, 4.6, 4.7, 4.8 and Opus 5 ship (dates not confirmed). Opus 4.5 was deprecated November 23, 2026 and retires January 22, 2027 | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview); [lowob retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) (checked December 13, 2026) |
| Sep 22, 2026 | Opus 5.5 launches at $4 / $20 with fast mode | [Anthropic](https://www.anthropic.com/news/claude-opus-5-5) |
| Nov 9, 2026 | Fable 5.2 launches; Anthropic still calls Opus 5.5 its "strongest daily driver" | [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) |
| Dec 18, 2026 | Anthropic says it will block pretraining research on its next Opus model | [Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research) |

Where it stands today: it's Anthropic's recommended default. Opus 5, 4.8, 4.7 and 4.6 are still listed at $5 / $25, and Opus 4.5 retires January 22, 2027. That December 18 post refers to a "next Opus model", so a successor is coming. **lowob** doesn't know when.

## What does it cost, and what is fast mode?

Opus 5.5 costs $4 per million input tokens and $20 per million output tokens. Against Opus 5, input fell from $5 to $4, output from $25 to $20, and cache reads from $0.50 to $0.20. Anthropic says typical workloads cost about 40% less to run. Batch is half price at $2 / $10.

Fast mode is a faster setting at a higher price: $8 in and $40 out. Anthropic describes it as faster output; **lowob** hasn't timed it. The prices are from [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), read December 20, 2026.

**lowob**'s standard task is 20,000 tokens in and 2,000 out at list price, with no caching. Thinking tokens bill as output but aren't counted, so real tasks cost more. It's arithmetic, not a measurement.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Claude Opus 5.5 | $4 / $20 | $0.12 |
| Claude Fable 5.2 | $8 / $40 | $0.24 |
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| Gemini 4 Neon | $3 / $15 | $0.090 |

Sources: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/).

Visual: One standard task: 20,000 tokens in, 2,000 out

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Claude Opus 5.5: $0.1200 [highlighted]
3. Claude Fable 5.2: $0.2400
4. Claude Sonnet 5.5: $0.0600
5. GPT-6.2 Sol: $0.0600
6. Gemini 4 Neon: $0.0900

## What is it best and worst at, by the evidence?

**Strongest at**

- **Agentic coding and computer use (maker claim).** Anthropic reports 66.4% on Terminal-Bench 4.0 (Fable 5.1: 55.8%), 81.8% on OSWorld 2.1 (launch page, September 22, 2026).
- **Agent tasks (independent).** #3 on [Arena's Agent Arena Index](https://arena.ai/leaderboard) at Max effort, score 1,378, read December 20, 2026. Arena scores come from crowd votes.

**Weakest at**

- **Cyber work is rerouted (maker).** Most cybersecurity tasks go to Opus 4.8 unless you're in the Cyber Verification Program.
- **No thinking-off mode (maker).** For the lowest latency, Sonnet 5.5 or Haiku 5.5 may fit better.
- **Value against Sonnet 5.5 (maker figures).** Sonnet 5.5 scored 70.6% on Terminal-Bench 4.0, above Opus 5.5's 66.4%, at half the price. Anthropic still says Opus is clearly stronger at complex, open-ended work.

**lowob** doesn't republish Artificial Analysis scores, because its terms bar it. You can read its [models leaderboard](https://artificialanalysis.ai/leaderboards/models) yourself. SWE-bench Verified has no entry for this model.

### What will **lowob** test?

Five tasks from the groundcontrol skills library, run the same way for every model: same input file, same skill text, the maker's default effort setting. **lowob** scores each run on the skill's own checklist plus accepted without edits, minutes of human fixing and dollars per accepted output. These have not been run.

| Task | What it checks | Result |
|---|---|---|
| [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) | Agentic multi-file editing, its claimed strength | Not yet tested |
| [research-brief-with-citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) | Knowledge work with sources | Not yet tested |
| [write-a-qbr](https://lowob.com/research/ground-control/skills/write-a-qbr/) | Polished business documents from numbers | Not yet tested |
| [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | The accuracy baseline shared by all profiles | Not yet tested |
| [explain-a-metric-change](https://lowob.com/research/ground-control/skills/explain-a-metric-change/) | Multi-step analytical reasoning on data | Not yet tested |

## Opus 5.5 vs Sonnet 5.5 vs Fable 5.2

Start with Opus 5.5, drop to Sonnet 5.5 for well-scoped everyday work, and go up to Fable 5.2 only after Opus fails.

| Pick Opus 5.5 when | Skip it when |
|---|---|
| You want one default model for coding and knowledge work | The work is well-scoped and everyday: Sonnet 5.5 is faster and half the price |
| Tasks are open-ended and multi-step | You're running high-volume classification: Haiku 5.5 |
| You need zero data retention on a top Anthropic model | You need thinking off for minimum latency |

Mix-ups to avoid: Opus 5.5 and Opus 5 are different models, and 5.5 is newer and cheaper ($4 / $20 against $5 / $25). Fable 5.2 sits above Opus at twice the price, while Opus is the recommended default. Sonnet scored higher on Terminal-Bench 4.0 in Anthropic's own table.

Skills that fit: [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) for safe agentic edits, [research-brief-with-citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) for cited research, [write-an-agent-brief](https://lowob.com/research/ground-control/skills/write-an-agent-brief/) for planning agent jobs that Opus or Sonnet will run, and [write-a-qbr](https://lowob.com/research/ground-control/skills/write-a-qbr/) for finished documents.

Copy this into a new Claude project:

```text
Model choice for a new Claude project (Anthropic's guidance, Dec 2026):
- Start: claude-opus-5-5
- Faster or cheaper, well-scoped work: claude-sonnet-5-5
- High-volume classification, extraction, routing: claude-haiku-5-5
- Hardest cases only, after Opus fails: claude-fable-5-2
```

See the profiles for [Claude Sonnet 5.5](https://lowob.com/research/claude-sonnet-5-5/) and [Claude Fable 5.2](https://lowob.com/research/claude-fable-5-2/).

## Where can you run it?

On the Claude API, and Anthropic says on all platforms, including Amazon Web Services, Google Cloud and Microsoft Azure. Check Vertex AI's Model Garden, the Bedrock catalog or Azure for the model ID and regional price before you commit. Third-party lists show Bedrock and Azure at $4 / $20, but those aren't the clouds' own pages.

## What we'd do

1. Make Opus 5.5 your default for one real workflow this week.
2. Write an acceptance checklist before you start, so "good enough" is defined.
3. Run the same task on Sonnet 5.5, and compare cost and fixing time.
4. Move your high-volume sorting and tagging to Haiku 5.5.
5. If you still use Opus 4.5, plan the move now. It retires January 22, 2027.

To set up model routing across your tools, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Which Claude model should I start with?

Anthropic's models overview says to start with Claude Opus 5.5 for most workloads. Move down to Sonnet 5.5 or Haiku 5.5 when speed or cost matters more than peak capability.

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

Anthropic presents it as the upgrade and links a migration guide. Opus 5 is still listed at $5 / $25.

## Sources

- [Anthropic: Claude Opus 5.5 (September 22, 2026)](https://www.anthropic.com/news/claude-opus-5-5)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Anthropic: Introducing Claude Fable 5.2 and Claude Mythos 5.2](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [Anthropic: Expanding safeguards for AI research (December 18, 2026)](https://www.anthropic.com/news/expanding-safeguards-ai-research)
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
- [Anthropic Review (2027)](https://lowob.com/synapse/tools/anthropic/)
- [Claude Plans Explained: Free, Pro, Max, Ultra, Team and Enterprise (December 2026)](https://lowob.com/research/claude-plans-explained/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [What Is a Reasoning Model?](https://lowob.com/research/what-is-a-reasoning-model/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [Anthropic Releases Claude Fable 5.2 at $8 In and $40 Out. Budget Escalation as Its Own Line](https://lowob.com/news/claude-fable-5-2-escalation-budget/)
