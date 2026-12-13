# AI Inference Cost: Price per 1M Tokens for 2027 Planning (Checked November 2026) and What a Task Really Costs

Source: https://lowob.com/research/what-is-ai-inference-cost/
Publisher: lowob (https://lowob.com/)
Author: Chris Wells
Published: 2026-09-16
Function: Revenue
Research checked: 2026-11-28

> Summary: AI inference cost explained: a dated price-per-1M-tokens table for Anthropic, OpenAI and Google, worked costs per task, and the levers that cut the bill.

<section id="answer">

**AI inference cost is what you pay each time a model answers a request, billed per million tokens read (input) and written (output).** As of November 28, 2026, current list prices run from $0.10 input and $0.50 output to $8 and $40. What matters is cost per finished task: tokens per step, times steps, divided by success rate.

</section>

**IN SHORT:** Per-token prices keep falling, but agents read and write far more tokens per task, so bills rise. Price your real tasks, put routine steps on small models, cache repeated context, batch what can wait, and measure cost per useful result.

## Key facts

| | |
| --- | --- |
| Cheapest current model we price | Claude Haiku 5.5: $0.10 input, $0.50 output per 1M tokens (prompts up to 100,000 tokens) |
| Mid-tier price point | $2 input, $10 output (Claude Sonnet 5.5, gpt-6.2-sol) |
| Top-tier price point | $8 input, $40 output (Claude Fable 5.2 and Mythos 5.2, gpt-6.2-astra) |
| Output vs input | 5 times input on the Anthropic and OpenAI models listed; 5 to 6 times on the Gemini models listed |
| Batch discount | 50% off input and output (Anthropic, Google, OpenAI) |
| Cache reads | 2.5% to 10% of input price on current Anthropic models |
| Long-run price trend | GPT-3.5-level performance fell from $20 to $0.07 per 1M tokens, Nov 2022 to Oct 2024 (Stanford AI Index) |
| Agent token use | About 4 times chat; multi-agent about 15 times (Anthropic, June 2025) |
| Prices checked | November 28, 2026 |

## What does AI inference cost mean?

Inference is the model doing work: reading your prompt and writing an answer. Training is building the model, which the developer pays for once. Inference is paid on every call, which is why it's the line on your bill that grows with success.

For API models, the bill has a few parts:

| Component | What drives it | Provider detail (checked November 28, 2026) |
| --- | --- | --- |
| Input tokens | Instructions, documents, history, tool definitions | Charged on every call, including re-reads |
| Output tokens | Answer length | 5 times input on Anthropic's and OpenAI's current models |
| Reasoning tokens | Thinking before answering | Billed as output (Google says its output price includes thinking) |
| Cached input | A repeated prompt prefix | Anthropic cache reads cost 2.5% to 10% of input on current models; OpenAI and Google publish separate cached rates |
| Tool overhead | Tool definitions and server tools | Anthropic adds 286 system tokens per request with tools (automatic tool choice) on its 5.5 models; web search $10 per 1,000 searches |
| Processing tier | Batch, standard or faster tiers | Anthropic, Google and OpenAI batch at 50% off; OpenAI's Fast mode costs 2 times standard; its Ultrafast tier costs 3 times standard on gpt-6.2 models through February 28, 2027, then 6 times |
| Regional processing | Data residency | Anthropic 1.1 times for US-only inference on 4.6 and later; OpenAI 10% uplift on regional endpoints for models released on or after March 5, 2026 |

## How much does AI inference cost per 1M tokens?

These are list prices from each provider's own pricing page, standard tier, US dollars per million tokens, checked November 28, 2026. Providers change prices often; their pages win. Two Google prices change within weeks of this check, so we show the new price and note the current one.

| Provider | Model | Input | Cached input (read) | Output | Notes |
| --- | --- | --- | --- | --- | --- |
| Anthropic | Claude Fable 5.2 | $8.00 | $0.20 | $40.00 | Top tier |
| Anthropic | Claude Opus 5.5 | $4.00 | $0.20 | $20.00 | |
| Anthropic | Claude Sonnet 5.5 | $2.00 | $0.10 | $10.00 | |
| Anthropic | Claude Haiku 5.5 | $0.10 | $0.01 | $0.50 | Prompts up to 100,000 tokens; $0.50 input and $2.50 output above |
| Anthropic | Claude Haiku 4.5 | $1.00 | $0.10 | $5.00 | Previous small model, for comparison |
| OpenAI | gpt-6.2-astra | $8.00 | $0.40 | $40.00 | Top tier |
| OpenAI | gpt-6.2-sol | $2.00 | $0.10 | $10.00 | |
| Google | Gemini 4 Carbon | $4.00 | $0.20 | $20.00 | Google's most capable reasoning model. Price from December 1, 2026; $2 input and $10 output before that |
| Google | Gemini 3.1 Pro Preview | $2.00 | $0.20 | $12.00 | Prompts up to 200,000 tokens; $4 and $18 above. Preview model |
| Google | Gemini 3.8 Flash | $1.50 | $0.15 | $7.50 | Price from January 1, 2027; $0.75 input and $3.75 output through December 31, 2026 |
| Google | Gemini 3.1 Flash-Lite | $0.25 | $0.025 | $1.50 | Text, image and video input |

Batch prices: Anthropic and Google take 50% off input and output (for example, Haiku 5.5 at $0.05 and $0.25). OpenAI's Batch tier is also half price on gpt-6.2 models, and it separately offers 30% off standard for eligible background requests that can wait up to 2 hours and 40% off for up to 8 hours.

> **If you already know this:** list price per token isn't comparable across providers, because tokenizers differ. Anthropic says its 4.7 and later models produce about 30% more tokens for the same text than earlier ones. Run your own prompts through each provider's token counter before you compare.

## Why do unit prices fall while bills rise?

Prices per token have collapsed. Stanford's AI Index 2025 found the cost of GPT-3.5-level performance (64.8% on the MMLU benchmark) fell from $20 per million tokens in November 2022 to $0.07 in October 2024, more than 280-fold. Epoch AI estimated declines of 9 to 900 times a year, depending on the task and the performance level.

But usage per task has climbed. An agent re-reads its instructions, tools and history on every step. Reasoning settings add thinking tokens billed as output. Anthropic reported in June 2025 that its agents used about 4 times the tokens of chat, and its multi-agent research system about 15 times, and that token usage alone explained 80% of the variance in performance on a browsing evaluation. More tokens often means better answers, which is exactly why bills grow.

## What does a real task cost? Four worked examples

All token counts below are illustrative; the prices are the list prices above. We ignore cache-write charges and taxes to keep the math readable.

**1. Overnight CRM enrichment.** 2,000 records a night, each 3,000 input and 200 output tokens. That's 6 million input and 400,000 output tokens.

| Model | Standard | Batch |
| --- | --- | --- |
| Claude Haiku 5.5 | 6 × $0.10 + 0.4 × $0.50 = $0.80 | $0.40 |
| Gemini 3.1 Flash-Lite | 6 × $0.25 + 0.4 × $1.50 = $2.10 | $1.05 |
| Claude Sonnet 5.5 or gpt-6.2-sol | 6 × $2 + 0.4 × $10 = $16.00 | $8.00 (Sonnet) |

The large model costs 20 times the small one for the same job. Test the small one first.

**2. Support answers with retrieved documents.** 10,000 conversations a month, each 8,000 input tokens (6,000 of them a repeated system prompt and policy pack) and 400 output tokens, on Claude Sonnet 5.5.

| Setup | Calculation | Monthly cost |
| --- | --- | --- |
| No caching | 80M input × $2 + 4M output × $10 | $200 |
| Caching the 6,000-token prefix | 20M × $2 + 60M cached × $0.10 + 4M × $10 | $86 |

Caching cuts the bill by more than half here, because the repeated part dominates input.

**3. A 20-step agent run.** Each step reads 15,000 tokens of context and writes 500. That's 300,000 input and 10,000 output tokens per run, on Claude Opus 5.5.

| Setup | Cost per run | Cost per useful result at 50% success |
| --- | --- | --- |
| No caching | 0.3 × $4 + 0.01 × $20 = $1.40 | $2.80 |
| 90% of input served from cache | 0.03 × $4 + 0.27 × $0.20 + 0.01 × $20 = $0.37 | $0.75 |

The success rate matters as much as the price. Raising success from 50% to 80% cuts cost per useful result as much as a big discount would.

**4. Summarizing a 150,000-token document.** 150,000 input and 2,000 output tokens, once.

| Model | Calculation | Cost |
| --- | --- | --- |
| Claude Haiku 5.5 (above-100k tier) | 0.15 × $0.50 + 0.002 × $2.50 | About $0.08 |
| Claude Sonnet 5.5 | 0.15 × $2 + 0.002 × $10 | About $0.32 |
| Gemini 3.1 Pro Preview (up to 200k) | 0.15 × $2 + 0.002 × $12 | About $0.32 |

Long inputs are where small models' price tiers bite. Haiku 5.5's input price rises fivefold above 100,000 tokens and is still the cheapest option here.

## How do you control inference cost?

Use the lever that matches the waste. Most bills have one or two dominant causes.

| Lever | Use when | Watch out for |
| --- | --- | --- |
| Smaller model for routine steps | Classification, extraction, routing | Test accuracy on real cases first |
| Prompt caching | Same long instructions or documents on many calls | Any change to the prefix breaks the cache |
| Batch processing | Overnight or non-urgent jobs | Results aren't immediate |
| Trimmed context | Every call | Dropping data the task needs |
| Short, structured outputs | Fields instead of prose | Output is the expensive token |
| Spend and step caps | Every agent | Set per agent, ideally through an LLM gateway |
| Lower reasoning effort | Lookups and simple drafts | Quality on hard steps |
| Model routing | Mixed workloads | Routing mistakes cost quality; see [what model routing is](https://lowob.com/research/what-is-model-routing/) |

**Our view:** the biggest saving is rarely a better price. It's not sending a hard model an easy job, and not re-sending the same 20,000 tokens of context uncached. Fix those two before you negotiate.

**Checklist for a cost review:**

- [ ] Tokens in and out logged per task, not just per day
- [ ] Success rate measured per task
- [ ] Cache hit rate checked for any prompt over a few thousand tokens
- [ ] Batch used for anything that can wait an hour
- [ ] Per-agent spend caps set
- [ ] Model versions and prices reviewed quarterly

## What we'd do

1. Log input tokens, output tokens and outcome for every AI task for two weeks.
2. Rank tasks by monthly cost and pick the top three.
3. Test each on a smaller model with 30 real cases; switch where quality holds.
4. Turn on caching for repeated prefixes and move non-urgent jobs to batch.
5. Report cost per useful result monthly, and plan next year's budget from it.

## Common questions

**What is AI inference cost?**
The recurring cost of running an AI model each time it answers a request. For API models it's billed per token: you pay one rate for the tokens the model reads (input) and a higher rate for the tokens it writes (output).

**How much does AI inference cost per 1M tokens?**
As of November 28, 2026, list prices for current models range from $0.10 input and $0.50 output (Claude Haiku 5.5, short prompts) to $8 input and $40 output (top-tier models from Anthropic and OpenAI). Mid-tier models such as Claude Sonnet 5.5 and gpt-6.2-sol cost $2 input and $10 output.

**What is the difference between AI training cost and inference cost?**
Training is the one-off cost of building a model, paid by its developer. Inference is the recurring cost of running it on every request, paid by whoever uses it. For a business buying AI, inference is the bill that grows with usage.

**Why is my AI bill going up if token prices are falling?**
Because usage per task is rising faster than prices fall. Agents re-read their context at every step, reasoning is billed as output, and more work is being automated. Anthropic found agents used about 4 times the tokens of chat, and multi-agent systems about 15 times.

**How do I estimate inference cost for an AI agent?**
Multiply tokens read and written per step by the number of steps, then by the provider's per-million prices. Divide by the share of runs that succeed to get cost per useful result.

**How much does prompt caching save?**
A lot, if the same long prefix repeats. Anthropic bills cache reads on Sonnet 5.5 at $0.10 per million tokens against $2 for normal input, and Google's Gemini 3.1 Flash-Lite charges $0.025 for cached input against $0.25 (Google adds a storage fee). Any change to the cached prefix breaks the cache.

**Is batch processing worth it?**
For anything that doesn't need an answer right away, yes. Anthropic, Google and OpenAI all take 50% off input and output for batch jobs. Overnight enrichment, classification and report generation are the obvious candidates.

**Does the same text always cost the same number of tokens?**
No. Each provider tokenizes differently, and Anthropic notes its 4.7 and later models use a tokenizer that produces about 30% more tokens for the same text. Compare cost per task, not just price per token.

## Next move

Take your highest-volume AI task, count its tokens, and price it on two models from the table this week. Then route the easy cases with [model routing](https://lowob.com/research/what-is-model-routing/) and set next year's number with the [AI inference budget for 2027](https://lowob.com/research/ai-inference-budget-2027/).

## Changelog

- 2026-11-28: Edited and fact-checked before launch: rechecked every Anthropic, OpenAI and Google price against the providers' pages; replaced Gemini 3.5 Flash (no longer on Google's price list) with Gemini 3.8 Flash and added Gemini 4 Carbon, both with their scheduled December 2026 and January 2027 price changes; updated the Google pricing URL to its new address; added OpenAI's 50% batch rate, Fast mode and the Ultrafast change in March 2027; switched the caching FAQ example to Gemini 3.1 Flash-Lite; added visual direction.
- 2026-11-28: Replaced the pricing section with a dated cost-per-1M-tokens table covering Anthropic, OpenAI and Google; added four worked examples by task (enrichment, support, agent run, long document); updated batch, caching, tier and regional details; added a cost-review checklist, routing and budget links and an expanded FAQ.
- 2026-11-16: Previous update.

## Sources

- [Anthropic: Pricing (Claude API docs)](https://platform.claude.com/docs/en/about-claude/pricing)
- [OpenAI: API pricing](https://developers.openai.com/api/docs/pricing)
- [Google: Gemini API pricing](https://aistudio.google.com/docs/pricing)
- [Stanford HAI: AI Index 2025, State of AI in 10 Charts, April 2025](https://hai.stanford.edu/news/ai-index-2025-state-of-ai-in-10-charts)
- [Epoch AI: LLM inference prices have fallen rapidly but unequally across tasks, March 12, 2025](https://epoch.ai/data-insights/ai-inference-price-trends)
- [Anthropic: How we built our multi-agent research system, June 13, 2025](https://www.anthropic.com/engineering/multi-agent-research-system)

*Last checked November 28, 2026. Written by Chris Wells, **lowob**.*
