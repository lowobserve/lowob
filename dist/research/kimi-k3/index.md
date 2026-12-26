# Kimi K3 and Kimi K3.1 Pro

Source: https://lowob.com/research/kimi-k3/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: Kimi K3 is Moonshot AI's 2.8T-parameter open-weight model with 1M context, at $3 in and $15 out per million tokens. K3.1 Pro costs $2 in and $10 out.

**Kimi K3 is Moonshot AI's open-weight native multimodal agentic model, with 2.8 trillion total parameters (104 billion active) and a 1 million token context window, released under the Kimi K3 License. Moonshot lists it at $3 in and $15 out per million tokens, and the newer K3.1 Pro at $2 in and $10 out. Kimi K3.1 Pro is the first model of its K3.1 series.** Both read text, images and video. Moonshot's API lists a 1,048,576-token context window for the K3 series, with Batch at 60% of standard price.

**IN SHORT:** Kimi K3 is a very large model from a Chinese lab, and anyone can download it under a custom license. Through Moonshot's API, K3.1 Pro costs $2 in and $10 out per million tokens, which is a third less than K3 at $3 and $15. If you're still using a Kimi K2 model, move off it before the end of December 2026.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker | Moonshot AI (Beijing) |
| Size | 2.8T total, 104B active ([Kimi K3 on GitHub](https://github.com/MoonshotAI/Kimi-K3)) |
| License | Kimi K3 License, a custom license ([Kimi K3 on GitHub](https://github.com/MoonshotAI/Kimi-K3)). K3.1 Pro has its own, the [Kimi K3.1-Pro License](https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE) |
| Context window | 1,048,576 tokens ([Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat)) |
| Batch | 60% of the standard price; context cache has a 5-minute default lifetime ([Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat)) |
| Kimi K2 retirement | Planned by the end of December 2026 ([Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat)) |
| API prices | Kimi K3: $3 in, $15 out and $0.30 for cached input, per million tokens ([Moonshot, Kimi K3 pricing](https://kimi.com/resources/kimi-k3-pricing), read December 23, 2026). K3.1 Pro: $2 in and $10 out ([Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat), read December 23, 2026) |
| Max output, data terms | Not confirmed or not read as of December 20, 2026 |

## What is Kimi K3?

It's the third generation of Moonshot AI's Kimi models, built for agent work such as coding and long tasks. It reads text, images and video and returns text, and "open-weight" means you can download the trained model as well as call it over an API. The API IDs are `kimi-k3` and `kimi-k3.1-pro`.

K3.1 Pro is the newer of the two. Moonshot's README shows benchmark results against other makers' models, but those are the maker's claims and **lowob** hasn't tested them. Running K3 yourself is a big job. Press reports put it at about 1.4 TB, which is unverified, so you'd need serious hardware or a third-party host. A third-party list names Fireworks, Azure and Databricks as hosts, though **lowob** hasn't confirmed that either.

## How did Kimi come about?

Per press reports, Moonshot AI is a Beijing lab founded by Zhilin Yang. Kimi K2 came before K3, and the point of K3 is to offer frontier-scale open weights for agentic work.

| Date | Milestone | Source |
| --- | --- | --- |
| About July 2026 | Kimi K3 open weights (2.8T, 104B active). The exact date isn't confirmed: the README's benchmarks are dated July 23, 2026, and a Beijing government report is dated July 18, 2026 | [Kimi K3 on GitHub](https://github.com/MoonshotAI/Kimi-K3) |
| October 31, 2026 | K2 series closed to new users | [Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat) |
| About November 4, 2026 | K3.1 Pro weights released. The date is from the press, and the weights are on [Moonshot's Hugging Face page](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) | TechNode, November 5, 2026 |
| End of December 2026 | K2 series retirement | [Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat) |

As things stand, K3 and K3.1 Pro are current and K2 is being retired. Moonshot also has a Kimi K3.2 Flash, but it says API access is through its sales team for now ([Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat)), and **lowob** found no open weights for it on December 23, 2026.

## What does it cost?

Kimi K3 costs $3 in and $15 out per million tokens, with cached input at $0.30, on [Moonshot's own pricing page](https://kimi.com/resources/kimi-k3-pricing) (read December 23, 2026). Taxes are extra. K3.1 Pro costs $2 in and $10 out, according to [Moonshot's API docs](https://platform.kimi.ai/docs/pricing/chat), read the same day. Kimi isn't on the groundcontrol list.

Here's what those prices work out to on a standard **lowob** task of 20,000 tokens in and 2,000 out with no caching. It's list-price arithmetic, not a measurement.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| Kimi K3.1 Pro (Moonshot's price) | $2 / $10 | $0.060 |
| Kimi K3 (Moonshot's price) | $3 / $15 | $0.090 |
| DeepSeek V4 Pro, peak | $1.32 / $3.96 | $0.034 |

![Kimi K3.1 Pro at Moonshot's price would cost about $0.06 per standard task. Bars: Kimi K3.1 Pro (Moonshot's price) 0.06; Kimi K3 (Moonshot's price) 0.09; DeepSeek V4 Pro (peak) 0.0343.](https://lowob.com/assets/research/visuals/kimi-k3-3.svg)

Kimi K3.1 Pro at Moonshot's price would cost about $0.06 per standard task

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Kimi K3.1 Pro (Moonshot's price): $0.0600 [highlighted]
3. Kimi K3 (Moonshot's price): $0.0900
4. DeepSeek V4 Pro (peak): $0.0343

Moonshot's own pages confirm both Kimi prices, Batch at 60% of the standard price and a 5-minute default cache lifetime.

If price is what matters most, Kimi isn't the cheap open-weight option. DeepSeek V4 Pro at peak does the same task for about 43% less than K3.1 Pro, and DeepSeek V4.1 Flash at peak comes to about $0.008, going by [**lowob**'s comparison of the open-weight leaders](https://lowob.com/research/open-weight-leaders-compared/). If the job can wait, Batch at 60% of the standard price would bring K3.1 Pro down to about $0.036, which is close to V4 Pro at peak, so check that Batch covers the model you're calling. Otherwise K3.1 Pro has to earn the difference by needing fewer fixes, and you'd only find that out by running both on your own work.

## Can you download it?

Yes. Moonshot released the weights and code under the "Kimi K3 License", which the GitHub README names. It's a custom license, not a standard one like MIT, so read it before any commercial use, and note that K3.1 Pro has a separate custom license, the [Kimi K3.1-Pro License](https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE). For example, a university lab could download K3 and self-host it to run agent experiments without sending data to an outside API. For the concept, see [open-weight models explained](https://lowob.com/research/what-is-an-open-weight-model/).

## Where is it strong, and where is it weak?

**Strongest at:** open weights at frontier scale, with 2.8 trillion parameters, per the README. Moonshot also claims agentic coding and long context as strengths there, though **lowob** hasn't tested either.

**Weakest at:** self-hosting, which is hard at this size. K3 and K3.1 Pro also weren't on [Arena's visible boards](https://arena.ai/leaderboard/text) as of December 20, 2026.

**Pick it when** you need frontier-scale open weights, or long-context agentic work you can host. **Skip it when** you'd have to host it yourself and can't run a model this large, or when the lowest price decides it. For an independent ranking, see [Artificial Analysis](https://artificialanalysis.ai/), since **lowob** doesn't copy its figures.

![Kimi K3 connects to open weights, the retiring K2 series, Batch and caching. The term Kimi K3 and Kimi K3.1 Pro sits in the middle, linked to Open-weight model, Kimi K2, Batch, Context caching.](https://lowob.com/assets/research/visuals/kimi-k3-4.svg)

Kimi K3 connects to open weights, the retiring K2 series, Batch and caching

Text version of this visual

- The term: Kimi K3 and Kimi K3.1 Pro
- Related: Open-weight model: Kimi K3 License
- Related: Kimi K2: retiring
- Related: Batch: 60% of standard
- Related: Context caching: 5-minute TTL

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| Kimi K3; K3.1 Pro | kimi-k3; kimi-k3.1-pro | Moonshot AI | About July 2026 (K3) | K3.1 Pro | open-weight model, Kimi K2 (retiring), mixture of experts |

## How does lowob plan to test it?

It hasn't been tested yet. The plan uses five tasks from the groundcontrol skills library, which are site-change-pack-with-undo, research-brief-with-citations, fact-check-against-sources, extract-numbers-from-a-report and customer-interview-synthesis. Every model gets the same input and skill text at default effort, over three runs with the median reported. **lowob** scores accepted without edits, minutes of fixing and dollars per accepted output, and research-brief-with-citations is the pairing to start with.

## What lowob would do

1. If you're using any `kimi-k2*` model, move to `kimi-k3` or `kimi-k3.1-pro` before the end of December 2026.
2. Before you commit, read the license for the model you're using, since K3 and K3.1 Pro each have their own.
3. Price a real job on both models. At Moonshot's prices K3.1 Pro is a third cheaper than K3 per token, so on price there's little reason to call K3 instead.
4. Only self-host if you've got the hardware and a reason to, such as data that can't leave your servers.

## Common questions

### Is Kimi K3 open source?

Moonshot releases its weights and code under the "Kimi K3 License" (per the GitHub README). That's a custom license, so read it before commercial use.

### How much does Kimi K3.1 Pro cost?

Kimi K3.1 Pro costs $2 in and $10 out per million tokens through Moonshot's API, checked December 23, 2026. For comparison, Moonshot lists the earlier Kimi K3 at $3 in and $15 out.

### What happens to Kimi K2?

Moonshot says K2 models closed to new users on October 31, 2026, and it plans to retire them by the end of December 2026.

### What is Kimi K3's context window?

The context window is 1,048,576 tokens on Moonshot's platform.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one long-context or coding job you'd give Kimi, note its tokens in and out, and price it with the table above. Bring that to a call along with any rule about where your data can go.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-kimi-k3) Starts with a free one-hour consultation.

## Sources

- [Kimi K3 on GitHub](https://github.com/MoonshotAI/Kimi-K3), read December 20, 2026, and [Kimi K3.1 Pro model card](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) and [license](https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE), read December 23, 2026
- [Moonshot, Kimi K3 pricing](https://kimi.com/resources/kimi-k3-pricing), updated December 8, 2026, read December 23, 2026
- [Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat), read December 23, 2026
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related: [open-weight models](https://lowob.com/research/what-is-an-open-weight-model/), [context windows](https://lowob.com/research/what-is-a-context-window/), [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/), [AI terms](https://lowob.com/research/ai-terms/)

Checked December 20, 2026, and the Kimi prices and the K3.1 Pro weights and license on December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). Kimi K3 and Kimi K3.1 Pro. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/kimi-k3/](https://lowob.com/research/kimi-k3/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added how Kimi's price compares with cheaper open-weight models, and a note on Kimi K3.2 Flash.
- December 23, 2026: Confirmed K3.1 Pro's price, weights and license on Moonshot's own pages, which replaces the earlier note that its price was unconfirmed.
- December 23, 2026: Confirmed Kimi K3's API price on Moonshot's own page. K3.1 Pro's price is still unconfirmed.
- December 20, 2026: First published.
