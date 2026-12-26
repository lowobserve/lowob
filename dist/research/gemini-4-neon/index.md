# Gemini 4 Neon

Source: https://lowob.com/research/gemini-4-neon/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Gemini 4 Neon (Nov 18, 2026) is Google's fast frontier model: $3 in, $15 out per 1M tokens, $0.15 cached, 1M context. Dated facts and evidence.

**Gemini 4 Neon is a Google Gemini 4 large language model, released on November 18, 2026, that brings frontier-level capability with fast end-to-end task completion to software engineering, knowledge work and science.** It costs $3 per million input tokens and $15 per million output tokens, with cached input at $0.15 (a 95% discount) and Batch at half price. It has a 1 million token context window. Google positions it as faster and cheaper per task than Carbon.

**IN SHORT:** Neon is the Gemini 4 model most teams should try first. It sits a step below Carbon in price and, by Google's account, in depth, but it gets through whole tasks quickly. You can only use it on the paid tier, and the caching discount is large if you reuse long prompts.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker and ID | Google; API model ID gemini-4-neon ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)) |
| Release date | November 18, 2026 ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)) |
| Price | $3 in / $15 out per 1M tokens ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Cached, Batch, Priority | Cached $0.15; Batch and Flex $1.50 / $7.50; Priority $5.40 / $27 ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Cache-write change | From January 12, 2027, Gemini 4 cache writes cost 1.25x base input ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Context window | 1M tokens ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)) |
| Free tier | None listed ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Per task vs Carbon | 32% less at the default high setting, per Google ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)) |
| Max output, input types, knowledge cutoff | Not confirmed on a Google page as of December 20, 2026 |
| Where to run it | Gemini API (paid tier); Gemini for business; Google Antigravity; Gemini app for Pro and Ultra subscribers. Vertex AI is not mentioned |
| Independent ranking | Arena text board: #4, 1,514, data as of December 21, 2026 ([Arena](https://arena.ai/leaderboard/text)), and Agent Arena Index: #6, 1,337, read December 23, 2026 ([Arena](https://arena.ai/leaderboard)) |

## What is Gemini 4 Neon?

Neon is Google's fast frontier tier, which fills the gap between Carbon's depth and Hydrogen's speed and gives you high-end results for less per task. Google aims it at coding, office work and science.

The tier names and roles here come from Google's launch posts, because **lowob** couldn't read Google's live models page when it checked.

Say you're an accountant and you ask Neon to reconcile two spreadsheets and explain each mismatch, and it finishes in one pass. A data team could likewise use it to build and debug a forecasting notebook in one session.

Neon isn't Gemini 4 Carbon, which is deeper and costs more, and it isn't Gemini 4 Hydrogen, the cheaper everyday tier. In Google's setup, Neon can also orchestrate Hydrogen as a subagent.

![Gemini 4 Neon sits between Carbon and Hydrogen. The term Gemini 4 Neon sits in the middle, linked to Gemini 4 Carbon, Gemini 4 Hydrogen, Prompt caching, Batch and Flex, Antigravity.](https://lowob.com/assets/research/visuals/gemini-4-neon-4.svg)

Gemini 4 Neon sits between Carbon and Hydrogen

Text version of this visual

- The term: Gemini 4 Neon
- Related: Gemini 4 Carbon: deeper tier
- Related: Gemini 4 Hydrogen: subagents Neon can orchestrate
- Related: Prompt caching: 95% discount
- Related: Batch and Flex: half price
- Related: Antigravity: Google's agent IDE

## How did Neon come about?

Google DeepMind published Neon on November 18, 2026, six days after Hydrogen and eight days after Carbon reached general availability.

| Date | Milestone | Source |
| --- | --- | --- |
| December 13, 2023 | Gemini 1.0 (gemini-pro) released to the API | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 23, 2024 | Gemini 1.5 Pro and Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| June 17, 2025 | Stable Gemini 2.5 Pro and Flash | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 18, 2025 | Gemini 3 Pro Preview | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| October 13, 2026 | Gemini 4 Argon GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 10, 2026 | Gemini 4 Carbon GA | [Google Carbon post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| November 12, 2026 | Gemini 4 Hydrogen | [Google Hydrogen post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) |
| November 18, 2026 | Gemini 4 Neon at $3 / $15 | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) |

It's currently the fast frontier tier of Gemini 4. The launch pricing is covered in **lowob**'s earlier news piece on [Gemini 4 Neon pricing](https://lowob.com/news/gemini-4-neon-pricing/).

## What does Neon cost?

Neon costs $3 per million input tokens and $15 per million output tokens, with cached input at $0.15. Batch and Flex are $1.50 / $7.50, Priority is $5.40 / $27, and there's no free tier.

Here Neon is priced on 20,000 input and 2,000 output tokens, **lowob**'s standard task, at standard rates and without caching or thinking tokens. That makes it list-price arithmetic and not a measurement. Anthropic and OpenAI prices were confirmed December 20, 2026.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Gemini 4 Neon | $3 / $15 | $0.090 |
| Gemini 4 Carbon | $4 / $20 | $0.12 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |
| Claude Opus 5.6 and 5.5 | $4 / $20 | $0.12 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |

![One standard task costs $0.090 on Neon, less than Carbon and Opus 5.5, more than GPT-6.2 Sol. Bars: Gemini 4 Neon 0.09; Gemini 4 Carbon 0.12; Claude Opus 5.5 0.12; GPT-6.2 Sol 0.06.](https://lowob.com/assets/research/visuals/gemini-4-neon-3.svg)

One standard task costs $0.090 on Neon, less than Carbon and Opus 5.5, more than GPT-6.2 Sol

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Gemini 4 Neon: $0.0900 [highlighted]
3. Gemini 4 Carbon: $0.1200
4. Claude Opus 5.5: $0.1200
5. GPT-6.2 Sol: $0.0600

Neon is cheaper than Carbon per token ($3 / $15 against $4 / $20), and Google adds that it costs 32% less per task at the default high setting. GPT-6.2 Sol is cheaper per token still. Price per token is only half the story; what you pay depends on how many thinking tokens each model burns, and that's what **lowob**'s planned tests will measure.

Caching is where Neon gets interesting. If you reuse a 100,000-token system prompt 1,000 times, that's 100 million tokens, which costs about $15 cached ($0.15 per million) against $300 uncached ($3 per million). From January 12, 2027 you also pay to write the cache, at 1.25 times base input, which is about $0.38 each time for that prompt. Write it once and the total barely moves. But if the calls are so far apart that the cache expires before every one, you'd pay about $375, which is more than not caching at all, so model your own pattern.

## What is Neon best and worst at?

**Strongest at**

- **Coding agents (Google's claim).** Google reports Terminal-Bench 4.1 at 65.2%. If you want a third-party view of coding agents, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/), since **lowob** doesn't republish its figures.
- **Business tasks (Google's claim).** Google says Neon is first on Legal Research Bench and Tax Agent Bench, both from Vals, and reports $16,843 on Vending-Bench 2. **lowob** hasn't checked those results. If you use AI for legal or tax work, this is general information, not advice.
- **Chat and agent preference (independent).** #4 on Arena's text board at 1,514, on data as of December 21, 2026 ([live board](https://arena.ai/leaderboard/text)), and #6 on its agent index at 1,337, read December 23 ([arena.ai/leaderboard](https://arena.ai/leaderboard)).

**Weakest at**

- **Savings above the default setting.** Google's 32% saving against Carbon is for the default high setting. At the top setting, xhigh, its post compares Neon with other makers' models and gives no figure against Carbon.
- **Fabrication claims are internal.** Google's "lowest fabrication rate" claim comes from its own testing only.
- Cyber features are limited to the Fairwind program.

**lowob** hasn't tested this model **yet**.

## Neon vs Carbon vs Hydrogen: which one?

If you're in a Google stack and need fast, high-quality coding and analysis, use Neon, especially when you can cache long prompts. Carbon is for the hardest long-horizon projects, and Hydrogen is for everyday volume at half Neon's price.

| Pick Neon when | Skip Neon when |
| --- | --- |
| You need fast, high-quality coding and analysis in a Google stack | The project is the hardest long-horizon kind: Carbon |
| You cache long prompts ($0.15 cached input) | The work is everyday volume: Hydrogen |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| Gemini 4 Neon | gemini-4-neon | Google | November 18, 2026 | 4 Neon | Carbon, Hydrogen, Antigravity, prompt caching |

## What lowob would do

1. Pick one long prompt that you already reuse often.
2. Price it cached and uncached on Neon with your real volume, including the January 12 cache-write change.
3. Run 20 real tasks on Neon and on Carbon, and count accepted outputs instead of tokens.
4. Keep Hydrogen as the default for simple, high-volume steps.
5. Check Google's data terms for your tier. On the paid tier, prompts and responses are "not used to improve our products". Google also lists an invite-only Contributor tier for Neon at half price, where your prompts may be used. The Vertex AI terms are one thing **lowob** hasn't read.

## Common questions

### What is Gemini 4 Neon's context window?

1 million tokens.

### Does Gemini 4 Neon have a free tier?

No. AI Studio lists no free tier for Neon.

### How much does Gemini 4 Neon cost?

$3 in, $15 out and $0.15 cached per million tokens. Batch and Flex cost $1.50 / $7.50, and Priority costs $5.40 / $27.

### Is Gemini 4 Neon cheaper than Carbon?

Per token, yes, at $3 / $15 against $4 / $20. Google also says Neon costs 32% less per task than Carbon at the default high setting.

### Where can I use Gemini 4 Neon?

You can use it in the Gemini API (paid tier), Gemini for business, Google Antigravity and the Gemini app for Pro and Ultra subscribers.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Find the longest prompt you send most often, count how many times a day you reuse it, and price it on Neon with and without caching before January 12.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-gemini-4-neon) Starts with a free one-hour consultation.

## Sources

- [Google: Introducing Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)
- [Google: Gemini 4 Carbon now available](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)
- [Google: Introducing Gemini 4 Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [Gemini Neon pricing news](https://lowob.com/news/gemini-4-neon-pricing/), [Gemini tool profile](https://lowob.com/cortex/tools/gemini/), [Google Workspace Gemini pricing](https://lowob.com/research/google-workspace-gemini-pricing-2027/)

Checked December 20, 2026, with Google's prices reread December 23. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Gemini 4 Neon. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/gemini-4-neon/](https://lowob.com/research/gemini-4-neon/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added Neon's rank on Arena's agent index and put Gemini 4 Hydrogen in the cost table.
- December 23, 2026: Corrected what Google says about cost at the highest thinking setting, and worked out the cache-write charge that starts January 12, 2027.
- December 20, 2026: First published.
