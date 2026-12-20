# Gemini 4 Hydrogen

Source: https://lowob.com/research/gemini-4-hydrogen/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Gemini 4 Hydrogen (Nov 12, 2026) is Google's fast everyday Gemini 4 model: $1.50 in, $7.50 out per 1M tokens, free tier, 1M context.

<section id="answer">

**Gemini 4 Hydrogen is a fast, cost-efficient Google Gemini 4 large language model, released on November 12, 2026, for everyday tasks and agentic workflows.** It costs $1.50 per million input tokens and $7.50 per million output tokens, flat across its 1 million token context window. Batch is half price. It has a free tier in the Gemini API, and Google says it replaces Gemini 3.8 Flash for teams migrating.

</section>

**IN SHORT:** Hydrogen is Google's everyday Gemini 4 model, the one you run on routine work and hand the odd hard case up to Carbon. Unlike Carbon and Neon, it has a free tier. If you're on Gemini 3.8 Flash, its price doubles to match Hydrogen's on January 1, 2027, so the saving from staying put disappears.

## Key facts

| Fact | Detail |
|---|---|
| Maker and ID | Google; API model ID gemini-4-hydrogen ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)) |
| Release date | November 12, 2026 (updated November 16) ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)) |
| Price | $1.50 in / $7.50 out per 1M tokens, flat across the context window ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cached, Batch, Priority | Cached $0.075; Batch and Flex $0.75 / $3.75; Priority $2.70 / $13.50 ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Free tier | Yes. Free-tier data is used to improve Google's products ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Context window | 1M tokens ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)) |
| Maker benchmark | Terminal-Bench 4.1: 57% against 18.2% for Gemini 3.8 Flash ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)) |
| Max output, input types, knowledge cutoff | Not confirmed on a Google page as of December 20, 2026 |
| Where to run it | Gemini API (all tiers); Gemini app (all users); Search; Antigravity; Gemini for business; Sheets |
| Independent ranking | Arena Agent Arena Index: #10, 1,265 (xHigh), read December 20, 2026 ([Arena](https://arena.ai/leaderboard)) |

## What is Gemini 4 Hydrogen?

Hydrogen is the execution tier of Gemini 4. It runs on its own, or as a subagent (a helper model that takes a piece of a bigger job) under Carbon or Neon. It replaces Gemini 3.8 Flash.

Google's tier names come from its launch posts. Google's live models page couldn't be read when **lowob** checked, so treat the tier role as unconfirmed.

A plain example: a sales team runs every inbound lead through Hydrogen to draft a reply and a CRM note, and reps approve each draft. Odd cases go up to Carbon.

Not to be confused with Gemini Helium, a separately listed model at the same price, or Gemini 3.8 Flash, which Hydrogen is meant to replace.

Visual: Gemini 4 Hydrogen replaces 3.8 Flash and escalates to Carbon

- The term: Gemini 4 Hydrogen
- Related: Gemini Helium: same price, separate model
- Related: Gemini 3.8 Flash: predecessor
- Related: Gemini 4 Carbon: escalation target
- Related: Subagent: runs under Carbon or Neon
- Related: Free tier: data used to improve products

## How did Hydrogen come about?

Google published Hydrogen on November 12, 2026. The problem it addresses is a fast, cheap model that can finish agent tasks on its own or take instructions from a bigger model. It's Gemini 4's everyday tier today, with Gemini Helium listed alongside at the same price.

| Date | Milestone | Source |
|---|---|---|
| December 13, 2023 | Gemini 1.0 (gemini-pro) released to the API | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 23, 2024 | Gemini 1.5 Pro and Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| June 17, 2025 | Stable Gemini 2.5 Pro and Flash | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 18, 2025 | Gemini 3 Pro Preview | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| September 2, 2026 | Gemini 3.8 Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 12, 2026 | Gemini 4 Hydrogen | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) |
| January 1, 2027 (scheduled) | 3.8 Flash price doubles to match Hydrogen | [AI Studio pricing](https://aistudio.google.com/docs/pricing) |

See also **lowob**'s news piece on [routine agent workflows](https://lowob.com/news/gemini-4-hydrogen-routine-agent-workflows/).

## What does Hydrogen cost, and is it free?

Hydrogen costs $1.50 per million input tokens and $7.50 per million output tokens, with no long-context surcharge. Cached input is $0.075. Batch and Flex are $0.75 / $3.75, and Priority is $2.70 / $13.50. Yes, there's a free tier, with a catch: on the free tier your data is used to improve Google's products. Paid-tier data isn't.

Standard **lowob** task: 20,000 input and 2,000 output tokens, standard rates, no caching, thinking tokens not counted. List-price arithmetic only. Anthropic and OpenAI prices confirmed December 20, 2026.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |
| Gemini 3.8 Flash (to Dec 31, 2026) | $0.75 / $3.75 | $0.022 |
| Gemini 3.8 Flash (from Jan 1, 2027) | $1.50 / $7.50 | $0.045 |
| GPT-6.1 Terra | $1 / $5 | $0.030 |
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |

Visual: One standard task costs $0.045 on Hydrogen, double Gemini 3.8 Flash today and equal to it from January 1

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Gemini 4 Hydrogen: $0.0450 [highlighted]
3. Gemini 3.8 Flash (to Dec 31, 2026): $0.0225
4. Gemini 3.8 Flash (from Jan 1, 2027): $0.0450
5. GPT-6.1 Terra: $0.0300
6. Claude Sonnet 5.5: $0.0600
A hundred such tasks cost $4.50 on Hydrogen. The same hundred cost $2.25 on 3.8 Flash until the end of this year, and $4.50 from January 1. Terra would be $3.00 and Sonnet 5.5 $6.00.

## What is Hydrogen best and worst at?

**Strongest at**

- **Fast agentic execution (Google's claim).** Terminal-Bench 4.1 at 57%, against 18.2% for 3.8 Flash. Google also says tasks finish 2.5x faster and with more than 5x fewer fabricated claims than on 3.8 Flash.
- **Agent ranking (independent).** #10 on Arena's Agent Arena Index at 1,265, read December 20, 2026. See the [live board](https://arena.ai/leaderboard). For a third-party cost and capability view, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its figures.

**Weakest at**

- **Deep reasoning (Google's account).** Teams still rely on Carbon and Argon for "deep architectural judgment".
- **Chat preference.** It wasn't in the visible top 15 of Arena's text board on December 17, 2026.

**lowob**'s planned tests are **not yet run**: triage-support-tickets, research-a-prospect, weekly-analytics-summary, fact-check-against-sources and triage-an-inbox. Same input, same skill text, default effort, three runs, median reported.

## Hydrogen vs Helium vs 3.8 Flash: what's the difference?

Hydrogen and Gemini Helium are separate model names at the same price, $1.50 / $7.50. Google's pages **lowob** read don't explain how they differ, and Helium's role and release date are not confirmed. Arena lists Helium on its boards, but Helium hasn't been tested.

Hydrogen and 3.8 Flash are easier. Google calls 3.8 Flash the predecessor Hydrogen is meant to replace. The two cost the same from January 1, 2027, and Google's figures put Hydrogen well ahead on agent tasks.

| Pick Hydrogen when | Skip Hydrogen when |
|---|---|
| You do everyday agent work on Google | You need deep reasoning: Carbon |
| You want a free tier for prototyping | You need the very cheapest bulk work: Flash-Lite |
| You're migrating off 3.8 Flash before its January 1 price rise | |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Gemini 4 Hydrogen | gemini-4-hydrogen | Google | November 12, 2026 | 4 Hydrogen | Gemini Helium, 3.8 Flash, Carbon, subagent |

## What we'd do

1. Before January 1, 2027, pull 50 real tasks from wherever you use 3.8 Flash.
2. Run them on Hydrogen and compare accepted outputs.
3. Price both from your own bill, not the list price.
4. Prototype on the free tier only with data you'd be happy for Google to use.
5. Keep Carbon as an escalation path for the hard cases, and check Google's data terms for your paid tier. Vertex AI terms weren't read.

## Common questions

### Does Gemini 4 Hydrogen have a long-context surcharge?

No. Google says the price is flat across the 1 million token window.

### Is Gemini 4 Hydrogen free?

AI Studio pricing lists a free tier. Free-tier data is used to improve Google's products. Paid-tier data isn't.

### What is Gemini Helium?

A separate Gemini model on Google's pricing page at the same price as Hydrogen. Google's pages **lowob** read give no other details.

### Should I move from Gemini 3.8 Flash to Hydrogen?

Google calls 3.8 Flash the predecessor Hydrogen is meant to replace and says Hydrogen finishes tasks 2.5x faster. From January 1, 2027, 3.8 Flash's price doubles to $1.50 / $7.50, the same as Hydrogen's. Test on your own tasks first.

## Sources

- [Google: Introducing Gemini 4 Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena leaderboard](https://arena.ai/leaderboard)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [Hydrogen news piece](https://lowob.com/news/gemini-4-hydrogen-routine-agent-workflows/), [Gemini tool profile](https://lowob.com/cortex/tools/gemini/), [Google Workspace Gemini pricing](https://lowob.com/research/google-workspace-gemini-pricing-2027/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Gemini review 2027: is it worth it?](https://lowob.com/cortex/tools/gemini/)
- [Gemini Enterprise Review (2027)](https://lowob.com/synapse/tools/gemini-enterprise/)
- [Google Workspace Gemini Pricing for 2027: Which Plan Gets What, the AI Expanded Access Add-on, and the Current Promotion](https://lowob.com/research/google-workspace-gemini-pricing-2027/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [Google Releases Gemini 4 Hydrogen for Everyday and Agentic Work](https://lowob.com/news/gemini-4-hydrogen-routine-agent-workflows/)
