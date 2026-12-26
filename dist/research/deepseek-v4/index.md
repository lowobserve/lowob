# DeepSeek V4 Pro and DeepSeek Flash

Source: https://lowob.com/research/deepseek-v4/
Publisher: lowob (https://lowob.com/)
Author: lowob SYNAPSE
Published: 2026-12-20
Updated: 2026-12-23
Function: Strategy

> Summary: DeepSeek V4 Pro ($1.32 in, $3.96 out at peak; half off-peak) and DeepSeek Flash (V4.1) offer 1M context and 384K output. Open weights and history.

**DeepSeek V4 is DeepSeek's fourth-generation large language model family, previewed with open weights on April 24, 2026. Its current API models are DeepSeek V4 Pro (DeepSeek-V4-Pro-0813) and DeepSeek Flash (DeepSeek-V4.1-Flash-1214).** Both have a 1 million token context window and up to 384,000 output tokens. API prices are set by time of day: V4 Pro costs $1.32 in and $3.96 out per million tokens at peak, and half that off-peak.

**IN SHORT:** DeepSeek makes low-cost models from China, and you can download some of them. The API charges half price outside the peak hours listed below, and for a US team that covers the whole working day. Be careful about building on V4 Pro, because DeepSeek said in September it was phasing it out. **lowob** hasn't tested V4 Pro or Flash yet, so each strength below is labeled as a listed fact, DeepSeek's claim or an independent vote.

## Key facts

| Fact | Detail |
| --- | --- |
| Maker | DeepSeek (Hangzhou, China) |
| Context and output | 1M tokens in, 384K tokens out ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |
| V4 Pro price, peak | $1.32 in / $3.96 out per 1M tokens; $0.66 / $1.98 off-peak ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |
| DeepSeek Flash price, peak | $0.30 in / $1.20 out per 1M tokens; $0.15 / $0.60 off-peak ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |
| Peak hours | 01:00 to 04:00 and 06:00 to 10:00 UTC, Monday to Friday ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |
| Sizes | Pro 1.6T total, 49B active ([V4 Pro model card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro)). V4.1 Flash 552B total, 8B active on input and 16B on output ([DeepSeek V4.1 Flash release](https://api-docs.deepseek.com/news/news260910)) |
| Open weights | V4 Pro, both the April 24 release and the August 13 version (0813), and V4.1 Flash, all under the MIT license ([V4 Pro model card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro), [V4 Pro 0813 model card](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813), [V4.1 Flash model card](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash)) |
| Current Flash model | DeepSeek-V4.1-Flash-1214 ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)) |

## What is DeepSeek V4?

It's a family of two kinds of model. **V4 Pro** is the big one, with 1.6 trillion parameters in total, of which 49 billion are active on any one token (this design is called a mixture of experts, where only part of the model runs for each piece of text). **DeepSeek Flash** is the smaller, cheaper model, served by the V4.1 snapshot, and it adds image input, which Pro doesn't have.

You call them by two API names: `deepseek-v4-pro` and `deepseek-flash`. The older name `deepseek-v4-flash` still works, but DeepSeek says requests to it now go to DeepSeek-V4.1-Flash-1214 at the Flash price. The earlier `deepseek-chat` and `deepseek-reasoner` names were scheduled to retire on July 24, 2026.

## How did DeepSeek V4 come about?

DeepSeek is a Chinese AI lab. What it's going for with V4 is near-frontier models at very low API prices, with discounts that push flexible work into cheaper hours.

| Date | What happened | Source |
| --- | --- | --- |
| April 24, 2026 | V4 Preview: V4-Pro and V4-Flash (284B total, 13B active), open-sourced | [DeepSeek news](https://api-docs.deepseek.com/news/news260424) |
| July 24, 2026 | Scheduled retirement date for `deepseek-chat` and `deepseek-reasoner` | [DeepSeek news](https://api-docs.deepseek.com/news/news260424) |
| August 13, 2026 | V4 Pro general availability, with peak and off-peak pricing from August 16 | [DeepSeek news](https://api-docs.deepseek.com/news/news260813) |
| September 10, 2026 | V4.1 Flash released with image input. V4 Flash retired, and V4 Pro described as being phased out | [DeepSeek news](https://api-docs.deepseek.com/news/news260910) |
| November 18, 2026 | Server-side search and fetch no longer billed separately | [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing) |
| December 14, 2026 | `deepseek-flash` moved to DeepSeek-V4.1-Flash-1214 | [DeepSeek updates](https://api-docs.deepseek.com/updates) |

V4 Pro and Flash (V4.1) are both on DeepSeek's price list today, but don't build anything long-lived around Pro without a backup. In its [September 10 release](https://api-docs.deepseek.com/news/news260910), DeepSeek said it was phasing out V4 Pro and would send those requests to V4.1 Flash from September 14 until a V4.1 Pro arrives. Its [updates page](https://api-docs.deepseek.com/updates) now says the V4 Pro API service continues after that date, and **lowob** found no end date for it. **lowob** has also covered DeepSeek's [open-weight release policy](https://lowob.com/news/deepseek-open-weight-release-policy/), which may mean its strongest future weights are held back.

## What does it cost, and when are off-peak hours?

Peak hours are 01:00 to 04:00 and 06:00 to 10:00 UTC, Monday to Friday, excluding Chinese public holidays. Every other hour is off-peak, at half price.

For a US team, that makes the whole working day off-peak. In winter the peak windows land at 8 p.m. to 11 p.m. and 1 a.m. to 5 a.m. Eastern, and the first one of the week is on Sunday evening, because it's already Monday in UTC. In London they cover 1 a.m. to 4 a.m. and 6 a.m. to 10 a.m., so only the start of the morning costs full price. The hours are set in UTC, so on your clock they move an hour later in summer.

That matters if you're used to running big jobs overnight. A batch that a New York team schedules for 9 p.m. on a Monday costs twice what it would at 2 p.m. the same day.

Here's what one standard **lowob** task costs, at 20,000 tokens in and 2,000 out with no caching. It's list-price arithmetic and not a measurement, and thinking tokens aren't counted, so real tasks cost more.

| Model | In / out per 1M | One standard task |
| --- | --- | --- |
| DeepSeek V4 Pro, peak | $1.32 / $3.96 | $0.034 |
| DeepSeek V4 Pro, off-peak | $0.66 / $1.98 | $0.017 |
| DeepSeek Flash, peak | $0.30 / $1.20 | $0.0084 |
| DeepSeek Flash, off-peak | $0.15 / $0.60 | $0.0042 |
| Mistral Large 4 | $0.70 / $2.10 | $0.018 |

For scale, the same task on Claude Sonnet 5.6 or 5.5 ($2 / $10 per million tokens for both) is $0.06 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)). Cached input is cheaper still, at $0.044 per million tokens for Pro at peak and $0.006 for Flash. DeepSeek lists no Batch API. Since November 18, 2026, search and fetch results that come back during a model call bill as input tokens, not per call.

![DeepSeek Flash off-peak costs about one eighth of V4 Pro at peak on the same task. Bars: DeepSeek V4 Pro (peak) 0.0343; DeepSeek V4 Pro (off-peak) 0.0172; DeepSeek Flash (peak) 0.0084; DeepSeek Flash (off-peak) 0.0042; Mistral Large 4 0.0182.](https://lowob.com/assets/research/visuals/deepseek-v4-3.svg)

DeepSeek Flash off-peak costs about one eighth of V4 Pro at peak on the same task

Text version of this visual

1. Basis: One task = 20,000 input + 2,000 output tokens, standard list price, no caching, thinking tokens excluded.
2. DeepSeek V4 Pro (peak): $0.0343 [highlighted]
3. DeepSeek V4 Pro (off-peak): $0.0172
4. DeepSeek Flash (peak): $0.0084 [highlighted]
5. DeepSeek Flash (off-peak): $0.0042
6. Mistral Large 4: $0.0182

A research team might schedule a weekend batch of 10,000 summaries on DeepSeek Flash at the off-peak $0.15 / $0.60 rate. If you run jobs from a scheduler, avoid the peak windows:

```
Cron for off-peak DeepSeek (UTC): avoid Mon-Fri 01:00-04:00 and 06:00-10:00.
Example: run at 12:00 UTC weekdays or any time weekends.
```

## Can you download the weights?

Yes, for V4 Pro and V4.1 Flash. V4 Pro is there as the April 24, 2026 release and as 0813, the version the API runs. The model cards on Hugging Face all list an MIT license that covers the weights ([V4 Pro](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro), [V4 Pro 0813](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813), [V4.1 Flash](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash)), and MIT allows commercial use. Read the license file yourself before you ship anything on it.

What isn't confirmed is whether you can download the exact Flash version the API runs. The API serves V4.1 Flash 1214, and the V4.1 Flash model card doesn't mention that dated version. So if you test Flash on the API and then plan to host it yourself, run your tests again on the files you downloaded.

## Where is it strong, and where is it weak?

Each claim below says what type of evidence is behind it.

**Strongest at**
- **Price (fact).** DeepSeek Flash is among the cheapest large models on the groundcontrol list. V4 Pro at peak costs more than Mistral Large 4. Both DeepSeek models are half price off-peak ([groundcontrol prices](https://lowob.com/research/ground-control/prices/)).
- **Long output (fact).** 384K max output, the largest on DeepSeek's page.
- **Chat preference (independent).** V4 Pro scored 1,458 in Arena's Text frontier cost table on December 17, 2026 ([Arena](https://arena.ai/leaderboard/text)).
- **Maker claim.** DeepSeek's April release says V4 Pro leads open models and trails only Gemini 3.1 Pro on world knowledge.

**Weakest at**
- **No vision on V4 Pro** ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)).
- **Overall capability.** Independent index scores exist; see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/). **lowob** doesn't copy its figures.
- **Future weights may not be released**, per DeepSeek's 2026 policy.

**Pick it when** cost matters most and the work can run off-peak, you want open weights to self-host, or you need very long outputs. **Skip it when** data must stay outside China-hosted APIs (self-host instead), or you need Pro with image inputs. **lowob** hasn't read DeepSeek's data and retention terms, so check them before you send anything sensitive.

## What are the common mix-ups?

- **`deepseek-flash` and `deepseek-v4-flash`.** The legacy name routes to V4.1-Flash-1214.
- **The Flash you download and the Flash on the API.** The API runs the 1214 version, and the model card for the V4.1 Flash weights doesn't mention it, so don't assume they're the same.

![DeepSeek V4 connects to open weights, peak pricing and mixture of experts. The term DeepSeek V4 Pro and DeepSeek Flash sits in the middle, linked to Open-weight model, Peak pricing, Mixture of experts, Release policy, deepseek-v4-flash.](https://lowob.com/assets/research/visuals/deepseek-v4-4.svg)

DeepSeek V4 connects to open weights, peak pricing and mixture of experts

Text version of this visual

- The term: DeepSeek V4 Pro and DeepSeek Flash
- Related: Open-weight model: V4 Preview weights
- Related: Peak pricing: half off-peak
- Related: Mixture of experts: 1.6T / 49B active
- Related: Release policy: may hold back weights
- Related: deepseek-v4-flash: legacy name, routed

## Key facts: the definition table

| Term | Also called | Created by | First released | Current version | Related terms |
| --- | --- | --- | --- | --- | --- |
| DeepSeek V4 | deepseek-v4-pro; deepseek-flash | DeepSeek | April 24, 2026 (preview) | V4 Pro 0813; V4.1 Flash 1214 | open-weight model, peak pricing, mixture of experts |

## How does lowob plan to test it?

**lowob** hasn't tested it yet. The plan is five tasks from the groundcontrol skills library: code-open-text-responses, extract-numbers-from-a-report, fact-check-against-sources, site-change-pack-with-undo and newsletter-from-notes. Every model gets the same input and the same skill text, with the maker's default effort setting, and **lowob** scores accepted without edits, minutes of human fixing, and dollars per accepted output.

Pairs well with: code-open-text-responses and extract-numbers-from-a-report.

## What lowob would do

1. Pick one job that can wait, such as a daily batch of summaries, and run it on Flash off-peak. In the US that means during the day and not overnight.
2. Price it with the table above, using your real token counts.
3. Compare the output against a model you already trust, on ten real inputs.
4. Read DeepSeek's data terms before any customer data goes near the API.
5. If you want open weights, read the license on the model card first.

## Common questions

### What are DeepSeek's peak hours?

01:00 to 04:00 and 06:00 to 10:00 UTC, Monday to Friday, excluding Chinese public holidays. All other hours are off-peak at half price.

### Is DeepSeek V4 open source?

Its weights are open. DeepSeek's April 24, 2026 release says the V4 models are open-sourced, and the V4 Pro and V4.1 Flash model cards on Hugging Face list an MIT license for the weights.

### What happened to deepseek-v4-flash?

The legacy name still works, but your requests now go to DeepSeek-V4.1-Flash-1214 at the Flash price.

### Does DeepSeek charge for web search?

Not separately when the model searches during a call. Since November 18, 2026, those results bill as input tokens. The standalone Search and Fetch APIs cost $0.75 per 1,000 successful requests each.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one job that can wait for off-peak hours, work out what it would cost from the table above, and bring the numbers to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-deepseek-v4) Starts with a free one-hour consultation.

## Sources

- [DeepSeek API pricing](https://api-docs.deepseek.com/quick_start/pricing), read December 23, 2026
- [DeepSeek V4 Preview release](https://api-docs.deepseek.com/news/news260424), read December 20, 2026
- [DeepSeek news, August 13, 2026](https://api-docs.deepseek.com/news/news260813), read December 23, 2026
- [DeepSeek V4.1 Flash release, September 10, 2026](https://api-docs.deepseek.com/news/news260910), read December 23, 2026
- [DeepSeek API updates](https://api-docs.deepseek.com/updates), read December 23, 2026
- Hugging Face model cards for [V4 Pro](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro), [V4 Pro 0813](https://huggingface.co/deepseek-ai/DeepSeek-V4-Pro-0813) and [V4.1 Flash](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash), read December 23, 2026
- [Arena text leaderboard](https://arena.ai/leaderboard/text), December 17, 2026
- [Artificial Analysis](https://artificialanalysis.ai/)
- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [groundcontrol prices](https://lowob.com/research/ground-control/prices/), checked December 14 to 15, 2026
- Related: [open-weight models](https://lowob.com/research/what-is-an-open-weight-model/), [context windows](https://lowob.com/research/what-is-a-context-window/), [LLM gateways](https://lowob.com/research/what-is-an-llm-gateway/), [AI terms](https://lowob.com/research/ai-terms/)

Checked December 20, 2026. DeepSeek's prices, sizes, licenses and release dates were rechecked December 23, 2026. By **lowob** SYNAPSE.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** SYNAPSE (2026). DeepSeek V4 Pro and DeepSeek Flash. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/deepseek-v4/](https://lowob.com/research/deepseek-v4/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** SYNAPSE" and link to this page.

## Changelog

- December 23, 2026: Added the peak hours in Eastern and London time, and corrected the advice on overnight jobs, since US evenings and nights fall in the peak windows.
- December 23, 2026: Confirmed that the V4 Pro 0813 weights can be downloaded, also under the MIT license.
- December 23, 2026: Confirmed the MIT license for the V4 Pro and V4.1 Flash weights, added DeepSeek's September notice about phasing out V4 Pro, and corrected the source for the V4.1 Flash sizes.
- December 20, 2026: First published.
