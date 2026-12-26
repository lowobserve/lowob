# Microsoft MAI-Thinking-1

Source: https://lowob.com/research/microsoft-mai-thinking-1/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: MAI-Thinking-1 is Microsoft AI's own reasoning model, announced June 2, 2026: about 1T parameters, 35B active, 256K context, in preview on Foundry.

**MAI-Thinking-1 is Microsoft AI's reasoning model, first announced on June 2, 2026: a sparse mixture-of-experts model with about 1 trillion total and 35 billion active parameters, trained from the ground up without distillation from third-party models.** It has a 256K token context window, which Microsoft says fits a 600-page document. It's in public preview on Microsoft Foundry and works with the Chat Completions API. Microsoft's page gives no price. A third-party list shows $2 in and $8 out per million tokens on Foundry.

**IN SHORT:** MAI-Thinking-1 is Microsoft's own reasoning model, which it built from scratch instead of borrowing from OpenAI. It's still in public preview, and its price and independent scores aren't confirmed. Microsoft only compares it with older models, and **lowob** hasn't tested it.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker | Microsoft AI |
| Announced | June 2, 2026 ([Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/)) |
| Size | About 1T total, 35B active ([Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/)) |
| Context | 256K tokens ([Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/)) |
| Access | Public preview on Microsoft Foundry; compatible with the Chat Completions API ([Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/)) |
| Price | Not on Microsoft's page. [Bifrost's cost calculator](https://www.getmaxim.ai/bifrost/llm-cost-calculator/model/mai-thinking-1), a third-party list, shows $2 in / $8 out per 1M tokens, cached $0.20; unconfirmed |
| Max output | 64K on [Bifrost's list](https://www.getmaxim.ai/bifrost/llm-cost-calculator/model/mai-thinking-1), a third party; unconfirmed |
| Modalities, cutoff, batch, data terms | Not confirmed or not read as of December 20, 2026 |

## What is MAI-Thinking-1?

It's Microsoft's own reasoning model. "Reasoning model" means it works through a problem in steps before it answers (see [what a reasoning model is](https://lowob.com/research/what-is-a-reasoning-model/)). "Sparse mixture of experts" means only 35 billion of its roughly 1 trillion parameters run for any one token.

Microsoft says it "trained it from the ground up" and "without distillation from third-party models", so it isn't a repackaged OpenAI or DeepSeek model. If you want to try it, you can do that at playground.microsoft.ai, and the API name in Foundry is `MAI-Thinking-1`.

Don't mix it up with Copilot, which is a product, or with MAI-DS-R1, a retired DeepSeek-based Microsoft model. Microsoft's navigation also lists MAI Code 2, MAI Voice 2 and MAI Image 2.7.

## How did MAI come about?

MAI is Microsoft AI's own line of models, and the first milestone **lowob** has a source for is MAI-1-preview, on August 28, 2025. With a frontier-class reasoning model of its own, Microsoft relies less on outside model makers. That's **lowob**'s reading of the strategy, not a Microsoft statement.

| Date | Milestone | Source |
| --- | --- | --- |
| August 28, 2025 | MAI-1-preview announced for public testing | [Microsoft AI](https://microsoft.ai/news/two-new-in-house-models/) |
| June 2, 2026 | Microsoft AI launches seven new MAI models | Microsoft AI news (title only) |
| August 12, 2026 | Microsoft AI publishes its MAI-Thinking-1 page (first shown June 2 at Build); page modified October 28, 2026 | [Microsoft AI](https://microsoft.ai/news/introducing-mai-thinking-1/) |

It was still in public preview on December 20, 2026.

## Where can you use it, and what does it cost?

You use it in Microsoft Foundry, or in the playground. Microsoft says it's compatible with the Chat Completions API, so code written for OpenAI's SDK should need small changes, though **lowob** hasn't tried it.

Microsoft's announcement gives no price, and [Azure's pricing page](https://azure.microsoft.com/en-ca/pricing/details/ai-foundry-models/microsoft/) lists the model but showed blank figures in the copy **lowob** read on December 23, 2026. A third-party list, [Bifrost's cost calculator](https://www.getmaxim.ai/bifrost/llm-cost-calculator/model/mai-thinking-1), shows $2 in and $8 out per million tokens on Azure, with cached input at $0.20, but that's unconfirmed. Here's how it works out on a standard **lowob** task (20,000 tokens in, 2,000 out, no caching), using list-price arithmetic only:

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| MAI-Thinking-1 (third-party, unconfirmed) | $2 / $8 | $0.056 |
| GPT-6.2 Sol | $2 / $10 | $0.060 |

GPT-6.2 Sol's price is from [OpenAI's pricing page](https://developers.openai.com/api/docs/pricing). **lowob** couldn't confirm a retirement date for the MAI-Thinking-1 preview, so look for one in the Foundry listing before you build on it.

```
Preview check: confirm MAI-Thinking-1's Foundry price, SLA and retirement
date in the Foundry catalog before any production use.
```

![MAI-Thinking-1 at its unconfirmed third-party price is close to GPT-6.2 Sol on the same task. Bars: MAI-Thinking-1 (third-party) 0.056; GPT-6.2 Sol 0.06.](https://lowob.com/assets/research/visuals/microsoft-mai-thinking-1-3.svg)

MAI-Thinking-1 at its unconfirmed third-party price is close to GPT-6.2 Sol on the same task

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. MAI-Thinking-1 (third-party): $0.0560 [highlighted]
3. GPT-6.2 Sol: $0.0600

## How good is it?

So far there are only Microsoft's claims to go on. By its own account it's "toe-to-toe with Claude Opus 4.6 on SWE-Bench Pro", scored 97.0% on AIME 2025 and 94.5% on AIME 2026, and was preferred over Sonnet 4.6 in a blind test of 1,276 tasks. Those are comparisons with older models, not today's ones.

**lowob** found no independent scores on Arena's board as of December 20, 2026 ([Arena](https://arena.ai/leaderboard/text)), and none on [Artificial Analysis](https://artificialanalysis.ai/) either.

**Pick it when** you're Azure-first and want a Microsoft-built model to test. **Skip it when** your production workload needs general availability terms. A fair experiment: an Azure customer runs MAI-Thinking-1 and GPT-6.2 Sol on 30 internal analysis tasks and compares accepted answers.

![MAI-Thinking-1 connects to Foundry, reasoning models and mixture of experts. The term Microsoft MAI-Thinking-1 sits in the middle, linked to Microsoft Foundry, Reasoning model, Mixture of experts, MAI Code 2.](https://lowob.com/assets/research/visuals/microsoft-mai-thinking-1-4.svg)

MAI-Thinking-1 connects to Foundry, reasoning models and mixture of experts

Text version of this visual

- The term: Microsoft MAI-Thinking-1
- Related: Microsoft Foundry: where it runs
- Related: Reasoning model: type
- Related: Mixture of experts: 35B active
- Related: MAI Code 2: sibling

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| MAI-Thinking-1 | MAI Thinking 1 | Microsoft AI | June 2, 2026 (announced) | 1 (preview) | Microsoft Foundry, mixture of experts, reasoning model, MAI Code 2 |

## How does lowob plan to test it?

It hasn't been tested yet. The plan is five tasks from the groundcontrol skills library: explain-a-metric-change (reasoning), spreadsheet-formula-helper, fact-check-against-sources, site-change-pack-with-undo and extract-numbers-from-a-report. Every model gets the same input and skill text at default effort, over three runs, with the median reported. explain-a-metric-change goes first, since it's the reasoning task.

## What lowob would do

1. Open the Foundry catalog and read the price, SLA and retirement date.
2. Pick 30 real internal tasks and run MAI-Thinking-1 beside a model you already use.
3. Count accepted answers, not preferred ones.
4. Keep it out of production until Microsoft publishes general availability terms.

## Common questions

### Is MAI-Thinking-1 built on OpenAI models?

No. Microsoft says it "trained it from the ground up" and "without distillation from third-party models".

### How much does MAI-Thinking-1 cost?

Microsoft's announcement gives no price. One third-party list, [Bifrost's cost calculator](https://www.getmaxim.ai/bifrost/llm-cost-calculator/model/mai-thinking-1), shows $2 in and $8 out per million tokens on Azure, which is unconfirmed.

### How good is it?

By Microsoft's own claims, it's "toe-to-toe with Claude Opus 4.6 on SWE-Bench Pro", with 97.0% on AIME 2025. Those are older-generation comparisons.

### Does MAI-Thinking-1 work with OpenAI's SDK?

It should, with small changes, because Microsoft says it's compatible with the Chat Completions API. **lowob** hasn't tried it.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

This one can wait unless you're already on Azure or want a Microsoft-built model to test. If that's you, line up 30 real internal tasks, run them on MAI-Thinking-1 and on the model you use today, and bring the count of accepted answers to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-microsoft-mai-thinking-1) Starts with a free one-hour consultation.

## Sources

- [Microsoft AI: Introducing MAI-Thinking-1](https://microsoft.ai/news/introducing-mai-thinking-1/), read December 20, 2026
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- Related: [reasoning models](https://lowob.com/research/what-is-a-reasoning-model/), [groundcontrol prices](https://lowob.com/research/ground-control/prices/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By* ***lowob*** *SYNAPSE.*

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Microsoft MAI-Thinking-1. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/microsoft-mai-thinking-1/](https://lowob.com/research/microsoft-mai-thinking-1/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Named the third-party source for the price and removed a retirement date that couldn't be confirmed.
- December 20, 2026: First published.
