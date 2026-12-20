# Gemini 4 Neon

Source: https://lowob.com/research/gemini-4-neon/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Gemini 4 Neon (Nov 18, 2026) is Google's fast frontier model: $3 in, $15 out per 1M tokens, $0.15 cached, 1M context. Dated facts and evidence.

<section id="answer">

**Gemini 4 Neon is a Google Gemini 4 large language model, released on November 18, 2026, that brings frontier-level capability with fast end-to-end task completion to software engineering, knowledge work and science.** It costs $3 per million input tokens and $15 per million output tokens, with cached input at $0.15 (a 95% discount) and Batch at half price. It has a 1 million token context window. Google positions it as faster and cheaper per task than Carbon.

</section>

**IN SHORT:** Neon is the Gemini 4 model most teams should try first. It's a step below Carbon in price and, by Google's account, in depth, but it finishes whole tasks quickly. It's paid-tier only, and its caching discount is large if you reuse long prompts.

## Key facts

| Fact | Detail |
|---|---|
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
| Independent ranking | Arena text board: #4, 1,514, December 17, 2026 ([Arena](https://arena.ai/leaderboard/text)) |

## What is Gemini 4 Neon?

Neon is Google's fast frontier tier. It fills the gap between Carbon's depth and Hydrogen's speed, giving high-end results for less per task. Google aims it at coding, office work and science.

Google's tier names come from its launch posts. Google's live models page couldn't be read when **lowob** checked, so treat the tier role as unconfirmed.

A plain example: an accountant asks Neon to reconcile two spreadsheets and explain each mismatch, and it finishes in one pass. A data team could likewise use it to build and debug a forecasting notebook in one session.

Not to be confused with Gemini 4 Carbon, the deeper and costlier tier, or Gemini 4 Hydrogen, the cheaper everyday tier. In Google's setup, Neon can also orchestrate Hydrogen as a subagent.

Visual: Gemini 4 Neon sits between Carbon and Hydrogen

- The term: Gemini 4 Neon
- Related: Gemini 4 Carbon: deeper tier
- Related: Gemini 4 Hydrogen: subagents Neon can orchestrate
- Related: Prompt caching: 95% discount
- Related: Batch and Flex: half price
- Related: Antigravity: Google's agent IDE

## How did Neon come about?

Google DeepMind published Neon on November 18, 2026, six days after Hydrogen and eight days after Carbon reached general availability.

| Date | Milestone | Source |
|---|---|---|
| December 13, 2023 | Gemini 1.0 (gemini-pro) released to the API | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 23, 2024 | Gemini 1.5 Pro and Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| June 17, 2025 | Stable Gemini 2.5 Pro and Flash | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 18, 2025 | Gemini 3 Pro Preview | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| October 13, 2026 | Gemini 4 Argon GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 10, 2026 | Gemini 4 Carbon GA | [Google Carbon post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| November 12, 2026 | Gemini 4 Hydrogen | [Google Hydrogen post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) |
| November 18, 2026 | Gemini 4 Neon at $3 / $15 | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) |

Today it's the fast frontier tier of Gemini 4. **lowob**'s earlier news piece covers the launch pricing: [Gemini 4 Neon pricing](https://lowob.com/news/gemini-4-neon-pricing/).

## What does Neon cost?

Neon costs $3 per million input tokens and $15 per million output tokens. Cached input is $0.15. Batch and Flex are $1.50 / $7.50, and Priority is $5.40 / $27. There's no free tier.

Standard **lowob** task: 20,000 input and 2,000 output tokens, standard rates, no caching, thinking tokens not counted. List-price arithmetic, not a measurement. Anthropic and OpenAI prices confirmed December 20, 2026.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Gemini 4 Neon | $3 / $15 | $0.090 |
| Gemini 4 Carbon | $4 / $20 | $0.12 |
| Claude Opus 5.5 | $4 / $20 | $0.12 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |

Visual: One standard task costs $0.090 on Neon, less than Carbon and Opus 5.5, more than GPT-6.2 Sol

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Gemini 4 Neon: $0.0900 [highlighted]
3. Gemini 4 Carbon: $0.1200
4. Claude Opus 5.5: $0.1200
5. GPT-6.2 Sol: $0.0600
Neon is cheaper than Carbon per token ($3 / $15 against $4 / $20), and Google adds that it costs 32% less per task at the default high setting. GPT-6.2 Sol is cheaper per token still. Price per token is only half the story; what you pay depends on how many thinking tokens each model burns, and that's what **lowob**'s planned tests will measure.

Caching is where Neon gets interesting. A 100,000-token system prompt reused 1,000 times costs about $15 cached ($0.15 per million, 100 million tokens) against $300 uncached ($3 per million). That's rough list-price math. It ignores cache-write charges, which rise to 1.25 times base input on January 12, 2027, so model your own pattern.

## What is Neon best and worst at?

**Strongest at**

- **Coding agents (Google's claim).** Google reports Terminal-Bench 4.1 at 65.2%. For a third-party view of coding agents, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its figures.
- **Business tasks (Google's claim).** Google says Neon is first on Legal Research Bench and Tax Agent Bench, and reports $16,843 on Vending-Bench 2. Those are Google's results, not **lowob**'s. If you use AI for legal or tax work, this is general information, not advice.
- **Chat preference (independent).** #4 on Arena's text board at 1,514 as of December 17, 2026 ([live board](https://arena.ai/leaderboard/text)). It's also placed on Arena's agent board ([arena.ai/leaderboard](https://arena.ai/leaderboard)).

**Weakest at**

- **Cost at the highest thinking level (Google's account).** It costs more per task.
- **Fabrication claims are internal.** Google's "lowest fabrication rate" claim comes from its own testing only.
- Cyber features are limited to the Fairwind program.

**lowob**'s planned tests are **not yet run**: site-change-pack-with-undo, spreadsheet-formula-helper, explain-a-metric-change, fact-check-against-sources and summarize-contract-key-terms. Same input, same skill text, default effort, three runs, median reported.

## Neon vs Carbon vs Hydrogen: which one?

Use Neon for fast, high-quality coding and analysis in a Google stack, especially when you can cache long prompts. Use Carbon for the hardest long-horizon projects. Use Hydrogen for everyday volume at half Neon's price.

| Pick Neon when | Skip Neon when |
|---|---|
| You need fast, high-quality coding and analysis in a Google stack | The project is the hardest long-horizon kind: Carbon |
| You cache long prompts ($0.15 cached input) | The work is everyday volume: Hydrogen |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Gemini 4 Neon | gemini-4-neon | Google | November 18, 2026 | 4 Neon | Carbon, Hydrogen, Antigravity, prompt caching |

## What we'd do

1. Pick one long, reusable prompt you already send often.
2. Price it cached and uncached on Neon with your real volume, including the January 12 cache-write change.
3. Run 20 real tasks on Neon and on Carbon. Count accepted outputs, not tokens.
4. Keep Hydrogen as the default for simple, high-volume steps.
5. Check Google's data terms for your tier. On the paid tier, prompts and responses are "not used to improve our products"; where a free tier exists, they are used. Vertex AI terms weren't read.

## Common questions

### What is Gemini 4 Neon's context window?

1 million tokens.

### Does Gemini 4 Neon have a free tier?

No. AI Studio lists no free tier for Neon.

### How much does Gemini 4 Neon cost?

$3 in, $15 out and $0.15 cached per million tokens. Batch and Flex cost $1.50 / $7.50, and Priority costs $5.40 / $27.

### Is Gemini 4 Neon cheaper than Carbon?

Per token, yes: $3 / $15 against $4 / $20. Google also says Neon costs 32% less per task than Carbon at the default high setting.

### Where can I use Gemini 4 Neon?

The Gemini API (paid tier), Gemini for business, Google Antigravity and the Gemini app for Pro and Ultra subscribers.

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
- [Gemini 4 Neon Launches at $3 In and $15 Out, Well Under OpenAI's Top Tier](https://lowob.com/news/gemini-4-neon-pricing/)
