# DeepSeek V4 Pro and DeepSeek Flash

Source: https://lowob.com/research/deepseek-v4/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-20
Function: Strategy

> Summary: DeepSeek V4 Pro ($1.32 in, $3.96 out at peak; half off-peak) and DeepSeek Flash (V4.1) offer 1M context and 384K output. Open weights and history.

<section id="answer">

**DeepSeek V4 is DeepSeek's fourth-generation large language model family, previewed with open weights on April 24, 2026. Its current API models are DeepSeek V4 Pro (DeepSeek-V4-Pro-0813) and DeepSeek Flash (DeepSeek-V4.1-Flash-1214).** Both have a 1 million token context window and up to 384,000 output tokens. API prices are set by time of day: V4 Pro costs $1.32 in and $3.96 out per million tokens at peak, and half that off-peak.

</section>

**IN SHORT:** DeepSeek makes low-cost models from China, and you can download some of them. The API charges half price outside the peak hours listed below, so work that can wait is cheapest. DeepSeek V4 Pro and Flash are not yet tested by **lowob**, so every strength here is either DeepSeek's claim or an independent vote, and **lowob** labels which.

## Key facts

| Fact | Detail |
|---|---|
| Maker | DeepSeek (Hangzhou, China) |
| Context and output | 1M tokens in, 384K tokens out ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |
| V4 Pro price, peak | $1.32 in / $3.96 out per 1M tokens; $0.66 / $1.98 off-peak ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |
| DeepSeek Flash price, peak | $0.30 in / $1.20 out per 1M tokens; $0.15 / $0.60 off-peak ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |
| Peak hours | 01:00 to 04:00 and 06:00 to 10:00 UTC, Monday to Friday ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |
| Sizes | Pro 1.6T total, 49B active; Flash 284B total, 13B active ([DeepSeek V4 release](https://api-docs.deepseek.com/news/news260424)) |
| Open weights | Stated for the April 24 preview models ([DeepSeek V4 release](https://api-docs.deepseek.com/news/news260424)) |
| Current Flash model | DeepSeek-V4.1-Flash-1214 ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |

## What is DeepSeek V4?

It's a family of two kinds of model. **V4 Pro** is the big one: 1.6 trillion parameters in total, of which 49 billion are active on any one token (this design is called a mixture of experts, where only part of the model runs for each piece of text). **DeepSeek Flash** is the smaller, cheaper model, served by the V4.1 snapshot. It adds image input. Pro does not.

You call them by two API names: `deepseek-v4-pro` and `deepseek-flash`. The older name `deepseek-v4-flash` still works, but DeepSeek says requests to it now go to DeepSeek-V4.1-Flash-1214 at the Flash price. The earlier `deepseek-chat` and `deepseek-reasoner` names were scheduled to retire on July 24, 2026.

## How did DeepSeek V4 come about?

DeepSeek is a Chinese AI lab. The point of V4 is near-frontier models at very low API prices, with discounts that push flexible work into cheaper hours.

| Date | What happened | Source |
|---|---|---|
| April 24, 2026 | V4 Preview: V4-Pro and V4-Flash (284B total, 13B active), open-sourced | [DeepSeek news](https://api-docs.deepseek.com/news/news260424) |
| July 24, 2026 | `deepseek-chat` and `deepseek-reasoner` retire | [DeepSeek news](https://api-docs.deepseek.com/news/news260424) |
| Around August 13, 2026 | V4 Pro general availability and off-peak pricing from August 16 (date inferred from the page address) | [DeepSeek news](https://api-docs.deepseek.com/news/news260813) |
| November 18, 2026 | Server-side search and fetch no longer billed separately | [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing) |
| December 2026 | `deepseek-flash` served by DeepSeek-V4.1-Flash-1214 | [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing) |

Today V4 Pro and Flash (V4.1) are the current models. **lowob** has also covered DeepSeek's [open-weight release policy](https://lowob.com/news/deepseek-open-weight-release-policy/), which may hold back its strongest future weights.

## What does it cost, and when are off-peak hours?

Peak hours are 01:00 to 04:00 and 06:00 to 10:00 UTC, Monday to Friday, excluding Chinese public holidays. Every other hour is off-peak, at half price.

Take one standard **lowob** task: 20,000 tokens in and 2,000 out, no caching. This is list-price arithmetic, not a measurement, and thinking tokens aren't counted, so real tasks cost more.

| Model | In / out per 1M | One standard task |
|---|---|---|
| DeepSeek V4 Pro, peak | $1.32 / $3.96 | $0.034 |
| DeepSeek V4 Pro, off-peak | $0.66 / $1.98 | $0.017 |
| DeepSeek Flash, peak | $0.30 / $1.20 | $0.0084 |
| DeepSeek Flash, off-peak | $0.15 / $0.60 | $0.0042 |
| Mistral Large 4 | $0.70 / $2.10 | $0.018 |

For scale, the same task on Claude Sonnet 5.5 ($2 / $10 per million tokens) is $0.06 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Cached input is cheaper still: $0.044 for Pro at peak and $0.006 for Flash. DeepSeek lists no Batch API. Since November 18, 2026, search and fetch results bill as input tokens, not per call.

Visual: DeepSeek Flash off-peak costs about one eighth of V4 Pro at peak on the same task

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. DeepSeek V4 Pro (peak): $0.0343 [highlighted]
3. DeepSeek V4 Pro (off-peak): $0.0172
4. DeepSeek Flash (peak): $0.0084 [highlighted]
5. DeepSeek Flash (off-peak): $0.0042
6. Mistral Large 4: $0.0182
A research team might schedule a weekend batch of 10,000 summaries on DeepSeek Flash at the off-peak $0.15 / $0.60 rate. If you run jobs from a scheduler, avoid the peak windows:

```text
Cron for off-peak DeepSeek (UTC): avoid Mon-Fri 01:00-04:00 and 06:00-10:00.
Example: run at 12:00 UTC weekdays or any time weekends.
```

## Can you download the weights?

For the April 24, 2026 preview, yes. DeepSeek's release says the V4 models are open-sourced, with weights on Hugging Face. The license isn't stated on that page, and press reports conflict (MIT or Apache 2.0), so it's not confirmed as of December 20, 2026. Read the license on the model card before commercial use.

Whether the newer V4 Pro 0813 and V4.1 Flash weights were released is also not confirmed. DeepSeek's policy judges open weights and the API separately, so don't assume that a model on the API is downloadable.

## Where is it strong, and where is it weak?

Every claim below carries its type of evidence.

**Strongest at**
- **Price (fact).** The lowest prices among large models on the groundcontrol list, halved off-peak ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)).
- **Long output (fact).** 384K max output, the largest on DeepSeek's page.
- **Chat preference (independent).** V4 Pro scored 1,458 in Arena's Text frontier cost table on December 17, 2026 ([Arena](https://arena.ai/leaderboard/text)).
- **Maker claim.** DeepSeek's April release says V4 Pro leads open models and trails only Gemini 3.1 Pro on world knowledge.

**Weakest at**
- **No vision on V4 Pro** ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)).
- **Overall capability.** Independent index scores exist; see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/). **lowob** doesn't copy its figures.
- **Future weights may not be released**, per DeepSeek's 2026 policy.

**Pick it when** cost matters most and the work can run off-peak, you want open weights to self-host, or you need very long outputs. **Skip it when** data must stay outside China-hosted APIs (self-host instead), or you need Pro with image inputs. **lowob** hasn't read DeepSeek's data and retention terms, so check them before sending anything sensitive.

## What are the common mix-ups?

- **`deepseek-flash` and `deepseek-v4-flash`.** The legacy name routes to V4.1-Flash-1214.
- **Open weights and the API.** DeepSeek treats the two separately.

Visual: DeepSeek V4 connects to open weights, peak pricing and mixture of experts

- The term: DeepSeek V4 Pro and DeepSeek Flash
- Related: Open-weight model: V4 Preview weights
- Related: Peak pricing: half off-peak
- Related: Mixture of experts: 1.6T / 49B active
- Related: Release policy: may hold back weights
- Related: deepseek-v4-flash: legacy name, routed

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
|---|---|---|---|---|---|
| DeepSeek V4 | deepseek-v4-pro; deepseek-flash | DeepSeek | April 24, 2026 (preview) | V4 Pro 0813; V4.1 Flash 1214 | open-weight model, peak pricing, mixture of experts |

## How does **lowob** plan to test it?

Not yet tested. **lowob** plans five tasks from the groundcontrol skills library: code-open-text-responses, extract-numbers-from-a-report, fact-check-against-sources, site-change-pack-with-undo and newsletter-from-notes (library pages are planned). Every model gets the same input and the same skill text, with the maker's default effort setting. **lowob** scores accepted without edits, minutes of human fixing, and dollars per accepted output. Until those numbers exist, any bar built from these tests is marked "Sample".

Pairs well with: code-open-text-responses and extract-numbers-from-a-report.

## What we'd do

1. Pick one job that can wait, such as nightly summaries, and run it on Flash off-peak.
2. Price it with the table above, using your real token counts.
3. Compare the output against a model you already trust, on ten real inputs.
4. Read DeepSeek's data terms before any customer data goes near the API.
5. If you want open weights, read the license on the model card first.

## Common questions

### What are DeepSeek's peak hours?

01:00 to 04:00 and 06:00 to 10:00 UTC, Monday to Friday, excluding Chinese public holidays. All other hours are off-peak at half price.

### Is DeepSeek V4 open source?

DeepSeek's April 24, 2026 release says the V4 models are open-sourced, with weights on Hugging Face. The license isn't stated on that page, and press reports conflict, so read it yourself.

### What happened to deepseek-v4-flash?

The legacy name still works, but requests now go to DeepSeek-V4.1-Flash-1214 at the Flash price.

### Does DeepSeek charge for web search?

Since November 18, 2026, server-side search and fetch results bill as input tokens, not per call.

## Sources

- [DeepSeek API pricing](https://api-docs.deepseek.com/quick_start/pricing), read December 20, 2026
- [DeepSeek V4 Preview release](https://api-docs.deepseek.com/news/news260424), read December 20, 2026
- [DeepSeek news, August 2026](https://api-docs.deepseek.com/news/news260813)
- [Arena text leaderboard](https://arena.ai/leaderboard/text), December 17, 2026
- [Artificial Analysis](https://artificialanalysis.ai/)
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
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
- [DeepSeek Publishes a Policy That Can Hold Back Its Most Capable Models From Open-Weight Release](https://lowob.com/news/deepseek-open-weight-release-policy/)
