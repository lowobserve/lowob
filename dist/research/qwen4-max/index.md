# Qwen4-Max

Source: https://lowob.com/research/qwen4-max/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Qwen4-Max (Nov 16, 2026) is Alibaba's 2.4T-parameter flagship: $1.50 in, $4.50 out per 1M tokens, 1M context. Qwen3.8-Max, 3.7-Max and Plus compared.

<section id="answer">

**Qwen4-Max is Alibaba's flagship Qwen large language model, released on November 16, 2026: a sparse mixture-of-experts model with 2.4 trillion total parameters, about 71 billion active, and native vision.** It has a 1 million token context window and costs $1.50 in and $4.50 out per million tokens (Singapore region), less than Qwen3.8-Max ($2 / $6) and Qwen3.7-Max ($2.50 / $7.50). Alibaba says smaller open-weight Qwen4 models would follow, and Qwen4-35B-A3B appeared on December 4, 2026.

</section>

**IN SHORT:** Qwen4-Max is Alibaba's biggest model, and it costs less than the two Max models before it. The flagship itself is a hosted service; only the smaller Qwen4 models have open weights so far. It is not yet tested by **lowob**.

## Key facts

| Fact | Detail |
|---|---|
| Release | November 16, 2026 ([Alibaba press room](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max)) |
| Size | 2.4T total, about 71B active ([Alibaba press room](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max)) |
| Price | $1.50 in / $4.50 out per 1M tokens, Singapore region ([Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)) |
| Free quota | 1M tokens for qwen4-max, valid 90 days ([Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)) |
| Cache and batch | Cache hits bill at 10% of input; batch is 50% of real-time and can't stack with cache discounts ([Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)) |
| Open Qwen4 model | Qwen4-35B-A3B, December 4, 2026 ([QwenLM Qwen4](https://github.com/QwenLM/Qwen4)) |
| Open Qwen3.8 model | Qwen3.8-2.4T-A95B, August 12, 2026 ([QwenLM Qwen3.8](https://github.com/QwenLM/Qwen3.8)) |
| Max output, cutoff, data terms | Not confirmed as of December 20, 2026 |

## What is Qwen4-Max?

It's the top model in Alibaba Cloud's Qwen line. Its API ID is `qwen4-max`. It takes text and images in and returns text. You can use it through Alibaba's Model Studio API or its QwenCloud, QwenWork and QwenStudio products.

The design matters for cost. A sparse mixture-of-experts model has a huge total size but runs only a slice of it for each token. Qwen4-Max keeps the 2.4T total of Qwen3.8-Max with about 25% fewer active parameters (about 71B against 95B), which Alibaba says cuts cost per task. That's the maker's claim: Alibaba says it uses 35% fewer tokens at High effort and that average cost per task falls about 60% against Qwen3.8-Max on its Work360 test.

## How did Qwen come about?

Qwen is the model line from Alibaba Cloud's Qwen team. The recent milestones, each from a primary record:

| Date | Milestone | Source |
|---|---|---|
| September 11, 2025 | Qwen3-Next-80B-A3B | [QwenLM Qwen3.8 news](https://github.com/QwenLM/Qwen3.8) |
| February 16, 2026 | Qwen3.5 (397B-A17B mixture of experts) | [QwenLM Qwen3.8 news](https://github.com/QwenLM/Qwen3.8) |
| August 12, 2026 | Qwen3.8-2.4T-A95B open weights, the first time a "Qwen-Max-class model" was released openly | [QwenLM Qwen3.8](https://github.com/QwenLM/Qwen3.8) |
| August 26, 2026 | Qwen3.8-Flash-Next, open, previews the Qwen4 architecture | [QwenLM Qwen4](https://github.com/QwenLM/Qwen4) |
| November 16, 2026 | Qwen4-Max | [Alibaba press room](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max) |
| December 4, 2026 | Qwen4-35B-A3B open weights | [QwenLM Qwen4](https://github.com/QwenLM/Qwen4) |

Today Qwen4-Max is the flagship. Qwen3.8-Max and Qwen3.7-Max are still priced on Model Studio's pricing page (updated December 17, 2026), but the models page no longer lists them.

## What does it cost?

$1.50 in and $4.50 out per million tokens in the Singapore region. One standard **lowob** task is 20,000 tokens in and 2,000 out, with no caching. This is list-price arithmetic, not a measurement, and thinking tokens bill as output but aren't counted, so real tasks cost more.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Qwen4-Max | $1.50 / $4.50 | $0.039 |
| Qwen3.8-Max | $2 / $6 | $0.052 |
| Qwen3.7-Max | $2.50 / $7.50 | $0.065 |
| Qwen3.7-Plus (up to 256K, limited-time discount) | $0.40 / $1.60 | $0.011 |
| DeepSeek V4 Pro, peak | $1.32 / $3.96 | $0.034 |

Qwen4-Max comes out about 25% cheaper than Qwen3.8-Max per task on list price and about 40% cheaper than Qwen3.7-Max. It sits close to DeepSeek V4 Pro at peak. Qwen3.7-Plus is the cheaper tier, priced by input length.

Visual: Qwen4-Max costs about 25% less per task than Qwen3.8-Max

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Qwen4-Max: $0.0390 [highlighted]
3. Qwen3.8-Max: $0.0520
4. Qwen3.7-Max: $0.0650
5. Qwen3.7-Plus (to 256K): $0.0112
6. DeepSeek V4 Pro (peak): $0.0343
Model Studio's cache math, if you reuse long prompts:

```text
Model Studio cache math: cache hit = 10% of input price; explicit cache
creation = 125%. Batch = 50% but cannot stack with cache discounts.
```

No Batch price is shown for the Singapore region.

## Which Qwen models are open-weight?

Not Qwen4-Max. Alibaba's press release doesn't say it's open; it offers the model as a hosted service. The open ones are Qwen3.8-2.4T-A95B (August 12, 2026) and Qwen4-35B-A3B (December 4, 2026). Qwen4-Max shares the Qwen4 architecture, but only the small models are open. License names are on the model cards, which **lowob** hasn't read, so check them before commercial use. For the term itself, see [what an open-weight model is](https://lowob.com/research/what-is-an-open-weight-model/).

## Where is it strong, and where is it weak?

**Strongest at**
- **Coding (maker claim).** Alibaba says it ranks #6 on Code Arena, with no score given.
- **Cost efficiency (maker claim).** See the token and Work360 figures above.

**Weakest at**
- **Independent standing.** It's not in the visible top 15 of Arena's board as of December 20, 2026 ([Arena](https://arena.ai/leaderboard/text)). For other independent rankings see [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't copy its figures.
- **Closed flagship.** The weights aren't open.

**Pick it when** your work is China-region or bilingual, or you want a low-cost 1M-context flagship. **Skip it when** you need open weights at flagship scale (use Qwen3.8-2.4T-A95B). A plain example: a cross-border store writes product pages in Mandarin and English with Qwen4-Max, then has a native speaker check them. Don't mix up Qwen4-Max with the Qwen4 open models, or with Qwen3.7-Plus.


Visual: Qwen4-Max sits among older Max models, open Qwen4 models and Alibaba's platforms

- The term: Qwen4-Max (with Qwen3.8-Max, 3.7-Max and 3.7-Plus)
- Related: Qwen3.8-Max: predecessor; open 2.4T weights
- Related: Qwen4 open models: 35B-A3B
- Related: Mixture of experts: ~71B active
- Related: Model Studio: Alibaba's API
- Related: QwenCloud: hosted service

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Qwen4-Max | qwen4-max | Alibaba Cloud (Qwen) | November 16, 2026 | 4 | Qwen3.8-Max, open-weight model, mixture of experts, Model Studio |

## How does **lowob** plan to test it?

Not yet tested. **lowob** plans five tasks from the groundcontrol skills library: write-in-brand-voice (bilingual copy), extract-numbers-from-a-report, fact-check-against-sources, site-change-pack-with-undo and build-a-market-map. Same input, same skill text and the maker's default effort for every model. **lowob** scores accepted without edits, minutes of human fixing, and dollars per accepted output, run three times, median reported. Library pages are planned. Until then, no test bar is more than a "Sample".

## What we'd do

1. Run your own bilingual or China-region task on Qwen4-Max with the free 1M tokens.
2. Price it with the table above and your real token counts.
3. Have a native speaker review the output before anything ships.
4. If you need the weights, start from Qwen3.8-2.4T-A95B, and read its license first.

## Common questions

### Is Qwen4-Max open-weight?

Alibaba's press release doesn't say so. It offers the model as a hosted service and says smaller open Qwen4 models would follow. Qwen4-35B-A3B was published on December 4, 2026.

### How much does Qwen4-Max cost?

$1.50 in and $4.50 out per million tokens in Model Studio's Singapore region, with 1 million free tokens for 90 days. Cache hits bill at 10% of input.

### Are Qwen3.8-Max and Qwen3.7-Max still available?

Both are still priced on Model Studio's pricing page (updated December 17, 2026), but the models page no longer lists them.

### Is there a free quota?

Yes. 1 million tokens for qwen4-max, valid 90 days (Singapore).

## Sources

- [Alibaba Cloud: Qwen4-Max announcement](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max), read December 20, 2026
- [Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing), read December 20, 2026
- [QwenLM Qwen4 on GitHub](https://github.com/QwenLM/Qwen4)
- [QwenLM Qwen3.8 on GitHub](https://github.com/QwenLM/Qwen3.8)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related: [Qwen on **lowob** SYNAPSE](https://lowob.com/synapse/tools/qwen/), [context windows](https://lowob.com/research/what-is-a-context-window/), [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
- [Qwen Review (2027)](https://lowob.com/synapse/tools/qwen/)
