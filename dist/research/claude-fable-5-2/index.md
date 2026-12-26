# Claude Fable 5.2

Source: https://lowob.com/research/claude-fable-5-2/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: Claude Fable 5.2 costs $8 in and $40 out per 1M tokens, twice the price of Opus 5.6, with a 1M context window. When to pay for it and when to skip it.

**Claude Fable 5.2 is Anthropic's top-tier generally available large language model, released on November 9, 2026, for demanding reasoning and long-horizon agentic work.** It reads text and images and writes text, with a 1 million token context window and up to 128,000 output tokens. Standard API prices are $8 per million input tokens and $40 per million output tokens, twice the price of Claude Opus 5.6, which Anthropic says to start with for most work. Anthropic says Fable 5.2 shares its underlying model with Claude Mythos 5.2, which it offers only to vetted organizations, and that Fable adds safeguards for cybersecurity and biology.

Fable 5.2 is the high end of what Anthropic sells to anyone who wants it, so it costs more and it's meant for the hardest jobs. For most work Anthropic itself points you to the cheaper Opus, which has been on version 5.6 since December 21, 2026. **lowob** hasn't tested any of these models yet.

**lowob** sells no model, so this page doesn't take a vendor's side. You'll see it say so when a claim comes from Anthropic, and anything from an independent leaderboard is dated. Where there's no evidence, the page reads "not yet tested by **lowob**".

## Key facts

| Field | Value |
| --- | --- |
| Term | Claude Fable 5.2 (API ID `claude-fable-5-2`) |
| Also called | Fable |
| Created by | Anthropic |
| First released | November 9, 2026 ([Anthropic launch page](https://www.anthropic.com/claude-fable-and-mythos-5-2)) |
| Current version | 5.2, checked December 23, 2026 |
| Standard body | None (proprietary model) |
| Status | Generally available. The same underlying model is offered as Claude Mythos 5.2 only to vetted organizations; Fable adds cyber and biology safeguards ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)) |
| Context window and max output | 1M tokens in; 128K tokens out ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Modalities | In: text, image. Out: text |
| API price | $8 in / $40 out per 1M tokens ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing); matches the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026) |
| Batch, cache, fast mode | Batch $4 / $20. Cache write $10 (5-minute) or $16 (1-hour); cache hit $0.20. Fast mode $16 / $80. US-only inference (`inference_geo` **"us"**) costs 1.1 times as much ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)) |
| Where to run it | Claude API. Anthropic reports it's on all platforms, including Amazon Web Services, Google Cloud and Microsoft Azure ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)). Confirm the model ID in each cloud's catalog |
| Knowledge cutoff | June 2026 ([Anthropic models overview](https://platform.claude.com/docs/en/about-claude/models/overview)) |
| Data and retention | Customers without Enterprise Frontier Safeguards get 30-day retention for safety monitoring ([Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2)). API use falls under Anthropic's Commercial Terms, outside the consumer training setting ([Claude plans explained](https://lowob.com/research/claude-plans-explained/)) |
| Related terms | Opus 5.5, reasoning model, fast mode, context window, model routing |
| Checked | December 23, 2026 |

## What is Claude Fable 5.2?

It's the model Anthropic sells for the problems a cheaper model gets wrong. You can give it up to a million tokens of text and images, and it thinks adaptively before it answers.

Anthropic says it's the same underlying model as Claude Mythos 5.2, and what differs is who gets it and which safeguards are on it. Fable goes to everyone with extra protections around cybersecurity and biology, while Mythos goes only to organizations Anthropic has vetted through its Cyber and Life Sciences Verification Programs. Since Mythos isn't generally available, **lowob** doesn't give it a profile page or a price.

Say a finance team drafts its weekly variance notes with a mid-priced model, and then the quarter-end reconciliation doesn't tie out across 40 spreadsheets. It can send that one job to Fable 5.2, so it pays for the extra capability only where it's needed.

## How did the Fable line come about?

Anthropic introduced Fable 5.2 on November 9, 2026, alongside the restricted-access Mythos 5.2, and on November 11 it edited one sentence of the launch page and added a footnote. The idea behind the line is to get Anthropic's top capability to everyone with safeguards on, while the version without some of the cyber and biology safeguards goes only to vetted organizations.

| Date | Milestone | Source |
| --- | --- | --- |
| Mar 14, 2023 | Anthropic releases the first Claude model | [Anthropic](https://www.anthropic.com/news/introducing-claude) |
| June 9, 2026 onward | Claude Fable 5 (June 9), then Fable 5.1 (date not confirmed), at $10 in / $50 out | [Anthropic](https://platform.claude.com/docs/en/about-claude/models/overview) SDK changelog |
| Sep 22, 2026 | Claude Opus 5.5 launches; Anthropic compares it with Fable 5.1 | [Anthropic](https://www.anthropic.com/news/claude-opus-5-5) |
| Nov 9, 2026 | Fable 5.2 launches at $8 in / $40 out, cheaper than Fable 5.1 | [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) |
| Nov 11, 2026 | Anthropic amends one sentence of the launch page and adds a footnote | [Anthropic](https://www.anthropic.com/claude-fable-and-mythos-5-2) |

Fable 5.1 and Fable 5 are still listed at $10 / $50, so the older versions now cost more than 5.2 does at $8 / $40. If you're still calling one of them, 5.2 is the version to test next.

## What does Claude Fable 5.2 cost?

Standard API prices are $8 per million input tokens and $40 per million output tokens, or half that through the Batch API. Fast mode costs $16 in and $80 out and isn't available with Batch. Fable 5.2 cut the Fable list price from $10 / $50 on Fable 5.1.

It's hard to picture what a million tokens buys, so it helps to price one task. **lowob**'s standard task is 20,000 tokens in and 2,000 out, at list price with no caching. Thinking tokens bill as output but aren't counted here, so your real tasks will cost more. This is arithmetic from the list price and not a measurement.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Claude Fable 5.2 | $8 / $40 | $0.24 |
| Claude Opus 5.5 | $4 / $20 | $0.12 |
| GPT-6.3 Astra | $8 / $40 | $0.24 |
| Gemini 4 Carbon | $4 / $20 | $0.12 |

Sources: [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing) and the [groundcontrol prices page](https://lowob.com/research/ground-control/prices/). If you go on price alone, Fable 5.2 ties GPT-6.3 Astra as the most expensive of these four. OpenAI's restricted specialist models, such as GPT-6 Rosalind, cost more.

![One standard task: 20,000 tokens in, 2,000 out. Bars: Claude Fable 5.2 0.24; Claude Opus 5.5 0.12; GPT-6.3 Astra 0.24; Gemini 4 Carbon 0.12.](https://lowob.com/assets/research/visuals/claude-fable-5-2-3.svg)

One standard task: 20,000 tokens in, 2,000 out

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Claude Fable 5.2: $0.2400 [highlighted]
3. Claude Opus 5.5: $0.1200
4. GPT-6.3 Astra: $0.2400
5. Gemini 4 Carbon: $0.1200

## What is it best and worst at, by the evidence?

**lowob** only names a strength when there's evidence for it, which can be a maker claim (labeled as one), an independent result (dated) or a **lowob** test. Those tests haven't been run yet.

**Strongest at**

- **Coding, finance and the sciences (maker claim).** Anthropic states Fable 5.2 sets a new bar in all three. It cites FrontierSWE v2 at 69.9% against Opus 5.5's 62.3%, and Remote Labor Index at 41.3% against 21.3% (launch page, November 9, 2026).
- **Agentic work (independent).** Fable 5.2 (Max effort) is #1 on [Arena's Agent Arena Index](https://arena.ai/leaderboard) at 1,448, read December 23, 2026. Opus 5.6 is #4 at 1,367, listed at High effort.
- **Cost per task at high effort (maker claim).** Anthropic notes Fable 5.2 at High effort matches Opus 5.5's top FrontierCode score at roughly half the cost per task.

**Weakest at**

- **Price.** At $40 per million output tokens it ties GPT-6.3 Astra and costs twice as much as Opus 5.6.
- **Blocked work (maker statement).** Anthropic says classifiers block penetration testing, exploit generation and most research biology. Those requests get answers from Opus 4.8 (cyber) or Opus 5 (biology).
- **Not ahead everywhere (maker statement).** In accelerator kernel optimization and LLM architecture work, Anthropic reports it's at about the level of Opus 5.5.

You won't see Artificial Analysis scores here, since its terms bar **lowob** from republishing them, but you can read its [models leaderboard](https://artificialanalysis.ai/leaderboards/models) yourself. SWE-bench Verified has no entry for this model, so it can't support a claim either way.

### What will lowob test?

The plan is five tasks from the groundcontrol skills library, with every model getting the same input file, the same skill text, the maker's default effort setting and no extra system prompt. **lowob** scores each run with the skill's own checklist, plus three numbers, which are accepted without edits, minutes of human fixing, and dollars per accepted output from the API bill. Each task runs three times and the median is reported. None of them have been run, so every result below reads "not yet tested".

| Task | What it checks | Result |
| --- | --- | --- |
| [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) | Claim-by-claim accuracy on a long source pack, where a top model should earn its price | Not yet tested |
| [research-brief-with-citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) | Multi-source synthesis with citations | Not yet tested |
| [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) | Careful, multi-file agentic editing | Not yet tested |
| [extract-numbers-from-a-report](https://lowob.com/research/ground-control/skills/extract-numbers-from-a-report/) | Precision on a long PDF with charts | Not yet tested |
| [write-an-agent-brief](https://lowob.com/research/ground-control/skills/write-an-agent-brief/) | Whether it plans well enough for a cheaper model to execute | Not yet tested |

## Fable 5.2 vs Opus 5.5: which should you use?

Use Opus by default (Opus 5.6 arrived December 21, 2026 at the same price as 5.5) and send Fable only what Opus gets wrong. Anthropic's November launch page calls Fable 5.2 a step above Opus 5.5 in almost all the capabilities it evaluated, yet it still recommended Opus 5.5 as its "strongest daily driver", and its [models overview](https://platform.claude.com/docs/en/about-claude/models/overview) now says to start with Opus 5.6 for most workloads. Opus costs half as much per token. That's Anthropic's own advice, and it's the best argument for routing, which means sending each job to the cheapest model that passes.

The case for Fable got narrower when Opus 5.6 came out. On FrontierCode 2.0, a coding test, Anthropic's launch pages give Fable 5.2 49.1% and [Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) 57.6%, both at Xhigh effort, so the model that costs half as much scores higher. Arena's agent index points the other way, with Fable still first. The two results measure different things, and Anthropic's 5.6 launch page gives no score for Fable, so for coding you should try Opus 5.6 first and only pay for Fable if it fails your own checklist. For long agent runs Fable is still worth a trial.

| Pick Fable 5.2 when | Skip it when |
| --- | --- |
| The task is hard, long and costly to get wrong | It's routine work. Anthropic says to start with Opus 5.6, at half the price |
| A cheaper model failed the same task on your acceptance checklist | You need penetration testing or research biology, which Fable blocks |
| You can budget escalation as its own line | Volume is high. Sonnet 5.6 or Haiku 5.5 cost far less per task |

It's easy to mix these up. Fable and Mythos are the same underlying model with different access, but Fable 5.2 and 5.1 are different versions, and 5.1 is still listed at $10 / $50. If you're after the cheaper models, see [Claude Opus 5.5](https://lowob.com/research/claude-opus-5-5/), and for a news view of when to escalate, see [the Fable 5.2 escalation budget](https://lowob.com/news/claude-fable-5-2-escalation-budget/).

A few skills fit its price. [research-brief-with-citations](https://lowob.com/research/ground-control/skills/research-brief-with-citations/) is the work it's priced for, and [fact-check-against-sources](https://lowob.com/research/ground-control/skills/fact-check-against-sources/) works as the final check on drafts from cheaper models. With [write-an-agent-brief](https://lowob.com/research/ground-control/skills/write-an-agent-brief/), Fable can plan while a cheaper model does the work, and [site-change-pack-with-undo](https://lowob.com/research/ground-control/skills/site-change-pack-with-undo/) keeps agentic edits reversible.

Copy this escalation rule into a routing config or agent brief:

```
Default: claude-opus-5-6 (or your mid-tier model).
Escalate to claude-fable-5-2 only when ALL are true:
1) the default model failed the acceptance checklist once, AND
2) the task value is above $___, AND
3) no cyber or bio content is involved (Fable blocks it).
Log: task id, reason, cost, accepted yes/no.
```

## Where can you run it, and what happens to your data?

You can run it on the Claude API, and Anthropic states it's available on all platforms, including Amazon Web Services, Google Cloud and Microsoft Azure. [AWS's own documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html) names Fable 5.2 among the Bedrock models that need data retention switched on. **lowob** hasn't confirmed regional prices, and Anthropic says Bedrock and Google Cloud set their own, so check the catalog before you plan around a cloud.

On data, Anthropic's launch pages say Opus 5.5 and Sonnet 5.5 are available with zero data retention. For Fable 5.2, the page says customers without Enterprise Frontier Safeguards get 30-day retention for safety monitoring, and you'll want to check Anthropic's training-use terms for your account. If this matters to you, read [what is zero data retention?](https://lowob.com/research/what-is-zero-data-retention/) and Anthropic's retention page before you send sensitive data.

## What lowob would do

1. Run your routine work on Opus 5.6 or a cheaper model first.
2. Write an acceptance checklist for one hard task, then run it on the cheaper model.
3. Escalate to Fable 5.2 only if that run fails, and record what it cost and whether you accepted the result.
4. Budget escalation as its own line, so a few hard jobs don't surprise you.
5. Recheck pricing monthly, because Fable 5, 5.1 and 5.2 all shipped in about five months.

To set up routing across your tools, book [**lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse).

## Common questions

### Is Claude Fable 5.2 better than Opus 5.5?

On Anthropic's own benchmarks, yes. Its launch page says Fable 5.2 is a step above Opus 5.5 in almost all the capabilities it evaluated, but the same page still recommends Opus 5.5 as the strongest daily driver, and Opus 5.5 costs half as much per token. Opus 5.6, out since December 21, 2026, scores above Fable 5.2 on Anthropic's FrontierCode 2.0 figures.

### How is Claude Fable 5.2 related to Claude Mythos 5.2?

Anthropic notes they're the same underlying model. Fable 5.2 adds cybersecurity and biology safeguards and is open to all users. Mythos 5.2 isn't generally available: Anthropic offers it only to vetted organizations.

### How much does Claude Fable 5.2 cost?

$8 per million input tokens and $40 per million output tokens, or half that through the Batch API. Fast mode costs $16 in and $80 out (Anthropic pricing, read December 23, 2026).

### What is Claude Fable 5.2's context window?

1 million tokens in and up to 128,000 tokens out, per Anthropic's models overview.

### Can I use Claude Fable 5.2 for penetration testing?

Not on general access. Anthropic says Fable's classifiers block high-risk cyber work such as penetration testing and exploit generation, and those queries get answers from Opus 4.8 instead.

### Is Claude Fable 5.2 available on Amazon Bedrock?

Yes. AWS's documentation names Fable 5.2, and it requires up to 30 days of data retention there, so requests are blocked if you've set Bedrock's retention mode to `none`. Check the Bedrock catalog for the model ID and regional price.

### Does Claude Fable 5.2 have a fast mode?

Yes, at $16 per million input tokens and $80 per million output tokens. It isn't available with the Batch API.

### What is Claude Fable 5.2's knowledge cutoff?

Anthropic lists a reliable knowledge cutoff of June 2026.

### Is Fable 5.2 included in Claude Pro?

No, you pay for it separately. On Pro and standard Team seats, each Fable message is billed through usage credits at API rates, and the launch offer that included it ended on November 16, 2026. Max, Ultra and premium Team seats include Fable for up to 50% of the weekly limit ([Anthropic help](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)). See [Claude plans explained](https://lowob.com/research/claude-plans-explained/).

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one hard job your current model keeps getting wrong, write down what an acceptable result looks like, and run it on Opus 5.6 first. If it still fails, run it on Fable 5.2 and compare what each one cost you per accepted result.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-claude-fable-5-2) Starts with a free one-hour consultation.

## Sources

- [Anthropic: Introducing Claude Fable 5.2 and Claude Mythos 5.2 (November 9, 2026)](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- [Anthropic: Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Anthropic: Models overview](https://platform.claude.com/docs/en/about-claude/models/overview)
- [Anthropic: Claude Opus 5.5](https://www.anthropic.com/news/claude-opus-5-5)
- [Arena: Agent Arena Index leaderboard (read December 23, 2026)](https://arena.ai/leaderboard)
- [Anthropic: Claude Opus 5.6 and Claude Sonnet 5.6 (December 21, 2026)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Anthropic help: Claude Fable models on your plan](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan)
- [AWS: data retention in Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html)
- [Artificial Analysis: models leaderboard (linked only)](https://artificialanalysis.ai/leaderboards/models)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [groundcontrol by **lowob**: prices](https://lowob.com/research/ground-control/prices/)

Checked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Claude Fable 5.2. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/claude-fable-5-2/](https://lowob.com/research/claude-fable-5-2/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Updated the copyable escalation rule to default to Claude Opus 5.6.
- December 23, 2026: Corrected how Fable is billed on Pro and standard Team seats, moved the default recommendation to Opus 5.6, and added its FrontierCode comparison, Bedrock's retention rule and a new Arena reading.
- December 20, 2026: First published.
