# GLM-5.4, GLM-5.3 and GLM-5.3-Flash

Source: https://lowob.com/research/glm-5/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Z.ai's GLM-5 series: GLM-5.4 and 5.3 at $1.40 in, $4.40 out per 1M tokens, and 5.3-Flash at $0.15 / $0.50. Open weights for 5.4, 5.3 and 5.3-Flash.

**GLM-5 is Z.ai's (Zhipu AI's) fifth-generation GLM large language model series. GLM-5.4 is its newest listed model, and Z.ai calls GLM-5.3 the most capable open-weights model for coding.** GLM-5.4, 5.3, 5.2 and 5.1 all cost $1.40 in and $4.40 out per million tokens, and GLM-5.3-Flash costs $0.15 / $0.50. GLM-5.4, GLM-5.3 (744B total, 40B active) and GLM-5.3-Flash (320B, 18B active) have open weights. GLM-5.2 introduced a solid 1M-token context.

**IN SHORT:** GLM-5 is a family of mid-priced coding models from Z.ai in China, and you can download several of them and run them yourself. The newest, GLM-5.4, costs the same as 5.3, and its weights are open too, under Z.ai's own GLM-5.4 License. They weren't out when it launched on November 23, 2026, and the Hugging Face page for them is first dated December 1. "The most capable open-weights model for coding" is Z.ai's own line about 5.3, and **lowob** hasn't tested it.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker | Z.ai (Zhipu AI, Beijing) |
| GLM-5.4 and 5.3 price | $1.40 in / $4.40 out per 1M tokens; cached input $0.26 ([Z.ai pricing](https://docs.z.ai/guides/overview/pricing)) |
| GLM-5.3-Flash price | $0.15 in / $0.50 out ([Z.ai pricing](https://docs.z.ai/guides/overview/pricing)) |
| GLM-5.3-FlashX price | $0.37 in / $1.25 out ([Z.ai pricing](https://docs.z.ai/guides/overview/pricing)) |
| Open weights | GLM-5.4 (its own license), GLM-5.3 (744B-A40B, its own license), GLM-5.3-Flash (320B-A18B, MIT), 5.2 (MIT) and 5.1 (MIT) ([GLM-5.4 model card](https://huggingface.co/zai-org/GLM-5.4), [GLM-5 on GitHub](https://github.com/zai-org/GLM-5), [The New Stack](https://thenewstack.io/zai-glm-weights-license/)) |
| Context | 1M from GLM-5.2 onward, per the README |
| Free models | GLM-4.7-Flash, GLM-4.5-Flash, GLM-4.6V-Flash ([Z.ai pricing](https://docs.z.ai/guides/overview/pricing)) |
| Exact dates for 5.1 and 5.2, data terms | Not confirmed as of December 23, 2026 |

## What is the GLM-5 series?

GLM is the model line from Z.ai, which is Zhipu AI's brand. GLM-5 is aimed at complex systems engineering and long-horizon agent tasks, and its technical report is on arXiv (2602.15763, February 2026). The API model IDs are `glm-5.4`, `glm-5.3` and `glm-5.3-flash`.

There are three things to know. 5.4 is the newest model, and its weights are open like 5.3's, though each has its own Z.ai license. Third-party lists say 5.4 takes text and image input and can write up to 128K tokens, but neither is confirmed. And the Flash and FlashX tiers are priced differently, with FlashX at $0.37 / $1.25.

## How did GLM come about?

Zhipu AI is a Beijing lab that brands its models Z.ai, and the pitch of the GLM-5 line is strong open coding models at mid prices.

| Date | Milestone | Source |
| --- | --- | --- |
| February 2026 | GLM-5 technical report (arXiv 2602.15763) | [GLM-5 on GitHub](https://github.com/zai-org/GLM-5) |
| 2026, date not confirmed | GLM-5.1, then GLM-5.2 with a solid 1M context | [GLM-5 on GitHub](https://github.com/zai-org/GLM-5) |
| August 2026 | GLM-5.3 on the API early in the month, with open weights about two weeks later | [The New Stack](https://thenewstack.io/zai-glm-weights-license/), August 28, 2026 |
| November 23, 2026 | GLM-5.4 announced, with weights and API "planned" | [VKTR](https://www.vktr.com/ai-platforms/zais-glm54-runs-its-layers-twice-to-rival-2t-3t-parameter-models/) |
| December 1, 2026 | GLM-5.4 weights on Hugging Face, going by the first date on the page | [GLM-5.4 model card](https://huggingface.co/zai-org/GLM-5.4) |

GLM-5.4 was on Z.ai's pricing page by December 20, 2026.

## What does it cost?

GLM-5.4 and 5.3 are both $1.40 in and $4.40 out per million tokens, with cached input at $0.26 and cached storage marked "limited-time free". GLM-5.3-Flash is far cheaper at $0.15 / $0.50. Z.ai doesn't list a Batch price, and GLM isn't on the groundcontrol list yet.

A standard **lowob** task is 20,000 tokens in and 2,000 out with no caching. It's list-price arithmetic and not a measurement, and thinking tokens aren't counted.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| GLM-5.4 | $1.40 / $4.40 | $0.037 |
| GLM-5.3-Flash | $0.15 / $0.50 | $0.0040 |
| DeepSeek V4 Pro, peak | $1.32 / $3.96 | $0.034 |
| Mistral Large 4 | $0.70 / $2.10 | $0.018 |

So on list price, 5.4 costs about nine times as much per task as the Flash model. If your coding review doesn't need the big model, the Flash tier is the cheaper place to start.

![GLM-5.4 costs about nine times GLM-5.3-Flash on the same task. Bars: GLM-5.4 0.0368; GLM-5.3-Flash 0.004; DeepSeek V4 Pro (peak) 0.0343; Mistral Large 4 0.0182.](https://lowob.com/assets/research/visuals/glm-5-3.svg)

GLM-5.4 costs about nine times GLM-5.3-Flash on the same task

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. GLM-5.4: $0.0368 [highlighted]
3. GLM-5.3-Flash: $0.0040 [highlighted]
4. DeepSeek V4 Pro (peak): $0.0343
5. Mistral Large 4: $0.0182

## Which GLM models are open-weight?

GLM-5.4, 5.3, 5.3-Flash, 5.2 and 5.1 all have open weights. The ones for 5.4 are on [Z.ai's Hugging Face page](https://huggingface.co/zai-org/GLM-5.4), first dated December 1, 2026, after [VKTR](https://www.vktr.com/ai-platforms/zais-glm54-runs-its-layers-twice-to-rival-2t-3t-parameter-models/) reported at launch that they were planned with no date. The licenses differ, though. GLM-5.3-Flash, 5.2 and 5.1 are under MIT, while GLM-5.4 is under the GLM-5.4 License. GLM-5.3 has its own license too, which allows commercial use, but a company that hosts the model and has more than $10 billion in revenue over 12 months has to pass a Z.ai security review first, according to [The New Stack](https://thenewstack.io/zai-glm-weights-license/).

```
GLM-5.3 open checkpoints: GLM-5.3 (744B-A40B, FP8), GLM-5.3-Flash
(320B-A18B, FP8); BF16 versions also published (GLM-5 README).
```

In that name format you get the total size and then the active size, so 744B-A40B is 744 billion parameters in total with 40 billion active. One use would be hosting GLM-5.3-Flash yourself to review pull requests on your own servers. For the term, see [open-weight models explained](https://lowob.com/research/what-is-an-open-weight-model/).

## Where is it strong, and where is it weak?

**Strongest at** open coding (maker claim), where Z.ai calls GLM-5.3 "the most capable open-weights model for coding", with a 50% gain over 5.2 on its in-house Z.ai Code Bench. Z.ai also says it's state of the art on CyberGym, a cyber benchmark (maker claim).

**Weakest at** independent standing, since it isn't on Arena's visible boards as of December 20, 2026 ([Arena](https://arena.ai/leaderboard/text)). For other rankings see [Artificial Analysis](https://artificialanalysis.ai/), though **lowob** doesn't copy its figures. Some details for 5.4 are also unconfirmed, mainly its image input and its maximum output.

**Pick it when** you want open-weight coding models you can host, or mid-priced API coding. **Skip it when** you need an MIT license on the biggest models, since 5.4 and 5.3 each come under Z.ai's own. And don't mix up 5.4 with 5.3 (same price, different licenses), or Flash with FlashX.

![GLM-5 connects to open weights, mixture of experts and sparse attention. The term GLM-5 series (GLM-5.4, GLM-5.3 and GLM-5.3-Flash) sits in the middle, linked to Open-weight model, Mixture of experts, Sparse attention, Z.ai.](https://lowob.com/assets/research/visuals/glm-5-4.svg)

GLM-5 connects to open weights, mixture of experts and sparse attention

Text version of this visual

- The term: GLM-5 series (GLM-5.4, GLM-5.3 and GLM-5.3-Flash)
- Related: Open-weight model: 5.4 and earlier
- Related: Mixture of experts: 744B-A40B (5.3)
- Related: Sparse attention: IndexShare (5.2)
- Related: Z.ai: maker brand

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| GLM-5 series | glm-5.4; glm-5.3; glm-5.3-flash | Z.ai (Zhipu AI) | 2026 | 5.4 | open-weight model, mixture of experts, sparse attention |

## How does lowob plan to test it?

It hasn't been tested yet. The plan uses five tasks from the groundcontrol skills library, which are site-change-pack-with-undo, fact-check-against-sources, check-internal-links, extract-numbers-from-a-report and write-schema-markup. Every model gets the same input and skill text at default effort, over three runs with the median reported, and it's scored on accepted without edits, minutes of fixing and dollars per accepted output. The best pairings to try are site-change-pack-with-undo and write-schema-markup.

## What lowob would do

1. Run one real code-review or schema task on GLM-5.3-Flash and on 5.4, then compare the diff you'd accept.
2. Price the job with the table above.
3. If you plan to self-host, read the license on the model card of the exact version you'll download.
4. Check Z.ai's pricing page again before you commit, since 5.4 is only a month old.

## Common questions

### Is GLM-5.4 open-weight?

Yes. GLM-5.4's weights are on [Z.ai's Hugging Face page](https://huggingface.co/zai-org/GLM-5.4) under Z.ai's own GLM-5.4 License, read December 23, 2026. They were "planned" with no date at its November 23, 2026 launch ([VKTR](https://www.vktr.com/ai-platforms/zais-glm54-runs-its-layers-twice-to-rival-2t-3t-parameter-models/)), and the Hugging Face page is first dated December 1.

### How much does GLM-5.4 cost?

$1.40 in, $0.26 cached and $4.40 out per million tokens, the same as 5.3 (Z.ai pricing, December 20, 2026).

### What's special about GLM-5.3?

Z.ai says it's "the most capable open-weights model for coding", with a 50% gain over 5.2 on its in-house Z.ai Code Bench and state of the art on CyberGym. Those are the maker's claims.

### Are any GLM models free?

GLM-4.7-Flash, GLM-4.5-Flash and GLM-4.6V-Flash are free on Z.ai's pricing page.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one code review your team has already finished, run it on GLM-5.3-Flash, and see how much of its output you'd have merged. Then run the same review on 5.4 and decide whether the difference is worth nine times the price.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-glm-5) Starts with a free one-hour consultation.

## Sources

- [Z.ai pricing](https://docs.z.ai/guides/overview/pricing), read December 20, 2026
- [GLM-5 on GitHub](https://github.com/zai-org/GLM-5), read December 20, 2026
- [GLM-5.4 model card](https://huggingface.co/zai-org/GLM-5.4), read December 23, 2026
- [The New Stack on the GLM-5.3 license](https://thenewstack.io/zai-glm-weights-license/), August 28, 2026, read December 23, 2026
- [VKTR on GLM-5.4](https://www.vktr.com/ai-platforms/zais-glm54-runs-its-layers-twice-to-rival-2t-3t-parameter-models/), read December 23, 2026
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026 (for Mistral Large 4 and DeepSeek V4 Pro)
- Related: [open-weight models](https://lowob.com/research/what-is-an-open-weight-model/), [context windows](https://lowob.com/research/what-is-a-context-window/), [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/), [AI terms](https://lowob.com/research/ai-terms/)

Checked December 20, 2026, with licenses and release dates checked December 23. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). GLM-5.4, GLM-5.3 and GLM-5.3-Flash. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/glm-5/](https://lowob.com/research/glm-5/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Confirmed that GLM-5.4's weights are open under its own license, and that GLM-5.1 is MIT.
- December 23, 2026: Added GLM-5.3 and 5.4 dates and the licenses for 5.2, 5.3 and 5.3-Flash.
- December 20, 2026: First published.
