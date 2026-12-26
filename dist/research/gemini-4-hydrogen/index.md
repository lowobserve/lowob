# Gemini 4 Hydrogen

Source: https://lowob.com/research/gemini-4-hydrogen/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Gemini 4 Hydrogen (Nov 12, 2026) is Google's fast everyday Gemini 4 model: $1.50 in, $7.50 out per 1M tokens, free tier, 1M context.

**Gemini 4 Hydrogen is a fast, cost-efficient Google Gemini 4 large language model, released on November 12, 2026, for everyday tasks and agentic workflows.** It costs $1.50 per million input tokens and $7.50 per million output tokens, flat across its 1 million token context window. Batch is half price. It has a free tier in the Gemini API, and Google says it replaces Gemini 3.8 Flash for teams migrating.

**IN SHORT:** Hydrogen is Google's everyday Gemini 4 model, the one you run on routine work while handing the odd hard case up to Carbon. Unlike Carbon and Neon, it has a free tier. And if you're on Gemini 3.8 Flash, that model's price doubles to match Hydrogen's on January 1, 2027, so the saving from staying put disappears.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker and ID | Google; API model ID gemini-4-hydrogen ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)) |
| Release date | November 12, 2026 (updated November 16) ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)) |
| Price | $1.50 in / $7.50 out per 1M tokens, flat across the context window ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cached, Batch, Priority | Cached $0.075; Batch and Flex $0.75 / $3.75; Priority $2.70 / $13.50 ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Cache-write change | From January 12, 2027, Gemini 4 cache writes cost 1.25x base input, which is $1.875 per 1M tokens on Hydrogen ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Free tier | Yes. Free-tier data is used to improve Google's products ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Context window | 1M tokens ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)) |
| Maker benchmark | Terminal-Bench 4.1: 57% against 18.2% for Gemini 3.8 Flash ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)) |
| Max output, input types, knowledge cutoff | Not confirmed on a Google page as of December 20, 2026 |
| Where to run it | Gemini API (all tiers); Gemini app (all users); Search; Antigravity; Gemini for business; Sheets |
| Independent ranking | Arena Agent Arena Index: #10, 1,265 (xHigh), read December 20, 2026 ([Arena](https://arena.ai/leaderboard)) |

## What is Gemini 4 Hydrogen?

Hydrogen is the execution tier of Gemini 4. It can run on its own, or as a subagent (a helper model that takes a piece of a bigger job) under Carbon or Neon, and it replaces Gemini 3.8 Flash.

The tier names and roles here come from Google's launch posts, because **lowob** couldn't read Google's live models page when it checked.

Say your sales team runs every inbound lead through Hydrogen to draft a reply and a CRM note. Your reps approve each draft, and the odd cases go up to Carbon.

Don't confuse it with Gemini Helium, which is a separately listed model at the same price, or with Gemini 3.8 Flash, which Hydrogen is meant to replace.

![Gemini 4 Hydrogen replaces 3.8 Flash and escalates to Carbon. The term Gemini 4 Hydrogen sits in the middle, linked to Gemini Helium, Gemini 3.8 Flash, Gemini 4 Carbon, Subagent, Free tier.](https://lowob.com/assets/research/visuals/gemini-4-hydrogen-4.svg)

Gemini 4 Hydrogen replaces 3.8 Flash and escalates to Carbon

Text version of this visual

- The term: Gemini 4 Hydrogen
- Related: Gemini Helium: same price, separate model
- Related: Gemini 3.8 Flash: predecessor
- Related: Gemini 4 Carbon: escalation target
- Related: Subagent: runs under Carbon or Neon
- Related: Free tier: data used to improve products

## How did Hydrogen come about?

Google published Hydrogen on November 12, 2026, as a fast, cheap model that can finish agent tasks on its own or take instructions from a bigger one. Right now it's Gemini 4's everyday tier, with Gemini Helium listed alongside at the same price.

| Date | Milestone | Source |
| --- | --- | --- |
| December 13, 2023 | Gemini 1.0 (gemini-pro) released to the API | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 23, 2024 | Gemini 1.5 Pro and Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| June 17, 2025 | Stable Gemini 2.5 Pro and Flash | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 18, 2025 | Gemini 3 Pro Preview | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| September 2, 2026 | Gemini 3.8 Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 12, 2026 | Gemini 4 Hydrogen | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) |
| January 1, 2027 (scheduled) | 3.8 Flash price doubles to match Hydrogen | [AI Studio pricing](https://aistudio.google.com/docs/pricing) |

**lowob** also has a news piece on [routine agent workflows](https://lowob.com/news/gemini-4-hydrogen-routine-agent-workflows/).

## What does Hydrogen cost, and is it free?

Hydrogen costs $1.50 per million input tokens and $7.50 per million output tokens, with no long-context surcharge. Cached input is $0.075, Batch and Flex are $0.75 / $3.75, and Priority is $2.70 / $13.50. There is a free tier too, but the catch is that your data there is used to improve Google's products, which doesn't happen on the paid tier.

To compare models, **lowob** prices one standard task of 20,000 input and 2,000 output tokens at standard rates. Caching and thinking tokens are left out, so it's list-price arithmetic only, and the Anthropic and OpenAI prices were confirmed December 20, 2026.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |
| Gemini 3.8 Flash (to Dec 31, 2026) | $0.75 / $3.75 | $0.0225 |
| Gemini 3.8 Flash (from Jan 1, 2027) | $1.50 / $7.50 | $0.045 |
| GPT-6.1 Terra | $1 / $5 | $0.030 |
| Claude Sonnet 5.6 and 5.5 | $2 / $10 | $0.060 |

![One standard task costs $0.045 on Hydrogen, double Gemini 3.8 Flash today and equal to it from January 1. Bars: Gemini 4 Hydrogen 0.045; Gemini 3.8 Flash (to Dec 31, 2026) 0.0225; Gemini 3.8 Flash (from Jan 1, 2027) 0.045; GPT-6.1 Terra 0.03; Claude Sonnet 5.5 0.06.](https://lowob.com/assets/research/visuals/gemini-4-hydrogen-3.svg)

One standard task costs $0.045 on Hydrogen, double Gemini 3.8 Flash today and equal to it from January 1

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Gemini 4 Hydrogen: $0.0450 [highlighted]
3. Gemini 3.8 Flash (to Dec 31, 2026): $0.0225
4. Gemini 3.8 Flash (from Jan 1, 2027): $0.0450
5. GPT-6.1 Terra: $0.0300
6. Claude Sonnet 5.5: $0.0600

A hundred such tasks cost $4.50 on Hydrogen. The same hundred cost $2.25 on 3.8 Flash until the end of this year, and $4.50 from January 1. Terra would be $3.00 and Sonnet 5.5 $6.00.

## What is Hydrogen best and worst at?

**Strongest at**

- **Fast agentic execution (Google's claim).** Terminal-Bench 4.1 at 57%, against 18.2% for 3.8 Flash. Google also says tasks finish 2.5x faster than on 3.8 Flash, and that fabricated claims fall by more than 5x, though its post doesn't spell out what that second figure is measured against.
- **Agent ranking (independent).** #10 on Arena's Agent Arena Index at 1,265, read December 20, 2026. Gemini Helium held #10 when **lowob** looked again on December 23, so Hydrogen has probably slipped a little, and you can check the [live board](https://arena.ai/leaderboard). **lowob** doesn't republish [Artificial Analysis](https://artificialanalysis.ai/) figures, so go there for its current ranking on cost and capability.

**Weakest at**

- **Deep reasoning (Google's account).** In its November launch post, Google said teams rely on Carbon and Argon for "deep architectural judgment". Argon has since been retired on the Gemini API, so Carbon is the one to move up to.
- **Chat preference.** It wasn't in the visible top 15 of Arena's text board on December 17, 2026, although it was #8 on the Creative Writing board that day, at 1,500.

**lowob**'s planned tests are **not yet run**, and they are triage-support-tickets, research-a-prospect, weekly-analytics-summary, fact-check-against-sources and triage-an-inbox. The plan is to use the same input, the same skill text and default effort, with three runs and the median reported.

## Hydrogen vs Helium vs 3.8 Flash: what's the difference?

Hydrogen and Gemini Helium are separate model names at the same price, $1.50 / $7.50. The Google pages **lowob** read don't explain how they differ, and Helium's role and release date aren't confirmed. The one comparison to go on is Arena's agent index, where Helium was a place ahead on December 20, at #9 with 1,285 against Hydrogen's #10 with 1,265. That's close, and **lowob** hasn't tested either, so if you're building agents, run both on your own tasks. Hydrogen is the safer default, because Google has at least said what it's for.

Hydrogen and 3.8 Flash are easier to tell apart. Google calls 3.8 Flash the predecessor that Hydrogen is meant to replace, and its figures put Hydrogen well ahead on agent tasks. From January 1, 2027 the two cost the same for input and output, while Hydrogen's cached input is half the price, at $0.075 per million against $0.15.

| Pick Hydrogen when | Skip Hydrogen when |
| --- | --- |
| You do everyday agent work on Google | You need deep reasoning: Carbon |
| You want a free tier for prototyping | You need the very cheapest bulk work on Google: [Gemini 3.5 Flash-Lite](https://lowob.com/research/gemini-flash-lite/) is $0.30 / $2.50 |
| You're migrating off 3.8 Flash before its January 1 price rise | You aren't tied to Google and price matters most: [GPT-6.1 Terra](https://lowob.com/research/gpt-6-1-terra/) is $1 / $5 |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| Gemini 4 Hydrogen | gemini-4-hydrogen | Google | November 12, 2026 | 4 Hydrogen | Gemini Helium, 3.8 Flash, Carbon, subagent |

## What lowob would do

1. Before January 1, 2027, pull 50 real tasks from wherever you're using 3.8 Flash.
2. Run them on Hydrogen and compare accepted outputs.
3. Price both from your own bill instead of the list price.
4. Prototype on the free tier only with data you'd be happy for Google to use.
5. Keep Carbon as a place to send the hard cases, and check Google's data terms for your paid tier. The Vertex AI terms need a separate check.

## Common questions

### Does Gemini 4 Hydrogen have a long-context surcharge?

No. Google says the price is flat across the 1 million token window.

### Is Gemini 4 Hydrogen free?

AI Studio pricing lists a free tier, and data you send on it is used to improve Google's products. Paid-tier data isn't.

### What is Gemini Helium?

It's a separate Gemini model on Google's pricing page at the same price as Hydrogen, and the Google pages **lowob** read give no other details.

### Should I move from Gemini 3.8 Flash to Hydrogen?

Google calls 3.8 Flash the predecessor Hydrogen is meant to replace and says Hydrogen finishes tasks 2.5x faster. From January 1, 2027, 3.8 Flash's price doubles to $1.50 / $7.50, the same as Hydrogen's. Test it on your own tasks first.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Before January 1, take 50 tasks you run on 3.8 Flash today, run them on Hydrogen, and compare how many outputs you'd accept from each.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-gemini-4-hydrogen) Starts with a free one-hour consultation.

## Sources

- [Google: Introducing Gemini 4 Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena leaderboard](https://arena.ai/leaderboard)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [Hydrogen news piece](https://lowob.com/news/gemini-4-hydrogen-routine-agent-workflows/), [Gemini tool profile](https://lowob.com/cortex/tools/gemini/), [Google Workspace Gemini pricing](https://lowob.com/research/google-workspace-gemini-pricing-2027/)

Checked December 20, 2026, with Google's prices reread December 23. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Gemini 4 Hydrogen. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/gemini-4-hydrogen/](https://lowob.com/research/gemini-4-hydrogen/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added how Hydrogen compares with Gemini Helium on Arena's agent index, the January 12 cache-write charge, and the cheaper options with their prices.
- December 23, 2026: Reread Google's prices, which haven't changed, noted that Argon has been retired, and corrected what Google's fabrication claim covers.
- December 20, 2026: First published.
