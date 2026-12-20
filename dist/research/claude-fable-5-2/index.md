# Claude Fable 5.2

Source: https://lowob.com/research/claude-fable-5-2/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: Claude Fable 5.2 is Anthropic's top general-access model: $8 in, $40 out per 1M tokens, 1M context. Dated history, evidence and when to pick it.

<section id="answer">

**Claude Fable 5.2 is Anthropic's most capable generally available large language model, released on November 9, 2026, for demanding reasoning and long-horizon agentic work.** It reads text and images and writes text, with a 1 million token context window and up to 128,000 output tokens. Standard API prices are $8 per million input tokens and $40 per million output tokens. Anthropic says Fable 5.2 shares its underlying model with Claude Mythos 5.2, which Anthropic offers only to vetted organizations; Fable adds safeguards for cybersecurity and biology.

</section>

**IN SHORT:** Fable 5.2 is Anthropic's most capable AI model that anyone can use. It costs more and is meant for the hardest jobs. For most work, Anthropic itself points you to the cheaper Opus 5.5, and **lowob** hasn't tested either model yet.

## Key facts

| Field | Value |
|---|---|
| Term | Claude Fable 5.2 (API ID `claude-fable-5-2`) |
| Also called | Fable |
| Created by | Anthropic |
| First released | November 9, 2026 ([Anthropic launch page](https://www.anthropic.com/claude-fable-and-mythos-5-2)) |
| Current version | 5.2, checked December 20, 2026 |
| Standard body | None (proprietary model) |
| Status | Generally available. The same underlying model is offered as Claude Mythos 5.2 only to vetted organizations; Fable adds cyber and biology safeguards ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)) |
| Context window and max output | 1M tokens in; 128K tokens out ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Modalities | In: text, image. Out: text |
| API price | $8 in / $40 out per 1M tokens ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing); matches the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch, cache, fast mode | Batch $4 / $20. Cache write $10 (5-minute) or $16 (1-hour); cache hit $0.20. Fast mode $16 / $80. US-only inference (`inference_geo` **lowob**) costs 1.1 times as much ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Where to run it | Claude API. Anthropic reports it's on all platforms, including Amazon Web Services, Google Cloud and Microsoft Azure ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)). Confirm the model ID in each cloud's catalog |
| Knowledge cutoff | June 2026 ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Data and retention | Customers without Enterprise Frontier Safeguards get 30-day retention for safety monitoring ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)). General API training-use terms: not confirmed as of December 20, 2026 |
| Related terms | Opus 5.5, reasoning model, fast mode, context window, model routing |
| Checked | December 20, 2026 |

## What is Claude Fable 5.2?

It's the model Anthropic sells for the problems a cheaper model gets wrong. It takes up to a million tokens of text and images and thinks adaptively before it answers.

It is the same underlying model as Claude Mythos 5.2, according to Anthropic. The difference is access and safeguards. Fable goes to everyone with extra protections around cybersecurity and biology. Mythos goes only to organizations Anthropic has vetted through its Cyber and Life Sciences Verification Programs. **lowob** gives Mythos no profile page and no price, because it isn't generally available.

A plain example: a finance team drafts its weekly variance notes with a mid-priced model. When the quarter-end reconciliation doesn't tie out across 40 spreadsheets, it sends that one job to Fable 5.2, so it pays for the extra capability only where it's needed.

## How did the Fable line come about?

Anthropic introduced Fable 5.2 on November 9, 2026, alongside the restricted-access Mythos 5.2. It edited one sentence of the launch page and added a footnote on November 11. The line exists to ship Anthropic's top capability to everyone with safeguards, while the unguarded version goes only to vetted cyber and life-sciences organizations.

| Date | Milestone | Source |
|---|---|---|
| Mar 14, 2023 | Anthropic releases the first Claude model | Not confirmed in **lowob**'s reading |
| Before Nov 2026 | Claude Fable 5, then Fable 5.1, at $10 in / $50 out. Release dates not confirmed | [Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview) (lists the models, no dates) |
| Sep 22, 2026 | Claude Opus 5.5 launches; Anthropic compares it with Fable 5.1 | [Anthropic](https://www.anthropic.com/news/claude-opus-5-5) |
| Nov 9, 2026 | Fable 5.2 launches at $8 in / $40 out, cheaper than Fable 5.1 | [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) |
| Nov 11, 2026 | Anthropic amends one sentence of the launch page and adds a footnote | [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) |

Where it stands today: it's Anthropic's top general-access model at $8 / $40. Fable 5.1 and Fable 5 are still listed at $10 / $50.

## What does Claude Fable 5.2 cost?

Standard API prices are $8 per million input tokens and $40 per million output tokens, or half that through the Batch API. Fast mode costs $16 in and $80 out and isn't available with Batch. Fable 5.2 cut the Fable list price from $10 / $50 on Fable 5.1.

A million tokens is a lot of text, so it helps to price one task. **lowob**'s standard task is 20,000 tokens in and 2,000 out, at list price with no caching. Thinking tokens bill as output but aren't counted here, so real tasks cost more. This is list-price arithmetic, not a measurement.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Claude Fable 5.2 | $8 / $40 | $0.24 |
| Claude Opus 5.5 | $4 / $20 | $0.12 |
| GPT-6.3 Astra | $8 / $40 | $0.24 |
| Gemini 4 Carbon | $4 / $20 | $0.12 |

Sources: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/). On price alone, Fable 5.2 ties GPT-6.3 Astra for the highest standard rate on the groundcontrol list.

Visual: One standard task: 20,000 tokens in, 2,000 out

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Claude Fable 5.2: $0.2400 [highlighted]
3. Claude Opus 5.5: $0.1200
4. GPT-6.3 Astra: $0.2400
5. Gemini 4 Carbon: $0.1200

## What is it best and worst at, by the evidence?

**lowob** only names a strength when it has evidence: a maker claim (labeled as one), an independent result (dated), or a **lowob** test. Those tests haven't been run yet.

**Strongest at**

- **Coding, finance and the sciences (maker claim).** Anthropic states Fable 5.2 sets a new bar in all three. It cites FrontierSWE v2 at 69.9% against Opus 5.5's 62.3%, and Remote Labor Index at 41.3% against 21.3% (launch page, November 9, 2026).
- **Agentic work (independent).** Fable 5.2 (Max effort) is #1 on [Arena's Agent Arena Index](https://arena.ai/leaderboard) at 1,448, read December 20, 2026. Arena scores come from crowd votes.
- **Cost per task at high effort (maker claim).** Anthropic notes Fable 5.2 at High effort matches Opus 5.5's top FrontierCode score at roughly half the cost per task.

**Weakest at**

- **Price.** $40 per million output tokens is the joint-highest standard rate on the groundcontrol list.
- **Blocked work (maker statement).** Anthropic says classifiers block penetration testing, exploit generation and most research biology. Those requests get answers from Opus 4.8 (cyber) or Opus 5 (biology).
- **Not ahead everywhere (maker statement).** In accelerator kernel optimization and LLM architecture work, Anthropic reports it's at about the level of Opus 5.5.

**lowob** doesn't republish Artificial Analysis scores, because its terms bar it. You can read its [models leaderboard](https://artificialanalysis.ai/leaderboards/models) yourself. SWE-bench Verified has no entry for this model, so it can't support a claim either way.

### What will **lowob** test?

Five tasks from the groundcontrol skills library. Every model gets the same input file, the same skill text, the maker's default effort setting and no extra system prompt. **lowob** scores each run with the skill's own checklist, plus three numbers: accepted without edits, minutes of human fixing, and dollars per accepted output from the API bill. Each task runs three times and the median is reported. These have not been run, so every result below reads "not yet tested".

| Task | What it checks | Result |
|---|---|---|
| [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | Claim-by-claim accuracy on a long source pack, where a top model should earn its price | Not yet tested |
| [research-brief-with-citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) | Multi-source synthesis with citations | Not yet tested |
| [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) | Careful, multi-file agentic editing | Not yet tested |
| [extract-numbers-from-a-report](https://lowob.com/research/ground-control/skills/extract-numbers-from-a-report/) | Precision on a long PDF with charts | Not yet tested |
| [write-an-agent-brief](https://lowob.com/research/ground-control/skills/write-an-agent-brief/) | Whether it plans well enough for a cheaper model to execute | Not yet tested |

## Fable 5.2 vs Opus 5.5: which should you use?

Use Opus 5.5 by default and send Fable only what Opus gets wrong. Anthropic's launch page calls Fable 5.2 a step above Opus 5.5 in almost all the capabilities it evaluated, yet still recommends Opus 5.5 as its "strongest daily driver". Opus costs half as much per token. Anthropic's own advice is the best argument for routing, which means sending each job to the cheapest model that passes.

| Pick Fable 5.2 when | Skip it when |
|---|---|
| The task is hard, long and costly to get wrong | It's routine work. Opus 5.5 is Anthropic's own pick at half the price |
| A cheaper model failed the same task on your acceptance checklist | You need penetration testing or research biology, which Fable blocks |
| You can budget escalation as its own line | Volume is high. Sonnet 5.5 or Haiku 5.5 cost far less per task |

Common mix-ups: Fable and Mythos are the same underlying model with different access. Fable 5.2 and 5.1 are different versions, and 5.1 is still listed at $10 / $50. For the cheaper models, see [Claude Opus 5.5](https://lowob.com/research/claude-opus-5-5/). For a news view of when to escalate, see [the Fable 5.2 escalation budget](https://lowob.com/news/claude-fable-5-2-escalation-budget/).

Skills that fit its price: [research-brief-with-citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) is the work it's priced for. [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) works as the final check on drafts from cheaper models. [write-an-agent-brief](https://lowob.com/research/ground-control/skills/write-an-agent-brief/) lets Fable plan while a cheaper model executes. [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) keeps agentic edits reversible.

Copy this escalation rule into a routing config or agent brief:

```text
Default: claude-opus-5-5 (or your mid-tier model).
Escalate to claude-fable-5-2 only when ALL are true:
1) the default model failed the acceptance checklist once, AND
2) the task value is above $___, AND
3) no cyber or bio content is involved (Fable blocks it).
Log: task id, reason, cost, accepted yes/no.
```

## Where can you run it, and what happens to your data?

You can run it on the Claude API, and Anthropic states it's available on all platforms, including Amazon Web Services, Google Cloud and Microsoft Azure. **lowob** hasn't confirmed the model IDs or regional prices in each cloud's catalog, and one third-party list **lowob** checked shows only Fable 5 and 5.1 there, so confirm before you plan around a cloud.

On data, Anthropic's launch pages say Opus 5.5 and Sonnet 5.5 are available with zero data retention. For Fable 5.2, the page says customers without Enterprise Frontier Safeguards get 30-day retention for safety monitoring. **lowob** didn't read the general training-use terms in this pass, so **lowob** is not stating them. If this matters to you, read [what is zero data retention?](https://lowob.com/research/what-is-zero-data-retention/) and Anthropic's retention page before you send sensitive data.

## What we'd do

1. Run your routine work on Opus 5.5 or a cheaper model first.
2. Write an acceptance checklist for one hard task, then run it on the cheaper model.
3. Escalate to Fable 5.2 only if that run fails, and record what it cost and whether you accepted the result.
4. Budget escalation as its own line, so a few hard jobs don't surprise you.
5. Recheck pricing monthly. Fable 5, 5.1 and 5.2 all shipped within about a year.

To set up routing across your tools, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is Claude Fable 5.2 better than Opus 5.5?

On Anthropic's own benchmarks, yes. Its launch page says Fable 5.2 is a step above Opus 5.5 in almost all the capabilities it evaluated. The same page still recommends Opus 5.5 as the strongest daily driver, and Opus 5.5 costs half as much per token.

### How is Claude Fable 5.2 related to Claude Mythos 5.2?

Anthropic notes they're the same underlying model. Fable 5.2 adds cybersecurity and biology safeguards and is open to all users. Mythos 5.2 isn't generally available: Anthropic offers it only to vetted organizations.

### How much does Claude Fable 5.2 cost?

$8 per million input tokens and $40 per million output tokens, or half that through the Batch API. Fast mode costs $16 in and $80 out (Anthropic pricing, read December 20, 2026).

### What is Claude Fable 5.2's context window?

1 million tokens in and up to 128,000 tokens out, per Anthropic's models overview.

### Can I use Claude Fable 5.2 for penetration testing?

Not on general access. Anthropic says Fable's classifiers block high-risk cyber work such as penetration testing and exploit generation. Those queries get answers from Opus 4.8 instead.

### Is Claude Fable 5.2 available on Amazon Bedrock?

Anthropic reports it's on all platforms, including Amazon Web Services, Google Cloud and Microsoft Azure. Check the Bedrock catalog for the model ID and regional price.

### Does Claude Fable 5.2 have a fast mode?

Yes, at $16 per million input tokens and $80 per million output tokens. It isn't available with the Batch API.

### What is Claude Fable 5.2's knowledge cutoff?

Anthropic lists a reliable knowledge cutoff of June 2026.

### Is Fable 5.2 included in Claude Pro?

The launch page says Fable is included for up to 50% of weekly usage on Pro and standard Team seats. Check the current plan page, and see [Claude plans explained](https://lowob.com/research/claude-plans-explained/).

## Sources

- [Anthropic: Introducing Claude Fable 5.2 and Claude Mythos 5.2 (November 9, 2026)](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Anthropic: Claude Opus 5.5](https://www.anthropic.com/news/claude-opus-5-5)
- [Arena: Agent Arena Index leaderboard (read December 20, 2026)](https://arena.ai/leaderboard)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Anthropic Releases Claude Fable 5.2 at $8 In and $40 Out. Budget Escalation as Its Own Line](https://lowob.com/news/claude-fable-5-2-escalation-budget/)
- [Claude Review (2027)](https://lowob.com/synapse/tools/claude/)
- [Anthropic Review (2027)](https://lowob.com/synapse/tools/anthropic/)
- [Claude Plans Explained: Free, Pro, Max, Ultra, Team and Enterprise (December 2026)](https://lowob.com/research/claude-plans-explained/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [What Is a Reasoning Model?](https://lowob.com/research/what-is-a-reasoning-model/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
