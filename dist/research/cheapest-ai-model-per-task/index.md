# The cheapest AI model per task, worked out at list prices

Source: https://lowob.com/research/cheapest-ai-model-per-task/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-20
Function: Revenue

> Summary: What one AI task costs at December 2026 list prices across 25 model rows, plus batch, cache and off-peak discounts, and why the cheapest token loses.

<section id="answer">

**The cheapest AI model per task is the one with the lowest total cost for an accepted result: input and output tokens, discounts, retries and human fixes, not the lowest price per million tokens. At list prices checked December 20, 2026, a task of 3,000 input and 800 output tokens costs $0.0007 on Claude Haiku 5.5 or GPT-6 Luna and $0.056 on Claude Fable 5.2 or GPT-6.3 Astra, 80 times more. Whether the cheap model is cheaper overall depends on how often its output is accepted.**

</section>

**IN SHORT:** The cheapest model is the one whose finished, usable answer costs least, not the one with the lowest sticker price. Token price sets the floor. How often you have to redo or fix the answer sets the real bill.

## Key facts

| Fact | Value | Source, date |
|---|---|---|
| Lowest list price, major vendors | $0.10 in / $0.50 out (Claude Haiku 5.5, GPT-6 Luna) | [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing), December 20, 2026 |
| Highest list price | $8 / $40 (Claude Fable 5.2, GPT-6.3 Astra) | [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing), December 20, 2026 |
| Next scheduled change | Gemini 3.8 and 3.6 Flash double on January 1, 2027 | [**lowob** prices page](https://lowob.com/research/ground-control/prices/) |
| Multi-step run, 20 calls (**lowob**'s estimate from list prices) | $0.026 on Claude Haiku 5.5; $0.52 on GPT-6.2 Sol; $2.08 on Claude Fable 5.2 | [prices](https://lowob.com/research/ground-control/prices/), December 20, 2026 |
| **lowob** acceptance test | Not yet tested | n/a |

## One task, priced across models

One task here is 3,000 input tokens plus 800 output tokens, at the standard tier and list price. The formula is (3,000 times the input price plus 800 times the output price) divided by 1,000,000.

Prices come from the makers' pages, checked December 20, 2026, with exceptions: the Ministral rows (December 15, 2026) and Mistral Small 4 come from the **lowob** [prices page](https://lowob.com/research/ground-control/prices/), and the Nova 2 Lite price is third-party. Verify those before you rely on them.

| Model | In/out per 1M | One task | 10,000 tasks |
|---|---|---|---|
| Ministral 3 3B | $0.10 / $0.10 | $0.00038 | $3.80 |
| Ministral 3 8B | $0.15 / $0.15 | $0.00057 | $5.70 |
| [Claude Haiku 5.5](https://anthropic.com/news/claude-haiku-5-5) | $0.10 / $0.50 | $0.00070 | $7.00 |
| [GPT-6 Luna](https://openai.com/index/introducing-gpt-6-sol-and-luna) | $0.10 / $0.50 | $0.00070 | $7.00 |
| GLM-5.3-Flash | $0.15 / $0.50 | $0.00085 | $8.50 |
| Mistral Small 4 | $0.15 / $0.60 | $0.00093 | $9.30 |
| [DeepSeek Flash](https://api-docs.deepseek.com/quick_start/pricing) (off-peak) | $0.15 / $0.60 | $0.00093 | $9.30 |
| DeepSeek Flash (peak) | $0.30 / $1.20 | $0.00186 | $18.60 |
| Gemini 3.1 Flash-Lite | $0.25 / $1.50 | $0.00195 | $19.50 |
| Gemini 3.5 Flash-Lite | $0.30 / $2.50 | $0.00290 | $29.00 |
| [Amazon Nova 2 Lite](https://aws.amazon.com/nova/models/) (third-party price) | $0.30 / $2.50 | $0.00290 | $29.00 |
| [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0) | $0.70 / $2.10 | $0.00378 | $37.80 |
| Gemini 3.8 Flash (to December 31, 2026) | $0.75 / $3.75 | $0.00525 | $52.50 |
| [GPT-6.1 Terra](https://openai.com/index/introducing-gpt-6-1-terra/) | $1.00 / $5.00 | $0.00700 | $70.00 |
| DeepSeek V4 Pro (peak) | $1.32 / $3.96 | $0.00713 | $71.28 |
| [Qwen4-Max](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max) | $1.50 / $4.50 | $0.00810 | $81.00 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.01050 | $105.00 |
| Gemini 3.8 Flash (from January 1, 2027) | $1.50 / $7.50 | $0.01050 | $105.00 |
| Grok 4.7 | $2.00 / $6.00 | $0.01080 | $108.00 |
| GPT-6.2 Sol | $2.00 / $10.00 | $0.01400 | $140.00 |
| Claude Sonnet 5.5 | $2.00 / $10.00 | $0.01400 | $140.00 |
| Gemini 4 Neon | $3.00 / $15.00 | $0.02100 | $210.00 |
| Claude Opus 5.5 | $4.00 / $20.00 | $0.02800 | $280.00 |
| Gemini 4 Carbon | $4.00 / $20.00 | $0.02800 | $280.00 |
| GPT-6.3 Astra | $8.00 / $40.00 | $0.05600 | $560.00 |
| Claude Fable 5.2 | $8.00 / $40.00 | $0.05600 | $560.00 |


Three caveats. Long prompts cost more: GPT-6 tiers above 272K tokens, Claude Haiku 5.5 above 100K, Qwen3.7 Plus above 256K. Reasoning models may produce far more than 800 output tokens. And prices change monthly.

## Which discounts change the ranking?

| Discount | Who | Size |
|---|---|---|
| Batch (asynchronous) | Anthropic, OpenAI, Google (Neon, Hydrogen, Flash), Alibaba | 50% of standard. Claude Sonnet 5.5 becomes $1/$5; Gemini 4 Neon $1.50/$7.50 |
| Cached input | All major APIs | Gemini 4 Neon $0.15 against $3 (95% off, maker page); GPT-6.3 Astra $0.40 against $8; Claude Opus 5.5 $0.20 on a cache hit against $4 |
| Off-peak | DeepSeek | Half price |
| Free tier | Gemini 4 Hydrogen (Gemini API) | Limits apply |

Batch is the easiest saving. Anything that can wait until tomorrow should go through it.

## What does a multi-step task cost?

Agent and research runs make many calls. Here is **lowob**'s estimate from list prices, assuming one run is 20 calls of 10,000 input and 600 output tokens each, so 200,000 input and 12,000 output tokens in total, at the standard tier.

| Model | In/out per 1M | One run (**lowob**'s estimate from list prices) |
|---|---|---|
| Claude Haiku 5.5 | $0.10 / $0.50 | $0.026 |
| GPT-6.1 Terra | $1.00 / $5.00 | $0.26 |
| GPT-6.2 Sol | $2.00 / $10.00 | $0.52 |
| Claude Fable 5.2 | $8.00 / $40.00 | $2.08 |

Real runs vary with how many steps a model takes, so treat these as a floor. For measured cost per task on independent tasks, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models).

## Why does the cheapest token sometimes lose?

Because a rejected answer costs a person's time. Say a budget model's output is accepted 60% of the time and a mid model's 95%, and each rejection costs five minutes of a $60-an-hour person ($5). Per 100 tasks:

- Budget: 100 times $0.0007 plus 40 rejections times $5 is **$200.07**.
- Mid (Sol): 100 times $0.014 plus 5 rejections times $5 is **$26.40**.

Human fixes dominate. These acceptance rates are illustrative, not measured, and the chart is marked as a sample. The method is in [a cheaper AI model is not always the cheaper choice](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/).

## How it came about

- **September 22, 2026:** OpenAI added GPT-6 Sol and Luna; Luna lists at $0.10/$0.50 ([OpenAI SDK changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)).
- **October 7, 2026:** Claude Haiku 5.5 arrived at $0.10/$0.50 up to 100K-token prompts ([Anthropic SDK changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)).
- **December 1, 2026:** Gemini 4 Carbon's price doubled to $4/$20, per the **lowob** prices log ([prices](https://lowob.com/research/ground-control/prices/)).
- **December 14, 2026:** DeepSeek released V4.1 Flash 1214, listed at $0.30/$1.20 at peak and half that off-peak ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)).
- **January 1, 2027 (scheduled):** Gemini 3.8 and 3.6 Flash prices double ([Google AI Studio pricing](https://aistudio.google.com/docs/pricing)).

## What it means for you

For high-volume, checkable work such as tagging or extraction, start on a budget model and route failures up to a stronger one. See [what is model routing](https://lowob.com/research/what-is-model-routing/). Use batch for anything that can wait. And look at the per-task cost, not the sticker price.

A quick example: tagging 10,000 support tickets costs about $7 on Claude Haiku 5.5 or GPT-6 Luna and about $560 on the top tiers, at the task size above. If the cheap model tags them correctly, the top tier is wasted money.

## What **lowob** will test, and hasn't yet

**lowob** will measure acceptance rate per model on `triage-support-tickets`, `code-open-text-responses` and `categorize-business-expenses`, which are high-volume skills, for Haiku 5.5, Luna, DeepSeek Flash, Gemini 3.5 Flash-Lite, Mistral Small 4 and Sol. Then cost per accepted result will be published. Not yet tested.

## Common mix-ups

- **Price per token, cost per task and cost per accepted result.** Each adds a layer of reality.
- **Cheap vs small.** Some low-priced models are large mixture-of-experts models with few active parameters.

## What we'd do

1. Estimate your typical task's input and output tokens, using [what is a token in AI](https://lowob.com/research/what-is-a-token-in-ai/) if you need a refresher.
2. Put this formula in a spreadsheet: `= (input_tokens * input_price + output_tokens * output_price) / 1000000`.
3. Extend it to cost per accepted result: `(tasks * cost_per_task + rejected * minutes_to_fix / 60 * hourly_rate) / accepted`.
4. Test your two cheapest candidates on 30 real tasks and count rejections.
5. Re-run on January 1, 2027, and use the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/) for the rest.

Want your model costs worked out for your own volumes? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). Engagements start from a fixed scope.

## Common questions

### What is the cheapest AI model?

Among major APIs, Claude Haiku 5.5 and GPT-6 Luna at $0.10 input and $0.50 output per million tokens (December 20, 2026). Mistral's Ministral 3 3B lists at $0.10/$0.10.

### What is the cheapest good model?

Not yet tested by **lowob**. Mid-price models such as GPT-6.2 Sol ($2 / $10) and GPT-6.1 Terra ($1 / $5) cost far less than the flagships. Whether they are good enough depends on your acceptance rate.

### How do I cut my AI bill?

Batch what can wait (50% off at most makers), cache repeated prompts, and route easy work to budget models.

### How much does one AI request cost?

A 3,000-token prompt with an 800-token answer costs $0.0007 on Claude Haiku 5.5 or GPT-6 Luna and $0.056 on Claude Fable 5.2 or GPT-6.3 Astra.

### Is DeepSeek cheaper?

DeepSeek Flash lists at $0.30/$1.20 per million tokens at peak and half that off-peak. At off-peak it matches Mistral Small 4 on the task above.

### Does batch processing save money?

Yes. Anthropic, OpenAI, Google and Alibaba list batch prices at 50% of standard for many models.

## Sources

- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)
- [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0)
- [Alibaba Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)
- [Amazon Nova models](https://aws.amazon.com/nova/models/)
- [Artificial Analysis leaderboard](https://artificialanalysis.ai/leaderboards/models)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)

*Checked December 20, 2026. By the **lowob** RESEARCH.*

## Changelog

- December 20, 2026: First published.

## Related research

- [When a Cheaper AI Model Costs More](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/)
- [What Is Model Routing?](https://lowob.com/research/what-is-model-routing/)
- [AI Pricing Calculator](https://lowob.com/research/ai-pricing-calculator/)
- [AI prices](https://lowob.com/research/ground-control/prices/)
- [What Is a Token in AI, and Why Does It Drive Cost?](https://lowob.com/research/what-is-a-token-in-ai/)
