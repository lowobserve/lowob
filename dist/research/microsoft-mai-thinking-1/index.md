# Microsoft MAI-Thinking-1

Source: https://lowob.com/research/microsoft-mai-thinking-1/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: MAI-Thinking-1 is Microsoft AI's own reasoning model (Aug 12, 2026): about 1T parameters, 35B active, 256K context, public preview on Microsoft Foundry.

<section id="answer">

**MAI-Thinking-1 is Microsoft AI's reasoning model, announced on August 12, 2026: a sparse mixture-of-experts model with about 1 trillion total and 35 billion active parameters, trained from the ground up without distillation from third-party models.** It has a 256K token context window, which Microsoft says fits a 600-page document. It's in public preview on Microsoft Foundry and works with the Chat Completions API. Microsoft's page gives no price. A third-party list shows $2 in and $8 out per million tokens on Foundry.

</section>

**IN SHORT:** MAI-Thinking-1 is Microsoft's own reasoning model, built from scratch rather than borrowed from OpenAI. It's still in public preview, and its price and independent scores aren't confirmed. Microsoft compares it only with older models, and **lowob** hasn't tested it.

## Key facts

| Fact | Detail |
|---|---|
| Maker | Microsoft AI |
| Announced | August 12, 2026 ([Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/)) |
| Size | About 1T total, 35B active ([Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/)) |
| Context | 256K tokens ([Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/)) |
| Access | Public preview on Microsoft Foundry; compatible with the Chat Completions API ([Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/)) |
| Price | Not on Microsoft's page. One third-party list shows $2 in / $8 out per 1M tokens, cached $0.20; unconfirmed |
| Max output | 64K on a third-party list; unconfirmed |
| Modalities, cutoff, batch, data terms | Not confirmed or not read as of December 20, 2026 |

## What is MAI-Thinking-1?

It's Microsoft's own reasoning model. "Reasoning model" means it works through a problem in steps before it answers (see [what a reasoning model is](https://lowob.com/research/what-is-a-reasoning-model/)). "Sparse mixture of experts" means only 35 billion of its roughly 1 trillion parameters run for any one token.

Microsoft says it was "trained it from the ground up" and "without distillation from third-party models", so it isn't a repackaged OpenAI or DeepSeek model. The API name in Foundry is `MAI-Thinking-1`, and you can try it at playground.microsoft.ai.

Don't mix it up with Copilot, which is a product, or with MAI-DS-R1, a retired DeepSeek-based Microsoft model. Microsoft's navigation also lists MAI Code 2, MAI Voice 2 and MAI Image 2.7.

## How did MAI come about?

Microsoft's own frontier-class reasoning model reduces its reliance on outside model makers. That's **lowob**'s reading of the strategy, not a Microsoft statement.

| Date | Milestone | Source |
|---|---|---|
| August 2025 | MAI-1-preview (not verified in **lowob**'s read) | Not verified |
| June 2, 2026 | Microsoft AI launches seven new MAI models | Microsoft AI news (title only) |
| August 12, 2026 | MAI-Thinking-1 announced; page modified October 28, 2026 | [Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/) |

It's in public preview today.

## Where can you use it, and what does it cost?

You use it in Microsoft Foundry, or in the playground. Because it speaks the Chat Completions API, code written for OpenAI's SDK should need small changes; Microsoft states compatibility, and **lowob** hasn't tried it.

Microsoft's announcement gives no price. One third-party list shows $2 in and $8 out per million tokens on Foundry, with cached input at $0.20. That's unconfirmed. On a standard **lowob** task (20,000 tokens in, 2,000 out, no caching), list-price arithmetic only:

| Model | In / out per 1M | One standard task |
|---|---|---|
| MAI-Thinking-1 (third-party, unconfirmed) | $2 / $8 | $0.056 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |

GPT-6.2 Sol's price is from [OpenAI's pricing page](https://developers.openai.com/api/docs/pricing). A third-party list also shows a Foundry deprecation date of March 2, 2027 for MAI-Thinking-1, which is why this page is due for review then. That's common for previews. Check this before you rely on it:

```text
Preview check: confirm MAI-Thinking-1's Foundry price, SLA and retirement
date in the Foundry catalog before any production use.
```

Visual: MAI-Thinking-1 at its unconfirmed third-party price is close to GPT-6.2 Sol on the same task

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. MAI-Thinking-1 (third-party): $0.0560 [highlighted]
3. GPT-6.2 Sol: $0.0600

## How good is it?

Only Microsoft's claims exist so far. By its own account it's "toe-to-toe with Claude Opus 4.6 on SWE-Bench Pro", scored 97.0% on AIME 2025 and 94.5% on AIME 2026, and was preferred over Sonnet 4.6 in a blind test of 1,276 tasks. Those are comparisons with older models, not today's ones.

**lowob** found no independent scores on Arena's board as of December 20, 2026 ([Arena](https://arena.ai/leaderboard/text)), and none on [Artificial Analysis](https://artificialanalysis.ai/) either.

**Pick it when** you're Azure-first and want a Microsoft-built model to test. **Skip it when** your production workload needs GA terms. A fair experiment: an Azure customer runs MAI-Thinking-1 and GPT-6.2 Sol on 30 internal analysis tasks and compares accepted answers.


Visual: MAI-Thinking-1 connects to Foundry, reasoning models and mixture of experts

- The term: Microsoft MAI-Thinking-1
- Related: Microsoft Foundry: where it runs
- Related: Reasoning model: type
- Related: Mixture of experts: 35B active
- Related: MAI Code 2: sibling

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| MAI-Thinking-1 | MAI Thinking 1 | Microsoft AI | August 12, 2026 | 1 (preview) | Microsoft Foundry, mixture of experts, reasoning model, MAI Code 2 |

## How does **lowob** plan to test it?

Not yet tested. Five tasks from the groundcontrol skills library: explain-a-metric-change (reasoning), spreadsheet-formula-helper, fact-check-against-sources, site-change-pack-with-undo and extract-numbers-from-a-report. Same input and skill text for every model, default effort, three runs, median reported. Library pages are planned. Pair it first with explain-a-metric-change.

## What we'd do

1. Open the Foundry catalog and read the price, SLA and retirement date.
2. Pick 30 real internal tasks and run MAI-Thinking-1 beside a model you already use.
3. Count accepted answers, not preferred ones.
4. Keep it out of production until Microsoft publishes general availability terms.

## Common questions

### Is MAI-Thinking-1 built on OpenAI models?

No. Microsoft says it was "trained it from the ground up" and "without distillation from third-party models".

### How much does MAI-Thinking-1 cost?

Microsoft's announcement gives no price. One third-party list shows $2 in and $8 out per million tokens on Foundry, which is unconfirmed.

### How good is it?

By Microsoft's own claims, it's "toe-to-toe with Claude Opus 4.6 on SWE-Bench Pro", with 97.0% on AIME 2025. Those are older-generation comparisons.

### Does MAI-Thinking-1 work with OpenAI's SDK?

Microsoft says it's compatible with the Chat Completions API.

## Sources

- [Microsoft AI: Introducing MAI-Thinking-1](https://microsoft.ai/news/introducing-mai-thinking-1/), read December 20, 2026
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- Related: [reasoning models](https://lowob.com/research/what-is-a-reasoning-model/), [groundcontrol prices](https://lowob.com/research/ground-control/prices/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [What Is a Reasoning Model?](https://lowob.com/research/what-is-a-reasoning-model/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
