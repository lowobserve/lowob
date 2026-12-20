# Gemini 4 Carbon

Source: https://lowob.com/research/gemini-4-carbon/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Gemini 4 Carbon is Google's top Gemini 4 model (GA Nov 10, 2026): $4 in, $20 out per 1M tokens, 1M context. Gemini 4 Argon now routes to it.

<section id="answer">

**Gemini 4 Carbon is Google's highest-tier Gemini 4 large language model, generally available since November 10, 2026, for tasks that need the deepest reasoning.** It costs $4 per million input tokens and $20 per million output tokens, with a 1 million token context window and implicit-only caching at $0.20. Google first released it about two weeks earlier to cybersecurity defenders through its Fairwind Program. Since December 15, 2026, requests to the retired Gemini 4 Argon route to Carbon at Carbon's price.

</section>

**IN SHORT:** Carbon is the most capable Gemini 4 model, and the most expensive. If your code still calls the older gemini-4-argon, it's now being answered by Carbon at Carbon's price, so check your bill. For most everyday work, Google itself points to the cheaper Neon.

## Key facts

| Fact | Detail |
|---|---|
| Maker and ID | Google (Google DeepMind); API model ID gemini-4-carbon ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)) |
| General availability | November 10, 2026; about two weeks earlier for cyber defenders via Fairwind ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)) |
| Price | $4 in / $20 out per 1M tokens, paid tier only; no free tier ([AI Studio pricing](https://aistudio.google.com/docs/pricing), [groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Introductory price | $2 / $10, ended November 30, 2026 ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)) |
| Caching | $0.20, implicit only. From January 12, 2027, Gemini 4 cache writes cost 1.25x the base input rate ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Batch | No Batch price listed for Carbon as of December 20, 2026 ([AI Studio pricing](https://aistudio.google.com/docs/pricing)) |
| Context window | 1M tokens ([Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)) |
| Max output, input types, knowledge cutoff | Not confirmed on a Google page as of December 20, 2026 |
| Argon routing | Argon deprecated December 15, 2026; requests route to Carbon at $4 / $20 ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)) |
| Where to run it | Gemini API (paid) in AI Studio and Android Studio; Gemini for business; Gemini app and AI Mode for Google AI Ultra. Vertex AI is not mentioned |
| Independent ranking | Arena text board: #2, 1,527, December 17, 2026 ([Arena](https://arena.ai/leaderboard/text)) |

## What is Gemini 4 Carbon?

Carbon is the deep-reasoning end of the Gemini 4 family. Google positions it for the hardest, longest-running projects: big code audits, multi-step research, long agent runs. Google's tier names (Carbon, Neon, Hydrogen) come from its launch posts; Google's live models page couldn't be read when **lowob** checked, so treat the tier role as unconfirmed.

The cheaper siblings are Gemini 4 Neon (fast frontier model) and Gemini 4 Hydrogen (everyday execution). Gemini 4 Argon, the original flagship, is retired.

A plain example: a security team uses Carbon for a long code audit and Hydrogen for routine triage.

Not to be confused with Argon, now routed here, or Neon, the cheaper, faster tier.

Visual: Gemini 4 Carbon is the top tier; Argon routes to it, Neon and Hydrogen sit below

- The term: Gemini 4 Carbon
- Related: Gemini 4 Argon: retired Dec 15, 2026; routes here
- Related: Gemini 4 Neon: faster, cheaper
- Related: Gemini 4 Hydrogen: everyday execution
- Related: Fairwind: cyber access program
- Related: Implicit caching: no explicit cache

## How did Gemini 4 come about?

Google unveiled Gemini 4 with Argon on September 30, 2026. Carbon followed to cyber defenders in late October and reached general availability on November 10. It's the deep-reasoning tier above Argon, and once Argon retired, Carbon became the top of Gemini 4.

| Date | Milestone | Source |
|---|---|---|
| December 13, 2023 | Gemini 1.0 (gemini-pro) released to the API | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| May 23, 2024 | Gemini 1.5 Pro and Flash GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| June 17, 2025 | Stable Gemini 2.5 Pro and Flash | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| November 18, 2025 | Gemini 3 Pro Preview | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| September 30, 2026 | Gemini 4 unveiled with Argon | Axios, September 30, 2026 (press); Google's Gemini 4 Argon post |
| October 13, 2026 | Gemini 4 Argon GA | [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog) |
| About October 27, 2026 | Carbon released to cyber defenders through the Fairwind Program | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) ("about two weeks earlier") |
| November 10, 2026 | Carbon GA; introductory $2 / $10 until November 30 | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) |
| December 15, 2026 | Argon deprecated; requests route to Carbon at $4 / $20 | [groundcontrol prices](https://lowob.com/research/ground-control/prices/) |

## What happened to Gemini 4 Argon?

Argon was deprecated on December 15, 2026, and requests to it now route to Carbon at Carbon's price. That's groundcontrol's record. Google's Carbon launch post doesn't mention retiring Argon, and **lowob** couldn't confirm it on Google's deprecations page, so check [Google's deprecations list](https://ai.google.dev/gemini-api/docs/deprecations) for your own account.

What it means in practice: if your code calls gemini-4-argon, your requests may have started billing at $4 / $20 since December 15. Arena's text board still shows an Argon score even though the model is retired, so don't read that as proof it's still being served.

The fix is the same as for any retirement. Change the model ID on purpose, retest, and compare cost per task against gemini-4-neon. **lowob**'s [model retirement calendar](https://lowob.com/research/ai-model-retirement-calendar/) tracks others on the way, and the earlier price change is covered in [the Carbon price news piece](https://lowob.com/news/gemini-carbon-price-doubles-amazon-ergo/).

## What does Carbon cost?

Carbon costs $4 per million input tokens and $20 per million output tokens on the paid Gemini API, with implicit caching at $0.20. The introductory rate of $2 / $10 ended November 30, 2026. There's no free tier, and no Batch price is listed.

Standard **lowob** task: 20,000 input and 2,000 output tokens at standard rates, no caching, thinking tokens not counted. List-price arithmetic only. Anthropic and OpenAI prices confirmed December 20, 2026.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Gemini 4 Carbon | $4 / $20 | $0.12 |
| Gemini 4 Neon | $3 / $15 | $0.090 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.045 |
| Claude Opus 5.5 | $4 / $20 | $0.12 |
| GPT-6.3 Astra | $8 / $40 | $0.24 |

Visual: One standard task costs $0.12 on Carbon, the same as Claude Opus 5.5 and half of GPT-6.3 Astra

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Gemini 4 Carbon: $0.1200 [highlighted]
3. Gemini 4 Neon: $0.0900
4. Gemini 4 Hydrogen: $0.0450
5. Claude Opus 5.5: $0.1200
6. GPT-6.3 Astra: $0.2400
A hundred such tasks cost $12 on Carbon and $9 on Neon. Google says Neon costs 32% less per task than Carbon at the default setting. The list-price gap is 25%, so the rest of Google's figure depends on how many tokens each model spends, which **lowob** hasn't measured.

One date to diarize: from January 12, 2027, Gemini 4 cache writes cost 1.25 times the base input rate. If you rely on caching, rerun your cost model.

## What is Carbon best and worst at?

**Strongest at**

- **Coding and automation (Google's claim).** Google says Carbon ranks first on CursorBench 4.0, Perplexity's WANDR and Zapier's AutomationBench, at over 2x lower cost per task than the next-best external model. It also reports strong cybersecurity results.
- **Chat preference (independent).** #2 on Arena's text board at 1,527 as of December 17, 2026. See the [live board](https://arena.ai/leaderboard/text). Arena scores come from crowd votes.

**Weakest at**

- **Token use (Google's account).** It uses more tokens than Argon, so a per-token price comparison understates the bill.
- **Prompt injection (Google's account).** Google calls robustness "still an area for improvement".
- **Batch.** No Batch price is listed.

It's also ranked on Arena's agent board, which you can check at [arena.ai/leaderboard](https://arena.ai/leaderboard). For a third-party cost and capability view, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't republish its figures.

**lowob**'s planned tests are **not yet run**: site-change-pack-with-undo, research-brief-with-citations, extract-numbers-from-a-report, fact-check-against-sources and write-an-agent-brief. Same input, same skill text, default effort, three runs, median reported.

## Carbon vs Neon vs Hydrogen: which one?

Start with Neon or Hydrogen and move up to Carbon only where you can show the work needs it. Per Google, Neon costs less per task for most software and knowledge work, and Hydrogen is half Neon's token price and built for fast execution.

| Pick Carbon when | Skip Carbon when |
|---|---|
| The hardest long-horizon work in a Google stack | Most software and knowledge work: Neon costs less per task, per Google |
| You were on Argon and need its successor | You need Batch pricing (none listed) |

## Names and IDs at a glance

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Gemini 4 Carbon | gemini-4-carbon | Google | November 10, 2026 (GA) | 4 Carbon | Gemini 4 Argon (retired), Neon, Hydrogen, Fairwind, implicit caching |

## What we'd do

1. Search your code and logs for gemini-4-argon. Replace the ID with an explicit choice.
2. Run 20 real tasks on Carbon and on Neon. Count accepted outputs and price each run from your invoice.
3. Move only the tasks where Carbon wins to Carbon.
4. Put January 12, 2027 on your calendar if you use caching.
5. Read Google's data terms for your tier. On the paid tier, prompts and responses are "not used to improve our products"; where a free tier exists, they are used. Vertex AI terms weren't read.

## Common questions

### Is Gemini 4 Carbon on the free tier?

No. AI Studio lists it as not available on the free tier.

### Does Gemini 4 Carbon support explicit caching?

AI Studio lists Carbon's caching as implicit only. A third-party integration note (LiteLLM, checked November 28, 2026) says Gemini 4 models return an error on explicit cache creation and cache implicitly.

### How much does Gemini 4 Carbon cost?

$4 per million input tokens and $20 per million output tokens on the paid Gemini API, with implicit caching at $0.20.

### Is Gemini 4 Carbon better than Neon?

Google positions Carbon for the hardest long-horizon projects and Neon as faster and cheaper per task. **lowob** hasn't tested either.

## Sources

- [Google: Gemini 4 Carbon now available](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [Gemini API changelog](https://ai.google.dev/gemini-api/docs/changelog)
- [Gemini API deprecations](https://ai.google.dev/gemini-api/docs/deprecations)
- [groundcontrol prices, checked December 14 to 15, 2026](https://lowob.com/research/ground-control/prices/)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/) (linked, figures not republished)
- Related on **lowob**: [Gemini tool profile](https://lowob.com/cortex/tools/gemini/), [Gemini Enterprise](https://lowob.com/synapse/tools/gemini-enterprise/), [Google Workspace Gemini pricing](https://lowob.com/research/google-workspace-gemini-pricing-2027/)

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
- [Gemini 4 Carbon Doubled in Price on December 1. Amazon's Ergo Launched at $1 In and $3 Out](https://lowob.com/news/gemini-carbon-price-doubles-amazon-ergo/)
