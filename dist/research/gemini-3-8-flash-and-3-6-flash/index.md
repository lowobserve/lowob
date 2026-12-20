# Gemini 3.8 Flash and 3.6 Flash

Source: https://lowob.com/research/gemini-3-8-flash-and-3-6-flash/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Gemini 3.8 Flash (Sept 2, 2026) and 3.6 Flash (July 21) cost $0.75 in, $3.75 out per 1M tokens until Dec 31, 2026, then double.

<section id="answer">

**Gemini 3.8 Flash is Google's most capable Flash-class large language model, released on September 2, 2026; Gemini 3.6 Flash is the previous-generation Flash model, released on July 21, 2026.** Both cost $0.75 per million input tokens and $3.75 per million output tokens through December 31, 2026, then $1.50 and $7.50 from January 1, 2027. Since October 8, 2026, requests to the deprecated 3.7 Flash route to 3.8 Flash, and requests to 3.5 Flash route to 3.6 Flash.

</section>

**IN SHORT:** Flash is Google's fast, low-cost model tier. On January 1, 2027, the price of both current Flash models doubles, Batch and caching rates included. From that date they cost the same as the newer Gemini 4 Hydrogen, which Google positions as 3.8 Flash's replacement.

## Key facts

| Fact | Detail |
|---|---|
| Release dates | 3.8 Flash: September 2, 2026 GA. 3.6 Flash: July 21, 2026 GA ([Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)) |
| Model IDs | gemini-3.8-flash, gemini-3.6-flash ([Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)) |
| Price now | $0.75 in / $3.75 out per 1M tokens through December 31, 2026 ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Price from January 1, 2027 | $1.50 / $7.50 ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Batch and Flex | $0.375 / $1.875 now, then $0.75 / $3.75 ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Caching | $0.075 now, then $0.15, plus storage of $0.50 now, then $1.00, per 1M tokens per hour ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Routing | 3.7 Flash to 3.8 Flash and 3.5 Flash to 3.6 Flash, both since October 8, 2026 ([Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)) |
| Context, output, input types, cutoff | Not confirmed on a Google page. Third-party lists show about 1M tokens in and 65,536 out, with text, image, audio and video in |
| Where to run it | Gemini API; Vertex AI is not confirmed |
| Independent ranking | 3.8 Flash on Arena's text board: #14, 1,496, December 17, 2026 ([Arena](https://arena.ai/leaderboard/text)) |

## What are Gemini 3.8 Flash and 3.6 Flash?

They are the fast, cheap tier of Google's Gemini 3 generation. Google describes 3.8 Flash as its "most intelligent Flash model", aimed at long-horizon software engineering and agents. That wording comes from a stored copy of Google's models page, so **lowob** can't confirm it's live. 3.6 Flash is the earlier generation.

Both are current and both are on the clock for a price rise.

A plain example: a support bot on 3.8 Flash costs twice as much per token from January 1, 2027. The team tests Hydrogen, which costs the same from that date. Another team simply budgets its 2027 chatbot spend at the new $1.50 / $7.50 rate.

Not to be confused with Gemini 3.5 Flash-Lite, the cheaper tier, or Gemini 4 Hydrogen, which Google positions as 3.8 Flash's replacement. Also separate: the 3.8 Flash-Lite TTS model, a text-to-speech product.

Visual: Gemini 3.8 and 3.6 Flash sit between Flash-Lite and Gemini 4 Hydrogen

- The term: Gemini 3.8 Flash and 3.6 Flash
- Related: Gemini 3.7 Flash: deprecated, routes to 3.8
- Related: Gemini 3.5 Flash: deprecated, routes to 3.6
- Related: Gemini 4 Hydrogen: successor tier
- Related: Flash-Lite: cheaper tier
- Related: Price change: Jan 1, 2027

## How did Flash come about?

Flash has been Gemini's fast tier since Gemini 1.5 Flash, previewed May 10, 2024. It gives developers a fast, cheap option for high-volume chat and agent work.

| Date | Milestone | Source |
|---|---|---|
| May 10, 2024 | Gemini 1.5 Flash preview | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| February 5, 2025 | gemini-2.0-flash-001 GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 19, 2026 | Gemini 3.5 Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| July 21, 2026 | Gemini 3.6 Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| August 13, 2026 | Gemini 3.7 Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| September 2, 2026 | Gemini 3.8 Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| October 8, 2026 | 3.7 Flash and 3.5 Flash deprecated and routed | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| January 1, 2027 | Price doubles | [AI Studio pricing](https://aistudio.google.com/docs/pricing) |

The changelog copy **lowob** read has no retrieval date, and Google's live models page couldn't be read, so **lowob** marks live status as unconfirmed.

## What changes on January 1, 2027?

The price of 3.8 Flash and 3.6 Flash doubles. Standard goes from $0.75 / $3.75 to $1.50 / $7.50 per million tokens. Batch and Flex double to $0.75 / $3.75. Caching goes from $0.075 to $0.15, and storage from $0.50 to $1.00 per million tokens per hour.

Standard **lowob** task: 20,000 input and 2,000 output tokens, standard rates, no caching, thinking tokens not counted. List-price arithmetic only.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Gemini 3.8 Flash (to Dec 31, 2026) | $0.75 / $3.75 | $0.022 |
| Gemini 3.8 Flash (from Jan 1, 2027) | $1.50 / $7.50 | $0.045 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |
| Gemini 3.5 Flash-Lite | $0.30 / $2.50 | $0.011 |

Visual: One standard task costs $0.022 on 3.8 Flash now and $0.045 from January 1, the same as Hydrogen

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Gemini 3.8 Flash (to Dec 31, 2026): $0.0225 [highlighted]
3. Gemini 3.8 Flash (from Jan 1, 2027): $0.0450 [highlighted]
4. Gemini 4 Hydrogen: $0.0450
5. Gemini 3.5 Flash-Lite: $0.0110
A team running 10,000 such tasks a month pays about $225 in December and about $450 from January, for the same work on the same model. Recheck with your own mix of cached and Batch traffic, since those rates double too.

Budget line for 2027: Gemini 3.8 and 3.6 Flash at $1.50 in and $7.50 out per million tokens standard, $0.75 / $3.75 Batch, effective January 1, 2027.

## What are they best and worst at?

**Strongest at**

- **Chat preference (independent).** 3.8 Flash is #14 on Arena's text board at 1,496 as of December 17, 2026. See the [live board](https://arena.ai/leaderboard/text). Arena scores come from crowd votes.
- **Positioning (Google's account).** "Most intelligent Flash model" for long-horizon software engineering and agents, from a stored copy of Google's models page.

**Weakest at**

- **Agentic coding (Google's figures).** Google's Hydrogen post puts 3.8 Flash at 18.2% on Terminal-Bench 4.1, against Hydrogen's 57%.
- **Cost from January 1, 2027.** It then matches Hydrogen's price.

For a third-party cost and capability view, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its figures. The planned tests are **not yet run**: triage-support-tickets, support-reply-drafts, faq-from-real-questions, fact-check-against-sources and weekly-community-digest.

## Flash vs Hydrogen: which should you use?

Keep 3.8 Flash for existing integrations through December 31, 2026. For new builds in 2027, compare Hydrogen first, since the price is the same and Google's figures favor Hydrogen on agent tasks.

| Pick Flash when | Skip Flash when |
|---|---|
| You have existing 3.8 Flash integrations to run through December 31, 2026 | You're starting a new build in 2027: compare Hydrogen at the same price |
| Chat-style work where Arena preference matters | |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Gemini 3.8 Flash; 3.6 Flash | gemini-3.8-flash; gemini-3.6-flash | Google | September 2, 2026; July 21, 2026 | 3.8 | Flash-Lite, Hydrogen, model routing, deprecation |

## What we'd do

1. Find every call to a Flash model, including ones that reach 3.8 or 3.6 by routing from 3.7 and 3.5.
2. Recompute next year's bill at $1.50 / $7.50 standard and $0.75 / $3.75 Batch.
3. Test Hydrogen on 50 real tasks and compare accepted outputs.
4. If you migrate, follow the steps in [how to migrate off a deprecated AI model](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/).
5. Check Google's data terms for your tier. On the paid tier, prompts and responses are "not used to improve our products"; where a free tier exists, they are used. Vertex AI terms weren't read.

## Common questions

### Does the price rise apply to Batch?

Yes. Batch and Flex double as well, to $0.75 / $3.75.

### When does the Gemini Flash price change?

On January 1, 2027, 3.8 Flash and 3.6 Flash go from $0.75 / $3.75 to $1.50 / $7.50 per million tokens. Caching rates double too.

### What happened to Gemini 3.7 Flash and 3.5 Flash?

Both were deprecated on October 8, 2026. Requests to 3.7 Flash route to 3.8 Flash, and requests to 3.5 Flash route to 3.6 Flash.

### Is 3.8 Flash being replaced?

Google's Hydrogen post calls 3.8 Flash the predecessor Hydrogen is meant to replace for migrating teams. From January 1, 2027, both cost the same.

## Sources

- [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Google: Introducing Gemini 4 Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/), [Gemini tool profile](https://lowob.com/cortex/tools/gemini/), [Google Workspace Gemini pricing](https://lowob.com/research/google-workspace-gemini-pricing-2027/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Gemini review 2027: is it worth it?](https://lowob.com/cortex/tools/gemini/)
- [Gemini Enterprise Review (2027)](https://lowob.com/synapse/tools/gemini-enterprise/)
- [Google Workspace Gemini Pricing for 2027: Which Plan Gets What, the AI Expanded Access Add-on, and the Current Promotion](https://lowob.com/research/google-workspace-gemini-pricing-2027/)
- [AI Model Retirement Calendar: Every Announced Deprecation Date in One Place](https://lowob.com/research/ai-model-retirement-calendar/)
- [What Is Prompt Caching?](https://lowob.com/research/what-is-prompt-caching/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [How to migrate off a deprecated AI model without breaking production](https://lowob.com/research/how-to-migrate-off-a-deprecated-ai-model/)
