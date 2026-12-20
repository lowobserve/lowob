# Grok 4.7

Source: https://lowob.com/research/grok-4-7/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Grok 4.7 (Sept 21, 2026) is the flagship Grok model: $2 in, $6 out per 1M tokens, 500K context. Made by SpaceX Super Intelligence (formerly xAI).

<section id="answer">

**Grok 4.7 is the flagship large language model in the Grok family, released on September 21, 2026 by SpaceX Super Intelligence (SpaceXSI, formerly xAI), for coding and knowledge work.** It has a 500,000 token context window, configurable reasoning and a May 2026 knowledge cutoff. It costs $2 per million input tokens and $6 per million output tokens, the same price and speed as Grok 4.6. A fast variant gives twice the output speed at twice the price.

</section>

**IN SHORT:** Grok 4.7 is the main Grok model, aimed at long coding jobs and knowledge work. Its output price is low next to other top models, but its context window is half the 1 million tokens most rivals offer. The company behind it now publishes under the name SpaceX Super Intelligence, and the old x.ai pages redirect there.

## Key facts

| Fact | Detail |
|---|---|
| Maker | SpaceX Super Intelligence LLC (SpaceXSI), formerly xAI ([Grok 4.7 announcement](https://spacexsi.com/news/grok-4-7)) |
| Release date | September 21, 2026 ([Grok 4.7 announcement](https://spacexsi.com/news/grok-4-7)) |
| API model ID | grok-4.7 ([Grok developer docs](https://docs.grok.com/developers/models)) |
| Price | $2 in / $6 out per 1M tokens; a fast variant costs twice as much for twice the speed ([Grok developer docs](https://docs.grok.com/developers/models), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Context window | 500K tokens ([Grok developer docs](https://docs.grok.com/developers/models)) |
| Knowledge cutoff | May 2026 ([Grok developer docs](https://docs.grok.com/developers/models)) |
| Input and output types | Text and image in (image limit 25 MiB); text out ([Grok developer docs](https://docs.grok.com/developers/models)) |
| Cache, Batch, max output, data retention | Not confirmed by the maker as of December 20, 2026 |
| Where to run it | Grok API; Grok Build; Cursor; "model routers and cloud platforms" (unnamed) ([Grok 4.7 announcement](https://spacexsi.com/news/grok-4-7)) |
| Status | Current; listed as "New" and "Latest" |
| Independent ranking | Not in the visible top 15 of Arena's text or agent boards, December 2026 ([Arena](https://arena.ai/leaderboard)) |

## What is Grok 4.7?

Grok 4.7 is the top model in the Grok line, built for coding and long-running knowledge work. The maker's account is that it uses a larger base model and longer reinforcement learning (training by trial and reward) on tasks that take many hours, at an unchanged price.

Don't mix it up with Grok Build, which is the coding product; 4.7 is the model. And the Grok app subscriptions are a separate thing again, covered in [Grok plans explained](https://lowob.com/research/grok-plans-explained/).

A plain example: a developer runs Grok 4.7 in Cursor to write a long test suite. That job is mostly output tokens, and output is where Grok 4.7 is priced low, at $6 per million.

## Who makes Grok now?

SpaceX Super Intelligence LLC (SpaceXSI) publishes the Grok 4.7 announcement, and x.ai links now redirect to spacexsi.com. The developer docs have moved to docs.grok.com. **lowob** observed those redirects on December 20, 2026.

That's all the primary pages show. They name SpaceXSI as the publisher and the former name as xAI, but the reason for the change wasn't covered, and **lowob** won't guess at it. Practical effect: update bookmarks and vendor records. The model ID stays grok-4.7.

The [Grok Build pricing guide](https://lowob.com/research/grok-build-pricing/) covers the coding product.

## How did Grok 4.7 come about?

The Grok 4.7 announcement is dated September 21, 2026. The predecessor, Grok 4.6, reached Gemini Enterprise Agent Platform on August 21, 2026 and Microsoft Foundry on August 26, 2026. **lowob** couldn't verify earlier Grok history in this pass, so **lowob** doesn't list it.

| Date | Milestone | Source |
|---|---|---|
| August 21, 2026 | Grok 4.6 on Gemini Enterprise Agent Platform | SpaceXSI related post, read December 20, 2026 |
| August 26, 2026 | Grok 4.6 on Microsoft Foundry | SpaceXSI related post, read December 20, 2026 |
| September 21, 2026 | Grok 4.7 released at $2 / $6 | [Grok 4.7 announcement](https://spacexsi.com/news/grok-4-7) |
| December 2026 | x.ai redirects to spacexsi.com; docs move to docs.grok.com | [x.ai blog link](https://x.ai/blog/grok-4-7), observed December 20, 2026 |

Today it's the flagship Grok model.

Visual: Grok 4.7 sits next to Grok Build, Grok 4.6 and its fast variant

- The term: Grok 4.7
- Related: Grok Build: coding product
- Related: Grok 4.6: predecessor, same price
- Related: Fast variant: 2x speed, 2x price
- Related: SpaceXSI: maker (formerly xAI)
- Related: Context window: 500K

## What does Grok 4.7 cost?

Grok 4.7 costs $2 per million input tokens and $6 per million output tokens, per the developer docs on December 20, 2026. The fast variant costs twice as much for twice the speed. **lowob** couldn't confirm cached or Batch prices from the maker, so **lowob** doesn't print any.

The $6 output price is low among top-tier models. For comparison, Claude Sonnet 5.5 and GPT-6.2 Sol charge $10 per million output tokens, Claude Opus 5.5 charges $20, and Claude Fable 5.2 and GPT-6.3 Astra charge $40. Input is the same $2 as Sonnet 5.5 and Sol.

Standard **lowob** task: 20,000 input and 2,000 output tokens, standard rates, no caching, thinking tokens not counted. List-price arithmetic, not a measurement. Thinking tokens bill as output, so a model that thinks a lot can cost more than this table suggests.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Grok 4.7 | $2 / $6 | $0.052 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |
| Claude Sonnet 5.5 | $2 / $10 | $0.060 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |

Visual: One standard task costs $0.052 on Grok 4.7, between Hydrogen and GPT-6.2 Sol

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Grok 4.7: $0.0520 [highlighted]
3. GPT-6.2 Sol: $0.0600
4. Claude Sonnet 5.5: $0.0600
5. Gemini 4 Hydrogen: $0.0450
Input-heavy jobs show little difference, since all of these charge around $2 or less to read. The gap opens on long outputs: a job that writes 100,000 output tokens costs $0.60 on Grok 4.7 and $1.00 on Sonnet 5.5 or Sol.

## What is Grok 4.7 best and worst at?

**Strongest at**

- **Coding (the maker's claim).** The maker reports 71.0% on DeepSWE v1.1 at high effort and 46.3% on CursorBench 4.0 at xHigh. Its own table also shows Fable 5.1 Max ahead on several benchmarks.
- **Output price (fact).** $6 per million output tokens, compared above.

**Weakest at**

- **Context.** 500K, against 1 million for most rivals.
- **Independent rank.** It's not in the visible top 15 of Arena's boards, which rank by crowd votes ([Arena](https://arena.ai/leaderboard)).
- **Cost per task.** An independent index raises a cost-per-task question. See the current ranking on [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its figures. In-house tests will measure it.

**lowob**'s planned tests are **not yet run**: site-change-pack-with-undo, research-a-prospect, fact-check-against-sources, extract-numbers-from-a-report and explain-a-metric-change. Same input, same skill text, default effort, three runs, median reported.


| Pick Grok 4.7 when | Skip it when |
|---|---|
| Your work is output-heavy and $6 out matters | Your inputs run past 500K tokens |
| You already use Grok Build, or Cursor with Grok | Your own tests show high cost per task |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Grok 4.7 | grok-4.7 | SpaceX Super Intelligence (formerly xAI) | September 21, 2026 | 4.7 | Grok Build, Grok 4.6, fast variant, reasoning |

## What we'd do

1. If you use Grok, update bookmarks and vendor records: x.ai now goes to spacexsi.com, and docs are at docs.grok.com.
2. Take 20 real tasks that produce long outputs and run them on Grok 4.7 and on your current model.
3. Price each from your invoice and count accepted outputs.
4. Ask the vendor in writing about data retention, which **lowob** couldn't read.
5. Keep the model ID in a setting so you can switch. See [what is a reasoning model](https://lowob.com/research/what-is-a-reasoning-model/) for how effort settings change cost.

## Common questions

### Is Grok 4.7 on Azure?

Grok 4.6 reached Microsoft Foundry on August 26, 2026. Grok 4.7 on Foundry is unconfirmed.

### Who makes Grok now?

The Grok 4.7 announcement is published by SpaceX Super Intelligence LLC (SpaceXSI), and x.ai links redirect to spacexsi.com. Developer docs live at docs.grok.com.

### How much does Grok 4.7 cost?

$2 per million input tokens and $6 per million output tokens. A fast variant costs twice as much for twice the speed.

### What is Grok 4.7's context window?

500,000 tokens, half the 1 million offered by most rivals on this list.

## Sources

- [SpaceXSI: Grok 4.7](https://spacexsi.com/news/grok-4-7)
- [Grok developer docs: models](https://docs.grok.com/developers/models)
- [x.ai blog link (redirects to SpaceXSI)](https://x.ai/blog/grok-4-7)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena leaderboard](https://arena.ai/leaderboard)
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) and [OpenAI pricing](https://developers.openai.com/api/docs/pricing), for the comparison prices
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [Grok plans explained](https://lowob.com/research/grok-plans-explained/), [Grok Build pricing](https://lowob.com/research/grok-build-pricing/), [what is a context window](https://lowob.com/research/what-is-a-context-window/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Grok Plans Explained: What Replaced SuperGrok (December 2026)](https://lowob.com/research/grok-plans-explained/)
- [Grok Build pricing: what Cursor users pay now](https://lowob.com/research/grok-build-pricing/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [What Is a Reasoning Model?](https://lowob.com/research/what-is-a-reasoning-model/)
