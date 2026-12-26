# Qwen4-Max

Source: https://lowob.com/research/qwen4-max/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Qwen4-Max (Nov 16, 2026) is Alibaba's 2.4T-parameter flagship: $1.50 in, $4.50 out per 1M tokens, 1M context. Qwen3.8-Max, 3.7-Max and Plus compared.

**Qwen4-Max is Alibaba's flagship Qwen large language model, released on November 16, 2026: a sparse mixture-of-experts model with 2.4 trillion total parameters, about 71 billion active, and native vision.** It has a 1 million token context window and costs $1.50 in and $4.50 out per million tokens (Singapore region), which is less than Qwen3.8-Max ($2 / $6) and Qwen3.7-Max ($2.50 / $7.50). Alibaba said smaller open-weight Qwen4 models would follow, and Qwen4-35B-A3B appeared on December 4, 2026.

**IN SHORT:** Qwen4-Max is Alibaba's biggest model, and it costs less than the two Max models before it. The flagship itself is a hosted service, and Qwen4-35B-A3B is the only model released under the Qwen4 name with open weights so far. **lowob** hasn't tested it yet.

## Key facts

| Fact | Detail |
| --- | --- |
| Release | November 16, 2026 ([Alibaba press room](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max)) |
| Size | 2.4T total, about 71B active ([Alibaba press room](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max)) |
| Price | $1.50 in / $4.50 out per 1M tokens, Singapore region ([Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)) |
| Free quota | 1M tokens for qwen4-max, valid 90 days ([Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)) |
| Cache and batch | Cache hits bill at 10% of input; batch is 50% of real-time on models that support it, can't stack with cache discounts, and isn't marked for qwen4-max in Singapore ([Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)) |
| Open Qwen4 model | Qwen4-35B-A3B, December 4, 2026 ([QwenLM Qwen4](https://github.com/QwenLM/Qwen4)) |
| Open Qwen3.8 model | Qwen3.8-2.4T-A95B, August 12, 2026 ([QwenLM Qwen3.8](https://github.com/QwenLM/Qwen3.8)) |
| Max output, cutoff, data terms | Not confirmed as of December 20, 2026 |

## What is Qwen4-Max?

It's the top model in Alibaba Cloud's Qwen line, with the API ID `qwen4-max`, and it takes text and images in and returns text. You can use it through Alibaba's Model Studio API or its QwenCloud, QwenWork and QwenStudio products.

The design matters for what you pay. A sparse mixture-of-experts model has a huge total size but only runs a slice of it for each token, and Qwen4-Max keeps the 2.4T total of Qwen3.8-Max with about 25% fewer active parameters (about 71B against 95B), which Alibaba says cuts cost per task. Treat that as the maker's claim. Alibaba says it uses 35% fewer tokens at High effort and that average cost per task falls about 60% against Qwen3.8-Max on its Work360 test.

## How did Qwen come about?

Qwen is the model line from Alibaba Cloud's Qwen team. Here are the recent milestones, each from a primary record:

| Date | Milestone | Source |
| --- | --- | --- |
| September 11, 2025 | Qwen3-Next-80B-A3B | [QwenLM Qwen3.8 news](https://github.com/QwenLM/Qwen3.8) |
| February 16, 2026 | Qwen3.5 (397B-A17B mixture of experts) | [QwenLM Qwen3.8 news](https://github.com/QwenLM/Qwen3.8) |
| August 12, 2026 | Qwen3.8-2.4T-A95B open weights, the first time a "Qwen-Max-class model" was released openly | [QwenLM Qwen3.8](https://github.com/QwenLM/Qwen3.8) |
| August 26, 2026 | Qwen3.8-Flash-Next, open, previews the Qwen4 architecture | [QwenLM Qwen4](https://github.com/QwenLM/Qwen4) |
| November 16, 2026 | Qwen4-Max | [Alibaba press room](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max) |
| December 4, 2026 | Qwen4-35B-A3B open weights | [QwenLM Qwen4](https://github.com/QwenLM/Qwen4) |

Right now Qwen4-Max is the flagship. Qwen3.8-Max and Qwen3.7-Max are still priced on Model Studio's pricing page (updated December 23, 2026), but the models page no longer listed them when **lowob** checked on December 20.

## What does it cost?

It costs $1.50 in and $4.50 out per million tokens in the Singapore region. One standard **lowob** task is 20,000 tokens in and 2,000 out, with no caching. This is list-price arithmetic and not a measurement, and since thinking tokens bill as output but aren't counted here, real tasks cost more.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Qwen4-Max | $1.50 / $4.50 | $0.039 |
| Qwen3.8-Max | $2 / $6 | $0.052 |
| Qwen3.7-Max | $2.50 / $7.50 | $0.065 |
| Qwen3.7-Plus (up to 256K, before a limited-time 20% discount) | $0.40 / $1.60 | $0.011 |
| DeepSeek V4 Pro, peak | $1.32 / $3.96 | $0.034 |

On list price, Qwen4-Max comes out about 25% cheaper per task than Qwen3.8-Max and about 40% cheaper than Qwen3.7-Max. It isn't the cheapest model in the table, though. At 10,000 of these tasks a month you'd pay about $390 on Qwen4-Max, $343 on [DeepSeek V4 Pro](https://lowob.com/research/deepseek-v4/) at peak or $172 off-peak, and $112 on Qwen3.7-Plus, which is the cheaper Qwen tier and is priced by input length. V4 Pro has the same 1M context, but it doesn't take images, and DeepSeek said in September that it was phasing the model out. So Qwen4-Max makes sense if you need images or don't want to build on a model that may go away, and if neither applies, test the cheaper two first.

![Qwen4-Max costs about 25% less per task than Qwen3.8-Max. Bars: Qwen4-Max 0.039; Qwen3.8-Max 0.052; Qwen3.7-Max 0.065; Qwen3.7-Plus (to 256K) 0.0112; DeepSeek V4 Pro (peak) 0.0343.](https://lowob.com/assets/research/visuals/qwen4-max-3.svg)

Qwen4-Max costs about 25% less per task than Qwen3.8-Max

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Qwen4-Max: $0.0390 [highlighted]
3. Qwen3.8-Max: $0.0520
4. Qwen3.7-Max: $0.0650
5. Qwen3.7-Plus (to 256K): $0.0112
6. DeepSeek V4 Pro (peak): $0.0343

Model Studio's cache math, if you reuse long prompts:

```
Model Studio cache math: cache hit = 10% of input price; explicit cache
creation = 125%. Batch = 50% but cannot stack with cache discounts.
```

The Singapore price list doesn't mark qwen4-max for batch, so don't budget on half price for it.

## Which Qwen models are open-weight?

Qwen4-Max isn't one of them. Alibaba's press release doesn't say it's open, and it offers the model as a hosted service. The open ones on Qwen's own release lists are Qwen3.8-2.4T-A95B (August 12, 2026), Qwen3.8-Flash-Next (August 26, 2026) and Qwen4-35B-A3B (December 4, 2026). Qwen says the 35B model shares its architecture and training techniques with Qwen4-Max, but the flagship's own weights aren't out. License names come with the weights, which **lowob** hasn't read, so check them before commercial use. For the term itself, see [what an open-weight model is](https://lowob.com/research/what-is-an-open-weight-model/).

## Where is it strong, and where is it weak?

**Strongest at** coding and cost efficiency, and both are Alibaba's own claims. It says the model ranks #6 on Code Arena, with no score given, and the token and Work360 figures above are its cost case.

**Weakest at** independent standing, since it wasn't in the visible top 15 of Arena's board as of December 20, 2026 ([Arena](https://arena.ai/leaderboard/text)). For other independent rankings see [Artificial Analysis](https://artificialanalysis.ai/), whose figures **lowob** doesn't copy. The flagship is also closed, so you can't run the weights yourself.

**Pick it when** you want to test a model for Chinese and English work, or you want a hosted flagship with 1M context and image input for less than the older Max models. **Skip it when** you need open weights at flagship scale (use Qwen3.8-2.4T-A95B), or when price is all that matters, since Qwen3.7-Plus and DeepSeek V4 Pro both cost less. Say a cross-border store writes product pages in Mandarin and English with Qwen4-Max, then has a native speaker check them. Don't mix up Qwen4-Max with the Qwen4 open models, or with Qwen3.7-Plus.

![Qwen4-Max sits among older Max models, open Qwen4 models and Alibaba's platforms. The term Qwen4-Max (with Qwen3.8-Max, 3.7-Max and 3.7-Plus) sits in the middle, linked to Qwen3.8-Max, Qwen4 open models, Mixture of experts, Model Studio, QwenCloud.](https://lowob.com/assets/research/visuals/qwen4-max-4.svg)

Qwen4-Max sits among older Max models, open Qwen4 models and Alibaba's platforms

Text version of this visual

- The term: Qwen4-Max (with Qwen3.8-Max, 3.7-Max and 3.7-Plus)
- Related: Qwen3.8-Max: predecessor; open 2.4T weights
- Related: Qwen4 open models: 35B-A3B
- Related: Mixture of experts: ~71B active
- Related: Model Studio: Alibaba's API
- Related: QwenCloud: hosted service

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| Qwen4-Max | qwen4-max | Alibaba Cloud (Qwen) | November 16, 2026 | 4 | Qwen3.8-Max, open-weight model, mixture of experts, Model Studio |

## How does lowob plan to test it?

**lowob** hasn't tested it yet. The plan is five tasks from the groundcontrol skills library: write-in-brand-voice (bilingual copy), extract-numbers-from-a-report, fact-check-against-sources, site-change-pack-with-undo and build-a-market-map. Every model gets the same input, the same skill text and the maker's default effort, and **lowob** scores accepted without edits, minutes of human fixing, and dollars per accepted output, run three times, median reported.

## What lowob would do

1. Run your own bilingual or China-market task on Qwen4-Max with the free 1M tokens, which are for the Singapore region and last 90 days.
2. Price it with the table above and your real token counts.
3. Have a native speaker review the output before anything ships.
4. If you need the weights, start from Qwen3.8-2.4T-A95B, and read its license first.

## Common questions

### Is Qwen4-Max open-weight?

Alibaba's press release doesn't say it is. It offers the model as a hosted service and said smaller open Qwen4 models would follow, and Qwen4-35B-A3B was published on December 4, 2026.

### How much does Qwen4-Max cost?

It costs $1.50 in and $4.50 out per million tokens in Model Studio's Singapore region, with 1 million free tokens for 90 days. Cache hits bill at 10% of input.

### Are Qwen3.8-Max and Qwen3.7-Max still available?

Both still have prices on Model Studio's pricing page (updated December 23, 2026), but the models page no longer listed them when **lowob** checked on December 20.

### Is there a free quota?

Yes, there's a quota of 1 million tokens for qwen4-max, valid 90 days (Singapore).

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Use the free 1 million tokens on a task you already do in Chinese and English, and have a native speaker mark up the result. Try the same task on Qwen3.7-Plus too, since it costs less, and if you can't choose between them, bring both outputs to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-qwen4-max) Starts with a free one-hour consultation.

## Sources

- [Alibaba Cloud: Qwen4-Max announcement](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max), read December 20, 2026
- [Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing), read December 23, 2026
- [QwenLM Qwen4 on GitHub](https://github.com/QwenLM/Qwen4)
- [QwenLM Qwen3.8 on GitHub](https://github.com/QwenLM/Qwen3.8)
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related: [Qwen on **lowob** SYNAPSE](https://lowob.com/synapse/tools/qwen/), [context windows](https://lowob.com/research/what-is-a-context-window/), [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/), [AI terms](https://lowob.com/research/ai-terms/)

Checked December 20, 2026, with prices rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Qwen4-Max. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/qwen4-max/](https://lowob.com/research/qwen4-max/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added DeepSeek V4 Pro off-peak and a monthly cost comparison, and clarified that batch pricing is not listed for Qwen4-Max in Singapore.
- December 23, 2026: Rechecked every Qwen price, corrected Qwen3.7-Plus to show its list price before discount, and added Qwen3.8-Flash-Next to the open models.
- December 20, 2026: First published.
