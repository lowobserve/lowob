# The cheapest AI model per task, worked out at list prices

Source: https://lowob.com/research/cheapest-ai-model-per-task/
Publisher: lowob (https://lowob.com/)
Author: lowob RESEARCH
Published: 2026-12-20
Updated: 2026-12-23
Function: Revenue

> Summary: What one AI task costs at December 2026 list prices across 26 model rows, plus batch, cache and off-peak discounts, and why the cheapest token loses.

**The cheapest AI model per task on this list is Mistral's Ministral 3 3B, at $0.00038 for 3,000 input and 800 output tokens at list prices checked December 23, 2026. Claude Haiku 5.5 and GPT-6 Luna, the cheapest from Anthropic and OpenAI, cost $0.0007 for the same task, and Claude Fable 5.2 and GPT-6.3 Astra cost $0.056, which is 80 times as much. Whether a cheap model works out cheaper overall depends on how often its output is accepted, because retries and human fixes are part of the cost.**

**IN SHORT:** The model that's cheapest for you is the one whose finished, usable answer costs the least, which isn't always the one with the lowest sticker price. Token price sets the floor, but how often you have to redo or fix the answer sets the real bill.

**Heads up:** prices change on January 1, 2027, when Gemini 3.8 and 3.6 Flash double, so run this table again then.

## Key facts

| Fact | Value | Source, date |
| --- | --- | --- |
| Lowest list price | $0.10 in / $0.10 out (Ministral 3 3B). Claude Haiku 5.5 and GPT-6 Luna match it on input, at $0.10 / $0.50 | [Mistral pricing](https://docs.mistral.ai/inference/pricing), [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing), December 23, 2026 |
| Highest list price | $8 / $40 (Claude Fable 5.2, GPT-6.3 Astra) | [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI pricing](https://developers.openai.com/api/docs/pricing), December 23, 2026 |
| Next scheduled change | Gemini 3.8 and 3.6 Flash double on January 1, 2027 | [Google AI Studio pricing](https://aistudio.google.com/docs/pricing), December 23, 2026 |
| Multi-step run, 20 calls (**lowob**'s estimate from list prices) | $0.026 on Claude Haiku 5.5; $0.52 on GPT-6.2 Sol; $2.08 on Claude Fable 5.2 | [prices](https://lowob.com/research/ground-control/prices/), December 20, 2026 |
| **lowob** acceptance test | Not yet tested | n/a |

## One task, priced across models

One task here means 3,000 input tokens plus 800 output tokens, at the standard tier and list price. To get the cost, multiply 3,000 by the input price and 800 by the output price, add the two and divide by 1,000,000.

Prices come from the makers' own pages, checked December 20, 2026, and the Anthropic, OpenAI, Google and Mistral rows were checked again on December 23. The one exception is Nova 2 Lite, where the price is third-party, so verify that one before you rely on it.

| Model | In/out per 1M | One task | 10,000 tasks |
| --- | --- | --- | --- |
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
| [Amazon Nova 2 Lite](https://aws.amazon.com/nova/models/) (third-party price for global routing, US regions are $0.33 / $2.75) | $0.30 / $2.50 | $0.00290 | $29.00 |
| [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0) | $0.70 / $2.10 | $0.00378 | $37.80 |
| Gemini 3.8 Flash (to December 31, 2026) | $0.75 / $3.75 | $0.00525 | $52.50 |
| [GPT-6.1 Terra](https://openai.com/index/introducing-gpt-6-1-terra/) | $1.00 / $5.00 | $0.00700 | $70.00 |
| DeepSeek V4 Pro (peak) | $1.32 / $3.96 | $0.00713 | $71.28 |
| [Qwen4-Max](https://www.alibabacloud.com/press-room/alibaba-unveils-qwen4-max) | $1.50 / $4.50 | $0.00810 | $81.00 |
| Gemini 4 Hydrogen | $1.50 / $7.50 | $0.01050 | $105.00 |
| Gemini 3.8 Flash (from January 1, 2027) | $1.50 / $7.50 | $0.01050 | $105.00 |
| Grok 4.7 | $2.00 / $6.00 | $0.01080 | $108.00 |
| GPT-6.2 Sol | $2.00 / $10.00 | $0.01400 | $140.00 |
| Claude Sonnet 5.6 (and 5.5) | $2.00 / $10.00 | $0.01400 | $140.00 |
| Gemini 4 Neon | $3.00 / $15.00 | $0.02100 | $210.00 |
| Claude Opus 5.6 (and 5.5) | $4.00 / $20.00 | $0.02800 | $280.00 |
| Gemini 4 Carbon | $4.00 / $20.00 | $0.02800 | $280.00 |
| GPT-6.3 Astra | $8.00 / $40.00 | $0.05600 | $560.00 |
| Claude Fable 5.2 | $8.00 / $40.00 | $0.05600 | $560.00 |

There are three caveats. Long prompts cost more, with higher rates above 272K input tokens on the OpenAI models here, at 200K or more on Grok 4.7 and above 100K on Claude Haiku 5.5. Reasoning models may produce far more than 800 output tokens. And prices change monthly.

![How cost per task connects to the terms around it. The term cost per task sits in the middle, linked to price per token, batch discount, prompt caching, off-peak, model routing, acceptance rate, cost per accepted result.](https://lowob.com/assets/research/visuals/cheapest-ai-model-per-task-3.svg)

How cost per task connects to the terms around it

Text version of this visual

- The term: cost per task
- Related: price per token
- Related: batch discount
- Related: prompt caching
- Related: off-peak
- Related: model routing
- Related: acceptance rate
- Related: cost per accepted result

## Which discounts change the ranking?

| Discount | Who | Size |
| --- | --- | --- |
| Batch (asynchronous) | Anthropic, OpenAI, Google, Alibaba | 50% of standard. Claude Sonnet 5.6 becomes $1/$5; Gemini 4 Neon $1.50/$7.50 |
| Cached input | Anthropic, OpenAI, Google | Gemini 4 Neon $0.15 against $3 (95% off, maker page); GPT-6.3 Astra $0.40 against $8; Claude Opus 5.6 $0.20 on a cache hit against $4 |
| Off-peak | DeepSeek | Half price |
| Free tier | Gemini 4 Hydrogen and the Gemini Flash models (Gemini API) | Limits apply |

Batch is the easiest saving, so send anything that can wait until tomorrow through it.

## What does a multi-step task cost?

Agent and research runs make a lot of calls. This is **lowob**'s estimate from list prices, assuming one run is 20 calls of 10,000 input and 600 output tokens each at the standard tier, which comes to 200,000 input and 12,000 output tokens in total.

| Model | In/out per 1M | One run (**lowob**'s estimate from list prices) |
| --- | --- | --- |
| Claude Haiku 5.5 | $0.10 / $0.50 | $0.026 |
| GPT-6.1 Terra | $1.00 / $5.00 | $0.26 |
| GPT-6.2 Sol | $2.00 / $10.00 | $0.52 |
| Claude Fable 5.2 | $8.00 / $40.00 | $2.08 |

Real runs vary with how many steps a model takes, so treat these as a floor. If you want measured cost per task on independent tasks, see the current ranking on [Artificial Analysis](https://artificialanalysis.ai/leaderboards/models).

## Why does the cheapest token sometimes lose?

It loses when answers get rejected, because every rejection costs a person's time. Say a budget model's output is accepted 60% of the time and a mid model's 95%, and each rejection costs five minutes of a $60-an-hour person ($5). Per 100 tasks, that works out like this:

- Budget: 100 times $0.0007 plus 40 rejections times $5 is **$200.07**.
- Mid (Sol): 100 times $0.014 plus 5 rejections times $5 is **$26.40**.

The human fixes are most of the bill. The budget model only saves $1.33 in model cost per 100 tasks, so at $5 a rejection, one extra rejected answer in 100 wipes out the saving. With 35 more rejections than the mid model, it only comes out ahead if fixing one costs less than about 4 cents. These acceptance rates are illustrative and haven't been measured, and the method is in [a cheaper AI model is not always the cheaper choice](https://lowob.com/research/a-cheaper-ai-model-is-not-always-the-cheaper-choice/).

## How it came about

- **September 22, 2026:** OpenAI added GPT-6 Sol and Luna; Luna lists at $0.10/$0.50 ([OpenAI SDK changelog](https://raw.githubusercontent.com/openai/openai-python/main/CHANGELOG.md)).
- **October 7, 2026:** Claude Haiku 5.5 arrived at $0.10/$0.50 up to 100K-token prompts ([Anthropic SDK changelog](https://raw.githubusercontent.com/anthropics/anthropic-sdk-python/main/CHANGELOG.md)).
- **December 1, 2026:** Gemini 4 Carbon's price doubled to $4/$20, per the **lowob** prices log ([prices](https://lowob.com/research/ground-control/prices/)).
- **December 14, 2026:** DeepSeek released V4.1 Flash 1214, listed at $0.30/$1.20 at peak and half that off-peak ([DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)). **December 21, 2026:** Anthropic released Claude Opus 5.6 and Sonnet 5.6 at the same prices as 5.5 ([Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)).
- **January 1, 2027 (scheduled):** Gemini 3.8 and 3.6 Flash prices double ([Google AI Studio pricing](https://aistudio.google.com/docs/pricing)).

## What it means for you

If you have high-volume work you can check, such as tagging or extraction, start on a budget model and route the failures up to a stronger one (see [what is model routing](https://lowob.com/research/what-is-model-routing/)). Use batch for anything that can wait, and judge by the per-task cost instead of the sticker price.

For example, tagging 10,000 support tickets at the task size above costs about $7 on Claude Haiku 5.5 or GPT-6 Luna and about $560 on the top tiers. If the cheap model tags them correctly, paying for the top tier is wasted money.

## What lowob will test, and hasn't yet

**lowob** will measure the acceptance rate for Haiku 5.5, Luna, DeepSeek Flash, Gemini 3.5 Flash-Lite, Mistral Small 4 and Sol on three high-volume skills, `triage-support-tickets`, `code-open-text-responses` and `categorize-business-expenses`. The cost per accepted result will be published after that. It isn't tested yet.

## Common mix-ups

- **Price per token, cost per task and cost per accepted result.** Each one gets a bit closer to what you actually pay.
- **Cheap vs small.** Some low-priced models are large mixture-of-experts models with few active parameters.

## What lowob would do

1. Estimate your typical task's input and output tokens, using [what is a token in AI](https://lowob.com/research/what-is-a-token-in-ai/) if you need a refresher.
2. Put this formula in a spreadsheet: `= (input_tokens * input_price + output_tokens * output_price) / 1000000`.
3. Extend it to cost per accepted result: `(tasks * cost_per_task + rejected * minutes_to_fix / 60 * hourly_rate) / accepted`.
4. Test your two cheapest candidates on 30 real tasks and count rejections.
5. Re-run on January 1, 2027, and use the [AI pricing calculator](https://lowob.com/research/ai-pricing-calculator/) for the rest.

Want your model costs worked out for your own volumes? [Book **lowob** SYNAPSE](https://lowob.com/contact/?offer=synapse). It starts with a free one-hour consultation.

## Common questions

### What is the cheapest AI model?

On this table it's Mistral's Ministral 3 3B, at $0.10 per million input tokens and $0.10 per million output. Claude Haiku 5.5 and GPT-6 Luna list at $0.10 / $0.50 (December 20, 2026).

### What is the cheapest good model?

**lowob** hasn't tested that yet. Mid-price models such as GPT-6.2 Sol ($2 / $10) and GPT-6.1 Terra ($1 / $5) cost far less than the flagships, and whether they're good enough depends on your acceptance rate.

### How do I cut my AI bill?

Batch what can wait (50% off at most makers), cache the prompts you repeat, and route easy work to budget models.

### How much does one AI request cost?

A 3,000-token prompt with an 800-token answer costs $0.0007 on Claude Haiku 5.5 or GPT-6 Luna and $0.056 on Claude Fable 5.2 or GPT-6.3 Astra.

### Is DeepSeek cheaper?

It's cheap, but it isn't the cheapest here. On the task above, DeepSeek Flash costs $0.00093 off-peak, the same as Mistral Small 4, against $0.0007 on Claude Haiku 5.5 or GPT-6 Luna and $0.00038 on Ministral 3 3B. At peak it lists at $0.30/$1.20 per million tokens, which doubles the cost.

### Does batch processing save money?

Yes. Anthropic, OpenAI, Google and Alibaba list batch prices at 50% of standard for many models.

In this series · AI models

- [AI terms: plain-English definitions for AI, APIs and models](https://lowob.com/research/ai-terms/) Glossary hub

## Next move

Pick one high-volume job, like tagging, that your tools could do without you retyping anything, and bring it to a call.

[Book **lowob** SYNAPSE →](https://lowob.com/contact/?offer=synapse&source=p5-cheapest-ai-model-per-task) Starts with a free one-hour consultation.

## Sources

- [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Google AI Studio pricing](https://aistudio.google.com/docs/pricing)
- [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing)
- [Mistral pricing](https://docs.mistral.ai/inference/pricing) and [Mistral Large 4](https://docs.mistral.ai/models/mistral-large-4-0)
- [Alibaba Model Studio pricing](https://www.alibabacloud.com/help/en/model-studio/model-pricing)
- [Amazon Nova models](https://aws.amazon.com/nova/models/)
- [Artificial Analysis leaderboard](https://artificialanalysis.ai/leaderboards/models)
- [groundcontrol prices, **lowob**](https://lowob.com/research/ground-control/prices/)

Checked December 20, 2026, with Anthropic, OpenAI, Google and Mistral prices checked again December 23, 2026. By **lowob** RESEARCH.

## How to cite this

Free to quote and link with credit. Please link to this page when you use a figure, chart or framework from it.

**Cite as:** **lowob** RESEARCH (2026). The cheapest AI model per task, worked out at list prices. **lowob**. Published December 20, 2026, updated December 23, 2026. [https://lowob.com/research/cheapest-ai-model-per-task/](https://lowob.com/research/cheapest-ai-model-per-task/)

Using a chart? Each chart has its own link. If you quote one, credit "Source: **lowob** RESEARCH" and link to this page.

## Changelog

- December 23, 2026: Corrected which models here charge more for long prompts, and added how cheap a fix has to be for the budget model to win.
- December 23, 2026: Added the US region price for Amazon Nova 2 Lite.
- December 23, 2026: Added Ministral 3 3B to the opening as the cheapest model listed, added Claude Opus 5.6 and Sonnet 5.6, and checked Anthropic, OpenAI, Google and Mistral prices again.
- December 20, 2026: First published.
