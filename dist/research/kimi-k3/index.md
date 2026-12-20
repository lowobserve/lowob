# Kimi K3 and Kimi K3.1 Pro

Source: https://lowob.com/research/kimi-k3/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: Moonshot AI's Kimi K3 is a 2.8T-parameter open-weight model with 1M context. K3.1 Pro followed in late 2026. Specs, license, unconfirmed prices.

<section id="answer">

**Kimi K3 is Moonshot AI's open-weight native multimodal agentic model, with 2.8 trillion total parameters (104 billion active) and a 1 million token context window, released under the Kimi K3 License. Kimi K3.1 Pro is the first model of its K3.1 series.** Both read text, images and video. Moonshot's API lists a 1,048,576-token context window for the K3 series, with Batch at 60% of standard price. Moonshot's pricing tables couldn't be read, so per-token prices are unconfirmed.

</section>

**IN SHORT:** Kimi K3 is a very large model from a Chinese lab, and anyone can download it under a custom license. **lowob** couldn't confirm what Moonshot charges for its API, so this page shows a third-party price list, clearly labeled. If you still use a Kimi K2 model, move off it before the end of December 2026.

## Key facts

| Fact | Detail |
|---|---|
| Maker | Moonshot AI (Beijing) |
| Size | 2.8T total, 104B active ([Kimi K3 on GitHub](https://github.com/MoonshotAI/Kimi-K3)) |
| License | Kimi K3 License, a custom license ([Kimi K3 on GitHub](https://github.com/MoonshotAI/Kimi-K3)) |
| Context window | 1,048,576 tokens ([Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat)) |
| Batch | 60% of the standard price; context cache has a 5-minute default lifetime ([Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat)) |
| Kimi K2 retirement | Planned by the end of December 2026 ([Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat)) |
| API prices | Not confirmed. Moonshot's tables were empty in both reads |
| Max output, K3.1 Pro license, data terms | Not confirmed or not read as of December 20, 2026 |

## What is Kimi K3?

It's the third generation of Moonshot AI's Kimi models, built for agent work such as coding and long tasks. "Open-weight" means you can download the trained model, not just call it over an API. It reads text, images and video and returns text. The API IDs are `kimi-k3` and `kimi-k3.1-pro`.

K3.1 Pro is the newer series. Moonshot's README shows benchmark results against other makers' models; those are the maker's claims, and **lowob** hasn't tested them. Running K3 yourself is a big job. Press reports put it at about 1.4 TB, which is unverified, so you'd need serious hardware or a third-party host. A third-party list names Fireworks, Azure and Databricks as hosts; **lowob** hasn't confirmed that either.

## How did Kimi come about?

Moonshot AI is a Beijing lab founded by Zhilin Yang, per press reports. Kimi K2 came before K3. The point of K3 is frontier-scale open weights for agentic work.

| Date | Milestone | Source |
|---|---|---|
| About July 2026 | Kimi K3 open weights (2.8T, 104B active). The exact date isn't confirmed: the README's benchmarks are dated July 23, 2026, and a Beijing government report is dated July 18, 2026 | [Kimi K3 on GitHub](https://github.com/MoonshotAI/Kimi-K3) |
| October 31, 2026 | K2 series closed to new users | [Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat) |
| About November 4, 2026 | K3.1 Pro weights released, per press (not confirmed on a Moonshot page) | TechNode, November 5, 2026 |
| End of December 2026 | K2 series retirement | [Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat) |

Today K3 and K3.1 Pro are current, and K2 is being retired.

## What does it cost?

Not confirmed. Moonshot's pricing tables didn't render in two reads, and Kimi isn't on the groundcontrol list. A third-party list (LiteLLM) shows K3.1 Pro at $2 in and $10 out per million tokens, and K3 at $3 / $15. Moonshot hasn't confirmed either, so treat them as placeholders until you read Moonshot's table yourself.

On a standard **lowob** task (20,000 tokens in, 2,000 out, no caching), those unconfirmed prices work out as below. It's list-price arithmetic, not a measurement.

| Model | In / out per 1M | One standard task |
|---|---|---|
| Kimi K3.1 Pro (third-party, unconfirmed) | $2 / $10 | $0.060 |
| Kimi K3 (third-party, unconfirmed) | $3 / $15 | $0.090 |
| DeepSeek V4 Pro, peak | $1.32 / $3.96 | $0.034 |

Visual: Kimi K3.1 Pro at its unconfirmed third-party price would cost about $0.06 per standard task

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. Kimi K3.1 Pro (third-party, unconfirmed): $0.0600 [highlighted]
3. Kimi K3 (third-party, unconfirmed): $0.0900
4. DeepSeek V4 Pro (peak): $0.0343
What is confirmed: Batch is 60% of standard, and context caching has a 5-minute default lifetime.

## Can you download it?

Yes. Moonshot released the weights and code under the "Kimi K3 License", which the GitHub README names. It's a custom license, not a standard one like MIT, so read it before any commercial use. The license for K3.1 Pro is not confirmed. A plain example: a university lab downloads K3 and self-hosts it to run agent experiments without sending data to an outside API. For the concept, see [open-weight models explained](https://lowob.com/research/what-is-an-open-weight-model/).

## Where is it strong, and where is it weak?

**Strongest at**
- **Open frontier scale (fact).** 2.8T parameters with open weights, per the README.
- **Agentic coding and long context (maker claim).** From Moonshot's README; not tested by **lowob**.
- **Independent ranking.** See the current ranking on [Artificial Analysis](https://artificialanalysis.ai/); **lowob** doesn't copy its figures.

**Weakest at**
- **Prices are unconfirmed.**
- **Not on Arena's visible boards** as of December 20, 2026 ([Arena](https://arena.ai/leaderboard/text)).
- **Hard to self-host** at this size.

**Pick it when** you need frontier-scale open weights, or long-context agentic work you can host. **Skip it when** you need a confirmed price list today, or you can't run multi-terabyte models.


Visual: Kimi K3 connects to open weights, the retiring K2 series, Batch and caching

- The term: Kimi K3 and Kimi K3.1 Pro
- Related: Open-weight model: Kimi K3 License
- Related: Kimi K2: retiring
- Related: Batch: 60% of standard
- Related: Context caching: 5-minute TTL

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| Kimi K3; K3.1 Pro | kimi-k3; kimi-k3.1-pro | Moonshot AI | About July 2026 (K3) | K3.1 Pro | open-weight model, Kimi K2 (retiring), mixture of experts |

## How does **lowob** plan to test it?

Not yet tested. Five tasks from the groundcontrol skills library: site-change-pack-with-undo, research-brief-with-citations, fact-check-against-sources, extract-numbers-from-a-report and customer-interview-synthesis. Same input and skill text for every model, default effort, three runs, median reported. **lowob** scores accepted without edits, minutes of fixing and dollars per accepted output. Library pages are planned. Start with research-brief-with-citations as the pairing.

## What we'd do

1. If you use any `kimi-k2*` model, move to `kimi-k3` or `kimi-k3.1-pro` before the end of December 2026.
2. Read Moonshot's pricing table and the Kimi K3 License yourself, twice, before you commit.
3. Price a real job at both the third-party and the Moonshot figures once you have them.
4. Only self-host if you have the hardware and a reason, such as data that can't leave your servers.

## Common questions

### Is Kimi K3 open source?

Its weights and code are released under the "Kimi K3 License" (per the GitHub README). That's a custom license, so read it before commercial use.

### How much does Kimi K3.1 Pro cost?

Unconfirmed. Moonshot's pricing tables didn't render in two reads. A third-party list shows $2 in and $10 out per million tokens, which Moonshot hasn't confirmed.

### What happens to Kimi K2?

Moonshot says K2 models closed to new users on October 31, 2026 and are planned for retirement by the end of December 2026.

### What is Kimi K3's context window?

1,048,576 tokens on Moonshot's platform.

## Sources

- [Kimi K3 on GitHub](https://github.com/MoonshotAI/Kimi-K3), read December 20, 2026
- [Kimi platform pricing](https://platform.kimi.ai/docs/pricing/chat), read December 20, 2026
- [Arena text leaderboard](https://arena.ai/leaderboard/text)
- [Artificial Analysis](https://artificialanalysis.ai/)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related: [open-weight models](https://lowob.com/research/what-is-an-open-weight-model/), [context windows](https://lowob.com/research/what-is-a-context-window/), [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/), [AI terms](https://lowob.com/research/ai-terms/)

*Checked December 20, 2026. By the **lowob** SYNAPSE.*

## Changelog

- December 20, 2026: First published.

## Related research

- [Open-Weight vs Closed Models: What You Gain and What You Run](https://lowob.com/research/what-is-an-open-weight-model/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [What Is a Context Window?](https://lowob.com/research/what-is-a-context-window/)
- [What Is an LLM Gateway?](https://lowob.com/research/what-is-an-llm-gateway/)
